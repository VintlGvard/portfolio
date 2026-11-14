<div align="center">

# VintlGvard

**Full-Stack Developer — from idea to deploy.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-14-05F?logo=framer&logoColor=white)](https://motion.dev)

Personal portfolio built with Next.js App Router, Brutalist / Swiss typography, an interactive 3D ASCII sculpture, and a local 3D icon cloud.

[Features](#-features) • [Quick Start](#-quick-start) • [Structure](#-project-structure) • [Projects](#-selected-projects) • [Links](#-links)

</div>

---

## 💡 Approach

**MVP-first + full-stack.** Start with a working solution, iterate on architecture, optimize, and ship to production. Built with TypeScript, Next.js, React, Tailwind CSS, Node.js, and Go — plus continuous R&D across new frameworks and tooling.

## ✨ Features

| | |
|---|---|
| 🎨 **Brutalist / Swiss UI** | Monochrome dark palette (`#0a0f0a`) with pink/olive accents, grain overlay, sharp borders |
| 🧊 **ASCII Sculpture** | Interactive 3D ASCII wireframe (`TESSERACT`, `TORUS`, `WAVE`, `HELIX`) reacting to pointer velocity |
| ☁️ **Icon Cloud** | Lazy-loaded 3D skill sphere via `react-icon-cloud` with 32 local SVGs and a 2D fallback grid |
| 🖱 **Custom Cursor** | Trailing pointer reticle (auto-disabled on coarse pointers and `prefers-reduced-motion`) |
| 🎬 **Motion & CSS** | `motion/react` transitions (`AnimatePresence`, `useReducedMotion`) + CSS keyframes (`scan`, `marquee`, `grain`) |
| 🌍 **Client i18n** | Instant `EN / RU` switcher persisted in `localStorage` (`EN` default) |
| 🔍 **SEO & Errors** | Dynamic OG image (`app/opengraph-image.tsx`), JSON-LD `Person`, `robots.txt`, `sitemap.xml`, custom 404/500 & loading states |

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
```

## 📂 Project Structure

```
portfolio-v3/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, JSON-LD
│   ├── opengraph-image.tsx     # Dynamic OG image (1200x630)
│   ├── tokens.css              # Design tokens (@theme static & :root)
│   ├── base.css                # Base CSS rules
│   ├── globals.css             # Theme utilities, grain, keyframes
│   ├── error.tsx / global-error.tsx
│   ├── not-found.tsx / global-not-found.tsx
│   └── (main)/
│       ├── layout.tsx          # Skip-link, LanguageSwitcher, CustomCursor, Navbar
│       ├── page.tsx            # Hero → AsciiTicker → Skills → Projects → Info → Contact
│       └── loading.tsx         # Streaming ASCII spinner skeleton
├── components/
│   ├── Hero.tsx, Skills.tsx, Projects.tsx, Info.tsx, Contact.tsx
│   ├── Navbar.tsx, LanguageSwitcher.tsx, NotFoundView.tsx
│   ├── TechCloud.tsx, TechCloudErrorBoundary.tsx, SkillFallbackGrid.tsx
│   └── ui/                     # AsciiSculpture, AsciiTicker, ScrambleText, CustomCursor, ErrorCard, GlobalErrorShell, etc.
├── lib/
│   ├── i18n.tsx                # LanguageProvider + useLang (useSyncExternalStore)
│   ├── dictionaries/           # Typed EN/RU dictionaries
│   ├── projects.ts             # Project catalog (EN/RU)
│   ├── tech-icons.ts           # 32 local SVG tech icon entries
│   └── time.ts                 # Shared Europe/Moscow clock hook
├── public/
│   ├── favicon.ico, robots.txt, sitemap.xml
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
| 🔧 **Next case** | Currently in development. | `TBD` |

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
