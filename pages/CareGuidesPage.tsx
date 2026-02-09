import React from 'react';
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

const CareGuidesPage: React.FC = () => {
  return (
    <>
      <PageHero
        title="Care Guides"
        subtitle="Expert-reviewed husbandry articles to help your animals thrive. From diet and habitat to health and handling."
        badge="Expert Reviewed"
      />
      <CategoryFilter items={categories} activeValue="/care-guides" />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARE_GUIDE_ARTICLES.map((article) => (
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
      </section>
    </>
  );
};

export default CareGuidesPage;
