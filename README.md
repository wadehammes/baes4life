# baes4life

Jen and Wade's wedding website ([jenandwade.com](https://www.jenandwade.com)).

## Stack

- Next.js 16 (App Router), React 19, TypeScript 7
- pnpm, Biome, Stylelint, Knip, Jest
- CSS modules and shared design tokens in `src/styles/`

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:9999](http://localhost:9999).

## Checks

```bash
pnpm lint:all   # Biome, Stylelint, tsc, Knip
pnpm test:ci
pnpm build
```

Node and pnpm versions are pinned in `.tool-versions`.

## Agents

Read **`AGENTS.md`** and **`docs/handbook/`** before substantive changes. Cursor hooks live under **`.cursor/`** (handbook-first workflow, CSS guardrails, lint on stop).