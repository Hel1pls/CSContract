# FSD Guidelines - Рекомендации по использованию

## 📋 Основные правила импортов

### ✅ Правильно (в порядке убывания)

```
pages → widgets → features → entities → shared
```

```typescript
// ✅ НА ЭТАЖЕ        МОЖНО ИМПОРТИРОВАТЬ ИЗ
pages              widgets, features, entities, shared
widgets            features, entities, shared
features           entities, shared
entities           shared
shared             (только из shared)
app                использует все, но используется везде
```

### ❌ Неправильно

```typescript
// ❌ Shared импортирует из features
import { AuthForm } from '@/features/auth'

// ❌ Pages импортирует из других pages
import { HomePage } from '@/pages/home'

// ❌ Features импортирует из widgets
import { Layout } from '@/widgets/layout'

// ❌ Entities импортирует из features
import { CartButton } from '@/features/cart'
```

## 🏗️ Структура модулей

Каждый модуль в FSD должен содержать:

```
module-name/
├── model/              # Бизнес-логика, состояние, типы
│   ├── types.ts
│   ├── store.ts        # Zustand (если нужно локальное состояние)
│   └── ...
├── lib/                # Утилиты и вспомогательные функции
│   ├── helpers.ts
│   └── ...
├── ui/                 # React компоненты
│   ├── ComponentName.tsx
│   ├── ComponentName.module.scss
│   └── ...
├── api/                # Асинхронные функции и хуки (опционально)
│   ├── queries.ts      # React Query queries
│   └── mutations.ts    # React Query mutations
├── types.ts            # Экспортируемые типы (опционально)
└── index.ts            # Barrel export
```

## 🧩 Примеры использования

### Создание новой Feature

```typescript
// src/features/auth/model/types.ts
export interface LoginCredentials {
  email: string
  password: string
}

// src/features/auth/lib/validators.ts
export const validateEmail = (email: string) => {
  return email.includes('@')
}

// src/features/auth/ui/LoginForm.tsx
'use client'

import { useState } from 'react'
import styles from './LoginForm.module.scss'
import { validateEmail } from '../lib/validators'

export function LoginForm() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) return
    // submit logic
  }

  return <form onSubmit={handleSubmit}>{\/* form content */}</form>
}

// src/features/auth/index.ts
export { LoginForm } from './ui/LoginForm'
export type { LoginCredentials } from './model/types'
```

### Использование в Pages

```typescript
// src/pages/login/ui/LoginPage.tsx
'use client'

import { LoginForm } from '@/features/auth'

export default function LoginPage() {
  return <LoginForm />
}

// src/pages/login/index.ts
export { default } from './ui/LoginPage'
```

### Переэкспорт в App Router

```typescript
// app/login/page.tsx
export { default, metadata? } from '@/pages/login'
```

## 🎯 Когда использовать каждый слой

### 📄 Pages

- Маршруты приложения
- Составляются из widgets
- Не переиспользуются

Пример: `/src/pages/dashboard`

### 🎨 Widgets

- Большие блоки интерфейса
- Содержат features
- Специфичны для приложения

Пример: `Sidebar`, `ProductCard`, `Modal`

### ⚙️ Features

- Функции пользователя
- Содержат entities и shared
- Независимые друг от друга

Пример: `AddToCart`, `ProductFilter`, `RateProduct`

### 🏛️ Entities

- Бизнес-объекты
- Независимы от features
- Высокая переиспользуемость

Пример: `User`, `Product`, `Review`

### 📦 Shared

- UI компоненты, хуки, утилиты
- Переиспользуются везде
- Не содержат бизнес-логику

Пример: `Button`, `useApi`, `formatDate`

## 🔄 Глобальное состояние (Zustand)

Глобальное состояние размещается в `src/app/store`:

```typescript
// src/app/store/useAppStore.ts
import { create } from 'zustand'

interface AppState {
	user: User | null
	setUser: (user: User) => void
}

export const useAppStore = create<AppState>(set => ({
	user: null,
	setUser: user => set({ user }),
}))
```

Локальное состояние компонентов остается в компонентах или маленьких хуках feature.

## 🌐 API запросы

Используйте зависимости из `src/shared`:

```typescript
// src/features/products/api/queries.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/lib'

export function useGetProducts() {
	return useQuery({
		queryKey: ['products'],
		queryFn: () => get('/products'),
	})
}
```

## 📝 Документирование кода

```typescript
/**
 * Описание компонента
 *
 * @component
 * @example
 * return (
 *   <MyComponent title="Example" />
 * )
 */
export function MyComponent({ title }: { title: string }) {
  return <div>{title}</div>
}
```

## ✅ Чеклист для Code Review

- [ ] Импорты следят правилу направления зависимостей
- [ ] Нет циклических зависимостей
- [ ] Компоненты находятся в правильном слое
- [ ] Используются barrel exports
- [ ] TypeScript типы экспортируются из model/
- [ ] UI компоненты находятся в ui/
- [ ] Бизнес-логика в model/ или lib/
- [ ] SCSS модули используют .module.scss

## 📚 Полезные ссылки

- [Feature-Sliced Design](https://feature-sliced.design/)
- [FSD на русском](https://feature-sliced.design/ru)
- [Best practices](https://feature-sliced.design/docs/fsd/faq)
