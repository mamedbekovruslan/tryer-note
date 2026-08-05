# tryer-note

Notion-подобный блочный редактор заметок. Single-user, полностью клиентское приложение, без бэкенда.

## Стек

| Слой | Выбор |
|---|---|
| Сборка | Vite + React + TypeScript |
| Роутинг | React Router (пока не подключён) |
| Хранилище | IndexedDB через Dexie.js (пока не подключён) |
| UI-кит | Tailwind CSS v4 + shadcn/ui (Radix) |
| Drag & Drop | dnd-kit (пока не подключён) |
| Клиентский стейт | Zustand (пока не подключён) |
| Линтер | ESLint + typescript-eslint (flat config, `eslint.config.js`) |
| Тесты | Vitest + RTL, Playwright (пока не подключены) |

Полный контекст решений — в `docs/history/` (ADR).

## Ограничения (важно соблюдать)

- Блочный редактор пишется **с нуля**. Нельзя использовать Tiptap/ProseMirror/Lexical/Slate/BlockNote и т.п. — ни как зависимость, ни куском кода. Читать их исходники ради идей — можно.
- Шеринга и совместного доступа не будет — не проектировать под multi-user (без auth, без CRDT/Yjs).
- Dexie не дёргать напрямую из компонентов — только через репозитории (`PageRepository`, `BlockRepository`), см. `docs/history/0001-stack-and-scope.md`.
- Архитектура — доменная, не FSD (см. `docs/history/0004-domain-based-structure.md`). Каждый домен — самостоятельное занятие пользователя, живёт в `src/domains/<domain>/`, без исключений. Внутри домена: `model/` (решения, без JSX) и `ui/` (отрисовка, без бизнес-логики).
- shadcn-компоненты добавлять командой `npx shadcn@latest add <component>` — `components.json` настроен класть их в `shared/ui` (алиасы `@/shared/...`), а не в дефолтный `components/ui`.

## Структура проекта

```
src/
  app/                     — сборка приложения (роутинг, провайдеры). Не домен, своей логики не имеет.
    App.tsx
    LayoutWrapper.tsx      — общий layout: сайдбар (20%) слева + контент справа
  domains/                 — все доменные модули, без исключений
    editor/                — редактирование текста блоков (ещё не реализован)
    pages/                 — список/дерево страниц
      ui/
        PageTree.tsx       — отрисовка списка страниц (пока плоский, без вложенности)
  storage/                 — доступ к Dexie через репозитории (ещё не реализован)
  shared/                  — общее, не принадлежит ни одному домену
    ui/
      button.tsx           — сгенерирован shadcn
    lib/
      utils.ts             — cn() для склейки Tailwind-классов
  styles/
    global.css             — Tailwind + тема shadcn (переменные, light/dark через класс .dark)
  main.tsx                 — точка входа
docs/
  history/                 — ADR, записи архитектурных решений
```

## Команды

```
npm run dev      — dev-сервер
npm run build    — tsc + vite build
npm run lint     — eslint .
```

## Статус

Черновой каркас: Vite-шаблон очищен от демо-контента, подключены Tailwind CSS + shadcn/ui (Radix), настроена доменная структура (`app/`, `domains/`, `shared/`). Домен `pages` — тестовый плоский список без вложенности. Остальной стек (Router, Dexie, dnd-kit, Zustand) и модель документа редактора — не реализованы.
