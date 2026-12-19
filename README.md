# The Royal Bakery: website

**Live demo: https://airshock72.github.io/the-royal-bakery/**

Demo website for The Royal Bakery (როიალ ბეიქერი), a bakery and patisserie on Kerchi Street 28, Gldani, Tbilisi.
Georgian at `/`, English at `/en`, full menu with prices at `/menu`.

React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText, DrawSVG, Flip), React Router 7 and lucide-react.

## Features

- Black-and-gold design taken from the bakery's own packaging, with dark (default) and light themes
- Subtle gold neon: the hero sign, one glowing word, card edges, the intro crown that draws itself in
- Scroll animations: 3D letter reveals, word-by-word text highlight, parallax, pinned horizontal gallery,
  velocity-driven marquee, Flip-animated menu filter, page-transition curtain
- The real menu: 55 items in 7 categories with prices in GEL and the bakery's own product photos
- Live "open now" status in Tbilisi time, hours table, map, Wolt and Glovo ordering
- Responsive from 320px up, keyboard accessible, respects reduced motion
- SEO: per-page HTML heads for both languages, hreflang, sitemap, robots.txt, Open Graph image,
  schema.org `Bakery` and full `Menu` with offers

## Commands

| Command | What it does |
| --- | --- |
| `npm install --legacy-peer-deps` | Installs dependencies |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run check-all` | ESLint and type check |
| `npm run build` | Production build in `dist/` |
| `npm run deploy` | Builds for https://airshock72.github.io/the-royal-bakery/ and publishes to the `gh-pages` branch |

## Structure

```
src/
├── App.tsx            # Renders the module routes for both languages
├── core/              # Shared components, i18n dictionaries, SEO, motion tokens, theme, helpers
├── data/              # bakery.ts (business facts), menu.ts (menu and prices), images.ts
├── hooks/             # useGsap, useScrollReveal, useLocale, useSeo, useOpenStatus, usePageTransition
├── layouts/           # PublicLayout
├── modules/           # home, menu, header, footer, notFound
│   └── <module>/      #   routes.ts, views/, hooks/
├── router/            # Collects every modules/**/routes.ts automatically
└── assets/styles/     # theme.css (design tokens), neon and component CSS
```

- **Text:** `core/i18n/ka.ts` and `en.ts`. TypeScript fails if a translation is missing.
- **Facts and menu:** `data/bakery.ts` and `data/menu.ts` only. Components never repeat them.
- **Animation:** `data-reveal`, `data-reveal-image`, `data-reveal-group`, `data-parallax`, `data-tilt` inside a page that
  uses `useScrollReveal`. Nothing animates when the visitor prefers reduced motion.

## Credits

Product photos belong to The Royal Bakery. Some atmosphere photos are from Unsplash (Unsplash license) and are marked as
stock on the site. This is a demo, not the bakery's official website.
