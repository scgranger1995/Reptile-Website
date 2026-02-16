import React, { useState } from 'react';

interface ContactFormData {
  heading?: string;
  subjects?: string[];
}

const ContactFormBlock: React.FC<{ data: ContactFormData }> = ({ data }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const subjects = data.subjects || [
    'General Inquiry',
    'Care Guide Question',
    'DIY Build Help',
    'Collaboration',
    'Report a Bug',
  ];

  return (
    <section className="mx-auto max-w-2xl px-4 pb-24 sm:px-6 lg:px-8">
      {submitted ? (
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-12 text-center">
          <span className="material-symbols-outlined text-5xl text-primary mb-4">check_circle</span>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Message Sent!</h2>
          <p className="mt-2 text-slate-600 dark:text-stone-400">
            Thanks for reaching out. We'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Subject</label>
            <select
              name="subject"
              required
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select a subject</option>
              {subjects.map((s) => (
                <option key={s} value={s.toLowerCase().replace(/\s+/g, '-')}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Message</label>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C241D] px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Tell us what's on your mind..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
};

export default ContactFormBlock;
