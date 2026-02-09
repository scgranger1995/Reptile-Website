import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { DIY_PROJECTS_DATA } from '../data/diy-build-articles';
import { SPECIES_DATA } from '../data/species';

const DIYBuildArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = DIY_PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Build Not Found</h1>
        <p className="mt-4 text-slate-600 dark:text-stone-400">The build tutorial you're looking for doesn't exist.</p>
        <Link to="/diy-builds" className="mt-6 inline-flex items-center text-primary font-bold hover:text-green-400">
          <span className="material-symbols-outlined mr-1">arrow_back</span> Back to DIY Builds
        </Link>
      </div>
    );
  }

  const suitableSpeciesData = SPECIES_DATA.filter((s) => project.suitableSpecies.includes(s.slug));

  return (
    <>
      <Breadcrumb items={[
        { label: 'DIY Builds', to: '/diy-builds' },
        { label: project.title },
      ]} />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <span className="text-xs font-bold text-primary uppercase tracking-wide">{project.category}</span>
          <h1 className="mt-2 font-display text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">{project.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-stone-400">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">schedule</span> {project.time}
            </div>
            <span>&middot;</span>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">payments</span> {project.cost}
            </div>
            <span>&middot;</span>
            <span className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${project.difficulty === 'Beginner' ? 'bg-terracotta/20 text-terracotta' : project.difficulty === 'Expert' ? 'bg-red-500/20 text-red-400' : 'bg-stone-200 dark:bg-stone-700 text-slate-600 dark:text-stone-300'}`}>
              {project.difficulty}
            </span>
          </div>
        </header>

        <div className="aspect-video w-full overflow-hidden rounded-xl mb-8">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
        </div>

        <p className="text-lg text-slate-600 dark:text-stone-300 leading-relaxed mb-8">{project.description}</p>

        {/* Materials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">inventory_2</span> Materials
            </h2>
            <ul className="space-y-2">
              {project.materials.map((m, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-stone-300">
                  <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">construction</span> Tools
            </h2>
            <ul className="space-y-2">
              {project.tools.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-stone-300">
                  <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-8 mb-10">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Build Instructions</h2>
          {project.steps.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-background-dark font-bold text-sm">
                {i + 1}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{step.heading}</h3>
                <p className="mt-2 text-slate-600 dark:text-stone-300 leading-relaxed">{step.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Suitable species */}
        {suitableSpeciesData.length > 0 && (
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">Suitable Species</h2>
            <div className="flex flex-wrap gap-3">
              {suitableSpeciesData.map((s) => (
                <Link key={s.id} to={`/species/${s.slug}`} className="flex items-center gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-3 hover:border-primary transition-colors">
                  <img src={s.image} alt={s.name} className="h-10 w-10 rounded-lg object-cover" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{s.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <NewsletterCTA />
    </>
  );
};

export default DIYBuildArticle;
