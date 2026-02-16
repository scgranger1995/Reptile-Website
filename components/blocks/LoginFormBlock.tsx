import React, { useState } from 'react';

const LoginFormBlock: React.FC<{ data: Record<string, any> }> = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-md px-4 pb-24 sm:px-6 lg:px-8">
      {submitted ? (
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-12 text-center">
          <span className="material-symbols-outlined text-5xl text-primary mb-4">check_circle</span>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Login feature coming soon</h2>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Password</label>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Your password"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors"
          >
            Sign In
          </button>
        </form>
      )}
    </section>
  );
};

export default LoginFormBlock;
