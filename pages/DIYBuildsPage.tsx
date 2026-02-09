import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { CategoryFilter } from '../components/ui/CategoryFilter';
import { ArticleCard } from '../components/ui/ArticleCard';
import { DIY_PROJECTS_DATA } from '../data/diy-build-articles';

const categories = [
  { label: 'All', to: '/diy-builds' },
  { label: 'Wood Enclosures', to: '/diy-builds/wood-enclosures' },
  { label: 'PVC Builds', to: '/diy-builds/pvc-builds' },
  { label: 'Backgrounds', to: '/diy-builds/backgrounds' },
  { label: 'Electronics', to: '/diy-builds/electronics' },
];

const DIYBuildsPage: React.FC = () => {
  return (
    <>
      <PageHero
        title="DIY Builds"
        subtitle="Step-by-step enclosure blueprints and build tutorials. From beginner wood builds to advanced electronics."
        badge="Community Verified"
      />
      <CategoryFilter items={categories} activeValue="/diy-builds" />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIY_PROJECTS_DATA.map((project) => (
            <ArticleCard
              key={project.id}
              to={`/diy-builds/article/${project.slug}`}
              image={project.image}
              category={project.category}
              title={project.title}
              excerpt={project.description}
              date={project.time}
              readTime={project.cost}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default DIYBuildsPage;
