import { CS2ApiSkin, CS2ApiCollectionFull } from '@/shared/types/cs2-api'

const BASE_URL =
	'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api'

const LANG = 'en'

/** Загрузить скины (сгруппированные по wear) */
export async function fetchSkins(): Promise<CS2ApiSkin[]> {
	const res = await fetch(`${BASE_URL}/${LANG}/skins.json`)
	if (!res.ok) throw new Error(`Failed to fetch skins: ${res.status}`)
	return res.json()
}

/** Загрузить коллекции с содержимым */
export async function fetchCollections(): Promise<CS2ApiCollectionFull[]> {
	const res = await fetch(`${BASE_URL}/${LANG}/collections.json`)
	if (!res.ok) throw new Error(`Failed to fetch collections: ${res.status}`)
	return res.json()
}
