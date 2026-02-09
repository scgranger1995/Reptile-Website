import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<Props> = ({ items }) => {
  return (
    <nav className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <ol className="flex items-center gap-2 text-sm text-slate-500 dark:text-stone-400 flex-wrap">
        <li>
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            {item.to ? (
              <Link to={item.to} className="hover:text-primary transition-colors">{item.label}</Link>
            ) : (
              <span className="text-slate-900 dark:text-white font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
