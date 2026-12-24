# Alex Rivera

A one-page portfolio for Alex Rivera, an invented software engineer in Lisbon, built as a front-end demo for [Youssef Abotaleb's portfolio](https://youssefabotaleb20.github.io/Portfolio/). The whole site grows out of one Portuguese tile: the hero is a wall of them, turned by a line of code, with the name set in tiles.

It's a portfolio project. Alex, the companies and the numbers are made up, and the site says so in a notice on the first visit and in the footer.

**Live demo:** https://youssefabotaleb20.github.io/alex-portfolio/

![The hero: ALEX RIVERA set in blue tiles beside a patterned wall](public/og.png)

## Stack

React 19, Vite 6, Tailwind CSS 4 (our own colour tokens), Framer Motion, Canvas 2D and hand-drawn SVG. The font is Familjen Grotesk, served with the site.

## Features

- Tile wall hero that lays itself on load. Click it, or use "Change the pattern", and every tile turns to a new rule, which is shown as code
- Five projects, each with its own animated drawing. On wide screens the drawing stays in place and turns over tile by tile as you scroll; on phones each project has its own
- A circuit you can open and close in Circuit Lab
- Lisbon painted on tiles, with a tram that follows your scroll
- Tools as tiles that turn over to show which projects used them
- Work history with one square per year, and highlights that open and close
- Mock contact form that checks its fields and sends nothing
- Works with a keyboard, and all motion stops with the system's reduced-motion setting

## Run locally

```bash
npm ci
npm run dev        # http://localhost:5173/alex-portfolio/
npm run build      # production build in dist/
npm run preview    # serve the build
```

## Environment variables

None.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`. Vite's `base` is `/alex-portfolio/`, to match the Pages path.

## More

How it's put together, and why: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
