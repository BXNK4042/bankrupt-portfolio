# Parinthon Kongthong — Portfolio

Single-page portfolio built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui. All personal content is loaded from `src/data/parinthon.json`. Coding agents: follow [AGENTS.md](./AGENTS.md).

## Setup

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev       # local dev server
npm run build     # typecheck and production build
npm run preview   # preview the production build
npm run lint
```

## Deploy

The app is a static Vite build. On Vercel, import the repo and use the default Vite preset (`npm run build`, output `dist`). `vercel.json` already sets those values.
