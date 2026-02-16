import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const LoginPage: React.FC = () => {
  const { config } = usePageConfig('login');
  const [showBanner, setShowBanner] = useState(false);

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowBanner(true);
  };

  return (
    <section className="mx-auto max-w-md px-4 py-24 sm:px-6">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="material-symbols-outlined text-3xl">person</span>
        </div>
        <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white">Welcome Back</h1>
        <p className="mt-2 text-slate-600 dark:text-stone-400">Sign in to your account</p>
      </div>

      {showBanner && (
        <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-center">
          <span className="material-symbols-outlined text-primary text-2xl mb-2">construction</span>
          <p className="font-bold text-slate-900 dark:text-white">Coming Soon</p>
          <p className="text-sm text-slate-600 dark:text-stone-400">User accounts are currently under development. Subscribe to get notified when they launch!</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
          <input type="email" name="email" autoComplete="email" required className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="your@email.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Password</label>
          <input type="password" name="password" autoComplete="current-password" required className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Enter password" />
        </div>
        <button type="submit" className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors">
          Sign In
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-stone-400">
        Don't have an account?{' '}
        <Link to="/subscribe" className="font-bold text-primary hover:text-green-400">Subscribe instead</Link>
      </p>
    </section>
  );
};

export default LoginPage;
