import { SkinRarity } from '@/shared/types/contract'

/** Цвета редкости CS:GO */
export const RARITY_COLORS: Record<SkinRarity, string> = {
	Consumer: '#b0c3d9',
	Industrial: '#5e98d9',
	'Mil-Spec': '#4b69ff',
	Restricted: '#8847ff',
	Classified: '#d32ce6',
	Covert: '#eb4b4b',
}

/** Градиенты редкости для фона */
export const RARITY_GRADIENTS: Record<SkinRarity, string> = {
	Consumer:
		'linear-gradient(135deg, rgba(176,195,217,0.15), rgba(176,195,217,0.05))',
	Industrial:
		'linear-gradient(135deg, rgba(94,152,217,0.15), rgba(94,152,217,0.05))',
	'Mil-Spec':
		'linear-gradient(135deg, rgba(75,105,255,0.15), rgba(75,105,255,0.05))',
	Restricted:
		'linear-gradient(135deg, rgba(136,71,255,0.15), rgba(136,71,255,0.05))',
	Classified:
		'linear-gradient(135deg, rgba(211,44,230,0.15), rgba(211,44,230,0.05))',
	Covert: 'linear-gradient(135deg, rgba(235,75,75,0.15), rgba(235,75,75,0.05))',
}

/** Названия редкостей на русском */
export const RARITY_NAMES_RU: Record<SkinRarity, string> = {
	Consumer: 'Ширпотреб',
	Industrial: 'Промышленное',
	'Mil-Spec': 'Армейское',
	Restricted: 'Запрещённое',
	Classified: 'Засекреченное',
	Covert: 'Тайное',
}

/** Порядок повышения редкости для Trade-Up */
export const RARITY_ORDER: SkinRarity[] = [
	'Consumer',
	'Industrial',
	'Mil-Spec',
	'Restricted',
	'Classified',
	'Covert',
]

/** Получить следующую редкость */
export function getNextRarity(rarity: SkinRarity): SkinRarity | null {
	const index = RARITY_ORDER.indexOf(rarity)
	if (index === -1 || index === RARITY_ORDER.length - 1) return null
	return RARITY_ORDER[index + 1]
}
