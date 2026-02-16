import React from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const TermsPage: React.FC = () => {
  const { config } = usePageConfig('terms');

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  return (
    <>
      <Breadcrumb items={[{ label: 'Terms of Service' }]} />
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white mb-8">Terms of Service</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
          <p className="text-sm text-slate-500 dark:text-stone-400">Last updated: January 1, 2025</p>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
            <p className="text-slate-600 dark:text-stone-300">By accessing and using Tiny Tails and Scales, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">2. Use of Content</h2>
            <p className="text-slate-600 dark:text-stone-300">All content on this website, including care guides, DIY instructions, and species profiles, is provided for informational purposes only. While we strive for accuracy, we are not liable for any outcomes resulting from following our guides. Always consult with a qualified reptile veterinarian for medical concerns.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">3. DIY Safety Disclaimer</h2>
            <p className="text-slate-600 dark:text-stone-300">DIY build guides involve the use of power tools and potentially hazardous materials. By following our guides, you acknowledge that you do so at your own risk. Always wear appropriate safety equipment and follow manufacturer guidelines for all tools and materials.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">4. Intellectual Property</h2>
            <p className="text-slate-600 dark:text-stone-300">All content, images, and designs on Tiny Tails and Scales are protected by copyright. You may share our content with attribution but may not reproduce it for commercial purposes without written permission.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">5. User Conduct</h2>
            <p className="text-slate-600 dark:text-stone-300">Users agree not to misuse the platform, submit harmful content, or engage in any activity that could damage the website or its community. We reserve the right to restrict access to users who violate these terms.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">6. Changes to Terms</h2>
            <p className="text-slate-600 dark:text-stone-300">We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the new terms.</p>
          </section>
        </div>
      </article>
    </>
  );
};

export default TermsPage;
