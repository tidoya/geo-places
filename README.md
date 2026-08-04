# GeoPlaces

An interactive map application: browse a list of places on a MapLibre map, add, edit, delete and filter them.

Built with **Vue 3 · TypeScript · Pinia · TanStack Query · MapLibre GL JS**.

> This repository is set up as a **take-home assignment**. The base project (scaffold + stack wiring) is ready.
> The application itself is the assignment below — implement it yourself.

---

## Stack

| Layer        | Tech                                                                        |
| ------------ | --------------------------------------------------------------------------- |
| Framework    | [Vue 3](https://vuejs.org/) `<script setup>` + TypeScript                   |
| Build        | [Vite](https://vitejs.dev/)                                                 |
| State        | [Pinia](https://pinia.vuejs.org/)                                           |
| Server-state | [TanStack Query](https://tanstack.com/query/latest) (`@tanstack/vue-query`) |
| Maps         | [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/)                 |
| Tiles        | [OpenFreeMap](https://openfreemap.org/) — free, no API key                  |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build
```

Map tiles are configured in `.env` → `VITE_MAP_STYLE_URL`. Both `.env` and `.env.example` contain a working free style.

### Suggested file layout

```
src/
  api/        # mock API layer + data fetching functions (TanStack Query callers)
  components/ # UI components (list item, search, detail card, ...)
  map/        # everything map-related: the map component, marker logic, composables
  stores/     # Pinia stores for UI state (selection, filters, viewport, ...)
  types/      # shared TypeScript types
```

---

## The assignment

### Product brief

**GeoPlaces** is a tool to manage "places" (points of interest) on a map:

- **Left panel** — searchable, filterable list of places (name, category, description).
- **Main area** — interactive map with a marker for every place.
- Clicking a list item flies the map to that place and shows its detail card.
- Clicking on the map opens a form to add a new place at that exact location.
- Places can be edited and deleted from the list or the detail card.

There is **no backend**. Implement a mock API layer in `src/api/` that returns seeded data with simulated network latency (e.g. `Promise` + `setTimeout`), and keep the shape of a real API so the UI code never touches mock details. Define a `Place` type in `src/types/` and use it everywhere.

```
type Place = {
  id: string
  name: string
  description?: string
  category: Category      // e.g. 'cafe' | 'park' | 'museum' | 'sight' | ...
  latitude: number
  longitude: number
  rating?: number         // 0..5, optional
  createdAt: string       // ISO date
}
```

### Must-have

1. **Map first** — render MapLibre GL using `VITE_MAP_STYLE_URL`. No API key. Handle resize and clean up the map instance on unmount.
2. **Data via TanStack Query** — `useQuery` for the places list (with `isLoading` / `isError` / `refetch`), `useMutation` for create / update / delete. Invalidate or optimistically update the list cache after mutations.
3. **List + map sync** — selected place is shared between panel and map (Pinia is the single source of truth for _UI state_: selection, filters, viewport).
4. **Markers** — one marker per place; the selected one is visually distinct. Clicking a marker selects the place (and vice versa).
5. **Add on click** — a click on the map opens an "add place" form pre-filled with coordinates; on submit the place is created through a mutation.
6. **Edit & delete** — from the detail card, with confirmation for delete.
7. **Search + category filter** — client-side, both combined; keep filters in Pinia so they survive panel/map interaction.
8. **Loading / empty / error states** — show them properly, especially in the list and detail card.

### Should-have

9. Fly-to and marker popup animation when a place is selected from the list.
10. Persist filters, selection and last viewport to `localStorage` (restore them on reload).
11. Debounced search input, and render the visible count "x / y places".
12. Deep-linkable selection: encode the selected place id (and filters) in the URL query string.

### Nice-to-have (pick if you have time)

- Marker **clustering** for zoomed-out levels.
- **Geolocation** button → fly to user location, show accuracy circle.
- **Reverse geocoding** via [Nominatim](https://nominatim.org/) to auto-fill the address when clicking the map (free, but respect usage policy — add `User-Agent`).
- Dark-mode map style toggle (e.g. switch `VITE_MAP_STYLE_URL` to an OpenFreeMap dark style).
- Export / import places as JSON.

### What is being evaluated

- **TypeScript quality** — no `any` leaks, clean shared types, strict mode respected.
- **Data layer discipline** — TanStack Query used correctly: keys, loading/error handling, invalidation, no "fetch on mount in every component".
- **Separation of concerns** — Pinia holds UI state, not fetched data; mock API isolated behind a typed interface.
- **Map integration** — lifecycle handling (init, cleanup, resize), event listeners removed, no memory leaks.
- **UI/UX polish** — states, responsiveness, keyboard/screen-reader basics, tasteful styling (CSS only, no UI kit).
- **Git hygiene** — logical commits, meaningful messages, an updated `README` describing your app.

### Suggested first steps

1. Get a map rendering inside a component (`src/map/`).
2. Define the `Place` type and a mock `fetchPlaces()` in `src/api/`.
3. Show the list fed by `useQuery`.
4. Wire selection through Pinia → marker + detail card.
5. Then add create / edit / delete mutations.

Commit after each step. Once done, push to GitHub and treat this repository as your portfolio piece — write a good README and add a short demo video/gif.

### References

- https://maplibre.org/maplibre-gl-js/docs/
- https://tanstack.com/query/latest/docs/framework/vue/overview
- https://pinia.vuejs.org/
- https://openfreemap.org/
