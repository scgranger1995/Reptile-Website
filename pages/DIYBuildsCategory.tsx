import React from 'react';
import { useParams } from 'react-router-dom';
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

const categoryTitles: Record<string, string> = {
  'wood-enclosures': 'Wood Enclosure Builds',
  'pvc-builds': 'PVC Enclosure Builds',
  'backgrounds': 'Background & Decor Builds',
  'electronics': 'Electronics & Automation',
};

const DIYBuildsCategory: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const filtered = DIY_PROJECTS_DATA.filter((p) => p.diyCategory === category);
  const title = categoryTitles[category || ''] || 'DIY Builds';

  return (
    <>
      <PageHero
        title={title}
        subtitle={`Browse our ${title.toLowerCase()} tutorials and step-by-step guides.`}
      />
      <CategoryFilter items={categories} activeValue={`/diy-builds/${category}`} />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-stone-400 py-12">No builds found in this category yet. Check back soon!</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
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
        )}
      </section>
    </>
  );
};

export default DIYBuildsCategory;
