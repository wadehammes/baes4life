# Conventions

> **Baes4life:** No CMS in this repo—wedding copy lives in TypeScript/markdown under `src/components/` ([static-content.md](static-content.md)). Biome, Stylelint, and test rules below apply to all `src/` work.

House style for TypeScript, React, CSS, and tests. When this doc conflicts with a local shortcut, follow the doc (or update the doc in the same PR).

If you are unsure, copy a nearby file and run **`pnpm lint:all`** before you push.

## TypeScript

- **Blank line after declarations.** After `const` / `let` in a function or block, leave one blank line before the next statement when that statement is control flow (`if`, `for`, `while`, `switch`, `try`) or a `return`. Do not insert a blank line between consecutive declarations that form one setup block.
- **Use arrow functions always.** Prefer `const fn = () => {}` over `function fn() {}`.
- **If blocks always use `{}`.** Same for `else`, `for`, `while`, and `do`—never omit braces for single-line bodies.
- **Never use `any`.** Use proper types for props, state, and function signatures.
- **Components**: Use arrow functions (e.g. `export const MyComponent = ({ foo }: MyProps) => { ... }`). Do not use `React.FC` / `FC` or `function` declarations for components.
- **Never use non-null assertion (`!`).** Use optional chaining, nullish coalescing (`??`), or explicit checks.
- **Omit redundant return types** when inference is clear.
- **No nested ternaries.** Use `if`/`else` or extract to a variable.
- **No barrel files.** Import from the defining module (no `index.ts` re-exports).
- **Absolute imports (`src/…`).** Import app modules with paths rooted at `src/`. **Exceptions:** (1) co-located **CSS Modules** (`import styles from "./page.module.css"`); (2) shared ambient types under [`src/@types/`](../../src/@types/) (e.g. [`react.d.ts`](../../src/@types/react.d.ts)).
- **Do not re-export types** from another module—consumers import from the defining file.
- **Single params object** for functions with more than one argument or optional args.
- **Semantic names** for parameters and locals (avoid `data`, `val`, `tmp` unless domain-appropriate).
- **Colocate types** with the feature unless they are clearly cross-cutting; wedding-specific types can live next to [`weddingDate.ts`](../../src/lib/weddingDate.ts) or component folders.

## React / JSX

- **Conditional render**: Prefer `condition ? <Component /> : null` over `condition && <Component />` (avoids rendering `0` / `false`).
- **`classnames`**: Import as `classNames`. Conditional classes use object notation: `classNames(styles.a, { [styles.active]: isActive })`. Optional `className` prop: `classNames(styles.block, className)`.
- **Images**: Use **`next/image`** with a meaningful **`alt`** (or `alt=""` when decorative). Decorative icons paired with visible text: empty `alt`. See [components.md](components.md).
- **Links**: Use **`next/link`** **`Link`** for internal routes, external URLs, **`mailto:`**, and **`tel:`**. Set **`target`** / **`rel`** for new tabs.
- **Client boundaries**: Keep Server Components the default. Add `"use client"` only for hooks, intervals, or browser APIs—e.g. [`HomeFooter.client.tsx`](../../src/app/HomeFooter.client.tsx) ticks the married-duration clock; the root [`page.tsx`](../../src/app/page.tsx) stays a Server Component.

### React 19

- **`ref` as a prop** on function components when a child must receive a ref (avoid `forwardRef` unless a dependency requires it).
- Prefer **`use()`** for reading context when you adopt the React 19 pattern in new code.

## Formatting and linting

**Biome** for TS/JS/JSON/CSS; **Stylelint** for CSS module rules (including unknown custom properties).

- `pnpm lint` — Biome check (no writes)
- `pnpm lint:fix` — Biome check with fixes
- `pnpm lint:ci` — Biome CI reporter (GitHub Actions)
- `pnpm lint:css` / `pnpm lint:css:fix` — Stylelint
- `pnpm lint:all` — `lint:fix`, `lint:css:fix`, `tsc:ci`, `knip:ci` (local pre-push)

Config: [biome.json](../../biome.json), [stylelint.config.mjs](../../stylelint.config.mjs).

**Biome on CSS**: **`noDescendingSpecificity`** — declare lower-specificity selectors before higher-specificity ones (e.g. put base [`.listLink`](../../src/app/page.module.css) before any more-specific `:hover` rules that reference it).

**Stylelint custom properties**: `var(--…)` must exist in [`src/styles/variables.css`](../../src/styles/variables.css) **or** be declared on the component root in the same module (page-scoped palettes like the home lander use local `--sage-*` / `--cream-*` on `.shell`).

Run lint before commit so CI passes.

## CSS and styling

### Technology

- **CSS Modules** (`.module.css`) co-located with components or app routes.

### Modern CSS

- **Nesting**: Use nested `&` rules and **nested media queries inside the selector they modify**—not top-level `@media` blocks that group unrelated selectors. Examples: [page.module.css](../../src/app/page.module.css), [Accordion.module.css](../../src/components/Accordion/Accordion.module.css).
- **Media queries**: Prefer range syntax, e.g. `@media (width >= 768px)` nested under the block being adjusted. Breakpoints for the wedding site align with [`variables.css`](../../src/styles/variables.css) (`--breakpoint-tablet`, `--breakpoint-laptop`).
- **Global tokens**: Wedding sections use [`variables.css`](../../src/styles/variables.css) (`--colors-forest`, `--colors-gold`, etc.). The root lander may use module-local custom properties when the palette differs from the weekend site.
- **Modern features**: `color-mix()`, `clamp()`, `dvh` where they simplify layout.

### Mobile-first

Base styles for small viewports; add nested overrides for larger widths.

### Style rules

- **Alphabetize** properties within each rule block.
- **Nest** shallowly (`&:hover`, `& .child`). Split into separate top-level rules when specificity order matters.
- **Spacing**: Prefer flex `gap` over `margin-top` between siblings.
- **Motion**: Honor **`prefers-reduced-motion`** when adding non-essential transitions or entrance animation on the lander or elsewhere.
- Avoid redundant comments—class names and structure should carry intent.

## Testing

### Baseline

- Jest + Testing Library; custom **`render`** from [test-utils.tsx](../../test-utils.tsx) (loads [globals.css](../../src/styles/globals.css)).
- Config: [jest.config.ts](../../jest.config.ts), [`.jest/setupTests.ts`](../../.jest/setupTests.ts) (jest-dom).
- **`pnpm test:ci`** — Jest in CI.

### Handbook test rules

[handbookTestRules.ts](../../src/tests/utils/handbookTestRules.ts) enforces **do not test React Query hooks in isolation** and **do not `jest.mock` query/mutation hooks** in feature specs—rules carried for consistency with sibling repos. This project has **no** `src/hooks/queries/` or `src/hooks/mutations/` today ([source-layout.md](source-layout.md)); if you add them, keep testing at component call sites.

### When you add component tests

- Colocate **`<Name>.spec.tsx`** (and optional **`<Name>.po.tsx`**) with the component when behavior warrants coverage.
- **`pnpm scaffold <Name>`** creates spec/PO/factory stubs ([components.md](components.md)).
- **Factories**: Subclass [`BaseFactory`](../../src/tests/factories/BaseFactory.ts) under [`src/tests/factories/`](../../src/tests/factories/); use Faker in `.build({ … })` overrides for fields assertions name.
- Prefer **roles and accessible names** over `data-testid` unless a stable hook is required.

### What to mock

- **Don't mock** in-repo pure helpers (e.g. [`weddingDate.ts`](../../src/lib/weddingDate.ts)) in unit tests—run them for real.
- **Do mock** external timers only when necessary; for intervals, use fake timers in hook/footer specs if you add them.

## Test IDs

Use sparingly. If the root needs a test hook, use `data-testid="rh<ComponentName>"` (PascalCase) and match it in a page object.

## Accessibility

- Semantic HTML: heading levels, `<button>` for actions, **`Link`** for navigation.
- **Keyboard**: Focusable controls; visible `:focus-visible` styles (global link styles in [globals.css](../../src/styles/globals.css)).
- **Live regions**: Time-sensitive copy that updates client-side (married-duration footer) should use **`aria-live="polite"`** on the updating element.
- **Images** and **motion**: as in React / JSX and CSS sections above.

## Comments

Explain non-obvious business rules only—wedding dates, third-party embed quirks—not what the code already states.

## Editor

Use 2-space indentation, UTF-8, a final newline, and trimmed trailing whitespace in committed files.

## React Query (if added later)

Do not add specs under `src/hooks/queries/` or `src/hooks/mutations/`. Mock HTTP at the API boundary and assert outcomes in components. See [handbookTestRules.ts](../../src/tests/utils/handbookTestRules.ts).