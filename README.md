# VintlGvard · v4

[![Vitaliy Smirnov, Fullstack product engineer. The pink Trace ribbon on desktop and mobile.](docs/images/trace.webp)](https://vintlgvard.com/)

I’m Vitaliy Smirnov. I build web apps in TypeScript and developer tools in Go. Each project in this portfolio has a small demo you can try in your browser.

**[Visit the portfolio](https://vintlgvard.com/)** · [Email](mailto:me@vintlgvard.com) · [Telegram](https://t.me/VintlGvard)

## Try the projects

**[LugoTUI](https://vintlgvard.com/#work-01)** · [Source](https://github.com/VintlGvard/LugoTUI) · [Run Orbit in Go/WASM](https://vintlgvard.github.io/LugoTUI/#orbit)

Type in the flight log, switch layouts, then introduce a typo. Keep typing. The last valid layout stays on screen, and the field keeps its focus. The portfolio simulates this in React. Orbit runs the Go engine in your browser.

**[BreweryX Recipe Generator](https://vintlgvard.com/#work-02)** · [Source](https://github.com/VintlGvard/breweryx-recipe-gen) · [Open the editor](https://breweryx.vintlgvard.com/en)

Change the recipe ID or cooking time and watch the YAML update. The full editor lets you choose ingredients and export a recipe for the BreweryX Minecraft plugin.

**[Steam PricePerHour](https://vintlgvard.com/#work-03)** · [Source](https://github.com/VintlGvard/Steam_PricePerHour) · [Chrome](https://chromewebstore.google.com/detail/steam-priceperhour/pkpenhdpcdkmhelhlbbdddedipkmngco) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/steam-priceperhour/)

How much does a $30 game cost per hour? Move the playtime slider from 10 to 50 hours to see the rate drop from $3 to $0.60. The extension puts that figure next to the price on Steam.

![The LugoTUI layout simulation on desktop and a live BreweryX YAML preview on mobile.](docs/images/projects.webp)

## How it works

The site uses Next.js, React, TypeScript and Tailwind CSS. A few places to start reading the code:

- **[Trace](app/%28main%29/trace.tsx)** draws the ribbon from 210 rounded rectangles in an SVG mask. Open **Tune wave** to change the twist or reduce the slice count to 12 and see how the shape fits together.
- **[Signal](app/%28main%29/signal.tsx)** renders the ASCII shapes inside the flight log on a canvas. It stops drawing when the demo leaves the viewport or the tab is hidden, and respects reduced motion.
- **[Project demos](app/%28main%29/examples.tsx)** keep their state in the browser. The layout simulation moves the same input between positions so the draft survives each change.
- **[Language](lib/i18n.tsx)** starts in English. The EN / RU switch saves your preference locally. The [social preview](public/trace-en.png) and [search metadata](app/%28main%29/seo.ts) are in English.

## Run locally

Use Node.js 24 and npm. From the repository root:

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

The SEO tests read the built HTML and check indexing, social images and structured data. Run `npm start` to preview the build.

## Archive

[Portfolio v3](https://github.com/VintlGvard/portfolio-v3/tree/archive/v3) preserves the previous site and its setup instructions.
