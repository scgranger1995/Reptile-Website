import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  to: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime?: string;
}

export const ArticleCard: React.FC<Props> = ({ to, image, category, title, excerpt, date, readTime }) => {
  return (
    <Link to={to} className="group rounded-xl bg-white dark:bg-[#1C241D] border border-stone-200 dark:border-stone-800 overflow-hidden hover:shadow-xl transition-all duration-300 block">
      <div className="aspect-video w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <span className="text-xs font-bold text-primary uppercase tracking-wide">{category}</span>
        <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">{title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-stone-400 line-clamp-2">{excerpt}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-stone-500">
          <span>{date}</span>
          {readTime && (
            <>
              <span>&middot;</span>
              <span>{readTime}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
};
