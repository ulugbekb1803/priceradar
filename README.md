# PriceRadar

PriceRadar — сервис поиска и сравнения цен. AI сканирует «рынок» магазинов и находит
пользователю лучшую цену. Проект на Next.js 14 (App Router) + React 18, без CSS-фреймворков
(чистые CSS-модули + `globals.css`), с mock-данными, готовыми к замене на реальный backend.

## Запуск

```bash
npm install
npm run dev
```

Открыть http://localhost:3000

## Структура проекта

```
app/
  layout.jsx            — корневой layout, шрифты, провайдеры, Header
  globals.css           — переменные темы, сброс стилей, общие утилиты
  page.jsx / .module.css        — главная страница
  catalog/               — каталог с фильтрами и сортировкой
  product/[id]/           — карточка товара, сравнение цен магазинов, история цены, AI-вердикт
  favorites/              — избранное (требует авторизации)
  compare/                — сравнение выбранных товаров
components/
  Header.jsx             — навигация, поиск, вход/профиль
  ProductCard.jsx         — карточка товара в сетках
  AuthModal.jsx           — модалка входа/регистрации (не отдельный экран!)
  RadarScan.jsx           — фирменная радар-анимация (сигнатурный элемент дизайна)
lib/
  data.js                 — mock-каталог товаров/магазинов/категорий (заменить на fetch к API)
  aiSearch.js              — разбор запросов на естественном языке («смартфон до 3 млн сум»)
  store.jsx                — React Context: авторизация, избранное, сравнение (localStorage)
```

## Подключение реального backend

Все обращения к данным изолированы в `lib/data.js`. Чтобы подключить настоящий API:

1. Замените функции `getAllProducts`, `getProductById`, `getCategories` на `fetch('/api/...')`
   или запросы к вашей БД (они уже асинхронные по сигнатуре использования — можно смело
   обернуть в `async/await`).
2. `lib/aiSearch.js` содержит чистый парсер намерения (категория/бюджет/бренд) — его результат
   можно передавать как query-параметры в реальный поисковый API/Elasticsearch.
3. `lib/store.jsx` — авторизация сейчас мок (localStorage). Замените `login/register` на вызовы
   `/api/auth/*`, а токен храните в httpOnly cookie через route handlers (`app/api/.../route.js`).
4. Изображения — сейчас генерируются как SVG-заглушки (`lib/data.js -> productImage`). При
   подключении CDN просто передавайте реальный `image: 'https://...'` и используйте `next/image`
   c `remotePatterns` в `next.config.js`.

## Технологии

- Next.js App Router, серверные и клиентские компоненты
- Recharts — график истории цены
- CSS Modules — изоляция стилей по страницам/компонентам
- localStorage — временное хранилище сессии/избранного/сравнения (mock)
