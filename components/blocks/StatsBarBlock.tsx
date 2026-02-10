import React from 'react';

interface StatsBarData {
  stats?: { label: string; value: string }[];
}

const StatsBarBlock: React.FC<{ data: StatsBarData }> = ({ data }) => (
  <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-center justify-center gap-8 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] py-8 px-6">
      {(data.stats || []).map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
          <p className="text-xs text-stone-500 uppercase tracking-wider mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default StatsBarBlock;
