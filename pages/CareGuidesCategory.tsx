import React from 'react';
import { useParams } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { CategoryFilter } from '../components/ui/CategoryFilter';
import { ArticleCard } from '../components/ui/ArticleCard';
import { CARE_GUIDE_ARTICLES } from '../data/care-guide-articles';

const categories = [
  { label: 'All', to: '/care-guides' },
  { label: 'Lizards', to: '/care-guides/lizards' },
  { label: 'Snakes', to: '/care-guides/snakes' },
  { label: 'Amphibians', to: '/care-guides/amphibians' },
  { label: 'Invertebrates', to: '/care-guides/invertebrates' },
];

const categoryTitles: Record<string, string> = {
  lizards: 'Lizard Care Guides',
  snakes: 'Snake Care Guides',
  amphibians: 'Amphibian Care Guides',
  invertebrates: 'Invertebrate Care Guides',
};

const CareGuidesCategory: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const filtered = CARE_GUIDE_ARTICLES.filter((a) => a.category === category);
  const title = categoryTitles[category || ''] || 'Care Guides';

  return (
    <>
      <PageHero
        title={title}
        subtitle={`Browse our collection of ${category} care articles written by experienced keepers.`}
      />
      <CategoryFilter items={categories} activeValue={`/care-guides/${category}`} />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-stone-400 py-12">No articles found in this category yet. Check back soon!</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard
                key={article.id}
                to={`/care-guides/article/${article.slug}`}
                image={article.image}
                category={article.category}
                title={article.title}
                excerpt={article.excerpt}
                date={article.date}
                readTime={article.readTime}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default CareGuidesCategory;
