import React, { useState } from 'react';

export const NewsletterCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-forest-green px-6 py-16 sm:px-16 sm:py-20 lg:px-24">
        <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="relative flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-primary backdrop-blur-md">
            <span className="material-symbols-outlined text-3xl">mail</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Join the Colony</h2>
          <p className="mx-auto mt-4 max-w-lg text-stone-300">
            Get weekly build tips, husbandry updates, and exclusive DIY plans delivered straight to your inbox.
          </p>
          {submitted ? (
            <div className="mt-8 flex items-center gap-2 text-primary font-bold">
              <span className="material-symbols-outlined">check_circle</span>
              Welcome to the colony! Check your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
              <input
                className="w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder:text-stone-400 focus:ring-2 focus:ring-primary backdrop-blur-sm"
                placeholder="Enter your email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="w-full whitespace-nowrap rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors sm:w-auto"
                type="submit"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-stone-400">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  );
};
