import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware для Next.js
 *
 * Раскомментируйте и используйте этот файл для логики,
 * которая должна выполняться на каждый запрос.
 *
 * Примеры:
 * - Проверка аутентификации
 * - CORS headers
 * - Логирование
 * - Редирект
 */

export function middleware(_request: NextRequest) {
	// Ваша логика здесь
	return NextResponse.next()
}

// Указать маршруты, к которым применяется middleware
export const config = {
	matcher: [
		// Раскомментируйте нужные пути
		// '/',
		// '/api/:path*',
	],
}
