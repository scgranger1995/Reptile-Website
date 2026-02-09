import React, { useState } from 'react';
import { PageHero } from '../components/ui/PageHero';
import { SpeciesCard } from '../components/ui/SpeciesCard';
import { SPECIES_DATA } from '../data/species';
import { Difficulty } from '../types';

const SpeciesIndexPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? SPECIES_DATA : SPECIES_DATA.filter((s) => s.difficulty === filter);

  return (
    <>
      <PageHero
        title="Species Directory"
        subtitle="Explore our comprehensive species profiles with detailed care requirements, habitat setups, and expert tips."
        badge="50+ Species"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap gap-2">
          {['all', Difficulty.BEGINNER, Difficulty.INTERMEDIATE, Difficulty.EXPERT].map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === d
                  ? 'bg-primary text-background-dark'
                  : 'bg-stone-100 dark:bg-white/5 text-slate-600 dark:text-stone-300 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {d === 'all' ? 'All Species' : d}
            </button>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((species) => (
            <SpeciesCard key={species.id} species={species} />
          ))}
        </div>
      </section>
    </>
  );
};

export default SpeciesIndexPage;
