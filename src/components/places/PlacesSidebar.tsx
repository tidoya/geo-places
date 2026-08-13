import { useEffect, useMemo, useRef, useState } from 'react';
import { flexRender } from '@tanstack/react-table/flex-render';
import { getCoreRowModel, getSortedRowModel, useLegacyTable } from '@tanstack/react-table/legacy';
import type { LegacyColumnDef } from '@tanstack/react-table/legacy';
import { useVirtualizer } from '@tanstack/react-virtual';
import { observer } from 'mobx-react-lite';
import { usePlaces } from '@/hooks/usePlaces';
import { selectionStore } from '@/stores/selection';
import { Button, Spin } from '@/components/ui';
import { placesColumns } from './columns';
import { startSidebarResize } from './sidebarResize';
import type { Place } from '@/models/Place';
import './placesSidebar.css';

type ColumnSort = { id: string; desc: boolean };

export type PlacesSidebarProps = {
  width: number;
  onWidthChange: (width: number) => void;
  onToggle: () => void;
  onResizeEnd: () => void;
};

export const PlacesSidebar = observer(function PlacesSidebar({ width, onWidthChange, onToggle, onResizeEnd }: PlacesSidebarProps) {
  const { places, visiblePlaces, hasMore, loadMore, reset, isPending, isFetching } = usePlaces();
  const [sorting, setSorting] = useState<ColumnSort[]>([]);

  const table = useLegacyTable({
    data: visiblePlaces,
    columns: placesColumns as unknown as LegacyColumnDef<Place>[],
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useVirtualizer({
    getScrollElement: () => scrollRef.current,
    count: rows.length,
    estimateSize: () => 64,
    overscan: 10,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    const lastIndex = virtualizer.getVirtualItems().at(-1)?.index;
    if (lastIndex != null && hasMore && lastIndex >= visiblePlaces.length - 1) {
      loadMore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [virtualItems, hasMore, visiblePlaces.length]);

  useEffect(() => {
    reset();
    virtualizer.measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [places]);

  function selectRow(place: Place) {
    selectionStore.select(selectionStore.selectedId === place.id ? null : place.id);
  }

  function onResizeDown(event: React.PointerEvent) {
    startSidebarResize(
      event,
      width,
      (next) => onWidthChange(next),
      () => onResizeEnd(),
    );
  }

  const headerGroups = useMemo(() => table.getHeaderGroups(), [table]);

  return (
    <aside className="places-sidebar" style={{ width: `${width}px` }}>
      <div className="container places-sidebar__header">
        <h2 className="places-sidebar__title">
          Places
          {places.length > 0 && (
            <span className="places-sidebar__count">
              {visiblePlaces.length} / {places.length}
            </span>
          )}
        </h2>
        <Button quaternary size="small" className="places-sidebar__toggle" onClick={onToggle}>
          «
        </Button>
      </div>

      <div ref={scrollRef} className="places-sidebar__scroll">
        <div className="container">
          <Spin show={isPending} size="small">
            {places.length === 0 ? (
              <div className="places-sidebar__state">No places found in this area.</div>
            ) : (
              <div className="places-table" role="table">
                <div className="places-table__row places-table__row--header" role="row">
                  {headerGroups[0]?.headers.map((header) => (
                    <div key={header.id} className="places-table__cell places-table__header" role="columnheader">
                      <button type="button" className="places-table__sort" onClick={header.column.getToggleSortingHandler()}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <span className="places-table__sort-icon" aria-hidden="true">
                          {header.column.getIsSorted() === 'asc' ? '▲' : header.column.getIsSorted() === 'desc' ? '▼' : '↕'}
                        </span>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="places-table__body" style={{ height: `${virtualizer.getTotalSize()}px` }} role="rowgroup">
                  {virtualItems.map((virtualRow) => {
                    const row = rows[virtualRow.index];
                    if (!row) return null;
                    return (
                      <div
                        key={row.id}
                        className={`places-table__row${selectionStore.selectedId === row.original.id ? ' places-table__row--selected' : ''}`}
                        style={{ transform: `translateY(${virtualRow.start}px)` }}
                        role="row"
                        onClick={() => selectRow(row.original)}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <div key={cell.id} className="places-table__cell" role="cell">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>

                <div className="places-sidebar__loadmore">{isFetching ? <Spin size="small" /> : !hasMore ? 'All loaded.' : null}</div>
              </div>
            )}
          </Spin>
        </div>
      </div>

      <div className="places-sidebar__resize" role="separator" aria-orientation="vertical" onPointerDown={onResizeDown}></div>
    </aside>
  );
});
