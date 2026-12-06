# Components

## Layout

Each feature lives under `src/components/<ComponentName>/`:

- **`<Name>.component.tsx`** — component (PascalCase export).
- **`<Name>.module.css`** — scoped styles.
- Optional **`<Name>.interfaces.ts`** when props are shared.

Shared section layout: [Layout.module.css](../../src/components/Layout/Layout.module.css). Typography: [Typography/](../../src/components/Typography/).

## Scaffold

Create new components with **`pnpm scaffold <ComponentName>`** (PascalCase). The script creates component, CSS module, spec stub, page object stub, and factory under `src/tests/factories/`.

Cursor **`enforce-scaffold`** blocks hand-created new component folders—use the scaffold.

## Client vs server

Root **`/`** ([page.tsx](../../src/app/page.tsx)) is a Server Component; only [HomeFooter.client.tsx](../../src/app/HomeFooter.client.tsx) is client (live duration). **`/wedding`** section components are mostly client (hooks, Swiper). Root **`layout.tsx`** stays a Server Component for metadata and fonts.

## Links

Internal anchors (`#details`, `#registry`) and external Zola URLs—see [patterns.md](patterns.md) and [static-content.md](static-content.md).

## Tests

When adding specs, follow [conventions.md](conventions.md#testing). Use `data-testid` sparingly; prefer roles/labels where possible.