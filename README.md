<div align="center">

# VintlGvard

**Full-Stack разработчик — от идеи до деплоя.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-14-05F?logo=framer&logoColor=white)](https://motion.dev)

Личный сайт-портфолио на Next.js App Router с Brutalist / Swiss-дизайном, интерактивным облаком технологий и плавными анимациями.

[Features](#-features) • [Quick Start](#-quick-start) • [Project Structure](#-project-structure) • [Tech Stack](#tech-stack) • [Site Sections](#-site-sections) • [Selected Projects](#-selected-projects) • [Links](#-links)

</div>

---

## 💡 Why?

Этот сайт — не просто шаблон. Он демонстрирует мой подход к разработке: от архитектурных решений до визуальных деталей. Каждая секция — это осознанный выбор: монохромная палитра с акцентами, интерактивное облако технологий, кастомные анимации — всё работает на впечатление.

Мой подход — **MVP-first + full-stack**. Начинаю с минимально жизнеспособного решения, затем итерирую: добавляю архитектуру, оптимизирую, довожу до продакшена. Проекты — от prototypes до production-ready приложений. Стек — TypeScript, Next.js, React, Tailwind CSS, Node.js, Go. Интересуюсь R&D: экспериментирую с новыми фреймворками, паттернами и инструментами до того, как они станут мейнстримом.

Сайт постоянно развивается — новые проекты и кейсы будут добавляться по мере их завершения.

## ✨ Features

| | |
|---|---|
| 🎨 **Brutalist / Swiss UI** | Монохромная палитра с акцентными pink и olive, зернистая текстура, прямоугольные элементы |
| 🧊 **ASCII Sculpture** | Интерактивный 3D ASCII-рендерер в Hero (`TESSERACT`, `TORUS`, `WAVE`, `HELIX`) с реакцией на курсор |
| ☁️ **Icon Cloud** | Интерактивное 3D-облако технологий через `react-icon-cloud` с 32 локальными SVG-иконками и fallback-сеткой |
| 🖱 **Custom Cursor** | Кастомный курсор с анимацией следования (отключается на touch-устройствах и при `prefers-reduced-motion`) |
| 🎬 **Smooth Animations** | Motion-анимации (`motion/react`, `AnimatePresence`) + CSS keyframes (`scan`, `marquee`, `grain`, `float`, `drift`) |
| 📐 **Intersection Observer** | Навигация автоматически подсвечивает активную секцию при скролле, а 3D-облако загружается лениво |
| ⚡ **Streaming / Loading** | Анимированный скелетон загрузки (`loading.tsx`) с ASCII-спиннером |
| 🔍 **SEO** | Open Graph (`app/opengraph-image.tsx`), Twitter Card, JSON-LD `Person`, `lang="en"` по умолчанию (`EN/RU` на клиенте), `robots.txt` и `sitemap.xml` |
| 📱 **Responsive** | Адаптивная сетка, typography-скейлинг через `clamp()`/`vw`, mobile-first |

## 🚀 Quick Start

> **Prerequisites:** Node.js >= 20.9.0 (Next.js 16)

```bash
# clone
git clone https://github.com/VintlGvard/portfolio-v3.git
cd portfolio-v3

# install & run
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — главная страница с Hero-секцией.

### Available scripts

```bash
npm run dev        # start development server
npm run build      # production build
npm start          # start production server
npm run lint       # run ESLint
npm run typecheck  # run tsc --noEmit
npm test           # run node:test integrity checks
```

## 🌍 i18n (EN default / RU)

Client-side language switcher (`EN` default, persisted in `localStorage:portfolio-lang`):

- `lib/i18n.tsx` — `LanguageProvider` и `useLang()` на базе `useSyncExternalStore`
- `lib/dictionaries/` — EN/RU словари (`en.ts`, `ru.ts`, `types.ts`, `index.ts`)
- `components/LanguageSwitcher.tsx` — fixed `EN | RU` button (top-right)
- `lib/projects.ts` — project data with `{ en, ru }` descriptions
- All sections (`Hero`, `Skills`, `Projects`, `Info`, `Contact`, `Navbar`, `loading`, `error`, `not-found`) read strings from `useLang()`
- Root metadata / OG image are EN by default (`og:locale en_US`, alternate `ru_RU`)

## 📂 Project Structure

```
portfolio-v3/
├── app/
│   ├── layout.tsx              # root layout: Space Grotesk + JetBrains Mono, метаданные, JSON-LD
│   ├── opengraph-image.tsx     # генерация OG-изображения (1200x630)
│   ├── tokens.css              # дизайн-токены (@theme static и :root)
│   ├── base.css                # базовые CSS-правила
│   ├── globals.css             # дизайн-система: цвета, анимации, grain-текстура, утилиты
│   ├── error.tsx               # error boundary
│   ├── global-error.tsx        # глобальный error boundary
│   ├── not-found.tsx           # страница 404
│   ├── global-not-found.tsx    # глобальный not-found
│   └── (main)/
│       ├── layout.tsx          # layout маршрута (skip-link, LanguageSwitcher, Cursor, Navbar)
│       ├── page.tsx            # главная: Hero → AsciiTicker → Skills → Projects → Info → Contact
│       └── loading.tsx         # streaming loading skeleton
├── components/
│   ├── Hero.tsx                # Hero-секция: ротация слов и 3D ASCII-скульптура (EN/RU)
│   ├── Skills.tsx              # Icon Cloud (lazy) + fallback-сетка + категории стека (EN/RU)
│   ├── SkillFallbackGrid.tsx   # Статичная сетка навыков при reduced-motion / fallback
│   ├── TechCloud.tsx           # 3D-облако иконок (react-icon-cloud)
│   ├── TechCloudErrorBoundary.tsx
│   ├── Projects.tsx            # Список проектов из lib/projects.ts (EN/RU)
│   ├── Info.tsx                # Блок «Обо мне»: MVP-подход, adaptive, R&D (EN/RU)
│   ├── Contact.tsx             # Контакты: email (копирование), Telegram, GitHub, GitLab (EN/RU)
│   ├── Navbar.tsx              # Фиксированная нижняя навигация (IntersectionObserver, EN/RU)
│   ├── LanguageSwitcher.tsx    # Переключатель EN/RU (default EN, localStorage)
│   ├── NotFoundView.tsx        # UI страницы 404
│   └── ui/
│       ├── ArrowIcon.tsx       # SVG-стрелка для ссылок
│       ├── AsciiSculpture.tsx  # Интерактивный 3D ASCII-рендерер (Tesseract/Torus/Wave/Helix)
│       ├── AsciiTicker.tsx     # Бегущая строка-разделитель
│       ├── ClientCursorWrapper.tsx
│       ├── CustomCursor.tsx    # Кастомный курсор
│       ├── DividerVertical.tsx # Вертикальный разделитель
│       ├── ErrorCard.tsx       # Общая карточка для error/not-found
│       ├── GlobalErrorShell.tsx # Standalone-оболочка для global-error/global-not-found
│       ├── ScrambleText.tsx    # Эффект перебора символов при наведении/фокусе
│       ├── SectionContainer.tsx # Обёртка секции с id-якорем
│       └── SectionHeader.tsx   # Заголовок секции с индексом и лейблом
├── lib/
│   ├── i18n.tsx                # LanguageProvider + useLang
│   ├── dictionaries/           # Типизированные словари EN/RU
│   ├── projects.ts             # Данные проектов (LugoTUI, BreweryX, Steam PricePerHour, Next case)
│   ├── tech-icons.ts           # Список 32 локальных SVG-иконок для стека
│   └── time.ts                 # Часы Europe/Moscow (useMskTime)
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── icons/tech/             # 32 локальные SVG-иконки технологий
├── tests/
│   └── integrity.test.mjs      # Тесты паритета словарей, проектов и SVG-ассетов
├── eslint.config.mjs           # ESLint flat config
├── postcss.config.mjs          # PostCSS / Tailwind CSS 4
├── next.config.ts              # strict mode, poweredByHeader: false, experimental.globalNotFound
├── tsconfig.json
└── package.json
```

## Tech Stack

| Layer | Choice |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) — App Router, route groups `(main)`, streaming loading |
| **Language** | [TypeScript](https://www.typescriptlang.org) — strict mode |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) — `@theme inline`, кастомные CSS-переменные |
| **Animations** | [Motion 14](https://motion.dev) (`motion/react` — `motion`, `AnimatePresence`, `useReducedMotion`) + CSS keyframes (`scan`, `marquee`, `grain`, `float`, `drift`) |
| **Icons** | [react-icon-cloud](https://github.com/VintlGvard/react-icon-cloud) — 3D-облако из 32 локальных SVG-иконок (`public/icons/tech/`) |
| **Fonts** | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (sans) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (mono) через `next/font` |
| **Linting & Tests** | [ESLint](https://eslint.org) + [Prettier](https://prettier.io) + `node --test` |

## 📐 Site Sections

Сайт состоит из 5 секций, объединённых в одну страницу:

| # | Section | ID | Описание |
|---|---|---|---|
| 00 | **Hero** | `#hero` | Анимированный заголовок с ротацией слов (`EN`/`RU`) и интерактивная 3D ASCII-скульптура |
| 01 | **Skills** | `#skills` | 3D-облако технологий (и 2D fallback-сетка) + категории: Frontend, Backend, Data, DevOps |
| 02 | **Projects** | `#projects` | Список проектов из `lib/projects.ts` с hover-эффектами и ссылками |
| 03 | **Info** | `#info` | «Обо мне»: MVP-подход, adaptive, R&D, актуальные практики |
| 04 | **Contact** | `#contact` | Email (`me@vintlgvard.com`), [Telegram](https://t.me/VintlGvard), [GitHub](https://github.com/VintlGvard), [GitLab](https://gitlab.com/vintlgvard) |

## 🔗 Links

| Resource | URL |
|---|---|
| **Website** | [vintlgvard.com](https://vintlgvard.com) |
| **Telegram** | [@VintlGvard](https://t.me/VintlGvard) |
| **GitHub** | [github.com/VintlGvard](https://github.com/VintlGvard) |
| **GitLab** | [gitlab.com/vintlgvard](https://gitlab.com/vintlgvard) |
| **Email** | me@vintlgvard.com |

## 🔗 Selected Projects

| | |
|---|---|
| 🖥️ **LugoTUI** | Декларативный Terminal UI движок на Go с разметкой на Lua, мгновенным Live Hot-Reload, Flexbox и IPC для AI-агентов. |
| **Repo** | [github.com/VintlGvard/LugoTUI](https://github.com/VintlGvard/LugoTUI) |
| **Docs** | [pkg.go.dev/github.com/VintlGvard/LugoTUI/tui](https://pkg.go.dev/github.com/VintlGvard/LugoTUI/tui) |
| **Stack** | Go, Lua, Terminal UI, IPC |

| | |
|---|---|
| 🍺 **BreweryX Recipe Generator** | Генератор YAML-рецептов для BreweryX: форма, live preview и экспорт конфигурации прямо в браузере. |
| **Repo** | [github.com/VintlGvard/breweryx-recipe-gen](https://github.com/VintlGvard/breweryx-recipe-gen) |
| **Stack** | Next.js, TypeScript, Tailwind CSS |

| | |
|---|---|
| 🎮 **Steam PricePerHour** | Браузерное расширение: бейджи цены за час игры на страницах игр, в поиске, бандлах и на главной Steam. Поддержка всех официальных валют Steam. |
| **Repo** | [github.com/VintlGvard/Steam_PricePerHour](https://github.com/VintlGvard/Steam_PricePerHour) |
| **Store** | [Chrome Web Store](https://chromewebstore.google.com/detail/steam-priceperhour/pkpenhdpcdkmhelhlbbdddedipkmngco) · [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/steam-priceperhour/) |
| **Stack** | JavaScript, CSS, WebExtensions |

| | |
|---|---|
| 🔧 **Case 04** | Следующий кейс — сейчас в разработке. Следите за обновлениями на GitHub. |

> Список проектов будет пополняться по мере завершения новых продуктов.

---

<div align="center">

**If this project inspired you, consider giving it a ⭐**

Made with ❤️ by [VintlGvard](https://github.com/VintlGvard)

</div>
