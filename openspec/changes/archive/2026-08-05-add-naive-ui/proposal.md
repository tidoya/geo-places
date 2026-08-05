## Why

Интерфейс приложения полностью написан вручную (кастомные `Button`, `LoadingSpinner`, карточки, формы, селекты на plain scoped CSS). Это дублирует стандартный UI-код и делает каждый экран уникальным по стилю. Хочется не писать UI-компоненты самим, а использовать проверенный дизайн-кит с тёмным режимом и консистентными компонентами.

## What Changes

- **Новая зависимость**: `naive-ui` (TypeScript-first UI-кит для Vue 3).
- **Темизация**: `NConfigProvider` в корне приложения (`App.vue`), `themeOverrides` с фирменным акцентом `#1f6feb`, авто-тёмный режим через `useOsTheme()` (следует за `prefers-color-scheme`, как сейчас в `style.css`).
- **Провайдеры**: `NMessageProvider`, `NNotificationProvider`, `NDialogProvider` для сервисов Naive.
- **Удаление самописного UI**: сносятся `common/Button.vue` и `common/LoadingSpinner.vue`, их заменяют `n-button` и `n-spin`; обновляются barrel и все потребители.
- **Миграция экранов**: формы, карточки заказов/доставок, детали заказа, селекты, табы, сводка диспетчера и сайдбар карты переводятся на компоненты Naive (`n-card`, `n-tag`, `n-form`, `n-select`, `n-tabs`, `n-statistic`, `n-data-table`, `n-scrollbar`, `n-empty`).
- **Консистентность**: статусные маппинги (`OrderStatus`/`DeliveryStatus` → цвет/label `n-tag`) выносятся в общий хелпер.
- **BREAKING**: удаляются самописные `Button`/`LoadingSpinner` и их пропсы; компоненты переходят на API Naive (проп `variant` → `type`, `size` сохранён).

## Capabilities

### New Capabilities
- `ui-kit`: подключение и темизация Naive UI, корневые провайдеры, авто-тёмный режим и консистентные статусные маппинги.
- `ui-migration`: перевод существующих экранов и самописных компонентов на компоненты Naive UI (кнопки, формы, карточки, табы, таблицы, списки).

### Modified Capabilities
<!-- Существующих спеков в openspec/specs/ нет — изменяемых capability нет. -->

## Impact

- `package.json` — добавлена зависимость `naive-ui`.
- `src/App.vue` — корневой `NConfigProvider` и провайдеры.
- `src/components/common/` — удаляются `Button.vue`, `LoadingSpinner.vue`, правки `index.ts`.
- `src/components/places/PlacesSidebar.vue`, `src/pages/HomeView.vue` — замена `Button`/`LoadingSpinner`.
- `src/components/delivery/*` — `OrderForm`, `OrderCard`, `DeliveryCard`, `OrderDetails` на Naive.
- `src/pages/customer|courier|dispatcher/*View.vue` — миграция на Naive-компоненты.
- `src/helpers/` — новый маппинг статусов (например `deliveryLabels.ts`).
- `src/composables/` — новый хук темы `useAppTheme.ts`.
- Стили: `style.css` частично замещается токенами Naive (шрифты/цвета остаются), проверяется конфликт CSS-ресета с `maplibre-gl`.
