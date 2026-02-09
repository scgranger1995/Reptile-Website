import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { CARE_GUIDE_ARTICLES } from '../data/care-guide-articles';

const CareGuideArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = CARE_GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Article Not Found</h1>
        <p className="mt-4 text-slate-600 dark:text-stone-400">The article you're looking for doesn't exist.</p>
        <Link to="/care-guides" className="mt-6 inline-flex items-center text-primary font-bold hover:text-green-400">
          <span className="material-symbols-outlined mr-1">arrow_back</span> Back to Care Guides
        </Link>
      </div>
    );
  }

  const related = CARE_GUIDE_ARTICLES.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[
        { label: 'Care Guides', to: '/care-guides' },
        { label: article.category.charAt(0).toUpperCase() + article.category.slice(1), to: `/care-guides/${article.category}` },
        { label: article.title },
      ]} />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <span className="text-xs font-bold text-primary uppercase tracking-wide">{article.category}</span>
          <h1 className="mt-2 font-display text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">{article.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-stone-400">
            <span>By {article.author}</span>
            <span>&middot;</span>
            <span>{article.date}</span>
            <span>&middot;</span>
            <span>{article.readTime}</span>
            <span>&middot;</span>
            <span className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${article.difficulty === 'Beginner' ? 'bg-terracotta/20 text-terracotta' : article.difficulty === 'Expert' ? 'bg-red-500/20 text-red-400' : 'bg-stone-200 dark:bg-stone-700 text-slate-600 dark:text-stone-300'}`}>
              {article.difficulty}
            </span>
          </div>
        </header>

        <div className="aspect-video w-full overflow-hidden rounded-xl mb-8">
          <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary">
          {article.sections.map((section, i) => (
            <section key={i} className="mb-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
              <p className="mt-3 text-slate-600 dark:text-stone-300 leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <Link key={a.id} to={`/care-guides/article/${a.slug}`} className="group rounded-xl bg-white dark:bg-[#1C241D] border border-stone-200 dark:border-stone-800 overflow-hidden hover:shadow-xl transition-all duration-300 block p-5">
                <span className="text-xs font-bold text-primary uppercase tracking-wide">{a.category}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-stone-400 line-clamp-2">{a.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <NewsletterCTA />
    </>
  );
};

export default CareGuideArticle;
