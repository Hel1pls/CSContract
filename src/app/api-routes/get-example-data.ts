// API routes handlers
import { NextResponse } from 'next/server'

export const getExampleData = async () => {
	try {
		// Пример сработки API
		return NextResponse.json({
			success: true,
			message: 'Example data',
		})
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: String(error) },
			{ status: 500 },
		)
	}
}
