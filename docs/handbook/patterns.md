# Patterns

## App Router

- **Root layout** ([layout.tsx](../../src/app/layout.tsx)) is a Server Component: `metadata`, Belanosima + Source Sans 3, global CSS.
- **Root lander** ([page.tsx](../../src/app/page.tsx)) is a **Server Component** with page-level `metadata`. It applies **SN Pro** via `snPro.variable` / `snPro.className` and **Mrs Saint Delafield** on the headline `&`. Client island: [HomeFooter.client.tsx](../../src/app/HomeFooter.client.tsx) (`useEffect` + `setInterval` for married duration).
- **Wedding weekend** ([wedding/page.tsx](../../src/app/wedding/page.tsx)) is a **Client Component** (`"use client"`) because Hero/Gallery use hooks, Swiper, and intersection observer.

## Metadata

- Site defaults in root `layout.tsx`.
- Route-specific titles (e.g. home) via `export const metadata` on [page.tsx](../../src/app/page.tsx) or [wedding/layout.tsx](../../src/app/wedding/layout.tsx)—not manual `<title>` in `<head>`.

## Styling

- **Root lander**: Centered single column — names, links, flat sage field in [page.module.css](../../src/app/page.module.css). Not the wedding `--colors-*` tokens.
- **Wedding sections**: Shared layout in [Layout.module.css](../../src/components/Layout/Layout.module.css); typography in [Typography.component.tsx](../../src/components/Typography/Typography.component.tsx).

## Redirects

External RSVP: `redirects()` in [next.config.ts](../../next.config.ts) for `/rsvp` → Zola (prefer config over middleware for this site).

## Third-party scripts

Zola registry loads via `next/script` in Registry. Keep script id stable; do not duplicate widget loaders.