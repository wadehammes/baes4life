# Architecture

## Tech stack

- **Framework**: Next.js **16** App Router (`src/app/`). Turbopack default.
- **UI**: React **19**, TypeScript **7** (`pnpm tsc:ci`).
- **Runtime**: Node **26** and pnpm **12** from [`.tool-versions`](../../.tool-versions).
- **Styling**: CSS modules + [globals.css](../../src/styles/globals.css) and [variables.css](../../src/styles/variables.css).
- **Fonts**: `next/font/google` in [src/app/fonts.ts](../../src/app/fonts.ts) — Belanosima + Source Sans 3 (layout); **SN Pro** on the root lander; wedding sections use Belanosima + Source Sans 3 from the root layout.
- **Content**: Static copy in TypeScript/markdown under `src/components/` (no CMS).
- **Third parties**: Zola registry embed, Swiper gallery, Vercel Analytics / Speed Insights.
- **Tooling**: pnpm, Biome, Stylelint, Jest, Knip.

## Directory map

### `src/app/`

- **`layout.tsx`** — Site metadata, global fonts/CSS, Analytics.
- **`page.tsx`** — **Root lander** (Server Component): names + links to email, `/wedding`, and photos; styles in [page.module.css](../../src/app/page.module.css).
- **`HomeFooter.client.tsx`** — Client footer: live “happily married” duration from [`weddingDate.ts`](../../src/lib/weddingDate.ts).
- **`wedding/page.tsx`** — Full **wedding weekend** page (client): Hero, Our Story, Gallery, Details, Registry, Footer.
- **`fonts.ts`** — Google font exports.

### `src/components/`

One folder per feature (`Hero/`, `Details/`, …) with `*.component.tsx` and `*.module.css`.

### `src/hooks/`

- `useCountdown.ts` — wedding countdown string for [Countdown](../../src/components/Countdown/Countdown.component.tsx).

### `src/lib/`

- `weddingDate.ts` — wedding anchor date, duration helpers for home footer.

### `src/styles/`

Design tokens (`variables.css`), reset/globals (`globals.css`), breakpoint strings for [theme.ts](../../src/styles/theme.ts).

### `public/`

Hero images (`public/hero/`), gallery (`public/gallery/`), icons (including monstera SVGs), favicon.

### `scripts/`

- [make_sitemap.js](../../scripts/make_sitemap.js) — run via `make sitemap` after `next build`.

## Request flow

- **`/`** — RSC [page.tsx](../../src/app/page.tsx) composes static markup + [HomeFooter.client.tsx](../../src/app/HomeFooter.client.tsx) for the ticking duration.
- **`/wedding`** — Client page composes section components.
- **`/rsvp`** — Redirects to Zola via [next.config.ts](../../next.config.ts).

## Config

- [next.config.ts](../../next.config.ts) — CSP (includes `widget.zola.com`), cache headers, images, `/rsvp` redirect.
- [.cursor/hooks.json](../../.cursor/hooks.json) — Cursor agent guardrails (handbook-first, CSS rules, lint on stop).

See [platform.md](platform.md) and [integrations.md](integrations.md).