# API Routes

Этот модуль содержит логику API маршрутов.

## Структура

```
src/app/api-routes/
├── get-example-data.ts    # Пример API обработчика
└── ...другие маршруты
```

## Как использовать

1. Создайте обработчик маршрута в этой папке:

```typescript
// src/app/api-routes/my-handler.ts
import { NextResponse } from 'next/server'

export const myHandler = async () => {
	try {
		// Ваша логика
		return NextResponse.json({ success: true })
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: String(error) },
			{ status: 500 },
		)
	}
}
```

2. Переэкспортируйте его в Next.js маршрут:

```typescript
// app/api/my-endpoint/route.ts
export { myHandler as GET } from '@/app/api-routes/my-handler'
```

## Рекомендации

- Используйте `src/shared/db` для операций с базой данных
- Размещайте бизнес-логику в соответствующих слоях (entities, features)
- Возвращайте типизированные ответы
