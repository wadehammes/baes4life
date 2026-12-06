# Source layout

## `src/@types/`

Shared React utility types (e.g. `PropsWithChildrenOnly`).

## `src/hooks/`

- [useCountdown.ts](../../src/hooks/useCountdown.ts) — countdown label for footer/hero.

## `src/tests/`

- [utils/handbookTestRules.ts](../../src/tests/utils/handbookTestRules.ts) — CI/agent rules for where specs may live and how hooks are mocked (carried from shared Wade repos; extend when adding React Query).
- [factories/BaseFactory.ts](../../src/tests/factories/BaseFactory.ts) — base for Faker factories created by `pnpm scaffold`.

Root [test-utils.tsx](../../test-utils.tsx) — Jest custom render (imports global CSS).

## What this repo does not use

No `src/contentful/`, `src/api/`, or `src/hooks/mutations/` today. Do not add those folders without updating this handbook and architecture.