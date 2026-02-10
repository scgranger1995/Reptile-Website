import React from 'react';

interface ValuesGridData {
  heading?: string;
  columns?: 2 | 3 | 4;
  items?: { icon: string; title: string; description: string }[];
}

const COLUMN_MAP: Record<number, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

const ValuesGridBlock: React.FC<{ data: ValuesGridData }> = ({ data }) => {
  const cols = data.columns || 4;
  const colClass = COLUMN_MAP[cols] || 'lg:grid-cols-4';

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {data.heading && (
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
          {data.heading}
        </h2>
      )}
      <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${colClass}`}>
        {(data.items || []).map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6 text-center"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-stone-400">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValuesGridBlock;
