import React from 'react';
import { Link } from 'react-router-dom';

interface FilterItem {
  label: string;
  to: string;
}

interface Props {
  items: FilterItem[];
  activeValue?: string;
}

export const CategoryFilter: React.FC<Props> = ({ items, activeValue }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isActive = activeValue === item.to;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-background-dark'
                  : 'bg-stone-100 dark:bg-white/5 text-slate-600 dark:text-stone-300 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
