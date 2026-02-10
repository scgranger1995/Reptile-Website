import React from 'react';

interface TextSectionData {
  heading?: string;
  headingLevel?: 'h2' | 'h3';
  body?: string;
  lastUpdated?: string;
}

const TextSectionBlock: React.FC<{ data: TextSectionData }> = ({ data }) => {
  const HeadingTag = data.headingLevel === 'h3' ? 'h3' : 'h2';
  const headingClass =
    data.headingLevel === 'h3'
      ? 'font-display text-xl font-bold text-slate-900 dark:text-white mb-4'
      : 'font-display text-2xl font-bold text-slate-900 dark:text-white mb-4';

  const paragraphs = data.body ? data.body.split('\n\n') : [];

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      {data.lastUpdated && (
        <p className="text-sm text-stone-500 mb-4">Last updated: {data.lastUpdated}</p>
      )}
      {data.heading && <HeadingTag className={headingClass}>{data.heading}</HeadingTag>}
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="text-stone-600 dark:text-stone-300 leading-relaxed mb-4 last:mb-0">
          {paragraph}
        </p>
      ))}
    </section>
  );
};

export default TextSectionBlock;
