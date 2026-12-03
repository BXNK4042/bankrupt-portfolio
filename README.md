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

## Card images

Project screenshots and award certificates are optional. Put the file in `public/` and set `image` on that entry in `src/data/parinthon.json` to its public path. `public/projects/storemate.png` is `"/projects/storemate.png"`. Leave `image` unset until the file is there. A card with `image` opens it in a viewer; a card without `image` stays as it is.

```json
{
  "name": "StoreMate POS",
  "image": "/projects/storemate.png"
}
```

## Deploy

The app is a static Vite build. On Vercel, import the repo and use the default Vite preset (`npm run build`, output `dist`). `vercel.json` already sets those values.
