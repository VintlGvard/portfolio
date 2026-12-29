<div align="center">

# VintlGvard

**Vitaliy Smirnov · Fullstack product engineer**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-14-05F?logo=framer&logoColor=white)](https://motion.dev)

Portfolio v4 (Trace) lives at `/`. The previous homepage is preserved on `archive/v3` at `d1da05d`. The last build with all four prototypes is `0b25cd6`.

[Features](#-features) • [Quick Start](#-quick-start) • [Structure](#-project-structure) • [Projects](#-selected-projects) • [Links](#-links)

</div>

---

## 💡 Approach

**MVP-first + full-stack.** Start with a working solution, iterate on architecture, optimize, and ship to production. Built with TypeScript, Next.js, React, Tailwind CSS, Node.js, and Go — plus continuous R&D across new frameworks and tooling.

## ✨ Features

| | |
|---|---|
| **Trace** | An SVG ribbon with adjustable twist and slice count, pause controls and reduced motion support |
| **Project demos** | Simulate a LugoTUI layout change, edit a BreweryX YAML preview and calculate a game's cost per hour |
| **Signal** | Interactive ASCII shapes drawn on canvas in the LugoTUI example |
| 🌍 **Client i18n** | Instant `EN / RU` switcher persisted in `localStorage` (`EN` default) |
| 🔍 **SEO & Errors** | English Open Graph and X cards, `WebSite` and `ProfilePage` JSON-LD, `robots.txt`, `sitemap.xml`, custom 404/500 pages |

## 🚀 Quick Start

> **Prerequisites:** Node.js >= 20.9.0

```bash
git clone https://github.com/VintlGvard/portfolio-v3.git
cd portfolio-v3
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run dev        # start development server
npm run build      # production build
npm start          # start production server
npm run lint       # run ESLint
npm run typecheck  # run tsc --noEmit
npm test           # run node:test integrity checks
npm run test:seo   # check rendered metadata and sharing assets after npm run build
```

## 📂 Project Structure

```
portfolio-v3/
├── app/
│   ├── layout.tsx              # Root layout: fonts and icons
│   ├── tokens.css              # Design tokens (@theme static & :root)
│   ├── base.css                # Base CSS rules
│   ├── globals.css             # Theme utilities, grain, keyframes
│   ├── error.tsx / global-error.tsx
│   ├── not-found.tsx / global-not-found.tsx
│   └── (main)/
│       ├── page.tsx            # Homepage entry
│       ├── seo.ts              # Homepage metadata and structured data
│       ├── trace.tsx           # Ribbon, navigation, projects and bio
│       ├── examples.tsx, signal.tsx
│       ├── identity.tsx, links.tsx, works.ts
│       └── portfolio.css, trace.css, motion.css
├── components/                 # Shared error and not-found views
├── lib/
│   ├── i18n.tsx                # LanguageProvider + useLang (useSyncExternalStore)
│   ├── dictionaries/           # Typed EN/RU dictionaries
│   ├── projects.ts             # Project catalog (EN/RU)
│   └── tech-icons.ts           # Local SVG asset catalog
├── public/
│   ├── trace-en.png           # Social preview (1200x630)
│   ├── favicon.ico, fold.png, apple-touch-icon.png, robots.txt, sitemap.xml
│   └── icons/tech/             # 32 local tech SVG icons
├── tests/
│   └── integrity.test.mjs      # Dictionary parity, project schema, and SVG asset checks
└── next.config.ts              # strictMode, poweredByHeader: false, globalNotFound
```

## 🔗 Selected Projects

| Project | Description | Links & Stack |
|---|---|---|
| 🖥️ **LugoTUI** | Declarative Lua-driven Terminal UI engine for Go with live hot-reload, Flexbox layout, and AI agent IPC. | [GitHub](https://github.com/VintlGvard/LugoTUI) · [pkg.go.dev](https://pkg.go.dev/github.com/VintlGvard/LugoTUI/tui) · `Go · Lua · TUI · IPC` |
| 🍺 **BreweryX Recipe Generator** | Browser-based YAML recipe generator for BreweryX with live preview and config export. | [GitHub](https://github.com/VintlGvard/breweryx-recipe-gen) · `Next.js · TypeScript · Tailwind` |
| 🎮 **Steam PricePerHour** | Browser extension adding price-per-hour badges across Steam store pages, search, and bundles in all Steam currencies. | [GitHub](https://github.com/VintlGvard/Steam_PricePerHour) · [Chrome](https://chromewebstore.google.com/detail/steam-priceperhour/pkpenhdpcdkmhelhlbbdddedipkmngco) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/steam-priceperhour/) · `JS · WebExtensions` |

## 🔗 Links

| Resource | URL |
|---|---|
| **Website** | [vintlgvard.com](https://vintlgvard.com) |
| **Telegram** | [@VintlGvard](https://t.me/VintlGvard) |
| **GitHub** | [github.com/VintlGvard](https://github.com/VintlGvard) |
| **GitLab** | [gitlab.com/vintlgvard](https://gitlab.com/vintlgvard) |
| **Email** | me@vintlgvard.com |

---

<div align="center">

Made by [VintlGvard](https://github.com/VintlGvard)

</div>
