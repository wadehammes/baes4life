# Baes4life handbook

Jen and Wade's wedding site ([jenandwade.com](https://www.jenandwade.com)): stack, conventions, and where code lives.

Skim this index before substantive work. **Keep docs in sync** when behavior or tooling changes.

**For agents:** **[llms.md](llms.md)** maps tasks → chapters. **Cursor** loads **[`.cursor/rules/baes4life-handbook.mdc`](../../.cursor/rules/baes4life-handbook.mdc)**.

## Reading order

1. **[architecture.md](architecture.md)** — stack, folders, static home page flow.
2. **[conventions.md](conventions.md)** — TypeScript, Biome, Stylelint, CSS modules, tests.
3. **[static-content.md](static-content.md)** — copy in `src/components/*/Details`, Our Story, Zola embed.
4. **[components.md](components.md)** — folder layout, `pnpm scaffold`, test IDs.
5. **[patterns.md](patterns.md)** — client sections, metadata, redirects, third-party scripts.
6. **[platform.md](platform.md)** — CI, `next.config`, env, commits.
7. **[integrations.md](integrations.md)** — Vercel Analytics, Zola registry/RSVP.
8. **[distribution.md](distribution.md)** — sitemap (`make sitemap`).
9. **[source-layout.md](source-layout.md)** — hooks, tests, types.

## Index

| File | Covers |
|------|--------|
| [architecture.md](architecture.md) | Next 16, React 19, directory map |
| [conventions.md](conventions.md) | Biome, CSS, Jest, accessibility |
| [static-content.md](static-content.md) | In-repo markdown and wedding copy |
| [components.md](components.md) | `src/components/*`, scaffold |
| [patterns.md](patterns.md) | App Router, layout metadata, Zola |
| [platform.md](platform.md) | GitHub CI, scripts, hooks |
| [integrations.md](integrations.md) | Analytics, Zola widget CSP |
| [distribution.md](distribution.md) | Sitemap script |
| [source-layout.md](source-layout.md) | Hooks, `src/tests`, types |
| [llms.md](llms.md) | Task → chapter routing |

Local setup: root **[README.md](../../README.md)**. Agent defaults: **[AGENTS.md](../../AGENTS.md)**.