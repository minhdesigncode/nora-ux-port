# Minh Nguyen — portfolio (v4)

React + Vite. Black and white with one neon lime accent, Antonio + Inter (self-hosted via Fontsource).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Structure

- `src/pages/Home.jsx` — hero, "What I can help with", About, Selected work, freelance block
- `src/components/FlyingCard.jsx` — the portrait card that follows the scroll and flips to fun facts
- `src/components/Nav.jsx` — glass nav; collapses into an "Open to work" pill while scrolling down
- `src/pages/CaseStudy.jsx` — case study layout with a section navigator
- `src/content/projects.js` — homepage cards (the first one is pinned)
- `src/content/cases.json` — case study content, carried over from the previous portfolio as HTML for now
- `src/styles/tokens.css` — design tokens (mirror of the design system artifact)
- `public/assets` — images and videos

## Deploy

Built for Vercel (`vercel.json` has the SPA rewrite and the old `/medscore`, `/resume` redirects).
GA4 measurement ID is the same as the previous site (`G-SGX9G27JE1`); page views are sent on every route change,
plus `resume_click`, `email_click` and `case_study_complete`.

## Temporary

- Coco, DynaTax and Healthcare thumbnails are the old covers; new ones should be exported on a near-white background (16:10).
- Some Zalo and Pocketplus+ case images are still hotlinked from figweb.
