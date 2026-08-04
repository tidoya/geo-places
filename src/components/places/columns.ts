import { createColumnHelper } from '@tanstack/vue-table';
import type { Place } from '@/models/Place';

const columnHelper = createColumnHelper<Place>();

export const placesColumns = [
  columnHelper.accessor('name', {
    header: () => 'Name',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('category', {
    header: () => 'Category',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('rating', {
    header: () => 'Rating',
    cell: (info) => info.getValue()?.toFixed(1) ?? '—',
  }),
];
