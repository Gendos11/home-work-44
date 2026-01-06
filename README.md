# Team Directory Context Demo

A small Vite + React app that демонструє використання React Context для передачі глобальних даних (теми та списку користувачів) без пропсів.

## Швидкий старт

1. Встановіть залежності:

```bash
npm install
```

2. Запустіть dev-сервер:

```bash
npm run dev
```

## Демо

Демо-версія: додайте посилання після деплою (Vercel або Netlify).

## Структура

- `src/context/AppContext.jsx` — створення контексту та провайдер.
- `src/components/` — вкладені компоненти, що використовують `useContext`.
- `src/App.jsx` — верхній рівень UI та перемикач теми.

## Скрипти

- `npm run dev` — локальний сервер розробки.
- `npm run build` — production збірка.
- `npm run preview` — перегляд production збірки локально.
