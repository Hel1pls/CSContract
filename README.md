# DeliBot Web

Веб-приложение на Next.js с архитектурой **Feature-Sliced Design (FSD)**, TypeScript, SCSS модулями, Zustand и TanStack React Query.

## 🚀 Технологический стек

- **Next.js 15** - React фреймворк
- **TypeScript** - типизированный JavaScript
- **SCSS модули** - стилизация с локальной областью видимости
- **Zustand** - управление состоянием приложения
- **TanStack React Query** - управление асинхронными запросами и кэшированием
- **ESLint** - линтинг кода

## 📦 Установка зависимостей

```bash
npm install
# или
yarn install
# или
pnpm install
```

## 🎯 Запуск разработки

```bash
npm run dev
# или
yarn dev
# или
pnpm dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📁 Структура проекта (FSD)

```
web/
├── app/                    # Next.js App Router (маршрутизация)
│   ├── api/               # API routes (переэкспорт из src)
│   ├── page.tsx           # Главная страница (переэкспорт)
│   └── layout.tsx         # Корневой layout
├── pages/                 # Пустая папка (для совместимости)
├── src/                   # FSD слои
│   ├── app/               # Уровень приложения (Zustand, конфиг)
│   ├── pages/             # Страницы приложения
│   ├── widgets/           # Крупные компоненты
│   ├── features/          # Функциональные части
│   ├── entities/          # Бизнес-сущности
│   └── shared/            # Общий код (UI, lib, hooks, types)
└── public/                # Статические файлы
```

Подробнее см. [FSD-ARCHITECTURE.md](FSD-ARCHITECTURE.md)

## 🛠️ Скрипты

- `npm run dev` - запуск разработки
- `npm run build` - сборка для продакшена
- `npm start` - запуск продакшена
- `npm run lint` - проверка кода

## 💡 Примеры использования

### Zustand - управление состоянием

```typescript
import { useAppStore } from '@/app/store'

function MyComponent() {
  const { counter, incrementCounter } = useAppStore()

  return (
    <div>
      <p>Счётчик: {counter}</p>
      <button onClick={incrementCounter}>+1</button>
    </div>
  )
}
```

### React Query - получение данных

```typescript
import { useGetData } from '@/shared/hooks'

function DataComponent({ id }: { id: string }) {
  const { data, isLoading, error } = useGetData(id)

  if (isLoading) return <p>Загрузка...</p>
  if (error) return <p>Ошибка: {error.message}</p>

  return <div>{JSON.stringify(data)}</div>
}
```

### SCSS модули - стилизация

```typescript
import styles from '@/shared/styles/page.module.scss'

export function MyComponent() {
  return <div className={styles.container}>Hello</div>
}
```

### UI компоненты

```typescript
import { Button } from '@/shared/ui'

export function MyComponent() {
  return (
    <Button variant="primary" onClick={() => console.log('clicked')}>
      Нажми меня
    </Button>
  )

## 📝 Лицензия

Приватный проект
```
