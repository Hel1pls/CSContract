import { CS2ApiSkin, CS2ApiCollectionFull } from '@/shared/types/cs2-api'
import { Skin, SkinRarity, SkinWear } from '@/shared/types/contract'

/** Маппинг rarity id из API → наша SkinRarity */
const RARITY_MAP: Record<string, SkinRarity> = {
	rarity_common_weapon: 'Consumer',
	rarity_uncommon_weapon: 'Industrial',
	rarity_rare_weapon: 'Mil-Spec',
	rarity_mythical_weapon: 'Restricted',
	rarity_legendary_weapon: 'Classified',
	rarity_ancient_weapon: 'Covert',
	rarity_ancient: 'Covert',
	rarity_contraband: 'Covert',
	rarity_contraband_weapon: 'Covert',
}

/** Дефолтный wear для сгруппированных скинов */
const DEFAULT_WEAR: SkinWear = 'Field-Tested'

/** Парсим название оружия и скина из API name вида "AK-47 | Redline" */
function parseSkinName(name: string): { weaponName: string; skinName: string } {
	const parts = name.split(' | ')
	if (parts.length >= 2) {
		return {
			weaponName: parts[0].trim(),
			skinName: parts.slice(1).join(' | ').trim(),
		}
	}
	return { weaponName: name, skinName: '' }
}

/** Конвертировать CS2ApiSkin → наш Skin */
export function mapApiSkinToSkin(apiSkin: CS2ApiSkin): Skin {
	const { weaponName, skinName } = parseSkinName(apiSkin.name)
	const rarity = RARITY_MAP[apiSkin.rarity.id] || 'Mil-Spec'
	const collections = Array.isArray(apiSkin.collections)
		? apiSkin.collections
		: []

	// Средний float для FT (поскольку мы не выбираем конкретный wear)
	const avgFloat = (apiSkin.min_float + apiSkin.max_float) / 2

	return {
		id: apiSkin.id,
		name: apiSkin.name,
		weaponName,
		skinName,
		rarity,
		rarityColor: apiSkin.rarity.color,
		wear: DEFAULT_WEAR,
		floatValue: Math.round(avgFloat * 10000) / 10000,
		minFloat: apiSkin.min_float,
		maxFloat: apiSkin.max_float,
		price: 0, // Цены нет в этом API
		imageUrl: apiSkin.image,
		collections: collections.map(c => ({
			id: c.id,
			name: c.name,
			image: c.image,
		})),
		statTrak: apiSkin.stattrak,
	}
}

/** Построить карту коллекция → скины следующего тира */
export function buildCollectionNextTierMap(
	collections: CS2ApiCollectionFull[],
): Map<string, Map<string, Skin[]>> {
	// Map<collectionId, Map<rarityId, Skin[]>>
	const map = new Map<string, Map<string, Skin[]>>()

	for (const col of collections) {
		const rarityMap = new Map<string, Skin[]>()
		const contains = Array.isArray(col.contains) ? col.contains : []

		for (const item of contains) {
			const rarity = RARITY_MAP[item.rarity.id]
			if (!rarity) continue

			const { weaponName, skinName } = parseSkinName(item.name)
			const skin: Skin = {
				id: item.id,
				name: item.name,
				weaponName,
				skinName,
				rarity,
				rarityColor: item.rarity.color,
				wear: DEFAULT_WEAR,
				floatValue: 0.15,
				minFloat: 0,
				maxFloat: 1,
				price: 0,
				imageUrl: item.image,
				collections: [{ id: col.id, name: col.name, image: col.image }],
			}

			const existing = rarityMap.get(rarity) || []
			existing.push(skin)
			rarityMap.set(rarity, existing)
		}

		map.set(col.id, rarityMap)
	}

	return map
}

/** Получить все скины определённой редкости, у которых есть коллекции */
export function filterSkinsByRarity(skins: Skin[], rarity: SkinRarity): Skin[] {
	return skins.filter(s => s.rarity === rarity && s.collections.length > 0)
}
