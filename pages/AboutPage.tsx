import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const values = [
  { icon: 'favorite', title: 'Animal Welfare First', description: 'Every piece of advice we publish prioritizes the health and well-being of animals above all else.' },
  { icon: 'science', title: 'Evidence-Based', description: 'Our guides are backed by veterinary science, peer-reviewed research, and decades of keeping experience.' },
  { icon: 'groups', title: 'Community Driven', description: 'We learn from our community of keepers and share knowledge openly to raise the standard of care.' },
  { icon: 'eco', title: 'Conservation Minded', description: 'We support captive-bred animals, ethical sourcing, and habitat conservation efforts worldwide.' },
];

const AboutPage: React.FC = () => {
  const { config } = usePageConfig('about');

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  return (
    <>
      <PageHero
        title="About Tiny Tails and Scales"
        subtitle="Our mission is to empower reptile keepers with the knowledge and tools to provide exceptional care."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Our Story</h2>
          <p className="text-slate-600 dark:text-stone-300 leading-relaxed">
            Tiny Tails and Scales was born from a simple frustration: finding reliable, modern reptile care information shouldn't be this hard. Too many outdated care sheets, conflicting advice, and one-size-fits-all guides were leading new keepers astray. We set out to build the resource we wished we had when we started keeping reptiles.
          </p>
          <p className="text-slate-600 dark:text-stone-300 leading-relaxed">
            Today, we combine expert veterinary knowledge with hands-on building expertise to create the most comprehensive reptile husbandry platform online. From detailed species profiles to step-by-step DIY enclosure plans, everything we publish is designed to help your animals thrive.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl">{v.icon}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-stone-400">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <NewsletterCTA />
    </>
  );
};

export default AboutPage;
