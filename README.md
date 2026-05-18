# Anime Squad Universe — நாங்க 5 பேரு

Cinematic anime-inspired squad tribute site with five mini-games and a secret boss battle.

## Run locally

**Windows:** double-click `install-and-run.bat`  
**Or manually:**

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Customize content

Edit [`src/data/squad.ts`](src/data/squad.ts) for member names, stats, avatars, and social links.  
Edit [`src/data/timeline.ts`](src/data/timeline.ts) for friendship timeline.  
Replace SVG avatars in `public/avatars/` with real photos.

## Easter eggs

- Konami code: ↑↑↓↓←→←→BA — secret dark anime mode
- Play all 5 arcade games to unlock the Final Battle

## Stack

React, Vite, TypeScript, Tailwind CSS, Framer Motion, GSAP, Phaser 3, Recharts, Zustand
