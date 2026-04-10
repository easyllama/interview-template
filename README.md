# Compliance Dashboard — Interview Exercise

## Setup

Requires **Node.js 18+**.

```bash
npm run setup
```

Then start the dev server:

```bash
npm run dev
```

Open the URL shown in your terminal (usually http://localhost:5173).

## Stack

- **React 19** — UI framework
- **Vite 6** — dev server and bundler
- **TypeScript** — type checking (`tsconfig.json`)
- **Tailwind CSS v4** — utility-first styling (configured via `@tailwindcss/vite`)
- **shadcn/ui** — pre-built accessible components in `src/components/ui/`

### Adding shadcn components

Browse available components at [ui.shadcn.com](https://ui.shadcn.com). Add any you need:

```bash
npx shadcn@latest add select dropdown-menu
```

Components are installed as source files in `src/components/ui/` — you own them and can modify freely.

### Path aliases

The `@` alias maps to `src/`, so you can import anywhere with:

```ts
import { Button } from "@/components/ui/button";
```

## What's included

- A starter `App.tsx` with a top navbar and content area
- Sample data in `src/data.json` (already imported in `App.tsx`)
- Pre-installed shadcn components: `button`, `card`, `table`, `badge`

## Where to work

Start in `src/App.tsx`. The sample data is already imported and available. Build from there.
