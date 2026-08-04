# AGENTS.md — project conventions

## Stack

Vue 3 (`<script setup>` + TS) · Vite · Pinia · TanStack Query + Table + Virtual · MapLibre GL · vue-router.

## Commands

```bash
npm run dev    # dev server
npm run build  # vue-tsc -b + vite build
npx vue-tsc -b # type-check — run after every change, fix errors
```

## Structure

```
src/
  api/         # raw fetch primitives only (overpass.ts, osmTags.ts) — no Vue reactivity
  components/  # UI, grouped by entity (common/, layout/, places/), each folder has index.ts barrel
  composables/ # ALL hooks (usePlaces, useSidebarWidth, ...) — never put them in api/
  helpers/     # shared pure functions & constants (clamp, sidebar config) — import `@`
  layouts/     # route layout wrappers (DefaultLayout)
  models/      # domain model CLASSES, all extend BaseModel
  pages/       # route views (HomeView)
  router/      # vue-router config
  stores/      # Pinia — UI state only
  types/       # non-class types (Category, LatLng, BoundingBox, DTOs)
```

## Imports

- Use `@` alias → `src/`. Import components via barrel: `@/components/places`, `@/components/common`, `@/components/layout`.

## Models (IMPORTANT)

- Entities are **classes** extending `BaseModel` (fields `id`, `createdAt`; ctor takes `Partial<T>`).
- Map raw DTO → instance in a single static mapper (`Place.fromApi`).
- Data arriving from any source must be constructed into model instances immediately.
- Keep enums/aliases & geometry DTOs as plain types in `src/types/`.

## Components, helpers, logic

- Group components by entity in folders with `index.ts` barrels.
- Shared pure functions/constants → `src/helpers/`.
- Entity-specific logic (columns, resize handlers) → file next to the component (same folder).

## Data layer

- Server state only via TanStack Query hooks in `src/composables/` — no fetch on mount in components.
- Source: Overpass API (`VITE_OVERPASS_ENDPOINT`). `api/overpass.ts` maps elements → Place instances.
- Global `QueryClient` in `main.ts`: queries `staleTime: 60s, refetchOnWindowFocus: false, retry: 0`, mutations `retry: 0`.

## State

- Pinia = UI state only (selection, filters, viewport); fetched data lives in query cache only.
- Persist UI prefs (e.g. sidebar width) to `localStorage` via helpers/composables.

## Router

- Layout is a parent route; pages are children rendering into the layout's `<RouterView>`.

## Styling

- Plain scoped CSS, no UI kit. Shared `.container` class for consistent horizontal padding/alignment.
- Layout fills viewport: flex column `100dvh`, fixed header/footer, scroll only `<main>` (`flex:1; min-height:0; overflow-y:auto`).
