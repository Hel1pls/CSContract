/** Сервис загрузки цен CS2 скинов из CSGOTrader */

const PRICES_URL = 'https://prices.csgotrader.app/latest/prices_v6.json'

/**
 * Загрузить все цены CS2 скинов.
 * Возвращает Map<marketHashName, priceUSD>
 */
export async function fetchPrices(): Promise<Map<string, number>> {
	const res = await fetch(PRICES_URL)
	if (!res.ok) throw new Error(`Failed to fetch prices: ${res.status}`)

	const data: Record<string, unknown> = await res.json()
	const priceMap = new Map<string, number>()

	for (const [marketHashName, info] of Object.entries(data)) {
		const steam = (info as Record<string, unknown>)?.steam as
			| Record<string, unknown>
			| undefined
		if (!steam) continue

		const price =
			(typeof steam.last_7d === 'number' ? steam.last_7d : 0) ||
			(typeof steam.last_24h === 'number' ? steam.last_24h : 0) ||
			(typeof steam.last_30d === 'number' ? steam.last_30d : 0)

		if (price > 0) {
			priceMap.set(marketHashName, price)
		}
	}

	return priceMap
}

/** Построить market hash name для поиска цены */
export function getMarketHashName(
	name: string,
	wear: string,
	statTrak?: boolean,
): string {
	const prefix = statTrak ? 'StatTrak™ ' : ''
	return `${prefix}${name} (${wear})`
}

/** Получить цену скина из priceMap */
export function getSkinPrice(
	priceMap: Map<string, number>,
	name: string,
	wear: string,
	statTrak?: boolean,
): number {
	return priceMap.get(getMarketHashName(name, wear, statTrak)) ?? 0
}
