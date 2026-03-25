# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Raycast-расширение — набор утилит для ежедневной работы с AI-агентами и промптами. Используется локально, не публикуется в Raycast Store. Платформа: macOS, Raycast 1.104+.

Первая команда: выделить текст → хоткей → подсчёт слов, символов и токенов (через LiteLLM proxy).

## Development Commands

```bash
npm run dev        # Запуск в dev-режиме с hot reload (ray develop)
npm run build      # Сборка для production (ray build -e dist)
npm run lint       # Проверка code style (ray lint)
npm run fix-lint   # Автоисправление lint-ошибок (ray lint --fix)
```

## Architecture

```
src/
├── counter.tsx             # Команда: Detail view с подробной статистикой
├── counter-hud.tsx         # Команда: HUD/toast — быстрый результат без окна Raycast
├── api/
│   └── litellm.ts         # API-клиент для LiteLLM proxy
├── components/            # React-компоненты (Detail views, Action panels)
├── hooks/                 # React hooks (useTokenCount, useModels и т.д.)
├── utils/                 # Утилиты (подсчёт слов/символов, форматирование)
└── types.ts               # Общие TypeScript типы
```

Каждый файл в корне `src/` — отдельная Raycast-команда (определяется в `package.json` → `commands[]`).

## LiteLLM API Integration

Base URL и API key настраиваются пользователем через Raycast extension preferences.

### Подсчёт токенов

```
POST {baseUrl}/utils/token_counter
Authorization: Bearer {apiKey}
Content-Type: application/json

Body: { "model": "...", "prompt": "..." }
Response: { "total_tokens": N }
```

### Список моделей

```
GET {baseUrl}/v1/models
Authorization: Bearer {apiKey}

Response: { "data": [{ "id": "model-name", ... }] }
```

Модель выбирается пользователем из списка доступных моделей, полученных через API.

## Raycast Specifics

- Получение выделенного текста: `getSelectedText()` из `@raycast/api`
- HUD-команды используют `mode: "no-view"` + `showHUD()` / `showToast()`
- Detail-команды используют `mode: "view"` + компонент `<Detail>`
- Extension preferences определяются в `package.json` → `preferences[]` (apiUrl, apiKey, selectedModel)
- Используем `@raycast/utils` (хуки `useFetch`, `usePromise`) для работы с API

## Key Dependencies

- `@raycast/api` — core Raycast API
- `@raycast/utils` — React hooks для async операций и fetch
- TypeScript strict mode
