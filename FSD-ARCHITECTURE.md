# FSD (Feature-Sliced Design) Architecture

Этот проект использует архитектурный подход **Feature-Sliced Design (FSD)** в комбинации с Next.js.

## Структура проекта

```
web/
├── app/                          # Next.js App Router (маршрутизация)
│   ├── api/                      # API routes (переэкспорт из src)
│   │   └── example/
│   │       └── route.ts
│   ├── page.tsx                  # Главная страница (переэкспорт)
│   └── layout.tsx                # Корневой layout
│
├── pages/                        # Пустая папка (для совместимости с Next.js)
│   └── README.md
│
├── src/                          # FSD слои
│   ├── app/                      # Уровень приложения
│   │   ├── store/                # Zustand хранилище (глобальное состояние)
│   │   │   ├── useAppStore.ts
│   │   │   └── index.ts
│   │   └── api-routes/           # Логика API маршрутов
│   │       └── get-example-data.ts
│   │
│   ├── pages/                    # Страницы приложения
│   │   └── example/
│   │       ├── index.ts          # Barrel export
│   │       └── ui/
│   │           └── ExamplePage.tsx
│   │
│   ├── widgets/                  # Крупные компоненты (содержат features/entities)
│   │
│   ├── features/                 # Функциональные части (модали, фильтры и т.д.)
│   │
│   ├── entities/                 # Бизнес-сущности (User, Order и т.д.)
│   │
│   └── shared/                   # Общий код (переиспользуется везде)
│       ├── ui/                   # UI компоненты
│       │   ├── Button/
│       │   │   ├── Button.tsx
│       │   │   ├── Button.module.scss
│       │   │   └── index.ts
│       │   └── index.ts
│       ├── lib/                  # Утилиты и вспомогательные функции
│       │   ├── api.ts            # API клиент
│       │   └── index.ts
│       ├── hooks/                # React хуки
│       │   ├── useApi.ts
│       │   └── index.ts
│       ├── types/                # TypeScript типы
│       │   └── index.ts
│       ├── config/               # Конфигурация приложения
│       ├── db/                   # Запросы к БД
│       └── styles/               # Глобальные стили
│           ├── globals.scss
│           └── page.module.scss
│
├── public/                       # Статические файлы
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Основные концепции FSD

### Слои (Layers)

1. **shared** - Переиспользуемый код (UI компоненты, утилиты, хуки)
2. **entities** - Бизнес-сущности (User, Product, Order)
3. **features** - Функции продукта (авторизация, фильтрация, поиск)
4. **widgets** - Большие компоненты (боковые панели, навигация, модали)
5. **pages** - Страницы приложения
6. **app** - Логика приложения (провайдеры, глобальное состояние, конфиг)

### Срезы (Segments)

Каждый слой разделяется на срезы в зависимости от функциональности:

```
features/
├── auth/              # Функциональность аутентификации
│   ├── ui/           # UI компоненты
│   ├── model/        # Бизнес-логика
│   ├── lib/          # Утилиты
│   └── types/        # Типы
└── search/           # Функциональность поиска
```

## Использование в проекте

### Импорты

Импорты всегда идут в одном направлении - от верхних слоев к нижним:

```typescript
// ✅ Правильно
import { Button } from '@/shared/ui/Button'
import { useAppStore } from '@/app/store'
import { ExamplePage } from '@/pages/example/ui'

// ❌ Неправильно
import { getExampleData } from '@/app/api-routes' // из app в shared
import { Button } from '@/pages/example' // из pages в shared
```

## Технологический стек

- **Next.js 15** - React фреймворк
- **TypeScript** - типизированный JavaScript
- **SCSS модули** - стилизация
- **Zustand** - управление состоянием
- **TanStack React Query** - управление асинхронными запросами

## Команды

```bash
npm run dev      # Запуск разработки
npm run build    # Сборка
npm run start    # Запуск продакшена
npm run lint     # Проверка кода
```

## Ресурсы

- [FSD Documentation](https://feature-sliced.design/)
- [Next.js Documentation](https://nextjs.org/)
- [Zustand](https://github.com/pmndrs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)
