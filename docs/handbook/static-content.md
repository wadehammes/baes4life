# Static content

Wedding copy lives in the repo (no CMS).

## Details accordion

- Data: [src/components/Details/Details.tsx](../../src/components/Details/Details.tsx) and [markdown.ts](../../src/components/Details/markdown.ts).
- UI: [Details.component.tsx](../../src/components/Details/Details.component.tsx) with `react-markdown` and `html-react-parser` for labels.

## Our Story

- Paragraphs: [src/components/OurStory/OurStory.ts](../../src/components/OurStory/OurStory.ts).
- UI: [OurStory.component.tsx](../../src/components/OurStory/OurStory.component.tsx).

## Registry / RSVP

- Zola registry embed in [Registry.component.tsx](../../src/components/Registry/Registry.component.tsx).
- `/rsvp` → Zola RSVP URL via `next.config.ts` redirect (no `src/app/rsvp` page).

When changing dates, venues, or links, update the relevant component data and [layout.tsx](../../src/app/layout.tsx) metadata if titles/OG text change.