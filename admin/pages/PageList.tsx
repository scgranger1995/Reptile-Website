import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { PageConfig } from '../../types-page-editor';
import { getAllPages } from '../../services/admin-api';

const PageList: React.FC = () => {
  const [pages, setPages] = useState<PageConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAllPages()
      .then(setPages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="material-symbols-outlined text-3xl text-primary animate-spin">progress_activity</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-800/50 bg-red-900/20 p-6 text-center">
        <span className="material-symbols-outlined text-3xl text-red-400 mb-2">error</span>
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Pages</h1>
        <p className="text-sm text-stone-400 mt-1">Edit the visual layout and content of your site pages</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.id}
            to={`/admin/pages/${page.id}/edit`}
            className="group rounded-xl border border-stone-800 bg-[#1C241D] p-5 hover:border-primary/50 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="material-symbols-outlined text-2xl text-primary">web</span>
              <div className="flex items-center gap-2">
                {page.publishedAt ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-400/10 px-2 py-0.5 rounded">
                    Published
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-stone-500 bg-stone-500/10 px-2 py-0.5 rounded">
                    Draft
                  </span>
                )}
              </div>
            </div>
            <h3 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
              {page.title}
            </h3>
            <p className="text-xs text-stone-500 mt-1 font-mono">{page.route}</p>
            <p className="text-xs text-stone-600 mt-2">
              {page.blocks.length} block{page.blocks.length !== 1 ? 's' : ''}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PageList;
