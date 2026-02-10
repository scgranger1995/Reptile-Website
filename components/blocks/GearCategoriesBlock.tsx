import React from 'react';

interface GearCategoriesData {
  heading?: string;
  columns?: 2 | 3 | 4;
  items?: { name: string; icon: string; description: string }[];
}

const COLUMN_MAP: Record<number, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

const GearCategoriesBlock: React.FC<{ data: GearCategoriesData }> = ({ data }) => {
  const cols = data.columns || 4;
  const colClass = COLUMN_MAP[cols] || 'lg:grid-cols-4';

  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      {data.heading && (
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
          {data.heading}
        </h2>
      )}
      <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${colClass}`}>
        {(data.items || []).map((cat) => (
          <div
            key={cat.name}
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6 hover:border-primary transition-colors"
          >
            <span className="material-symbols-outlined text-3xl text-primary mb-3">
              {cat.icon}
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {cat.name}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-stone-400">{cat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GearCategoriesBlock;
