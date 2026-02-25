import { useQuery } from '@tanstack/react-query'

// Пример хука для получения данных
export function useGetData(id: string) {
	return useQuery({
		queryKey: ['data', id],
		queryFn: async () => {
			const response = await fetch(`/api/data/${id}`)
			if (!response.ok) {
				throw new Error('Failed to fetch data')
			}
			return response.json()
		},
	})
}

// Пример хука для получения списка
export function useGetList() {
	return useQuery({
		queryKey: ['list'],
		queryFn: async () => {
			const response = await fetch('/api/list')
			if (!response.ok) {
				throw new Error('Failed to fetch list')
			}
			return response.json()
		},
	})
}
