import React, { useState } from 'react';
import { PageHero } from '../components/ui/PageHero';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const ContactPage: React.FC = () => {
  const { config } = usePageConfig('contact');
  const [submitted, setSubmitted] = useState(false);

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Have a question, suggestion, or want to collaborate? We'd love to hear from you."
      />

      <section className="mx-auto max-w-2xl px-4 pb-24 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-12 text-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">check_circle</span>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Message Sent!</h2>
            <p className="mt-2 text-slate-600 dark:text-stone-400">Thanks for reaching out. We'll get back to you as soon as possible.</p>
            <button onClick={() => setSubmitted(false)} className="mt-6 rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors">
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Name</label>
              <input type="text" name="name" required className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
              <input type="email" name="email" required className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Subject</label>
              <select name="subject" required className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent">
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="care">Care Guide Question</option>
                <option value="diy">DIY Build Help</option>
                <option value="collab">Collaboration</option>
                <option value="bug">Report a Bug</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Message</label>
              <textarea name="message" required rows={6} className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none" placeholder="Tell us what's on your mind..." />
            </div>
            <button type="submit" className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors">
              Send Message
            </button>
          </form>
        )}
      </section>
    </>
  );
};

export default ContactPage;
