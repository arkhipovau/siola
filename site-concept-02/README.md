# Siola · Concept 02

Самостоятельное приложение Next.js. Визуальный источник — `../vercel-site-copy/concept-02.html`. Шрифты, SVG, фотографии и текстуры входят в приложение. Для сборки достаточно папки `site-concept-02/`.

## Запуск и публикация

Из этой папки запусти `npm ci`, затем `npm run dev -- --port 3001`. Превью доступно по адресу [127.0.0.1:3001/concept-02](http://127.0.0.1:3001/concept-02). Главная `/` показывает ту же страницу. Команда production-сборки — `npm run build`.

Для отдельного проекта Vercel укажи **Root Directory** `site-concept-02` в том же GitHub-репозитории. Все будущие маршруты этого направления добавляй в `src/app/`. Сейчас в приложении есть главная Concept 02. Ссылки на отдельные страницы, например Contact и Terms, сохраняют исходные адреса и требуют подключения перед публичным запуском. Для публичной индексации проверь настройку `robots` в `src/app/layout.jsx`.

## Где править

| Что | Где |
| --- | --- |
| Порядок секций | `src/concept-02/Concept02.jsx` |
| Геро, Early Payment, шаги, Safeguards, FAQ | `src/concept-02/sections/` |
| Карточки Early Payment | `src/concept-02/components/highlights/` |
| Общие элементы и вкладки | `src/concept-02/components/` |
| Раскрытие меню, переход к нижней навигации и анимация при прокрутке | `src/concept-02/interactions/` |
| Шрифты, палитра, размеры и интервалы | [DESIGN.md](DESIGN.md), [DESIGN-MEASUREMENTS.md](DESIGN-MEASUREMENTS.md) |
| Стили и ресурсы | `public/concept-02/` |

Для новой секции создай отдельный компонент в `sections/` и добавь его в `Concept02.jsx`. Существующий эффект появления подключается через `data-reveal`. Стили `concept-02.css` и `concept-tokens.css` сохраняют оформление концепта поверх локального CSS из архива.
