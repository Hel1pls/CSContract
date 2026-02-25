# Features Layer

Функциональные части приложения (авторизация, фильтрация, поиск и т.д.).

## Структура

Каждая функция содержит:

```
features/
├── auth/
│   ├── model/          # Бизнес-логика
│   ├── ui/             # UI компоненты
│   ├── lib/            # Утилиты
│   └── index.ts        # Barrel export
```

## Правила

- Импортируйте только из shared и entities
- Не импортируйте из других features, widgets, pages
- Features используются в widgets и pages
- Каждая feature относительно независима
