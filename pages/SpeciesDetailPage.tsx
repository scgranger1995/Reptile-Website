import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { SPECIES_DATA } from '../data/species';
import { CARE_GUIDE_ARTICLES } from '../data/care-guide-articles';

const SpeciesDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const species = SPECIES_DATA.find((s) => s.slug === slug);

  if (!species) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Species Not Found</h1>
        <p className="mt-4 text-slate-600 dark:text-stone-400">The species profile you're looking for doesn't exist.</p>
        <Link to="/species" className="mt-6 inline-flex items-center text-primary font-bold hover:text-green-400">
          <span className="material-symbols-outlined mr-1">arrow_back</span> Back to Species
        </Link>
      </div>
    );
  }

  const relatedArticles = CARE_GUIDE_ARTICLES.filter((a) => a.relatedSpecies?.includes(species.slug)).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[
        { label: 'Species', to: '/species' },
        { label: species.name },
      ]} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="aspect-video w-full overflow-hidden rounded-xl mb-8">
              <img src={species.image} alt={species.name} className="h-full w-full object-cover" />
            </div>

            <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">{species.name}</h1>
            <p className="mt-1 text-lg italic text-slate-500 dark:text-stone-400">{species.scientificName}</p>
            <p className="mt-4 text-slate-600 dark:text-stone-300 leading-relaxed">{species.summary}</p>

            <div className="mt-8 space-y-8">
              {species.sections.map((section, i) => (
                <section key={i}>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
                  <p className="mt-3 text-slate-600 dark:text-stone-300 leading-relaxed">{section.content}</p>
                </section>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">Quick Facts</h2>
              <dl className="space-y-4">
                {[
                  { label: 'Scientific Name', value: species.scientificName },
                  { label: 'Difficulty', value: species.difficulty },
                  { label: 'Lifespan', value: species.lifespan },
                  { label: 'Adult Size', value: species.adultSize },
                  { label: 'Native Range', value: species.nativeRange },
                  { label: 'Diet', value: species.diet },
                ].map((fact) => (
                  <div key={fact.label} className="flex justify-between items-start border-b border-stone-100 dark:border-stone-800 pb-3 last:border-0">
                    <dt className="text-sm text-slate-500 dark:text-stone-400">{fact.label}</dt>
                    <dd className="text-sm font-medium text-slate-900 dark:text-white text-right max-w-[60%]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {species.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {relatedArticles.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">Related Care Guides</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((a) => (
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

export default SpeciesDetailPage;
