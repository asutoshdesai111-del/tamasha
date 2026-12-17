# Tamasha — Stream Beyond the Ordinary
LIVE DEMO LINK:-https://tamasha-streaming.vercel.app/

A streaming-service landing page built with plain HTML, CSS, and
JavaScript — no framework, no bundler, no build step.

![Tamasha landing page screenshot](screenshot.png)

## Project structure

```
index.html      Markup for every section (navbar, hero, features, showcase, pricing, FAQ, CTA, footer)
css/style.css   All styles
js/script.js    Navbar scroll/mobile menu, FAQ accordion, email form feedback, footer year
favicon.svg     Site icon
```

## Getting started

Just open `index.html` in a browser — that's it, nothing to install or
build.

If you'd rather serve it over HTTP (for a live-reload-style workflow or to
test relative paths exactly as they'd behave on a host), you can use any
static file server, for example:

```bash
npm run start
```

which runs `npx serve .` and prints a local URL to open.

## Linting

```bash
npm run lint
```

Runs [oxlint](https://oxc.rs/docs/guide/usage/linter) over `js/script.js`.

---

Made by ASUTOSH DESAI
