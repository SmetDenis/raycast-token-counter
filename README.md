# Token Counter

Raycast-расширение для подсчёта слов, символов и токенов в выделенном тексте. Токены считаются через LiteLLM proxy.

## Команды

- **Count Tokens** — подробная статистика в окне Raycast (слова, символы, строки, предложения, токены). Позволяет выбрать модель для подсчёта токенов.
- **Count Tokens (HUD)** — быстрый результат в виде HUD-уведомления без открытия окна.

## Требования

- [Raycast](https://raycast.com) 1.104+
- Доступ к LiteLLM proxy серверу

## Настройка

В настройках расширения (Raycast Preferences → Extensions → Token Counter):

- **LiteLLM API URL** — адрес LiteLLM proxy сервера
- **API Key** — токен авторизации

## Разработка

```bash
npm run dev        # Dev-режим с hot reload
npm run build      # Production-сборка
npm run lint       # Проверка code style
npm run fix-lint   # Автоисправление lint-ошибок
```

## Лицензия

MIT
