import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const gearCategories = [
  { name: 'Heating Equipment', icon: 'local_fire_department', description: 'Heat mats, ceramic heat emitters, radiant heat panels' },
  { name: 'UVB Lighting', icon: 'light_mode', description: 'Linear UVB tubes, mercury vapor bulbs, fixtures' },
  { name: 'Substrates', icon: 'landscape', description: 'Bioactive soil mixes, coconut fiber, cypress mulch' },
  { name: 'Enclosure Hardware', icon: 'hardware', description: 'Locks, hinges, ventilation screens, glass doors' },
  { name: 'Décor & Hides', icon: 'forest', description: 'Cork bark, driftwood, artificial plants, hide boxes' },
  { name: 'Feeding Supplies', icon: 'restaurant', description: 'Tongs, bowls, calcium powder, vitamin supplements' },
  { name: 'Monitoring', icon: 'thermostat', description: 'Digital thermometers, hygrometers, thermostats' },
  { name: 'Cleaning', icon: 'cleaning_services', description: 'Reptile-safe disinfectants, spot cleaners, tools' },
];

const ShopPage: React.FC = () => {
  const { config } = usePageConfig('shop');

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  return (
    <>
      <PageHero
        title="Shop"
        subtitle="Curated gear recommendations from experienced keepers. Quality equipment for healthy reptiles."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-8 text-center mb-12">
          <span className="material-symbols-outlined text-5xl text-primary mb-4">storefront</span>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Coming Soon</h2>
          <p className="mt-2 max-w-lg mx-auto text-slate-600 dark:text-stone-400">
            We're building a curated shop with affiliate links to the best reptile gear. Subscribe to get notified when it launches.
          </p>
        </div>

        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">Gear Categories</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gearCategories.map((cat) => (
            <div key={cat.name} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6 hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-3xl text-primary mb-3">{cat.icon}</span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{cat.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-stone-400">{cat.description}</p>
            </div>
          ))}
        </div>
      </section>

      <NewsletterCTA />
    </>
  );
};

export default ShopPage;
