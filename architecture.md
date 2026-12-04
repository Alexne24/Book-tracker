# Архитектура Book Tracker

## Проекты

### frontend (основное приложение)

React 19 + Vite 7 + TypeScript 5.9. Отображает коллекцию книг, статусы чтения, рейтинги и рекомендации.

Структура:

- `src/pages/` — страницы
- `src/components/` — общие компоненты приложения (`ProtectedRoute` и др.)
- `src/App.tsx` — роутинг
- `src/main.tsx` — точка входа

### ui-library (библиотека общих компонентов)

Переиспользуемые компоненты. Подключается в frontend как `"@book-tracker/ui-library": "file:../ui-library"`.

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

- `ProtectedRoute` — обёртка защищённых маршрутов, редиректит на `/login` при отсутствии авторизации.
- Страницы:
  - `LibraryPage` — коллекция книг, использует `BookCard` из `@book-tracker/ui-library`.
  - `BookPage` — карточка книги по `id` (маршрут с параметром).
  - `RecommendationsPage` — рекомендации.
  - `ProfilePage` — профиль (защищённый маршрут).
  - `LoginPage` — форма входа.
  - `NotFoundPage` — 404.

## Использование библиотеки в приложении

`frontend/src/pages/LibraryPage.tsx` импортирует `BookCard` из `@book-tracker/ui-library`
и отображает карточку книги в коллекции.

## Роутинг frontend

- `/` — LibraryPage (коллекция)
- `/book/:id` — BookPage (страница книги с параметром)
- `/recommendations` — RecommendationsPage
- `/profile` — ProfilePage (**требует авторизации**, реализовано через `ProtectedRoute`)
- `/login` — LoginPage
- `*` — страница 404 («Страница не найдена»)

### Вложенность

Все маршруты находятся внутри общего layout (`App.tsx`):

- Layout (nav + main)
  - `/`, `/book/:id`, `/recommendations`, `/login`
  - `/profile` — внутри `<ProtectedRoute>`
- `*` — 404 (рендерится внутри `main`)