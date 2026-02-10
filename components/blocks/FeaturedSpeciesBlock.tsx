import React from 'react';
import { Link } from 'react-router-dom';
import { SPECIES_DATA } from '../../data/species';
import { SpeciesCard } from '../ui/SpeciesCard';

interface FeaturedSpeciesData {
  heading?: string;
  subtitle?: string;
  count?: number;
  showViewAll?: boolean;
}

const FeaturedSpeciesBlock: React.FC<{ data: FeaturedSpeciesData }> = ({ data }) => {
  const count = data.count || 4;
  const species = SPECIES_DATA.slice(0, count);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            {data.heading || 'Featured Species Guides'}
          </h2>
          {data.subtitle && (
            <p className="mt-2 text-slate-600 dark:text-stone-400 max-w-2xl">{data.subtitle}</p>
          )}
        </div>
        {data.showViewAll !== false && (
          <Link
            className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-green-400 transition-colors"
            to="/species"
          >
            View all species
            <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {species.map((s) => (
          <SpeciesCard key={s.id} species={s} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedSpeciesBlock;
