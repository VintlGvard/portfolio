# VintlGvard · Trace

[![Vitaliy Smirnov, Fullstack product engineer. The pink Trace ribbon on desktop and mobile.](docs/images/trace.webp)](https://vintlgvard.com/)

I’m **Vitaliy Smirnov**, a fullstack product engineer. I build web apps in TypeScript and developer tools in Go.

**[vintlgvard.com](https://vintlgvard.com/)** · [Email](mailto:me@vintlgvard.com) · [Telegram](https://t.me/VintlGvard)

## Interactive projects

### LugoTUI

What happens if a terminal layout fails to reload while you’re typing? In the React simulation, type in the flight log, choose **Switch layout**, then **Introduce typo**. The last working layout stays on screen. You can keep typing right where you left off.

[Simulation](https://vintlgvard.com/#work-01) · [Orbit (Go/WASM)](https://vintlgvard.github.io/LugoTUI/#orbit) · [Source](https://github.com/VintlGvard/LugoTUI)

### BreweryX Recipe Generator

Change `pink_rye` to your own recipe ID and watch the YAML key update as you type. The full editor lets you pick ingredients and export a recipe for the BreweryX Minecraft plugin.

[YAML preview](https://vintlgvard.com/#work-02) · [Full editor](https://breweryx.vintlgvard.com/en) · [Source](https://github.com/VintlGvard/breweryx-recipe-gen)

### Steam PricePerHour

Play a \$30 game for ten hours and you pay \$3 an hour. Drag **Playtime** to 50 hours and the rate drops to \$0.60. The browser extension shows that figure next to the price on Steam.

[Calculator](https://vintlgvard.com/#work-03) · [Chrome](https://chromewebstore.google.com/detail/steam-priceperhour/pkpenhdpcdkmhelhlbbdddedipkmngco) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/steam-priceperhour/) · [Source](https://github.com/VintlGvard/Steam_PricePerHour)

![The LugoTUI layout simulation on desktop and a live BreweryX YAML preview on mobile.](docs/images/projects.webp)

## Inside Trace

I built the fourth version of my portfolio with Next.js, React, TypeScript and Tailwind CSS.

- **[SVG ribbon](app/%28main%29/trace.tsx)** — Open **Tune wave** and lower the slice count from 210 to 12. You’ll see the individual rounded rectangles that form the ribbon’s mask.
- **[ASCII animation](app/%28main%29/signal.tsx)** — The canvas beside the flight log pauses when it leaves the viewport or the tab is hidden. With reduced motion enabled, it draws a still frame.
- **[Input focus](app/%28main%29/examples.tsx)** — The layout simulation repositions the same input and returns focus to it after each reload attempt.
- **[Language](lib/i18n.tsx)** — The site opens in English and remembers your language choice locally. The [link preview](public/trace-en.png) and [search metadata](app/%28main%29/seo.ts) stay in English.

## Run locally

Tested with Node.js 24 and npm 11. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The first build needs network access to fetch Space Grotesk and JetBrains Mono.

### Verify a production build

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:seo
```

The SEO tests read the generated HTML to check indexing directives, social images and structured data. Use `npm start` to preview the production build.

## Archive

[Portfolio v3](https://github.com/VintlGvard/portfolio-v3/tree/archive/v3) preserves the previous site and its setup instructions.
