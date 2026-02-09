import React from 'react';
import { Link } from 'react-router-dom';
import { DIYProject } from '../../types';

interface Props {
  project: DIYProject;
}

export const DIYProjectCard: React.FC<Props> = ({ project }) => {
  return (
    <Link to={`/diy-builds/article/${project.slug}`} className="min-w-[300px] md:min-w-[380px] group rounded-xl bg-white dark:bg-[#1C241D] border border-stone-200 dark:border-stone-800 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer block">
      <div className="aspect-video w-full overflow-hidden">
        <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-bold ${project.category === 'Bioactive' ? 'text-primary' : 'text-terracotta'} uppercase tracking-wide`}>{project.category}</span>
          <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
            <span className="material-symbols-outlined text-[16px]">schedule</span> {project.time}
          </div>
        </div>
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-stone-400 line-clamp-2 mb-4">{project.description}</p>
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-6 w-6 rounded-full bg-stone-300 border-2 border-white dark:border-[#1C241D]"></div>
              ))}
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-stone-500">{project.builds} builds</span>
          </div>
          <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center">View Plan <span className="material-symbols-outlined text-lg ml-1">arrow_right</span></span>
        </div>
      </div>
    </Link>
  );
};
