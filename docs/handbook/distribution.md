# Distribution

## Sitemap

After production build, **`make sitemap`** runs [scripts/make_sitemap.js](../../scripts/make_sitemap.js) (wired in `pnpm build`).

Output is written under `public/` (see script for filenames). Generated sitemap fragments may be gitignored; do not hand-edit generated XML.

## Deploy

Vercel (or compatible Next host): build command `pnpm build`, Node version from `.tool-versions`.