import React from 'react';
import { SpeciesCard } from '../ui/SpeciesCard';

interface SpeciesGridData {
  heading?: string;
  species?: any[];
  columns?: 2 | 3 | 4;
}

const COLUMN_MAP: Record<number, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

const SpeciesGridBlock: React.FC<{ data: SpeciesGridData }> = ({ data }) => {
  const cols = data.columns || 4;
  const colClass = COLUMN_MAP[cols] || 'lg:grid-cols-4';

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {data.heading && (
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
          {data.heading}
        </h2>
      )}
      <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${colClass}`}>
        {(data.species || []).map((s: any) => (
          <SpeciesCard key={s.id} species={s} />
        ))}
      </div>
    </section>
  );
};

export default SpeciesGridBlock;
