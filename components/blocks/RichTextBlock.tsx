import React from 'react';

interface RichTextData {
  content: string;
}

const RichTextBlock: React.FC<{ data: RichTextData }> = ({ data }) => (
  <div
    className="mx-auto max-w-4xl px-4 py-8 prose dark:prose-invert"
    dangerouslySetInnerHTML={{ __html: data.content }}
  />
);

export default RichTextBlock;
