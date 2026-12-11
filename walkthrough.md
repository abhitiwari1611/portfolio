# Portfolio — architecture notes

React 18 + Vite 5. Static content, prerendered to HTML at build time and hydrated on the client.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (client-rendered, no prerender) |
| `npm run build` | Client build → SSR build of `src/entry-server.jsx` → `scripts/prerender.js` injects the rendered markup into `dist/index.html` |
| `npm run preview` | Serve `dist/` locally |

## Layout

```
index.html                 Meta/OG/JSON-LD, inline no-flash theme script
public/                    Résumé PDF, portrait, favicon.svg, og.png
scripts/prerender.js       Build-time static render
src/
  data/content.js          ALL copy, links and figures — edit content here only
  main.jsx                 Fonts + global CSS; hydrateRoot (prod) / createRoot (dev)
  entry-server.jsx         renderToString entry used by the prerender step
  App.jsx                  Section order
  styles/tokens.css        Colour (dark/light), type scale, spacing, motion tokens
  styles/base.css          Reset, typography, layout grid, buttons/links, reveal, a11y
  hooks/                   useTheme, useReveal, useActiveSection, useLocalTime
  components/              One component + co-located CSS per section
    Section.jsx            Numbered section shell (sticky label column ≥1200px)
    Icon.jsx               Inline SVG icons (no icon CDN)
    projects/              ProjectCase + PipelineFigure
```

## Conventions

- **Content is data.** Components never hard-code facts; every metric in `content.js` carries the context it was measured in. Only add numbers you can back up.
- **Hydration-safe rendering.** Nothing in a component's first render may read `window`, `document`, `localStorage` or the current time. Read them in `useEffect` (see `useTheme`, `useLocalTime`).
- **Theme** is resolved before first paint by the inline script in `index.html` (`html[data-theme]`); CSS does the rest. Both themes meet WCAG AA.
- **Motion** is CSS-only and progressive: `.reveal` content is hidden only when `html.js` is present and reduced motion is not requested; a 4 s failsafe un-hides it if the bundle never runs.
- **Contact form** posts JSON to FormSubmit (`formsubmit.co/ajax/<email>`) with a `_honey` spam trap.
- **Links:** only link repositories that exist. The three analytics projects have no public repo, so none are linked.
