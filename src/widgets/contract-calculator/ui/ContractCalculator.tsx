'use client'

import {
	FC,
	useCallback,
	useDeferredValue,
	useEffect,
	useMemo,
	useState,
} from 'react'
import { useContractStore } from '@/features/contract-calculator'
import {
	useCS2Skins,
	useCS2Collections,
	useCS2Prices,
} from '@/shared/hooks/useCS2Data'
import { getSkinPrice } from '@/shared/lib/cs2-prices'
import { ContractSlot } from '@/shared/ui/ContractSlot'
import { OutcomeCard } from '@/shared/ui/OutcomeCard'
import { SkinCard } from '@/shared/ui/SkinCard'
import { Skin, SkinRarity } from '@/shared/types/contract'
import {
	RARITY_COLORS,
	RARITY_NAMES_RU,
	RARITY_ORDER,
	getNextRarity,
} from '@/shared/config/rarity'
import styles from './ContractCalculator.module.scss'

/** Все редкости для фильтра — включая Тайное для просмотра */
const ALL_RARITIES: SkinRarity[] = [...RARITY_ORDER]
const SKINS_PER_PAGE = 40

/** Хелпер получения цены скина из priceMap */
function priceof(pm: Map<string, number>, s: Skin): number {
	return getSkinPrice(pm, s.name, s.wear, s.statTrak)
}

export const ContractCalculator: FC = () => {
	const {
		slots,
		outcomes,
		isCalculated,
		averageFloat,
		filledCount,
		skinPickerOpen,
		activeSlotIndex,
		selectedRarity,
		searchQuery,
		allSkins,
		setAllSkins,
		setCollectionMap,
		setLoading,
		setSelectedRarity,
		setSearchQuery,
		addSkin,
		removeSkin,
		clearAll,
		calculate,
		fillRandom,
		openSkinPicker,
		closeSkinPicker,
	} = useContractStore()

	const {
		data: skins,
		isLoading: skinsLoading,
		isError: skinsError,
		error: skinsErrorData,
		refetch: refetchSkins,
	} = useCS2Skins()
	const {
		data: collectionsData,
		isLoading: collectionsLoading,
		isError: collectionsError,
		error: collectionsErrorData,
		refetch: refetchCollections,
	} = useCS2Collections()
	const { data: priceMap, isLoading: pricesLoading } = useCS2Prices()

	const pm = useMemo(() => priceMap ?? new Map<string, number>(), [priceMap])

	const [visibleCount, setVisibleCount] = useState(SKINS_PER_PAGE)
	const deferredSearchQuery = useDeferredValue(searchQuery)

	// Когда данные загрузились — прокинуть в store
	useEffect(() => {
		if (skins && collectionsData) {
			if (allSkins.length === 0) {
				setAllSkins(skins)
				setCollectionMap(collectionsData.nextTierMap)
			}
			setLoading(false)
		}
	}, [
		skins,
		collectionsData,
		allSkins.length,
		setAllSkins,
		setCollectionMap,
		setLoading,
	])

	useEffect(() => {
		if (skinsError || collectionsError) {
			setLoading(false)
		}
	}, [skinsError, collectionsError, setLoading])

	// Фильтрация скинов для пикера
	const skinsByRarity = useMemo(() => {
		return allSkins.reduce<Record<SkinRarity, Skin[]>>(
			(acc, skin) => {
				if (acc[skin.rarity]) acc[skin.rarity].push(skin)
				return acc
			},
			{
				Consumer: [],
				Industrial: [],
				'Mil-Spec': [],
				Restricted: [],
				Classified: [],
				Covert: [],
			},
		)
	}, [allSkins])

	const filteredSkins = useMemo(() => {
		const source = skinsByRarity[selectedRarity] || []
		if (!source.length) return []

		let filtered = source.filter(s => s.collections.length > 0)
		if (deferredSearchQuery.trim()) {
			const q = deferredSearchQuery.toLowerCase()
			filtered = filtered.filter(
				s =>
					s.weaponName.toLowerCase().includes(q) ||
					s.skinName.toLowerCase().includes(q) ||
					s.name.toLowerCase().includes(q),
			)
		}
		return filtered
	}, [skinsByRarity, selectedRarity, deferredSearchQuery])

	// Сброс пагинации при смене фильтров
	useEffect(() => {
		setVisibleCount(SKINS_PER_PAGE)
	}, [selectedRarity, searchQuery])

	const visibleSkins = filteredSkins.slice(0, visibleCount)

	// ── Profitability calculations ──
	const totalInputCost = useMemo(() => {
		if (!pm.size) return 0
		return slots
			.filter((s): s is Skin => s !== null)
			.reduce((sum, s) => sum + priceof(pm, s), 0)
	}, [slots, pm])

	const profitAnalysis = useMemo(() => {
		if (!outcomes.length || !pm.size) return null

		let expectedValue = 0
		let profitChanceSum = 0
		let bestPrice = -Infinity
		let worstPrice = Infinity
		let bestSkin: Skin | null = null
		let worstSkin: Skin | null = null

		for (const o of outcomes) {
			const p = priceof(pm, o.skin)
			expectedValue += (o.chance / 100) * p

			if (p > bestPrice) {
				bestPrice = p
				bestSkin = o.skin
			}
			if (p < worstPrice && p > 0) {
				worstPrice = p
				worstSkin = o.skin
			}
			if (p > totalInputCost) {
				profitChanceSum += o.chance
			}
		}

		const profit = expectedValue - totalInputCost
		const roi = totalInputCost > 0 ? (profit / totalInputCost) * 100 : 0

		return {
			expectedValue,
			profit,
			roi,
			profitChance: profitChanceSum,
			bestSkin,
			bestPrice: bestPrice === -Infinity ? 0 : bestPrice,
			worstSkin,
			worstPrice: worstPrice === Infinity ? 0 : worstPrice,
		}
	}, [outcomes, pm, totalInputCost])

	// Является ли выбранная редкость максимальной (нет следующего тира)
	const isMaxRarity = getNextRarity(selectedRarity) === null

	const handleSlotAdd = useCallback(
		(index: number) => {
			openSkinPicker(index)
		},
		[openSkinPicker],
	)

	const handleSlotRemove = useCallback(
		(index: number) => {
			removeSkin(index)
		},
		[removeSkin],
	)

	const handleSkinSelect = useCallback(
		(skin: Skin) => {
			if (activeSlotIndex !== null) {
				addSkin(activeSlotIndex, skin)
				closeSkinPicker()
			}
		},
		[activeSlotIndex, addSkin, closeSkinPicker],
	)

	const dataLoading = skinsLoading || collectionsLoading
	const hasError = skinsError || collectionsError
	const errorMessage = hasError
		? (skinsErrorData as Error | null)?.message ||
			(collectionsErrorData as Error | null)?.message ||
			'Ошибка загрузки данных'
		: ''

	if (dataLoading && !allSkins.length) {
		return (
			<div className={styles.calculator}>
				<div className={styles.header}>
					<h1 className={styles.title}>CS2 Contract Calculator</h1>
					<p className={styles.subtitle}>
						Рассчитайте шансы получения скинов из контракта обмена
					</p>
				</div>
				<div className={styles.pageLoading}>
					<div className={styles.spinnerLg} />
					<span className={styles.loadingText}>
						Загрузка базы скинов CS2...
					</span>
				</div>
			</div>
		)
	}

	if (hasError && !allSkins.length) {
		return (
			<div className={styles.calculator}>
				<div className={styles.header}>
					<h1 className={styles.title}>CS2 Contract Calculator</h1>
					<p className={styles.subtitle}>Не удалось загрузить базу скинов</p>
				</div>
				<div className={styles.pageLoading}>
					<span className={styles.loadingText}>{errorMessage}</span>
					<button
						type='button'
						className={styles.loadMoreBtn}
						onClick={() => {
							void refetchSkins()
							void refetchCollections()
						}}
					>
						Повторить
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className={styles.calculator}>
			{/* Header */}
			<div className={styles.header}>
				<h1 className={styles.title}>CS2 Contract Calculator</h1>
				<p className={styles.subtitle}>
					Рассчитайте шансы получения скинов из контракта обмена •{' '}
					{allSkins.length.toLocaleString()} скинов загружено
					{pricesLoading && ' • 💰 Загрузка цен...'}
					{pm.size > 0 && ` • ${pm.size.toLocaleString()} цен`}
				</p>
			</div>

			{/* Main Layout */}
			<div className={styles.layout}>
				{/* Input Panel */}
				<div className={styles.inputPanel}>
					<div className={styles.panelHeader}>
						<h2 className={styles.panelTitle}>
							<span className={styles.panelIcon}>📝</span>
							Входные скины
						</h2>
						<div className={styles.panelActions}>
							<button
								className={styles.btnAccent}
								onClick={fillRandom}
								disabled={isMaxRarity}
							>
								Заполнить
							</button>
							<button className={styles.btnSmall} onClick={clearAll}>
								Очистить
							</button>
						</div>
					</div>

					{/* Rarity filter */}
					<div className={styles.rarityFilter}>
						{ALL_RARITIES.map(rarity => (
							<button
								key={rarity}
								className={`${styles.rarityBtn} ${selectedRarity === rarity ? styles.active : ''}`}
								style={{
									color:
										selectedRarity === rarity
											? RARITY_COLORS[rarity]
											: undefined,
									borderColor:
										selectedRarity === rarity
											? RARITY_COLORS[rarity]
											: undefined,
								}}
								onClick={() => setSelectedRarity(rarity)}
							>
								{RARITY_NAMES_RU[rarity]}
							</button>
						))}
					</div>

					{isMaxRarity && (
						<div className={styles.maxRarityNotice}>
							⚠️ {RARITY_NAMES_RU[selectedRarity]} — максимальная редкость.
							Trade-Up контракт невозможен. Используйте{' '}
							<strong>Засекреченное</strong> для крафта тайного.
						</div>
					)}

					<div className={styles.slotsGrid}>
						{slots.map((skin, i) => (
							<ContractSlot
								key={i}
								index={i}
								skin={skin}
								onAdd={() => handleSlotAdd(i)}
								onRemove={() => handleSlotRemove(i)}
							/>
						))}
					</div>

					{/* Stats */}
					<div className={styles.statsBar}>
						<div className={styles.statItem}>
							<div className={styles.statLabel}>Скинов</div>
							<div
								className={`${styles.statValue} ${filledCount === 10 ? styles.highlight : ''}`}
							>
								{filledCount}/10
							</div>
						</div>
						<div className={styles.statItem}>
							<div className={styles.statLabel}>Сред. Float</div>
							<div className={styles.statValue}>{averageFloat.toFixed(4)}</div>
						</div>
						<div className={styles.statItem}>
							<div className={styles.statLabel}>Вложено</div>
							<div className={styles.statValue}>
								{totalInputCost > 0 ? (
									<span style={{ color: 'var(--accent-primary)' }}>
										${totalInputCost.toFixed(2)}
									</span>
								) : (
									<span style={{ fontSize: '0.75rem' }}>
										{RARITY_NAMES_RU[selectedRarity]}
									</span>
								)}
							</div>
						</div>
					</div>

					{/* Calculate Button */}
					<button
						className={styles.calculateBtn}
						onClick={calculate}
						disabled={filledCount === 0 || isMaxRarity}
					>
						{isMaxRarity
							? 'Trade-Up невозможен для этой редкости'
							: filledCount === 0
								? 'Добавьте скины для расчёта'
								: filledCount < 10
									? `Рассчитать (${filledCount}/10 скинов)`
									: '⚡ Рассчитать контракт'}
					</button>
				</div>

				{/* Results Panel */}
				<div className={styles.resultsPanel}>
					<div className={styles.panelHeader}>
						<h2 className={styles.panelTitle}>
							<span className={styles.panelIcon}>🎯</span>
							Возможные результаты
							{isCalculated && outcomes.length > 0 && (
								<span className={styles.outcomeCount}>
									{' '}
									({outcomes.length})
								</span>
							)}
						</h2>
					</div>

					{isCalculated && outcomes.length > 0 ? (
						<>
							{/* Outcomes header */}
							<div className={styles.outcomesHeader}>
								<span>Скин</span>
								<span>Шанс</span>
								<span>Цена</span>
							</div>

							<div className={styles.outcomesList}>
								{outcomes.map((outcome, i) => (
									<OutcomeCard
										key={outcome.skin.id + i}
										outcome={outcome}
										price={priceof(pm, outcome.skin)}
									/>
								))}
							</div>

							{/* Summary */}
							<div className={styles.summary}>
								<div className={styles.summaryItem}>
									<span className={styles.summaryLabel}>Коллекций</span>
									<span className={styles.summaryValue}>
										{
											new Set(
												slots
													.filter(Boolean)
													.flatMap(s => s!.collections.map(c => c.id)),
											).size
										}
									</span>
								</div>
								<div className={styles.summaryItem}>
									<span className={styles.summaryLabel}>Результатов</span>
									<span className={styles.summaryValue}>{outcomes.length}</span>
								</div>
							</div>

							{/* Profitability Analysis */}
							{profitAnalysis && pm.size > 0 && (
								<div className={styles.profitability}>
									<h3 className={styles.profitTitle}>
										<span className={styles.panelIcon}>📊</span>
										Анализ выгодности
									</h3>
									<div className={styles.profitGrid}>
										<div className={styles.profitItem}>
											<span className={styles.profitLabel}>Вложено</span>
											<span className={styles.profitValue}>
												${totalInputCost.toFixed(2)}
											</span>
										</div>
										<div className={styles.profitItem}>
											<span className={styles.profitLabel}>Ожид. выход</span>
											<span className={styles.profitValue}>
												${profitAnalysis.expectedValue.toFixed(2)}
											</span>
										</div>
										<div className={styles.profitItem}>
											<span className={styles.profitLabel}>
												Прибыль / Убыток
											</span>
											<span
												className={`${styles.profitValue} ${profitAnalysis.profit >= 0 ? styles.profit : styles.loss}`}
											>
												{profitAnalysis.profit >= 0 ? '+' : ''}$
												{profitAnalysis.profit.toFixed(2)}{' '}
												<small>({profitAnalysis.roi.toFixed(1)}%)</small>
											</span>
										</div>
										<div className={styles.profitItem}>
											<span className={styles.profitLabel}>
												Шанс на прибыль
											</span>
											<span
												className={`${styles.profitValue} ${profitAnalysis.profitChance > 50 ? styles.profit : styles.loss}`}
											>
												{profitAnalysis.profitChance.toFixed(1)}%
											</span>
										</div>
									</div>

									{/* Best / Worst */}
									{(profitAnalysis.bestPrice > 0 ||
										profitAnalysis.worstPrice > 0) && (
										<div className={styles.bestWorst}>
											{profitAnalysis.bestSkin &&
												profitAnalysis.bestPrice > 0 && (
													<div className={styles.bwItem}>
														<span className={styles.bwIcon}>🏆</span>
														<span className={styles.bwLabel}>Лучший:</span>
														<span className={styles.bwName}>
															{profitAnalysis.bestSkin.skinName}
														</span>
														<span className={styles.bwPrice}>
															${profitAnalysis.bestPrice.toFixed(2)}
														</span>
													</div>
												)}
											{profitAnalysis.worstSkin &&
												profitAnalysis.worstPrice > 0 && (
													<div className={styles.bwItem}>
														<span className={styles.bwIcon}>💀</span>
														<span className={styles.bwLabel}>Худший:</span>
														<span className={styles.bwName}>
															{profitAnalysis.worstSkin.skinName}
														</span>
														<span className={styles.bwPrice}>
															${profitAnalysis.worstPrice.toFixed(2)}
														</span>
													</div>
												)}
										</div>
									)}
								</div>
							)}
						</>
					) : isCalculated && outcomes.length === 0 ? (
						<div className={styles.emptyResults}>
							<div className={styles.emptyIcon}>❌</div>
							<p className={styles.emptyText}>
								{isMaxRarity
									? `${RARITY_NAMES_RU[selectedRarity]} — максимальная редкость.\nTrade-Up контракт невозможен.`
									: 'Нет доступных результатов для этого набора скинов.'}
							</p>
						</div>
					) : (
						<div className={styles.emptyResults}>
							<div className={styles.emptyIcon}>📊</div>
							<p className={styles.emptyText}>
								Добавьте скины в слоты контракта
								<br />и нажмите «Рассчитать» для расчёта шансов
							</p>
						</div>
					)}
				</div>
			</div>

			{/* Skin Picker Modal */}
			{skinPickerOpen && (
				<div className={styles.overlay} onClick={closeSkinPicker}>
					<div className={styles.modal} onClick={e => e.stopPropagation()}>
						<div className={styles.modalHeader}>
							<h3 className={styles.modalTitle}>
								Выберите скин для слота #{(activeSlotIndex ?? 0) + 1}
							</h3>
							<button className={styles.closeBtn} onClick={closeSkinPicker}>
								✕
							</button>
						</div>

						{/* Rarity filter in modal */}
						<div className={styles.rarityFilter}>
							{ALL_RARITIES.map(rarity => (
								<button
									key={rarity}
									className={`${styles.rarityBtn} ${selectedRarity === rarity ? styles.active : ''}`}
									style={{
										color:
											selectedRarity === rarity
												? RARITY_COLORS[rarity]
												: undefined,
										borderColor:
											selectedRarity === rarity
												? RARITY_COLORS[rarity]
												: undefined,
									}}
									onClick={() => setSelectedRarity(rarity)}
								>
									{RARITY_NAMES_RU[rarity]}
								</button>
							))}
						</div>

						{/* Search */}
						<input
							className={styles.searchInput}
							type='text'
							placeholder='Поиск: AK-47, Redline, ★ Bayonet...'
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							autoFocus
						/>

						<div className={styles.skinCount}>
							Найдено: {filteredSkins.length} скинов
						</div>

						<div className={styles.skinPickerGrid}>
							{visibleSkins.map(skin => (
								<SkinCard
									key={skin.id}
									skin={skin}
									compact
									price={priceof(pm, skin)}
									onClick={() => handleSkinSelect(skin)}
								/>
							))}
						</div>

						{visibleCount < filteredSkins.length && (
							<button
								className={styles.loadMoreBtn}
								onClick={() => setVisibleCount(prev => prev + SKINS_PER_PAGE)}
							>
								Показать ещё ({filteredSkins.length - visibleCount} осталось)
							</button>
						)}
					</div>
				</div>
			)}
		</div>
	)
}
