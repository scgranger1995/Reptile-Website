import React, { useState, useMemo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface Column<T> {
  key: string;
  label?: string;
  header?: string;
  render?: (item: T) => ReactNode;
}

interface ContentTableProps<T extends { id: string }> {
  items?: T[];
  data?: T[];
  columns: Column<T>[];
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
  searchField?: string;
  title: string;
  createPath: string;
  loading?: boolean;
  error?: string | null;
}

function ContentTable<T extends { id: string }>({
  items: itemsProp,
  data: dataProp,
  columns: rawColumns,
  onEdit,
  onDelete,
  searchField,
  title,
  createPath,
  loading,
  error,
}: ContentTableProps<T>) {
  const items = itemsProp ?? dataProp ?? [];
  const columns = rawColumns.map((c) => ({ ...c, label: c.label ?? c.header ?? '' }));
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    if (!search.trim() || !searchField) return items;
    const query = search.toLowerCase();
    return items.filter((item) => {
      const fieldValue = (item as Record<string, unknown>)[searchField];
      if (typeof fieldValue === 'string') {
        return fieldValue.toLowerCase().includes(query);
      }
      return false;
    });
  }, [items, search, searchField]);

  const getCellValue = (item: T, column: Column<T>): ReactNode => {
    if (column.render) {
      return column.render(item);
    }

    const raw = (item as Record<string, unknown>)[column.key];

    // Image thumbnail
    if (column.key === 'image' && typeof raw === 'string' && raw) {
      return (
        <img
          src={raw}
          alt=""
          className="h-10 w-14 rounded object-cover"
        />
      );
    }

    // Array display
    if (Array.isArray(raw)) {
      return (
        <span className="text-stone-400 text-sm">
          {raw.length} item{raw.length !== 1 ? 's' : ''}
        </span>
      );
    }

    if (typeof raw === 'string' || typeof raw === 'number') {
      return <span className="text-white text-sm">{String(raw)}</span>;
    }

    return <span className="text-stone-500 text-sm">--</span>;
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-stone-400 py-16 justify-center">
        <span className="material-symbols-outlined animate-spin">progress_activity</span>
        Loading {title.toLowerCase()}...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-800 bg-red-900/20 p-4 text-red-400">
        <span className="material-symbols-outlined mr-2 align-middle">error</span>
        {error}
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        <Link
          to={createPath}
          className="flex items-center gap-2 bg-primary text-[#112112] font-bold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors text-sm"
        >
          <span className="material-symbols-outlined text-base">add</span>
          Create New
        </Link>
      </div>

      {/* Search */}
      {searchField && (
        <div className="mb-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 text-xl">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="w-full rounded-lg border border-stone-700 bg-[#1C241D] pl-10 pr-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-[#1C241D] border border-stone-800 rounded-xl overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-stone-500">
            <span className="material-symbols-outlined text-4xl mb-3">
              inbox
            </span>
            <p className="text-lg font-medium">No items found</p>
            <p className="text-sm mt-1">
              {search
                ? 'Try adjusting your search query'
                : 'Create your first item to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-stone-700">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="text-left text-xs font-medium text-stone-400 uppercase tracking-wider px-4 py-3"
                    >
                      {col.label}
                    </th>
                  ))}
                  <th className="text-right text-xs font-medium text-stone-400 uppercase tracking-wider px-4 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-stone-800/30 transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3">
                        {getCellValue(item, col)}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEdit(item)}
                          className="p-1.5 text-stone-400 hover:text-primary transition-colors rounded-lg hover:bg-stone-800"
                          title="Edit"
                        >
                          <span className="material-symbols-outlined text-lg">
                            edit
                          </span>
                        </button>
                        <button
                          onClick={() => onDelete(item)}
                          className="p-1.5 text-stone-400 hover:text-red-400 transition-colors rounded-lg hover:bg-stone-800"
                          title="Delete"
                        >
                          <span className="material-symbols-outlined text-lg">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Count */}
      <p className="mt-3 text-xs text-stone-500">
        {filteredItems.length} of {items.length} item
        {items.length !== 1 ? 's' : ''}
        {search ? ' matching search' : ''}
      </p>
    </div>
  );
}

export default ContentTable;
