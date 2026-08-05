<template>
  <aside class="places-sidebar" :style="{ width: `${width}px` }">
    <div class="container places-sidebar__header">
      <h2 class="places-sidebar__title">
        Places
        <span v-if="places.length" class="places-sidebar__count">{{ visiblePlaces.length }} / {{ places.length }}</span>
      </h2>
      <n-button quaternary size="small" class="places-sidebar__toggle" @click="$emit('toggle')"> « </n-button>
    </div>

    <div ref="scrollRef" class="places-sidebar__scroll">
      <div class="container">
        <n-spin :show="isPending" size="small">
          <div v-if="places.length === 0" class="places-sidebar__state">No places found in this area.</div>

          <div v-else class="places-table" role="table">
            <div v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id" class="places-table__row places-table__row--header" role="row">
              <div v-for="header in headerGroup.headers" :key="header.id" class="places-table__cell places-table__header" role="columnheader">
                <button type="button" class="places-table__sort" @click="header.column.toggleSorting()">
                  <FlexRender :render="header.column.columnDef.header" :props="header.getContext()" />
                  <span class="places-table__sort-icon" aria-hidden="true">
                    {{ header.column.getIsSorted() === 'asc' ? '▲' : header.column.getIsSorted() === 'desc' ? '▼' : '↕' }}
                  </span>
                </button>
              </div>
            </div>

            <div class="places-table__body" :style="{ height: `${virtualizer.getTotalSize()}px` }" role="rowgroup">
              <div
                v-for="virtualRow in virtualItems"
                :key="String(virtualRow.key)"
                class="places-table__row"
                :class="{ 'places-table__row--selected': table.getRowModel().rows[virtualRow.index].original.id === selection.selectedId }"
                :style="{ transform: `translateY(${virtualRow.start}px)` }"
                role="row"
                @click="selectRow(table.getRowModel().rows[virtualRow.index].original)"
              >
                <div
                  v-for="cell in table.getRowModel().rows[virtualRow.index].getVisibleCells()"
                  :key="cell.id"
                  class="places-table__cell"
                  role="cell"
                >
                  <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                </div>
              </div>
            </div>

            <div v-if="isFetching" class="places-sidebar__loadmore">
              <n-spin size="small" />
            </div>
            <div v-else-if="!hasMore" class="places-sidebar__loadmore">All loaded.</div>
          </div>
        </n-spin>
      </div>
    </div>

    <div class="places-sidebar__resize" role="separator" aria-orientation="vertical" @pointerdown="onResizeDown"></div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { getCoreRowModel, getSortedRowModel, useVueTable, FlexRender } from '@tanstack/vue-table';
import type { ColumnSort } from '@tanstack/vue-table';
import { useVirtualizer } from '@tanstack/vue-virtual';
import { usePlaces } from '@/composables/usePlaces';
import { useSelectionStore } from '@/stores/selection';
import { NButton, NSpin } from 'naive-ui';
import { placesColumns } from './columns';
import { startSidebarResize } from './sidebarResize';
import type { Place } from '@/models/Place';

const { places, visiblePlaces, hasMore, loadMore, reset, isPending, isFetching } = usePlaces();
const selection = useSelectionStore();

function selectRow(place: Place) {
  selection.select(selection.selectedId === place.id ? null : place.id);
}

const props = defineProps<{ width: number }>();
const emit = defineEmits<{ 'update:width': [value: number]; toggle: []; 'resize-end': [] }>();

function onResizeDown(event: PointerEvent) {
  startSidebarResize(
    event,
    props.width,
    (width) => emit('update:width', width),
    () => emit('resize-end'),
  );
}

const sorting = ref<ColumnSort[]>([]);

const table = useVueTable({
  data: visiblePlaces,
  columns: placesColumns,
  state: {
    get sorting() {
      return sorting.value;
    },
  },
  onSortingChange: (updater) => {
    sorting.value = typeof updater === 'function' ? updater(sorting.value) : updater;
  },
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
});

const sortedRows = computed(() => {
  void places.value;
  return table.getRowModel().rows;
});

const scrollRef = ref<HTMLElement | null>(null);

const virtualizer = useVirtualizer(
  computed(() => ({
    getScrollElement: () => scrollRef.value,
    count: sortedRows.value.length,
    estimateSize: () => 64,
    overscan: 10,
  })),
);

const virtualItems = computed(() => virtualizer.value.getVirtualItems());

watch(
  () => virtualizer.value.getVirtualItems().at(-1)?.index,
  (lastIndex) => {
    if (lastIndex != null && hasMore.value && lastIndex >= visiblePlaces.value.length - 1) {
      loadMore();
    }
  },
);

watch(places, () => reset());
</script>

<style scoped>
.places-sidebar {
  position: relative;
  flex-shrink: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.places-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 16px;
  flex-shrink: 0;
}

.places-sidebar__title {
  margin: 0;
  font-size: 18px;
}

.places-sidebar__toggle {
  padding: 4px 10px;
}

.places-sidebar__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.places-sidebar__resize {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 2;
}

.places-sidebar__resize:hover,
.places-sidebar__resize:active {
  background: rgba(31, 111, 235, 0.4);
}

.places-sidebar__count {
  color: rgba(128, 128, 128, 0.7);
  font-weight: 400;
  font-size: 14px;
}

.places-sidebar__state {
  color: rgba(128, 128, 128, 0.8);
}

.places-sidebar__loadmore {
  padding: 12px;
  font-size: 13px;
  color: rgba(128, 128, 128, 0.7);
}

.places-sidebar__state--error {
  color: #c0392b;
}

.places-sidebar__error {
  font-size: 13px;
}

.places-table__body {
  position: relative;
}

.places-table__row {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 96px 108px;
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.18);
}

.places-table__row--header {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--color-bg);
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgba(128, 128, 128, 0.8);
}

.places-table__sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  color: inherit;
  cursor: pointer;
}

.places-table__sort-icon {
  font-size: 10px;
  line-height: 1;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.places-table__header:hover .places-table__sort-icon,
.places-table__sort-icon:not(:empty) {
  opacity: 1;
}

.places-table__row:not(.places-table__row--header) {
  cursor: pointer;
}

.places-table__row--selected {
  background: rgba(31, 111, 235, 0.15);
}

.places-table__cell {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.places-table__row:not(.places-table__row--header) .places-table__cell:nth-child(2) {
  text-transform: capitalize;
}

.places-table__row:not(.places-table__row--header) .places-table__cell:nth-child(3) {
  color: #b8860b;
}
</style>
