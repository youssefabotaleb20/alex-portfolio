# Alex Rivera architecture

A static one-page site. There is no backend and no request to any other server.

## Components

| Part | What it does |
| --- | --- |
| `src/App.jsx` | Section order: nav, hero, work, about, tools, experience, contact, footer, notice. `MotionConfig` makes Framer Motion follow the reduced-motion setting |
| `src/index.css` | Colour tokens (`@theme`), base type and the few shared classes (`wrap`, `btn`, `link`) |
| `src/data/alex.js` | Projects, tools and jobs. A tool's "used in" list is worked out from the projects |
| `src/art/motif.js` | The tile as SVG paths, and the rules that turn it. Shared by the canvas wall and the SVG version |
| `src/art/Motif.jsx` | The tile as an SVG component, and `TileBorder`, the strip made from `rosette.svg` (four tiles around a corner) |
| `src/art/letters.js` | The letters of the name as grids of whole, rounded and cut tiles |
| `src/art/scenes.js` | One canvas drawing per project, each a function of time in a 480 x 480 box |
| `src/art/Lisbon.jsx` | The painted city: houses generated from a fixed seed, the bridge, the river and the tram |
| `src/components/TileWall.jsx` | The hero canvas: lays the wall, turns the tiles and flips the letters. It only draws while something moves |
| `src/components/TilePanel.jsx` | Shows a project's scene on 8 x 8 tiles, and turns them over one by one to reach the next scene |
| `src/components/Work.jsx` | Pinned layout from 1024 px up, stacked layout below |
| `src/components/PortfolioNotice.jsx` | The portfolio-project notice: a native `<dialog>`, shown once per browser session (`sessionStorage`) |
| `src/components/` (others) | Nav, Hero, About, Tools, Experience, Contact and Footer |
| `src/lib/useCanvas.js` | Canvas loop that handles size and pixel density, and pauses off screen |
| `src/lib/useMedia.js` | Media query as a hook |
| `src/lib/palette.js` | JS copies of the colour tokens for the canvases, and the outside links |

## Data flow

Everything comes from `src/data/alex.js`, bundled with the app. In Work, scroll position becomes a number from 0 to 4: whole numbers show a project, anything between two of them is how far the tiles have turned over. The contact form is checked by the browser and then shows a thank-you; what you type is never sent or stored.

## Hosting

GitHub Pages through `.github/workflows/deploy.yml` on every push to `main`. Vite's `base` is `/alex-portfolio/`.

## Key decisions

- **One tile as the whole idea (2026-12-24).** The first version was a dark page with neon green, gradient text and stock photos, which could have been anyone's template. Alex was already "based in Lisbon", so the design now comes from the city's tiles. A tile that only makes a pattern when it's repeated also suits an engineer.
- **Drawings instead of stock photos.** The old portrait was a stock photo of a real person, and the project pictures had nothing to do with the projects. The drawings show what each project does, and nothing loads from Unsplash any more.
- **Canvas for the wall and the scenes, SVG for the rest.** Hundreds of tiles turning at once would be heavy as page elements. The city and the borders barely change, so SVG keeps them sharp and simple.
- **No preloader or custom cursor.** The preloader counted to 100 without loading anything, and the cursor replaced the one people know. The wall laying itself is the entrance now.
- **No skill percentages or moving rows of tools.** "React 95%" says nothing. Where a tool was used does.
- **Phones get their own Work layout.** A pinned panel needs room beside it, so phones get one drawing above each project.
- **Motion can be switched off.** With reduced motion the canvases draw a single frame and the project drawing changes without turning.
- **Fictional persona, real links (2026-11-12).** The old `hello@alexrivera.dev` address is gone because we don't own that domain. The footer links go to Youssef's portfolio, GitHub and LinkedIn, and say so.

## Links

- Live demo: https://youssefabotaleb20.github.io/alex-portfolio/
- Portfolio (the site this demo is shown on): https://youssefabotaleb20.github.io/Portfolio/
