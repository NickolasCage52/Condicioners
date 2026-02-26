# Деплой на GitHub Pages

## 1. Настройка формы заявок

GitHub Pages — статический хостинг, API `/api/lead` там недоступен. Нужен внешний сервис:

1. Зарегистрируйтесь на [Formspree](https://formspree.io) (бесплатно)
2. Создайте форму, получите URL вида `https://formspree.io/f/xxxxx`
3. В репозитории: Settings → Secrets and variables → Actions → New repository secret
4. Имя: `LEAD_WEBHOOK_URL`, Значение: ваш URL Formspree

## 2. Включение GitHub Pages

1. Settings → Pages
2. Source: **GitHub Actions**

## 3. Команды для выгрузки

```bash
# Перейти в папку проекта
cd "c:\Users\nikit\OneDrive\Рабочий стол\WorkPage\AI-запуск_обучение_инфопродукт\Кейсы\9 - Сайт для кондиционеров\Site_condicioners"

# Инициализировать git (если ещё не сделано)
git init

# Добавить удалённый репозиторий
git remote add origin https://github.com/NickolasCage52/Condicioners.git

# Добавить все файлы
git add .

# Коммит
git commit -m "Initial commit: ТермоРай - сайт кондиционеров"

# Отправить на GitHub (ветка main)
git branch -M main
git push -u origin main
```

Если репозиторий уже есть и в нём есть файлы:

```bash
git remote add origin https://github.com/NickolasCage52/Condicioners.git
git branch -M main
git push -u origin main
```

## 4. Результат

После успешного workflow сайт будет доступен по адресу:
**https://NickolasCage52.github.io/Condicioners/**

## 5. Альтернатива: Vercel (с Telegram)

Если нужны заявки в Telegram, деплойте на [Vercel](https://vercel.com) — там работает `/api/lead`:
```bash
npx vercel
```
