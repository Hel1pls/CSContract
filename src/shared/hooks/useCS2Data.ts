import { useQuery } from '@tanstack/react-query'
import { fetchSkins, fetchCollections } from '@/shared/lib/cs2-api'
import {
	mapApiSkinToSkin,
	buildCollectionNextTierMap,
} from '@/shared/lib/cs2-mapper'
import { fetchPrices } from '@/shared/lib/cs2-prices'
import { Skin } from '@/shared/types/contract'

/** Загрузить и нормализовать все скины */
export function useCS2Skins() {
	return useQuery({
		queryKey: ['cs2-skins'],
		queryFn: async () => {
			const raw = await fetchSkins()
			return raw.map(mapApiSkinToSkin)
		},
		retry: 1,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		staleTime: 1000 * 60 * 60, // 1 час кэш
		gcTime: 1000 * 60 * 60 * 2,
	})
}

/** Загрузить коллекции и построить карту */
export function useCS2Collections() {
	return useQuery({
		queryKey: ['cs2-collections'],
		queryFn: async () => {
			const raw = await fetchCollections()
			return {
				collections: raw,
				nextTierMap: buildCollectionNextTierMap(raw),
			}
		},
		retry: 1,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		staleTime: 1000 * 60 * 60,
		gcTime: 1000 * 60 * 60 * 2,
	})
}

/** Получить скины определённой редкости */
export function useCS2SkinsByRarity(rarity: Skin['rarity']) {
	const { data: skins, ...rest } = useCS2Skins()

	const filtered = skins?.filter(
		s => s.rarity === rarity && s.collections.length > 0,
	)

	return { data: filtered, ...rest }
}

/** Загрузить цены скинов из CSGOTrader */
export function useCS2Prices() {
	return useQuery({
		queryKey: ['cs2-prices'],
		queryFn: fetchPrices,
		retry: 1,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		staleTime: 1000 * 60 * 30, // 30 мин кэш
		gcTime: 1000 * 60 * 60,
	})
}
