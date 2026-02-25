# Widgets Layer

Крупные компоненты, состоящие из нескольких features и entities.

Примеры: боковая панель, навигационное меню, модальное окно, карточка товара с рейтингом и отзывами.

## Структура

```
widgets/
├── sidebar/
│   ├── ui/             # UI компоненты
│   ├── lib/            # Утилиты
│   └── index.ts        # Barrel export
```

## Правила

- Импортируйте из shared, entities, features
- Не импортируйте из pages, других widgets
- Используйте в pages
- Компонуйте features и entities
