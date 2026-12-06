# Platform

## Branching and GitHub rulesets

- **Trunk:** `staging` (default branch). Work lands via PR; no direct pushes.
- **Production:** `main` is updated by the [release workflow](../../.github/workflows/release.yml) (`v*` tag → push to `main`).
- **Rulesets** (not legacy branch protection): JSON under [`.github/rulesets/`](../../.github/rulesets/). Staging requires the **Lint/Test** CI job on PRs with **0** required reviewers; repo **admins** and the maintainer user on the bypass list can merge or bypass. `main` blocks direct `update` except via bypass (release PAT / admin).

Re-apply after editing ruleset JSON: see [`.github/rulesets/README.md`](../../.github/rulesets/README.md).

## Continuous integration

GitHub Actions [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) on PRs to `staging`:

1. `pnpm install`
2. `pnpm tsc:ci`
3. `pnpm lint:ci` (Biome)
4. `pnpm lint:css` (Stylelint)
5. `pnpm test:ci` (Jest)
6. `pnpm knip:ci`

Local equivalent: `pnpm lint:all`.

## Scripts (selected)

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Next dev on port **9999** |
| `pnpm build` | `next build && make sitemap` |
| `pnpm lint:all` | Biome + Stylelint + tsc + Knip |
| `pnpm handbook:check` | Code vs handbook drift vs `origin/staging` |
| `pnpm scaffold <Name>` | New component folder (see [components.md](components.md)) |

## Commits

Use **`scripts/git-commit.sh`** so [`.githooks/commit-msg`](../../.githooks/commit-msg) runs. **No `Co-authored-by:`** trailers (also blocked by Cursor `beforeShellExecution` hook).

## `next.config.ts`

- Security headers and CSP ([integrations.md](integrations.md) for Zola).
- Image formats WebP/AVIF.
- `/rsvp` redirect to Zola.

## Cursor agent tooling

- **[`.cursor/hooks.json`](../../.cursor/hooks.json)** — handbook reminders, CSS guardrails, Biome format on edit/stop, `lint:all` on stop when `src/` changed.
- **`docs/handbook/`** — source of truth; [handbook-sync-check.sh](../../scripts/handbook-sync-check.sh) fails CI-style checks when code changes without handbook updates.

## Environment

`ENVIRONMENT` is exposed via `next.config.ts` `env` when set in Vercel/hosting. Most site content is static; no Contentful/Prismic env vars.