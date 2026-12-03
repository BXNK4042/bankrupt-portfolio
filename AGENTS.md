# Agent instructions

Single-page portfolio. Personal content is in `src/data/parinthon.json`.

## Stack

- Vite, React, TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite` (`src/index.css`; no `tailwind.config`)
- shadcn/ui, configured in `components.json` (style `new-york`, base color `neutral`, CSS variables, `lucide` icons)
- Path alias `@` → `src` (`@/components/ui`, `@/lib/utils`)

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build
npm run preview   # preview the production build
npm run lint      # oxlint
```

## UI

shadcn/ui is the default for UI. Do not hand-roll UI, and do not import Radix primitives directly.

1. Check `src/components/ui` first and reuse what is already there: `badge`, `button`, `card`, `dock`, `flickering-grid`, `icon-cloud`, `separator`, `sheet`, `terminal`, `tooltip`.
2. If a needed component is missing, add it with the shadcn CLI so it follows `components.json` and the existing aliases (`@/components/ui`, `cn` from `@/lib/utils`):

   ```bash
   npx shadcn@latest add <component>
   ```

   Import the result from `@/components/ui/<component>`. Merge classes with `cn` from `@/lib/utils`.
3. Build custom UI only when shadcn has no fitting component, and compose it from shadcn pieces.

`components.json` also registers the `@magicui` registry. Prefer a shadcn component when one fits. Reuse Magic UI components already in `src/components/ui`; do not rewrite them.
