import React, { useState } from 'react';

interface SubscribeFormData {
  heading?: string;
  body?: string;
}

const SubscribeFormBlock: React.FC<{ data: SubscribeFormData }> = ({ data }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-2xl px-4 pb-24 sm:px-6 lg:px-8">
      {submitted ? (
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-12 text-center">
          <span className="material-symbols-outlined text-5xl text-primary mb-4">mark_email_read</span>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">You're Subscribed!</h2>
          <p className="mt-2 text-slate-600 dark:text-stone-400">
            Welcome to the community. Check your inbox for a confirmation email.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {data.heading && (
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{data.heading}</h2>
          )}
          {data.body && <p className="text-slate-600 dark:text-stone-400">{data.body}</p>}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
            <input
              type="email"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
};

export default SubscribeFormBlock;
