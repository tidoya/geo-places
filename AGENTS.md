# AGENTS.md — project conventions

## Stack

React 19 (TSX, `<script>`-free functional components) · Vite · MobX (`mobx` + `mobx-react-lite`) · TanStack Query + Table + Virtual · MapLibre GL · react-router.

## Commands

```bash
npm run dev    # dev server
npm run build  # tsc -b + vite build
npx tsc -b     # type-check — run after every change, fix errors
```

## Structure

```
src/
  components/  # UI, grouped by entity (ui/, layout/, places/, delivery/), each folder has index.ts barrel
  hooks/       # ALL hooks (usePlaces, useSidebarWidth, ...) together with generated data sources
  helpers/     # shared pure functions & constants (clamp, mockPlaces, sidebar config) — import `@`
  layouts/     # route layout wrappers (DefaultLayout)
  models/      # domain model CLASSES, all extend BaseModel
  pages/       # route views (HomeView)
  router/      # react-router config
  stores/      # MobX — UI state only
  types/       # non-class types (Category, LatLng, BoundingBox, DTOs)
```

## Imports

- Use `@` alias → `src/`. Import components via barrel: `@/components/places`, `@/components/ui`, `@/components/layout`.

## Type safety (IMPORTANT)

- NEVER use `any`. Always type everything explicitly, including function params/returns and casts. Prefer precise types (e.g. Maplibre `MapLayerMouseEvent`, GeoJSON `FeatureCollection<...>` over opaque casts).
- Avoid `as` casts unless a structural / type widening truly requires them; use `as const` or descriptive element types instead.

## Components

- Group components by entity in folders with `index.ts` barrels.
- Reactive components read MobX stores; wrap them with `observer(...)` from `mobx-react-lite`.
- Component styles: plain CSS files next to the component (BEM-ish class names), imported by the component.

## Models (IMPORTANT)

- Entities are **classes** extending `BaseModel` (fields `id`, `createdAt`; ctor takes `Partial<T>`).
- Data arriving from any source must be constructed into model instances immediately (`new Place({...})`).
- Keep enums/aliases & geometry DTOs as plain types in `src/types/`.

## Helpers, logic

- Shared pure functions/constants → `src/helpers/`.
- Entity-specific logic (columns, resize handlers) → file next to the component (same folder).

## Data layer

- State only via TanStack Query hooks in `src/hooks/` — no data fetching in components.
- Source: deterministic mock generator `helpers/mockPlaces.ts`. It creates up to 150 `Place` instances from the map viewport bbox (non-network, seeded by bbox for stability across refetches).
- Map pins use a MapLibre GeoJSON source with `cluster: true` → points merge into clusters as you zoom out; clicking a cluster zooms in.
- Sidebar list lazy-loads the generated points (infinite scroll, page size 25) while the map shows the full viewport set.

## State

- MobX = UI state only (selection, filters, viewport); generated data lives in query cache only. Stores are singletons exported from `src/stores/`; components subscribe via `observer`.
- Persist UI prefs (e.g. sidebar width) to `localStorage` via helpers/hooks.

## Router

- `createBrowserRouter` with a layout route (`DefaultLayout`); pages are children rendering into the layout's `<Outlet />`.

## Styling

- Plain CSS, no UI kit. Shared `.container` class for consistent horizontal padding/alignment.
- Layout fills viewport: flex column `100dvh`, fixed header/footer, scroll only `<main>` (`flex:1; min-height:0; overflow-y:auto`).
- Small UI primitives live in `src/components/ui/` (Button, Card, Tag, Space, Input, Select, ...) styled in `ui.css`.