# [vintlgvard.com](https://vintlgvard.com/)

[![Vitaliy Smirnov, Fullstack product engineer. The pink Trace ribbon on desktop and mobile.](docs/images/trace.webp)](https://vintlgvard.com/)

I’m Vitaliy Smirnov. I write Go and TypeScript. This is the fourth version of my portfolio.

The [ribbon on the homepage](app/%28main%29/trace.tsx) is a stack of 210 rounded rectangles in an SVG mask. Turn the slice count down to 12 under **Tune wave** and you can see how they fit together.

## Projects

[LugoTUI](https://github.com/VintlGvard/LugoTUI) is a Go library for terminal UIs. You can edit the layout in Lua while the app is running. The tricky bit is what happens when you make a typo halfway through an edit.

In the [flight log demo](https://vintlgvard.com/#work-01), I added a button that changes `log` to `lg`. There’s no widget by that name, so the last working layout stays on screen. You can carry on typing without clicking back into the field.

The portfolio demo is a [React simulation](app/%28main%29/examples.tsx). The [ASCII animation](app/%28main%29/signal.tsx) beside the log runs on a canvas. To try the Go library itself, open [Orbit](https://vintlgvard.github.io/LugoTUI/#orbit) in your browser.

![The LugoTUI flight log on desktop and the BreweryX recipe editor on mobile.](docs/images/projects.webp)

[BreweryX Recipe Generator](https://github.com/VintlGvard/breweryx-recipe-gen) writes recipes for the BreweryX Minecraft plugin. The [YAML preview](https://vintlgvard.com/#work-02) shows how the recipe ID and brewing time map to the config file. In the [full editor](https://breweryx.vintlgvard.com/en) you can also pick ingredients and export the recipe.

[Steam PricePerHour](https://github.com/VintlGvard/Steam_PricePerHour) shows what an hour of play costs right on the Steam store page. There’s a [calculator](https://vintlgvard.com/#work-03) on the site and an extension for [Chrome](https://chromewebstore.google.com/detail/steam-priceperhour/pkpenhdpcdkmhelhlbbdddedipkmngco) and [Firefox](https://addons.mozilla.org/en-US/firefox/addon/steam-priceperhour/).

## Run locally

The site uses Next.js, React, TypeScript and Tailwind CSS. Tested with Node.js 24 and npm 11.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You’ll need an internet connection the first time Next.js downloads the fonts.

<details>
<summary>Build and test</summary>

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:seo
```

Run the SEO tests after the build because they read the generated HTML. `npm start` serves the production build.

</details>

---

[Previous version](https://github.com/VintlGvard/portfolio-v3/tree/archive/v3) · [me@vintlgvard.com](mailto:me@vintlgvard.com) · [Telegram](https://t.me/VintlGvard)
