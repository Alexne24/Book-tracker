# Архитектура Book Tracker

## Проекты

### frontend (основное приложение)

React 19 + Vite 7 + TypeScript 5.9. Отображает коллекцию книг, статусы чтения,
рейтинги и рекомендации.

Структура:

- `src/pages/` — страницы
- `src/components/` — общие компоненты приложения (`ProtectedRoute`, `AddBookForm` и др.)
- `src/store/` — состояние приложения (`books`, `auth`)
- `src/types.ts` — общие типы (`Book`, `BookStatus`, `STATUS_LABELS`)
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
| typescript | ~5.9.3 | Типизация |
| jest | ^30.2.0 | Тесты |
| ts-jest | ^29.4.5 | Трансформация TS для Jest |
| @types/jest | ^30.0.0 | Типы Jest |
| @testing-library/react | ^16.3.0 | Тесты компонентов |
| @testing-library/jest-dom | ~6.9.1 | Матчеры DOM |
| @testing-library/user-event | ^14.6.13 | Симуляция пользовательских событий |
| eslint | ^9.36.0 | Линт |
| typescript-eslint | ^8.45.0 | TS-правила для ESLint |
| eslint-plugin-react | ^7.37.5 | React-правила |
| eslint-plugin-react-hooks | ^7.1.1 | Правила хуков |
| eslint-plugin-import | ^2.32.0 | Правила импортов |
| eslint-plugin-react-refresh | ^0.5.8 | Правила react-refresh |
| globals | ^17.13.0 | Глобальные переменные для ESLint |

## Компоненты

### ui-library (@book-tracker/ui-library)

- `BookCard` — карточка книги: заголовок, автор, рейтинг. Экспортируется из `src/index.ts`.

### frontend

- `ProtectedRoute` — обёртка защищённых маршрутов, редиректит на `/login` при
  отсутствии авторизации. Использует `useAuth()` из `store/auth.ts`.
- `AddBookForm` — форма добавления книги: поля «Название», «Автор», выбор статуса,
  кнопка «Сохранить». Валидирует пустые поля, обрабатывает дубликат.
  Используется на `LibraryPage`.
- Страницы:
  - `LibraryPage` — коллекция книг, использует `BookCard` из `@book-tracker/ui-library`
    и `AddBookForm` для добавления.
  - `BookPage` — карточка книги по `id` (маршрут с параметром).
  - `RecommendationsPage` — рекомендации (заглушка).
  - `ProfilePage` — профиль (защищённый маршрут, заглушка).
  - `LoginPage` — форма входа (заглушка авторизации).
  - `NotFoundPage` — 404 (рендерится по маршруту `*`).

## Состояние (store)

Состояние хранится в модулях `frontend/src/store/` на `useSyncExternalStore`
(без сторонних state-менеджеров — в соответствии со списком библиотек).

- `store/books.ts` — коллекция книг:
  - `useBooks()` — хук подписки на список книг;
  - `addBook(input)` — добавление книги, возвращает `{ ok: true, book }`
    или `{ ok: false, reason: 'duplicate' }`;
  - `getBook(id)` — поиск книги по id;
  - `resetBooksForTests()` — сброс состояния для тестов.
  Данные сохраняются в `localStorage` под ключом `book-tracker:books`.
- `store/auth.ts` — авторизация-заглушка:
  - `useAuth()` — хук подписки на флаг авторизации;
  - `login()` / `logout()` — вход/выход;
  - `resetAuthForTests()` — сброс для тестов.
  Флаг хранится в `localStorage` под ключом `book-tracker:auth`.

## Использование библиотеки в приложении

`frontend/src/pages/LibraryPage.tsx` импортирует `BookCard` из `@book-tracker/ui-library`
и отображает карточки книг из коллекции (данные — из `store/books.ts`).

## Роутинг frontend

- `/` — LibraryPage (коллекция)
- `/book/:id` — BookPage (страница книги с параметром)
- `/recommendations` — RecommendationsPage
- `/profile` — ProfilePage (**требует авторизации**, реализовано через `ProtectedRoute`
  и хук `useAuth()` из `store/auth.ts`)
- `/login` — LoginPage
- `*` — страница 404 («Страница не найдена»)

### Вложенность

Все маршруты находятся внутри общего layout (`App.tsx`):

- Layout (nav + main)
  - `/`, `/book/:id`, `/recommendations`, `/login`
  - `/profile` — внутри `<ProtectedRoute>`
- `*` — 404 (рендерится внутри `main`)