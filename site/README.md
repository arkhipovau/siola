# Siola · Concept 01

Самостоятельное Next.js-приложение для первого направления. Визуальный и текстовый источник — `../vercel-site-copy/concept-01.html`. В приложении локальные шрифты, фотографии и иллюстрации. Сборка использует только файлы внутри `site/`.

## Как посмотреть

Из папки `site` выполни `npm ci`, затем `npm run dev`. Главная откроется на [localhost:3000](http://localhost:3000/). Она же доступна по адресу [/concept-01](http://localhost:3000/concept-01). Проверка сборки — `npm run build`.

## Где править

| Что | Файл или папка |
| --- | --- |
| Порядок секций | `src/concepts/concept-01/Concept01.jsx` |
| Тексты и разметка секций | `src/concepts/concept-01/sections/` |
| Хедер, мобильное меню, футер и превью счёта | `src/concepts/concept-01/components/` |
| Переключение шагов, карусели, меню и анимация манифеста | `src/concepts/concept-01/interactions/` |
| Точные размеры, отступы и брейкпоинты | [DESIGN-MEASUREMENTS.md](DESIGN-MEASUREMENTS.md) |
| Палитра и роли типографики | `public/concept-01/css/concept-tokens.css`, `DESIGN.md` |
| Текстовые ссылки, CTA и интервалы | `components/ActionLink.jsx` и блок Links and grouped calls to action в `concept-01.css` |
| Стили отдельных блоков | `public/concept-01/css/concept-01.css` и `concept-timeline.css` |
| Шрифты, фото и знаки | `public/concept-01/fonts/`, `public/concept-01/assets/` |

Новый блок добавляй отдельным JSX-компонентом в `sections/`, затем подключай его в `Concept01.jsx`. Для кнопок и текстовых CTA используй `ActionLink`, а для нескольких действий — `action-group`. Для существующего эффекта появления на прокрутке используй `data-reveal="true"` и при необходимости индекс `--i`. У сворачиваемого FAQ текст лежит в списке в начале `Faq.jsx`. `foundation.css` содержит скомпилированные стили исходного дизайна. Правки темы и секций делай в читаемых стилях поверх него. Плавная прокрутка использует Lenis 1.3.27 с настройками исходника. Она подключается локально.

## Независимая публикация

Подключи GitHub-репозиторий в Vercel и выбери `site` как **Root Directory**. Приложение соберётся вместе со всеми маршрутами из этой папки. Для Concept 02 используй отдельную папку приложения и отдельный проект Vercel. [Документация Vercel](https://vercel.com/docs/monorepos)

Сейчас перенесена страница Concept 01. Ссылки на самостоятельные страницы контактов, продуктов, аудиторий и юридических документов используют маршруты исходника. Эти страницы нужно подключить перед полноценным запуском. Для публичного запуска также пересмотри `noindex` в `src/app/layout.jsx`.

## Комментарии на Cloudflare Workers

Режим ревью открывается по ссылке `/?review=1`. Кнопки появляются возле секций после входа. На главной `/` и `/concept-01` используются общие ветки. Остальные страницы хранят свои обсуждения отдельно. У дизайнера и клиента разные коды с одинаковыми возможностями в обсуждении. Код вводится в форму, поэтому в ссылке для клиента достаточно параметра `review=1`.

Для первого запуска из папки `site`:

1. Выполни `npx wrangler d1 create siola-review` в аккаунте Cloudflare, где развёрнут сайт. Добавь полученный `database_id` в запись `SIOLA_REVIEW_DB` в `wrangler.jsonc`. При повторном деплое используй эту же базу.
2. Выполни `npx wrangler d1 migrations apply siola-review --remote`.
3. Сохрани в Cloudflare два разных длинных случайных кода как секреты Worker: `SIOLA_REVIEW_DESIGNER_CODE` и `SIOLA_REVIEW_CLIENT_CODE`. Для каждого можно сгенерировать значение командой `openssl rand -hex 24`. Передай клиенту его код отдельно от ссылки.
4. Собери и опубликуй Worker командами `npm run build:cloudflare` и `npx wrangler deploy`. Для подключённого GitHub-проекта укажи ветку с этими изменениями и сохрани `site` как рабочую директорию сборки.

Для локальной проверки сохрани тестовые коды в `.dev.vars`, затем выполни `npm run build:cloudflare`, `npx wrangler d1 migrations apply siola-review --local` и `npx wrangler dev --local`. Локальная D1 хранится в `.wrangler/state`.
