# tryer-note

Notion-подобный блочный редактор заметок. Single-user, полностью клиентское приложение, без бэкенда.

## Стек

| Слой | Выбор |
|---|---|
| Сборка | Vite + React + TypeScript |
| Роутинг | React Router (пока не подключён) |
| Хранилище | IndexedDB через Dexie.js (пока не подключён) |
| UI-кит | Tailwind CSS + shadcn/ui (пока не подключён) |
| Drag & Drop | dnd-kit (пока не подключён) |
| Клиентский стейт | Zustand (пока не подключён) |
| Линтер | ESLint + typescript-eslint (flat config, `eslint.config.js`) |
| Тесты | Vitest + RTL, Playwright (пока не подключены) |

Полный контекст решений — в `docs/history/` (ADR).

## Ограничения (важно соблюдать)

- Блочный редактор пишется **с нуля**. Нельзя использовать Tiptap/ProseMirror/Lexical/Slate/BlockNote и т.п. — ни как зависимость, ни куском кода. Читать их исходники ради идей — можно.
- Шеринга и совместного доступа не будет — не проектировать под multi-user (без auth, без CRDT/Yjs).
- Dexie не дёргать напрямую из компонентов — только через репозитории (`PageRepository`, `BlockRepository`), см. `docs/history/0001-stack-and-scope.md`.

## Структура проекта

```
src/
  App.tsx           — корневой компонент
  main.tsx          — точка входа, подключает styles/global.css
  styles/
    global.css      — базовые стили и CSS-переменные (light/dark)
docs/
  history/       — ADR, записи архитектурных решений
```

## Команды

```
npm run dev      — dev-сервер
npm run build    — tsc + vite build
npm run lint     — eslint .
```

## Статус

Черновой каркас: Vite-шаблон очищен от демо-контента, базовые стили добавлены. Остальной стек (Router, Dexie, Tailwind, dnd-kit, Zustand) и модель документа редактора — не реализованы.
