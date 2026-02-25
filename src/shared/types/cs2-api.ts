/** Типы данных CS2-API (https://github.com/ByMykel/CSGO-API) */

/** Rarity из API */
export interface CS2ApiRarity {
	id: string
	name: string
	color: string
}

/** Weapon из API */
export interface CS2ApiWeapon {
	id: string
	weapon_id: number
	name: string
}

/** Category из API */
export interface CS2ApiCategory {
	id: string
	name: string
}

/** Pattern из API */
export interface CS2ApiPattern {
	id: string
	name: string
}

/** Wear из API */
export interface CS2ApiWear {
	id: string
	name: string
}

/** Collection из API */
export interface CS2ApiCollection {
	id: string
	name: string
	image?: string
}

/** Team из API */
export interface CS2ApiTeam {
	id: string
	name: string
}

/** Crate из API */
export interface CS2ApiCrate {
	id: string
	name: string
	image?: string
}

/** Skin из skins.json (сгруппированный) */
export interface CS2ApiSkin {
	id: string
	name: string
	description?: string
	weapon: CS2ApiWeapon
	category: CS2ApiCategory
	pattern: CS2ApiPattern
	min_float: number
	max_float: number
	rarity: CS2ApiRarity
	stattrak: boolean
	souvenir: boolean
	paint_index: string
	wears: CS2ApiWear[]
	collections: CS2ApiCollection[]
	crates?: CS2ApiCrate[]
	team: CS2ApiTeam
	image: string
}

/** В коллекции — запись о содержимом */
export interface CS2ApiCollectionContains {
	id: string
	name: string
	rarity: CS2ApiRarity
	paint_index: string
	image: string
}

/** Коллекция из collections.json */
export interface CS2ApiCollectionFull {
	id: string
	name: string
	crates?: CS2ApiCrate[]
	contains: CS2ApiCollectionContains[]
	image: string
}
