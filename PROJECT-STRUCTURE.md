# Project Structure - Финальная структура проекта

Проект переструктурирован согласно методологии **Feature-Sliced Design (FSD)** с интеграцией Next.js App Router.

## 📁 Общая структура

```
web/
├── app/                          # Next.js App Router (маршрутизация)
│   ├── api/                      # API маршруты (переэкспорты из src)
│   │   └── example/
│   │       └── route.ts          # [GET] /api/example
│   ├── layout.tsx                # Корневой layout с провайдерами
│   └── page.tsx                  # Главная страница (index)
│
├── pages/                        # Пустая папка (совместимость Next.js)
│   └── README.md
│
├── middleware.ts                 # Next.js middleware (опционально)
│
├── src/                          # FSD слои архитектуры
│   ├── app/                      # Слой приложения
│   │   ├── store/                # Глобальное состояние (Zustand)
│   │   │   ├── useAppStore.ts
│   │   │   └── index.ts
│   │   ├── api-routes/           # Логика API маршрутов
│   │   │   ├── get-example-data.ts
│   │   │   └── README.md
│   │   └── README.md
│   │
│   ├── pages/                    # Страницы приложения
│   │   ├── example/              # Например, страница /example
│   │   │   ├── index.ts          # Barrel export
│   │   │   └── ui/
│   │   │       └── ExamplePage.tsx
│   │   └── README.md
│   │
│   ├── widgets/                  # Крупные UI компоненты
│   │   ├── index.ts              # Экспорты
│   │   └── README.md             # Документация
│   │
│   ├── features/                 # Функциональные части (авторизация, поиск и т.д.)
│   │   ├── index.ts              # Экспорты
│   │   └── README.md             # Документация
│   │
│   ├── entities/                 # Бизнес-сущности (User, Product, Order)
│   │   ├── index.ts              # Экспорты типов
│   │   └── README.md             # Документация
│   │
│   └── shared/                   # Общий переиспользуемый код
│       ├── ui/                   # UI компоненты
│       │   ├── Button/
│       │   │   ├── Button.tsx
│       │   │   ├── Button.module.scss
│       │   │   └── index.ts
│       │   └── index.ts           # Barrel export
│       │
│       ├── lib/                  # Утилиты и функции
│       │   ├── api.ts            # API клиент (fetch)
│       │   └── index.ts          # Barrel export
│       │
│       ├── hooks/                # React хуки
│       │   ├── useApi.ts         # React Query hooks
│       │   └── index.ts          # Barrel export
│       │
│       ├── types/                # Глобальные типы
│       │   └── index.ts
│       │
│       ├── config/               # Конфигурация
│       │
│       ├── db/                   # Запросы к БД
│       │
│       ├── styles/               # Глобальные стили
│       │   ├── globals.scss
│       │   └── page.module.scss
│       │
│       └── README.md
│
├── public/                       # Статические файлы (картинки, иконки)
│
├── node_modules/                 # Зависимости проекта
│
├── .env.example                  # Пример переменных окружения
├── .eslintrc.json                # ESLint конфигурация
├── .gitignore                    # Git ignore правила
├── package.json                  # Зависимости и скрипты
├── package-lock.json             # Lock файл
├── tsconfig.json                 # TypeScript конфигурация
├── next.config.js                # Next.js конфигурация
│
├── README.md                     # Основная документация
├── FSD-ARCHITECTURE.md           # Архитектура FSD
├── GUIDELINES.md                 # Рекомендации по использованию
└── PROJECT-STRUCTURE.md          # Этот файл
```

## 🎯 Слои архитектуры (сверху вниз)

### 1. **Pages** - Страницы приложения

- Маршруты приложения
- Составляются из widgets
- Не переиспользуются

### 2. **Widgets** - Крупные компоненты

- Сложные блоки интерфейса
- Содержат features и entities
- Специфичны для приложения

### 3. **Features** - Функциональность

- Функции пользователя
- Содержат entities и shared
- Независимые друг от друга

### 4. **Entities** - Бизнес-сущности

- Основные объекты системы (User, Product, Order)
- Независимы от features
- Высокая переиспользуемость

### 5. **Shared** - Общий код

- UI компоненты, хуки, утилиты
- Переиспользуются везде
- Не содержат бизнес-логику

### 6. **App** - Уровень приложения

- Глобальное состояние (Zustand)
- API маршруты
- Конфигурация

## 📤 Направление зависимостей

```
pages → widgets → features → entities → shared ← app
```

✅ **Правильно**: импортировать из слоев выше в цепи  
❌ **Неправильно**: импортировать из слоев ниже или циклические импорты

## 🔧 Технологический стек

| Технология     | Версия | Назначение                |
| -------------- | ------ | ------------------------- |
| Next.js        | 15     | React фреймворк с SSR     |
| React          | 18     | UI библиотека             |
| TypeScript     | 5      | Типизированный JavaScript |
| SCSS           | 1.84   | Препроцессор CSS          |
| Zustand        | 4.5    | Управление состоянием     |
| TanStack Query | 5.64   | Управление API запросами  |
| ESLint         | 9      | Линтинг кода              |

## 📝 Path Aliases (в tsconfig.json)

```
@/*        → ./src/*
@/app/*    → ./src/app/*
@/pages/*  → ./src/pages/*
@/widgets/* → ./src/widgets/*
@/features/* → ./src/features/*
@/entities/* → ./src/entities/*
@/shared/* → ./src/shared/*
```

## ✅ Правила кодирования

1. **Импорты**: Всегда импортируйте от верхних слоев к нижним
2. **Экспорты**: Используйте barrel exports (index.ts)
3. **Компоненты**: Один компонент = один файл
4. **Стили**: Используйте SCSS модули (.module.scss)
5. **Типы**: Экспортируйте типы из model/ или types/
6. **API**: Используйте React Query для асинхронных операций
7. **Состояние**: Глобальное в app/store, локальное в компонентах

## 🚀 Команды

```bash
npm run dev      # Запуск разработки (http://localhost:3000)
npm run build    # Сборка для продакшена
npm start        # Запуск продакшена
npm run lint     # Проверка кода ESLint
```

## 📚 Дополнительная документация

- **[README.md](README.md)** - Основная документация проекта
- **[FSD-ARCHITECTURE.md](FSD-ARCHITECTURE.md)** - Подробно об архитектуре FSD
- **[GUIDELINES.md](GUIDELINES.md)** - Рекомендации и примеры кода
- **[src/app/README.md](src/app/README.md)** - Документация слоя app
- **[src/pages/README.md](src/pages/README.md)** - Документация слоя pages
- **[src/widgets/README.md](src/widgets/README.md)** - Документация слоя widgets
- **[src/features/README.md](src/features/README.md)** - Документация слоя features
- **[src/entities/README.md](src/entities/README.md)** - Документация слоя entities
- **[src/shared/README.md](src/shared/README.md)** - Документация слоя shared

## ⚠️ Миграция со старой структуры

Следующие папки больше не используются и могут быть удалены:

- `components/` → переехал в `src/shared/ui/`
- `hooks/` → переехал в `src/shared/hooks/`
- `lib/` → переехал в `src/shared/lib/`
- `store/` → переехал в `src/app/store/`
- `types/` → переехал в `src/shared/types/`
- `styles/` → переехал в `src/shared/styles/`
- `README_API.md` → заменен на `src/app/api-routes/README.md`

Также старый `app/` (из корня) перемещен в Next.js маршрутизацию в папку `app/` корня.

## 🎓 Изучение FSD

Начните с этих разделов документации:

1. [GUIDELINES.md](GUIDELINES.md) - Примеры и best practices
2. [FSD-ARCHITECTURE.md](FSD-ARCHITECTURE.md) - Концепции и рекомендации
3. [Feature-Sliced Design Official Docs](https://feature-sliced.design/)
