# Handbook routing (for tools and LLMs)

Paths are relative to `docs/handbook/`.

## Task → chapter

| Task | Read first |
|------|----------------|
| Stack, folders, how the home page is built | [architecture.md](architecture.md) |
| TypeScript, Biome, Stylelint, CSS modules, tests, a11y | [conventions.md](conventions.md) |
| Wedding copy, details accordion, Our Story markdown | [static-content.md](static-content.md) |
| New component, CSS module, scaffold | [components.md](components.md) |
| Metadata, fonts, client sections, `/rsvp` redirect | [patterns.md](patterns.md) |
| CI, `next.config`, CSP headers, commits via `scripts/git-commit.sh` | [platform.md](platform.md) |
| Vercel Analytics / Speed Insights, Zola registry | [integrations.md](integrations.md) |
| Sitemap | [distribution.md](distribution.md) |
| Hooks (`useCountdown`), tests, factories | [source-layout.md](source-layout.md) |
| Cursor hooks, handbook sync | [platform.md](platform.md), root `.cursor/hooks.json` |

## Outside this folder

| Task | Location |
|------|----------|
| Install, `pnpm dev` | [README.md](../../README.md) |
| Agent workflow | [AGENTS.md](../../AGENTS.md) |

## Copy-paste blurb

```text
Before substantive edits, read docs/handbook/README.md and the chapter from docs/handbook/llms.md. Update docs/handbook/*.md when behavior or conventions change. Use scripts/git-commit.sh for commits (no Co-authored-by trailers).
```