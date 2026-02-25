const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export async function fetchApi<T>(
	endpoint: string,
	options?: RequestInit,
): Promise<T> {
	const url = `${API_URL}${endpoint}`

	const response = await fetch(url, {
		headers: {
			'Content-Type': 'application/json',
			...options?.headers,
		},
		...options,
	})

	if (!response.ok) {
		throw new Error(`API Error: ${response.status} ${response.statusText}`)
	}

	return response.json()
}

export async function get<T>(endpoint: string): Promise<T> {
	return fetchApi<T>(endpoint, { method: 'GET' })
}

export async function post<T>(endpoint: string, data: unknown): Promise<T> {
	return fetchApi<T>(endpoint, {
		method: 'POST',
		body: JSON.stringify(data),
	})
}

export async function put<T>(endpoint: string, data: unknown): Promise<T> {
	return fetchApi<T>(endpoint, {
		method: 'PUT',
		body: JSON.stringify(data),
	})
}

export async function del<T>(endpoint: string): Promise<T> {
	return fetchApi<T>(endpoint, { method: 'DELETE' })
}
