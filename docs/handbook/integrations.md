# Integrations

## Vercel

- **[@vercel/analytics](https://vercel.com/docs/analytics)** and **[@vercel/speed-insights](https://vercel.com/docs/speed-insights)** in [src/app/layout.tsx](../../src/app/layout.tsx).

## Zola

- Registry widget script and embed markup in [Registry.component.tsx](../../src/components/Registry/Registry.component.tsx).
- RSVP links point at `https://www.zola.com/wedding/jenandwade/rsvp`.
- CSP in [next.config.ts](../../next.config.ts) must allow `widget.zola.com` for scripts and frames.

No Google Analytics or CMS webhooks in this repo today.