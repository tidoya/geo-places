import { legacyCreateColumnHelper } from '@tanstack/react-table/legacy';
import type { LegacyColumnDef } from '@tanstack/react-table/legacy';
import type { Place } from '@/models/Place';

const columnHelper = legacyCreateColumnHelper<Place>();

export const placesColumns = [
  columnHelper.accessor('name', {
    header: () => 'Name',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('category', {
    header: () => 'Category',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('createdAt', {
    header: () => 'Added',
    cell: (info) => {
      const value = info.getValue();
      if (!value) return '—';
      return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    },
  }),
] as unknown as LegacyColumnDef<Place>[];
