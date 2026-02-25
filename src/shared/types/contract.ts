/** Качество износа скина */
export type SkinWear =
	| 'Factory New'
	| 'Minimal Wear'
	| 'Field-Tested'
	| 'Well-Worn'
	| 'Battle-Scarred'

/** Редкость скина (наше внутреннее представление) */
export type SkinRarity =
	| 'Consumer'
	| 'Industrial'
	| 'Mil-Spec'
	| 'Restricted'
	| 'Classified'
	| 'Covert'

/** Коллекция скинов */
export interface SkinCollection {
	id: string
	name: string
	image?: string
}

/** Скин — внутренняя нормализованная модель */
export interface Skin {
	id: string
	name: string
	weaponName: string
	skinName: string
	rarity: SkinRarity
	rarityColor: string
	wear: SkinWear
	floatValue: number
	minFloat: number
	maxFloat: number
	price: number
	imageUrl: string
	collections: SkinCollection[]
	statTrak?: boolean
}

/** Возможный результат контракта */
export interface ContractOutcome {
	skin: Skin
	chance: number // 0-100%
}
