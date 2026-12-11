# Архитектура Book Tracker

## Проекты

### frontend (основное приложение)

React 19 + Vite 7 + TypeScript 5.9. Отображает коллекцию книг, статусы чтения,
рейтинги, жанры и рекомендации.

Структура:

- `src/pages/` — страницы
- `src/components/` — общие компоненты приложения (`ProtectedRoute`, `AddBookForm` и др.)
- `src/store/` — слой хранения и состояние (`books`, `auth`)
- `src/types.ts` — модель данных (`Book`, `BookStatus`, `Genre`, `STATUS_LABELS`, `GENRE_LABELS`)
- `src/App.tsx` — роутинг и layout
- `src/main.tsx` — точка входа

### ui-library (библиотека общих компонентов)

Переиспользуемые компоненты. Подключается в frontend как
`"@book-tracker/ui-library": "file:../ui-library"`.

Структура:

- `src/BookCard/BookCard.tsx` — карточка книги
- `src/index.ts` — публичный экспорт

## Библиотеки

| Библиотека | Версия | Назначение |
|---|---|---|
| react | ^19.3.0 | UI |
| react-dom | ^19.3.0 | DOM |
| react-router-dom | ^6.30.1 | Роутинг |
| vite | ^7.1.11 | Сборка |
| @vitejs/plugin-react | ^5.0.4 | Плагин React для Vite (JSX, HMR) |
| typescript | ~5.9.3 | Типизация |
| @types/react | ^19.3.0 | Типы React |
| @types/react-dom | ^19.3.0 | Типы React DOM |
| jest | ^30.2.0 | Тесты |
| jest-environment-jsdom | ^30.5.2 | jsdom-окружение для Jest |
| ts-jest | ^29.4.5 | Трансформация TS для Jest |
| @types/jest | ^30.0.0 | Типы Jest |
| @testing-library/react | ^16.3.0 | Тесты компонентов |
| @testing-library/jest-dom | ~6.9.1 | Матчеры DOM |
| @testing-library/user-event | ^14.6.13 | Симуляция пользовательских событий |
| identity-obj-proxy | ^3.0.0 | Мок CSS-модулей для Jest |
| eslint | ^9.36.0 | Линт |
| @eslint/js | ^9.36.0 | Базовые правила ESLint |
| typescript-eslint | ^8.45.0 | TS-правила для ESLint |
| eslint-plugin-react | ^7.37.5 | React-правила |
| eslint-plugin-react-hooks | ^7.1.1 | Правила хуков |
| eslint-plugin-import | ^2.32.0 | Правила импортов |
| eslint-plugin-react-refresh | ^0.5.8 | Правила react-refresh |
| globals | ^17.13.0 | Глобальные переменные для ESLint |

## Модель данных

`src/types.ts`:

- `BookStatus = 'want' | 'reading' | 'done'`
- `Genre = 'fantasy' | 'science' | 'detective' | 'classic' | 'history' | 'other'`
- `Book { id, title, author, status, rating, genre }`
- `STATUS_LABELS`, `GENRE_LABELS` — подписи для UI

## Слой хранения (store)

`src/store/books.ts` — сервис работы с коллекцией поверх `localStorage`:

- `useBooks()` — подписка на список книг (`useSyncExternalStore`);
- `addBook(input)` — добавление книги, возвращает `{ ok: true, book }`
  или `{ ok: false, reason: 'duplicate' }`;
- `getBook(id)` — поиск по id;
- `setRating(id, rating)` — оценка 1–5 (0 — без оценки);
- `updateBook(id, patch)` — изменение названия, автора, статуса, жанра, рейтинга;
- `removeBook(id)` — удаление;
- `resetBooksForTests()` — сброс для тестов.

Данные хранятся в `localStorage` под ключом `book-tracker:books`.

`src/store/auth.ts` — авторизация-заглушка:

- `useAuth()` / `useAuthState()` — флаг и имя;
- `login(name)` / `logout()`;
- `resetAuthForTests()`.

Данные хранятся в `localStorage` под ключами `book-tracker:auth`, `book-tracker:user-name`.

## Компоненты

### ui-library (@book-tracker/ui-library)

- `BookCard` — карточка книги: заголовок, автор, рейтинг. Экспортируется из `src/index.ts`.

### frontend

- `ProtectedRoute` — обёртка защищённых маршрутов, редиректит на `/login`.
- `AddBookForm` — форма добавления книги: название, автор, статус, жанр.
- Страницы:
  - `LibraryPage` — коллекция книг (`BookCard`, `AddBookForm`).
  - `BookPage` — книга по `id`: просмотр, редактирование, удаление, оценка.
  - `RecommendationsPage` — рекомендации по жанрам с высокой оценкой.
  - `ProfilePage` — профиль (заглушка).
  - `LoginPage` — вход (заглушка).
  - 404 — по маршруту `*`.

## Правило рекомендаций

Жанры с высокой оценкой: книги, у которых `rating >= 4`.
Рекомендуются книги из этих жанров, которые ещё не прочитаны (`status !== 'done'`)
и не имеют высокой оценки (`rating < 4`).

## Роутинг frontend

Все маршруты, кроме `/login`, требуют авторизации (обёрнуты в `ProtectedRoute`).
При отсутствии авторизации — редирект на `/login`.

- `/login` — LoginPage (доступна без авторизации)
- `/` — LibraryPage (коллекция) — требует авторизации
- `/book/:id` — BookPage — требует авторизации
- `/recommendations` — RecommendationsPage — требует авторизации
- `/profile` — ProfilePage — требует авторизации
- `*` — страница 404

### Вложенность

- Layout (nav + main)
  - `/login` — открыт
  - `/`, `/book/:id`, `/recommendations`, `/profile` — внутри `<ProtectedRoute>`
- `*` — 404 (рендерится внутри `main`)

## ui-library в монорепозитории

`ui-library/package.json` указывает `"main": "./src/index.ts"` — осознанное решение
для монорепозитория: frontend и тесты резолвят исходники напрямую, без промежуточной сборки.
Для публикации в npm следовало бы собирать в `dist` и указывать `"main": "./dist/..."`,
но в рамках учебного проекта это не требуется.