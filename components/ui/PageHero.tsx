import React from 'react';

interface Props {
  title: string;
  subtitle: string;
  badge?: string;
}

export const PageHero: React.FC<Props> = ({ title, subtitle, badge }) => {
  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-forest-green dark:bg-[#1a2e1c] px-6 py-12 sm:px-12 sm:py-16">
        <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
        <div className="relative text-center">
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              {badge}
            </div>
          )}
          <h1 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-300">{subtitle}</p>
        </div>
      </div>
    </section>
  );
};
