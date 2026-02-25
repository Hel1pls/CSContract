# Entities Layer

Бизнес-сущности приложения (User, Product, Order и т.д.).

## Структура

Каждая сущность содержит:

```
entities/
├── user/
│   ├── model/          # Бизнес-логика и типы
│   ├── ui/             # UI компоненты сущности
│   ├── lib/            # Утилиты для сущности
│   └── index.ts        # Barrel export
```

## Правила

- Не импортируйте из features, widgets, pages
- Импортируйте только из shared
- Компоненты entities используются в features и widgets
- Каждая сущность независима от других
