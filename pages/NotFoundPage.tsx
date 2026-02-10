import React from 'react';
import { Link } from 'react-router-dom';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const NotFoundPage: React.FC = () => {
  const { config } = usePageConfig('not-found');

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
      <div className="mb-6">
        <span className="font-display text-8xl font-black text-primary">404</span>
      </div>
      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">This habitat doesn't exist yet</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-stone-400">
        The page you're looking for has wandered off into the wild. Let's get you back to familiar territory.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-background-dark hover:bg-green-400 transition-colors">
          <span className="material-symbols-outlined">home</span>
          Back to Home
        </Link>
        <Link to="/species" className="flex h-12 items-center gap-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-forest-green px-6 text-base font-medium text-slate-900 dark:text-white hover:bg-stone-50 dark:hover:bg-[#254128] transition-colors">
          Browse Species
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
