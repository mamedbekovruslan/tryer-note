# 0003. ESLint вместо Oxlint

Дата: 2026-08-01
Статус: принято

## Контекст

Шаблон `create-vite` по умолчанию подключил **Oxlint** — линтер на Rust (движок Oxc),
значительно быстрее ESLint, но молодой и с более узким набором правил/плагинов по
сравнению со зрелой экосистемой ESLint + typescript-eslint.

## Решение

Заменили Oxlint на **ESLint** (`eslint.config.js`, flat config) с плагинами
`typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.

Причина: рынок и экосистема правил вокруг ESLint значительно более зрелые и проверенные,
а прошлый опыт работы именно с ESLint уже есть — в отличие от Oxlint, с которым опыта
нет. Скорость линтинга на масштабе этого проекта не является узким местом.

## Последствия

- Правила, которые были в `.oxlintrc.json` (`react/rules-of-hooks`,
  `react/only-export-components`), перенесены в `eslint.config.js` в виде
  `react-hooks/*` и `react-refresh/only-export-components`.
- Линтинг медленнее, чем был бы на Oxlint, но на размере этого проекта это не заметно.
- `npm run lint` теперь запускает `eslint .` вместо `oxlint`.
