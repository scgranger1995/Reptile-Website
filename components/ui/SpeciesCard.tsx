import React from 'react';
import { Link } from 'react-router-dom';
import { SpeciesGuide } from '../../types';

interface Props {
  species: SpeciesGuide;
}

export const SpeciesCard: React.FC<Props> = ({ species }) => {
  return (
    <Link to={`/species/${species.slug}`} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-stone-900 shadow-lg cursor-pointer">
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
        <img src={species.image} alt={species.name} className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      <div className="relative p-5">
        <span className={`mb-2 inline-block rounded ${species.difficulty === 'Beginner' ? 'bg-terracotta' : species.difficulty === 'Expert' ? 'bg-red-700' : 'bg-stone-600'} px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white`}>
          {species.difficulty}
        </span>
        <h3 className="font-display text-xl font-bold text-white">{species.name}</h3>
        <div className="mt-2 h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
          <p className="text-xs text-stone-300">{species.tags.join(' \u2022 ')}</p>
          <span className="mt-3 inline-flex items-center text-xs font-bold text-primary">Read Guide <span className="material-symbols-outlined text-sm ml-1">chevron_right</span></span>
        </div>
      </div>
    </Link>
  );
};
