// Пример типов для приложения

export interface User {
	id: string
	name: string
	email: string
	createdAt: Date
}

export interface Order {
	id: string
	userId: string
	items: OrderItem[]
	status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered'
	createdAt: Date
}

export interface OrderItem {
	id: string
	name: string
	quantity: number
	price: number
}

export interface ApiResponse<T> {
	success: boolean
	data?: T
	error?: string
}
