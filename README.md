# Apolonia — Frutería y Verdulería

Landing page whose single conversion is a WhatsApp chat: every CTA opens
`wa.me/5492235833114` with a pre-filled message. The number and messages
live in `src/lib/whatsapp.ts` (single source of truth).

Stack: Astro 7 (static) · React 19 (cart islands) · Tailwind CSS 4 · Zustand.

## Develop

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

Requires Node >= 22.12.

## Deploy (Vercel)

This repo is Vercel-ready (`vercel.json` pins the Astro framework preset,
`npm ci` install, `npm run build`, output `dist/`). Either import the repo
in the Vercel dashboard, or from this directory:

```bash
npx vercel link   # once, creates/links the project
npx vercel --prod # production deploy
```

No environment variables are required. The canonical site URL lives in
`astro.config.mjs` (`site: https://apolonia-mdp.vercel.app`).
