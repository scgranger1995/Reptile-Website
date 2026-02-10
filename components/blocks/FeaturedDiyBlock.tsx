import React from 'react';
import { Link } from 'react-router-dom';
import { DIY_PROJECTS_DATA } from '../../data/diy-build-articles';
import { DIYProjectCard } from '../ui/DIYProjectCard';

interface FeaturedDiyData {
  heading?: string;
  subtitle?: string;
  count?: number;
  showViewAll?: boolean;
}

const FeaturedDiyBlock: React.FC<{ data: FeaturedDiyData }> = ({ data }) => {
  const count = data.count || 3;
  const projects = DIY_PROJECTS_DATA.slice(0, count);

  return (
    <section className="bg-sand/30 dark:bg-forest-green/20 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            {data.subtitle && (
              <span className="text-primary font-bold tracking-wider text-sm uppercase mb-1 block">
                {data.subtitle}
              </span>
            )}
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {data.heading || 'Latest DIY Enclosures'}
            </h2>
          </div>
          {data.showViewAll !== false && (
            <Link
              to="/diy-builds"
              className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-green-400 transition-colors"
            >
              View all builds
              <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
            </Link>
          )}
        </div>
        <div className="flex gap-6 overflow-x-auto hide-scroll pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {projects.map((project) => (
            <DIYProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDiyBlock;
