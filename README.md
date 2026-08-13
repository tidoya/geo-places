# GeoPlaces

Interactive map + demo delivery operations dashboard: a clusterable MapLibre map and a virtualized places list, with customer / courier / dispatcher views on a deterministic mock dataset.

Built with **React 19 · TypeScript · MobX · TanStack Query · MapLibre GL JS**.

## Stack

| Layer        | Tech                                                                      |
| ------------ | ------------------------------------------------------------------------- |
| Framework    | [React 19](https://react.dev/) + TSX                                       |
| Build        | [Vite](https://vitejs.dev/)                                                |
| State (UI)   | [MobX](https://mobx.js.org/) (`mobx-react-lite` `observer`)                |
| Server-state | [TanStack Query](https://tanstack.com/query/latest) (`@tanstack/react-query`) |
| Tables       | [TanStack Table](https://tanstack.com/table) + [Virtual](https://tanstack.com/virtual) |
| Routing      | [react-router](https://reactrouter.com/) (`createBrowserRouter`)           |
| Maps         | [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/)                |
| Tiles        | [OpenFreeMap](https://openfreemap.org/) — free, no API key                 |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build
npx tsc -b        # type-check only
```

Map tiles are configured in `.env` → `VITE_MAP_STYLE_URL`. Both `.env` and `.env.example` contain a working free style.

## Layout

```
src/
  components/  # ui/ primitives (Button, Card, Tag, ...), layout/, places/, delivery/
  hooks/       # usePlaces, useDelivery, useAppTheme, useSidebarWidth + data sources
  helpers/     # pure functions: geo math, deterministic mock generators, labels
  layouts/     # DefaultLayout
  models/      # domain classes extending BaseModel (Place, Order, Courier, ...)
  pages/       # route views: About, Map (places), Customer, Courier, Dispatcher
  router/      # react-router config
  stores/      # MobX singletons — UI state only (selection, settings, viewport)
  services/    # query-cache mutations for the delivery dataset
  types/       # shared types (Category, LatLng, BoundingBox, delivery DTOs)
```

## Architecture notes

- **State discipline** — MobX stores hold UI state only (selection, theme, viewport); all generated data lives in the TanStack Query cache. Query keys are derived from the viewport bbox, so data is regenerated deterministically (seeded) per map area without a network.
- **Map + list sync** — the same bbox drives both the full-viewport map pin set (GeoJSON source with clustering) and the virtualized, infinitely scrolling sidebar table.
- **Delivery demo** — customers, couriers, orders and deliveries are generated per viewport bbox; actions (take/assign/pay/create order) write straight into the query cache, so every subscribed view updates instantly.