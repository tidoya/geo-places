## 1. Установка и темизация (ui-kit)

- [x] 1.1 Установить `naive-ui` в `package.json` (`npm i naive-ui`)
- [x] 1.2 Создать `src/composables/useAppTheme.ts`: `useOsTheme()` + `themeOverrides` с фирменным акцентом `#1f6feb` (цвета, радиусы, типографика)
- [x] 1.3 Обернуть `App.vue` в `NConfigProvider` (theme + themeOverrides) → `NMessageProvider` → `NNotificationProvider` → `NDialogProvider` → `<RouterView/>`
- [x] 1.4 Сохранить важные глобальные стили (`style.css`: `.container`, `#app`, шрифты) и проверить, что ресурс Naive не ломает MapLibre-карту

## 2. Статусные маппинги (ui-kit)

- [x] 2.1 Создать `src/helpers/deliveryLabels.ts`: `orderStatusMeta`, `deliveryStatusMeta`, `courierStatusMeta` (label + тип/цвет тега)
- [x] 2.2 Подключить маппинги в места отображения статусов на клиентах (покупатель, курьер, диспетчер) через `n-tag`

## 3. Замена общего UI (ui-migration)

- [x] 3.1 Удалить `src/components/common/Button.vue` и `LoadingSpinner.vue`, обновить `common/index.ts`
- [x] 3.2 Заменить использование `Button` на `n-button` в `HomeView.vue` и `PlacesSidebar.vue`
- [x] 3.3 Заменить `LoadingSpinner` на `n-spin` в `PlacesSidebar.vue`
- [x] 3.4 Прогнать `npx vue-tsc -b` после миграции общего слоя

## 4. Delivery-компоненты (ui-migration)

- [x] 4.1 Перевести `OrderCard.vue` на `n-card` + `n-tag` + `n-space`
- [x] 4.2 Перевести `DeliveryCard.vue` на `n-card` + `n-tag` + `n-space`
- [x] 4.3 Перевести `OrderDetails.vue` на `n-descriptions` + `n-tag` + `n-button`
- [x] 4.4 Перевести `OrderForm.vue` на `n-form` + `n-input` + `n-input-number` + `n-space`
- [x] 4.5 Обновить barrel `components/delivery/index.ts` при необходимости; `npx vue-tsc -b`

## 5. Клиентские страницы (ui-migration)

- [x] 5.1 `CustomerView.vue`: `n-scrollbar`/`n-list` для списка, `n-empty` при отсутствии заказов, замена кнопок на `n-button`
- [x] 5.2 `CourierView.vue`: `n-tabs` (Доступные/Активные) вместо парных кнопок, `n-space`, `n-empty`
- [x] 5.3 `DispatcherView.vue`: `n-select` для назначения курьера, `n-statistic`/`n-card` для сводки, `n-data-table` для заказов
- [x] 5.4 `AboutView.vue`: лёгкая стандартизация контейнеров (при необходимости)
- [x] 5.5 Прогнать `npx vue-tsc -b`

## 6. Проверка

- [x] 6.1 Провести `npm run build`
- [ ] 6.2 Визуально проверить светлый и тёмный режимы, работоспособность MapLibre-карты на `/map` и в клиенте курьера