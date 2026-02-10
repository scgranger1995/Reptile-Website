import React, { useState } from 'react';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const benefits = [
  { icon: 'mail', title: 'Weekly Care Tips', description: 'Expert husbandry advice delivered every week' },
  { icon: 'construction', title: 'Exclusive Build Plans', description: 'Early access to new DIY enclosure blueprints' },
  { icon: 'local_offer', title: 'Gear Deals', description: 'Exclusive discounts on recommended equipment' },
  { icon: 'groups', title: 'Community Access', description: 'Join our private keeper community (coming soon)' },
];

const SubscribePage: React.FC = () => {
  const { config } = usePageConfig('subscribe');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          <span className="material-symbols-outlined text-[16px]">star</span>
          Free Newsletter
        </div>
        <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white sm:text-5xl">Join the Colony</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-stone-400">
          Join thousands of reptile keepers who get weekly care tips, build plans, and gear recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-12">
        {benefits.map((b) => (
          <div key={b.title} className="flex items-start gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C241D] p-5">
            <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <span className="material-symbols-outlined">{b.icon}</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">{b.title}</h3>
              <p className="text-sm text-slate-600 dark:text-stone-400">{b.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-forest-green px-6 py-12 sm:px-12">
        <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="relative text-center">
          {submitted ? (
            <div>
              <span className="material-symbols-outlined text-5xl text-primary mb-4">celebration</span>
              <h2 className="font-display text-2xl font-bold text-white">Welcome to the Colony!</h2>
              <p className="mt-2 text-stone-300">Check your inbox for a welcome email with your first batch of care tips.</p>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold text-white mb-2">Start Your Journey</h2>
              <p className="text-stone-300 mb-6">No spam, ever. Unsubscribe anytime.</p>
              <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  className="w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder:text-stone-400 focus:ring-2 focus:ring-primary backdrop-blur-sm"
                  placeholder="Enter your email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="whitespace-nowrap rounded-lg bg-primary px-8 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors" type="submit">
                  Subscribe
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-slate-500 dark:text-stone-500">Trusted by 2,000+ reptile keepers worldwide</p>
        <div className="mt-4 flex justify-center -space-x-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-8 w-8 rounded-full bg-stone-300 dark:bg-stone-600 border-2 border-white dark:border-background-dark"></div>
          ))}
          <div className="flex h-8 items-center justify-center rounded-full bg-primary/10 px-3 text-xs font-bold text-primary border-2 border-white dark:border-background-dark">+2k</div>
        </div>
      </div>
    </section>
  );
};

export default SubscribePage;
