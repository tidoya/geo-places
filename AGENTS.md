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
  components/  # UI, grouped by entity (common/, layout/, places/), each folder has index.ts barrel
  composables/ # ALL hooks (usePlaces, useSidebarWidth, ...) together with generated data source
  helpers/     # shared pure functions & constants (clamp, mockPlaces, sidebar config) — import `@`
  layouts/     # route layout wrappers (DefaultLayout)
  models/      # domain model CLASSES, all extend BaseModel
  pages/       # route views (HomeView)
  router/      # vue-router config
  stores/      # Pinia — UI state only
  types/       # non-class types (Category, LatLng, BoundingBox, DTOs)
```

## Imports

- Use `@` alias → `src/`. Import components via barrel: `@/components/places`, `@/components/common`, `@/components/layout`.

## Type safety (IMPORTANT)

- NEVER use `any`. Always type everything explicitly, including function params/returns and casts. Prefer precise types (e.g. Maplibre `MapLayerMouseEvent`, GeoJSON `FeatureCollection<...>` over opaque casts).
- Avoid `as` casts unless a structural / type widening truly requires them; use `as const` or descriptive element types instead.

## SFC structure

- Single-file components (`.vue`) must be ordered: `<template>` first, then `<script>`, then `<style>`, `<  style>` last.

## Models (IMPORTANT)

- Entities are **classes** extending `BaseModel` (fields `id`, `createdAt`; ctor takes `Partial<T>`).
- Data arriving from any source must be constructed into model instances immediately (`new Place({...})`).
- Keep enums/aliases & geometry DTOs as plain types in `src/types/`.

## Components, helpers, logic

- Group components by entity in folders with `index.ts` barrels.
- Shared pure functions/constants → `src/helpers/`.
- Entity-specific logic (columns, resize handlers) → file next to the component (same folder).

## Data layer

- State only via TanStack Query hooks in `src/composables/` — no data fetching in components.
- Source: deterministic mock generator `helpers/mockPlaces.ts`. It creates up to 150 `Place` instances from the map viewport bbox (non-network, seeded by bbox for stability across refetches).
- Map pins use a MapLibre GeoJSON source with `cluster: true` → points merge into clusters as you zoom out; clicking a cluster zooms in.
- Sidebar list lazy-loads the generated points (infinite scroll, page size 25) while the map shows the full viewport set.

## State

- Pinia = UI state only (selection, filters, viewport); generated data lives in query cache only.
- Persist UI prefs (e.g. sidebar width) to `localStorage` via helpers/composables.

## Router

- Layout is a parent route; pages are children rendering into the layout's `<RouterView>`.

## Styling

- Plain scoped CSS, no UI kit. Shared `.container` class for consistent horizontal padding/alignment.
- Layout fills viewport: flex column `100dvh`, fixed header/footer, scroll only `<main>` (`flex:1; min-height:0; overflow-y:auto`).
