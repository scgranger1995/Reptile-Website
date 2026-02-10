import React from 'react';
import { Link } from 'react-router-dom';

interface FourOhFourData {
  heading?: string;
  body?: string;
  icon?: string;
}

const FourOhFourBlock: React.FC<{ data: FourOhFourData }> = ({ data }) => (
  <section className="mx-auto max-w-2xl px-4 py-24 text-center">
    <span className="material-symbols-outlined text-7xl text-primary mb-6">
      {data.icon || 'explore_off'}
    </span>
    <h1 className="font-display text-5xl font-black text-slate-900 dark:text-white mb-4">
      {data.heading || '404'}
    </h1>
    <p className="text-lg text-slate-600 dark:text-stone-400 mb-8">
      {data.body || "The page you're looking for doesn't exist or has been moved."}
    </p>
    <Link
      to="/"
      className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors"
    >
      <span className="material-symbols-outlined">home</span>
      Go Home
    </Link>
  </section>
);

export default FourOhFourBlock;
