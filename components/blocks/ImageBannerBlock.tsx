import React from 'react';

interface ImageBannerData {
  src?: string;
  alt?: string;
  height?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
}

const HEIGHT_MAP: Record<string, string> = {
  sm: 'h-48',
  md: 'h-64',
  lg: 'h-96',
};

const ImageBannerBlock: React.FC<{ data: ImageBannerData }> = ({ data }) => {
  const h = HEIGHT_MAP[data.height || 'md'] || 'h-64';
  const rounded = data.rounded !== false ? 'rounded-2xl' : '';

  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      {data.src ? (
        <img
          src={data.src}
          alt={data.alt || ''}
          className={`w-full ${h} object-cover ${rounded}`}
        />
      ) : (
        <div className={`w-full ${h} ${rounded} bg-stone-200 dark:bg-stone-800 flex items-center justify-center`}>
          <span className="material-symbols-outlined text-4xl text-stone-400">image</span>
        </div>
      )}
    </section>
  );
};

export default ImageBannerBlock;
