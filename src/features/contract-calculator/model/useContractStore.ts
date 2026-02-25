import { create } from 'zustand'
import { Skin, SkinRarity, ContractOutcome } from '@/shared/types/contract'
import { getNextRarity } from '@/shared/config/rarity'

interface ContractCalculatorState {
	/** 10 слотов контракта */
	slots: (Skin | null)[]
	/** Результаты расчёта */
	outcomes: ContractOutcome[]
	/** Рассчитано ли */
	isCalculated: boolean
	/** Средний float */
	averageFloat: number
	/** Общая стоимость */
	totalCost: number
	/** Количество заполненных слотов */
	filledCount: number
	/** Показать модальное окно выбора скина */
	skinPickerOpen: boolean
	/** Индекс слота для которого открыт picker */
	activeSlotIndex: number | null
	/** Выбранная редкость для фильтра (входные скины) */
	selectedRarity: SkinRarity
	/** Поисковый запрос */
	searchQuery: string
	/** Загрузка данных */
	isLoading: boolean
	/** Все скины из API */
	allSkins: Skin[]
	/** Карта коллекций: collectionId → Map<rarity, Skin[]> */
	collectionMap: Map<string, Map<string, Skin[]>>

	// Actions
	setAllSkins: (skins: Skin[]) => void
	setCollectionMap: (map: Map<string, Map<string, Skin[]>>) => void
	setLoading: (loading: boolean) => void
	setSelectedRarity: (rarity: SkinRarity) => void
	setSearchQuery: (query: string) => void
	addSkin: (slotIndex: number, skin: Skin) => void
	removeSkin: (slotIndex: number) => void
	clearAll: () => void
	calculate: () => void
	fillRandom: () => void
	openSkinPicker: (slotIndex: number) => void
	closeSkinPicker: () => void
}

function computeStats(slots: (Skin | null)[]) {
	const filled = slots.filter((s): s is Skin => s !== null)
	const filledCount = filled.length
	const averageFloat =
		filledCount > 0
			? filled.reduce((sum, s) => sum + s.floatValue, 0) / filledCount
			: 0
	const totalCost = filled.reduce((sum, s) => sum + s.price, 0)
	return { filledCount, averageFloat, totalCost }
}

/**
 * Рассчитать возможные результаты Trade-Up контракта.
 *
 * Алгоритм CS:GO Trade-Up:
 * 1. Все 10 входных скинов одной редкости
 * 2. Для каждого входного скина берём его коллекцию(и)
 * 3. Из каждой коллекции берём скины СЛЕДУЮЩЕЙ редкости
 * 4. Шанс каждого аутпута = кол-во входных скинов из этой коллекции / 10
 *    делённое на кол-во скинов следующего тира в этой коллекции
 */
function calculateOutcomes(
	slots: (Skin | null)[],
	collectionMap: Map<string, Map<string, Skin[]>>,
): ContractOutcome[] {
	const filled = slots.filter((s): s is Skin => s !== null)
	if (filled.length === 0) return []

	const inputRarity = filled[0].rarity
	const outputRarity = getNextRarity(inputRarity)
	if (!outputRarity) return []

	// Считаем сколько входных скинов из каждой коллекции
	const collectionCounts: Record<string, number> = {}
	const collectionIds = new Set<string>()

	for (const skin of filled) {
		for (const col of skin.collections) {
			collectionCounts[col.id] = (collectionCounts[col.id] || 0) + 1
			collectionIds.add(col.id)
		}
	}

	const totalInputs = filled.length
	const outcomes: ContractOutcome[] = []
	const seenOutcomeIds = new Set<string>()

	for (const colId of collectionIds) {
		const colRarityMap = collectionMap.get(colId)
		if (!colRarityMap) continue

		const nextTierSkins = colRarityMap.get(outputRarity) || []
		if (nextTierSkins.length === 0) continue

		const inputCountFromCollection = collectionCounts[colId] || 0
		// Шанс на каждый скин из этой коллекции
		const chancePerSkin =
			((inputCountFromCollection / totalInputs) * 100) / nextTierSkins.length

		for (const outSkin of nextTierSkins) {
			if (seenOutcomeIds.has(outSkin.id)) continue
			seenOutcomeIds.add(outSkin.id)

			outcomes.push({
				skin: outSkin,
				chance: Math.round(chancePerSkin * 100) / 100,
			})
		}
	}

	return outcomes.sort((a, b) => b.chance - a.chance)
}

export const useContractStore = create<ContractCalculatorState>((set, get) => ({
	slots: Array(10).fill(null),
	outcomes: [],
	isCalculated: false,
	averageFloat: 0,
	totalCost: 0,
	filledCount: 0,
	skinPickerOpen: false,
	activeSlotIndex: null,
	selectedRarity: 'Mil-Spec',
	searchQuery: '',
	isLoading: true,
	allSkins: [],
	collectionMap: new Map(),

	setAllSkins: skins => set({ allSkins: skins }),
	setCollectionMap: map => set({ collectionMap: map }),
	setLoading: loading => set({ isLoading: loading }),
	setSelectedRarity: rarity => set({ selectedRarity: rarity }),
	setSearchQuery: query => set({ searchQuery: query }),

	addSkin: (slotIndex, skin) => {
		const slots = [...get().slots]
		slots[slotIndex] = skin
		const stats = computeStats(slots)
		set({ slots, ...stats, isCalculated: false, outcomes: [] })
	},

	removeSkin: slotIndex => {
		const slots = [...get().slots]
		slots[slotIndex] = null
		const stats = computeStats(slots)
		set({ slots, ...stats, isCalculated: false, outcomes: [] })
	},

	clearAll: () => {
		set({
			slots: Array(10).fill(null),
			outcomes: [],
			isCalculated: false,
			averageFloat: 0,
			totalCost: 0,
			filledCount: 0,
		})
	},

	calculate: () => {
		const { slots, collectionMap } = get()
		const outcomes = calculateOutcomes(slots, collectionMap)
		set({ outcomes, isCalculated: true })
	},

	fillRandom: () => {
		const { allSkins, selectedRarity, collectionMap } = get()
		const available = allSkins.filter(
			s => s.rarity === selectedRarity && s.collections.length > 0,
		)
		if (available.length === 0) return

		const slots: (Skin | null)[] = Array(10)
			.fill(null)
			.map(() => {
				const idx = Math.floor(Math.random() * available.length)
				return available[idx]
			})
		const stats = computeStats(slots)
		const outcomes = calculateOutcomes(slots, collectionMap)
		set({ slots, ...stats, outcomes, isCalculated: true })
	},

	openSkinPicker: slotIndex => {
		set({ skinPickerOpen: true, activeSlotIndex: slotIndex })
	},

	closeSkinPicker: () => {
		set({ skinPickerOpen: false, activeSlotIndex: null, searchQuery: '' })
	},
}))
