# Architecture

## Tech stack

- **Framework**: Next.js **16** App Router (`src/app/`). Turbopack default.
- **UI**: React **19**, TypeScript **7** (`pnpm tsc:ci`).
- **Runtime**: Node **26** and pnpm **12** from [`.tool-versions`](../../.tool-versions).
- **Styling**: CSS modules + [globals.css](../../src/styles/globals.css) and [variables.css](../../src/styles/variables.css).
- **Fonts**: `next/font/google` in [src/app/fonts.ts](../../src/app/fonts.ts).
- **Content**: Static copy in TypeScript/markdown under `src/components/` (no CMS).
- **Third parties**: Zola registry embed, Swiper gallery, Vercel Analytics / Speed Insights.
- **Tooling**: pnpm, Biome, Stylelint, Jest, Knip.

## Directory map

### `src/app/`

- **`layout.tsx`** — Metadata, fonts, global CSS, Analytics.
- **`page.tsx`** — Client home: Hero, Our Story, Gallery, Details, Registry, Footer.
- **`fonts.ts`** — Belanosima + Source Sans 3.

### `src/components/`

One folder per feature (`Hero/`, `Details/`, …) with `*.component.tsx` and `*.module.css`.

### `src/hooks/`

- `useCountdown.ts` — wedding countdown string for [Countdown](../../src/components/Countdown/Countdown.component.tsx).

### `src/styles/`

Design tokens (`variables.css`), reset/globals (`globals.css`), breakpoint strings for `useMediaQuery` in [theme.ts](../../src/styles/theme.ts).

### `public/`

Hero images (`public/hero/`), gallery (`public/gallery/`), icons, favicon.

### `scripts/`

- [make_sitemap.js](../../scripts/make_sitemap.js) — run via `make sitemap` after `next build`.

## Request flow

Single static home page: RSC root layout wraps a client `page.tsx` that composes section components. `/rsvp` redirects to Zola via [next.config.ts](../../next.config.ts).

## Config

- [next.config.ts](../../next.config.ts) — CSP (includes `widget.zola.com`), cache headers, images, `/rsvp` redirect.
- [.cursor/hooks.json](../../.cursor/hooks.json) — Cursor agent guardrails (handbook-first, CSS rules, lint on stop).

See [platform.md](platform.md) and [integrations.md](integrations.md).