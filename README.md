# Hero Wars Guide

React + Vite site for herowarsguide.com. Deployed via Vercel.

## Dev
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy
Push to GitHub → Vercel auto-deploys on every push to main.

## Structure
```
src/
  components/
    layout/   — Navbar, Footer
    ui/       — Button, HeroCard, PostCard, TierBadge, etc.
  pages/      — HomePage, HeroesPage, GuidesPage, TierListPage, EventsPage
  data/       — heroes.js, posts.js, config.js
  hooks/      — useTheme.js
  styles/     — globals.css
```

## Adding content
- **Heroes:** edit `src/data/heroes.js`
- **Posts/Guides:** edit `src/data/posts.js`
- **Nav/Footer links:** edit `src/data/config.js`
# herowarsguide
