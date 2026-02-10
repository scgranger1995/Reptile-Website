import React from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const PrivacyPage: React.FC = () => {
  const { config } = usePageConfig('privacy');

  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  return (
    <>
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
          <p className="text-sm text-slate-500 dark:text-stone-400">Last updated: January 1, 2025</p>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">1. Information We Collect</h2>
            <p className="text-slate-600 dark:text-stone-300">We collect information you provide directly to us, such as your email address when subscribing to our newsletter. We also collect anonymous usage data through analytics to improve our content and user experience.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">2. How We Use Your Information</h2>
            <p className="text-slate-600 dark:text-stone-300">Your email address is used solely for sending newsletter updates, care tips, and DIY build notifications. We do not sell, trade, or share your personal information with third parties for marketing purposes.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">3. Cookies</h2>
            <p className="text-slate-600 dark:text-stone-300">We use essential cookies to ensure the website functions properly and analytics cookies to understand how visitors use our site. You can disable cookies in your browser settings, though this may affect functionality.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">4. Data Security</h2>
            <p className="text-slate-600 dark:text-stone-300">We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">5. Your Rights</h2>
            <p className="text-slate-600 dark:text-stone-300">You have the right to access, correct, or delete your personal data. You can unsubscribe from our newsletter at any time using the link in any email. For data deletion requests, please contact us through our contact page.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">6. Contact</h2>
            <p className="text-slate-600 dark:text-stone-300">If you have questions about this privacy policy, please reach out through our contact page.</p>
          </section>
        </div>
      </article>
    </>
  );
};

export default PrivacyPage;
