# ТермоРай — сайт продажи кондиционеров

Продающий сайт для компании ТермоРай (ИП, Новороссийск). Кондиционеры Daikin, Gree, Ballu. Продажа и установка под ключ.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## Настройка

Скопируйте `.env.local.example` в `.env.local` и заполните:

- `TELEGRAM_BOT_TOKEN` — токен бота для приёма заявок
- `TELEGRAM_CHAT_ID` — ID чата для уведомлений
- `NEXT_PUBLIC_YANDEX_METRIKA_ID` — Яндекс.Метрика
- `NEXT_PUBLIC_CALLTRACKING_SCRIPT_URL` — скрипт коллтрекинга (опционально)

## Структура

- `/` — главная
- `/catalog` — каталог
- `/services/installation` — установка
- `/services/maintenance` — обслуживание
- `/new-buildings` — новостройки
- `/business` — для бизнеса
- `/cases` — кейсы
- `/about` — о компании
- `/contacts` — контакты
- `/privacy` — политика конфиденциальности

## Квиз

6 шагов подбора кондиционера с ветвлением по бюджету и площади. Диапазоны цен зашиты в логику. После прохождения — форма заявки с отправкой в Telegram.

## Стек

Next.js 14, TypeScript, Tailwind CSS, React Hook Form, Zod
