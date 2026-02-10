import React from 'react';

interface ComingSoonBannerData {
  icon?: string;
  heading?: string;
  body?: string;
}

const ComingSoonBannerBlock: React.FC<{ data: ComingSoonBannerData }> = ({ data }) => (
  <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
    <div className="rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-8 text-center mb-12">
      <span className="material-symbols-outlined text-5xl text-primary mb-4">
        {data.icon || 'storefront'}
      </span>
      <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        {data.heading || 'Coming Soon'}
      </h2>
      {data.body && (
        <p className="mt-2 max-w-lg mx-auto text-slate-600 dark:text-stone-400">{data.body}</p>
      )}
    </div>
  </section>
);

export default ComingSoonBannerBlock;
