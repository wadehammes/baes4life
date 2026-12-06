# Patterns

## App Router

- **Root layout** is a Server Component: exports `metadata`, loads fonts and global CSS.
- **Home** is a Client Component (`"use client"` on [page.tsx](../../src/app/page.tsx)) because Hero/Gallery use hooks and Swiper.

## Metadata

Use `export const metadata` in `layout.tsx` (not manual `<title>` in `<head>`).

## Styling

- Section layout shared classes: [Layout.module.css](../../src/components/Layout/Layout.module.css).
- Typography primitives: [Typography.component.tsx](../../src/components/Typography/Typography.component.tsx).

## Redirects

External RSVP: `redirects()` in [next.config.ts](../../next.config.ts) for `/rsvp` → Zola (prefer config over middleware for this site).

## Third-party scripts

Zola registry loads via `next/script` in Registry. Keep script id stable; do not duplicate widget loaders.