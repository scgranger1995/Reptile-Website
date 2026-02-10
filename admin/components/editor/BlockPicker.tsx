import React, { useState } from 'react';
import type { BlockType } from '../../../types-page-editor';
import { BLOCK_LABELS, BLOCK_ICONS } from '../../../components/blocks';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: BlockType) => void;
}

const CATEGORIES: { label: string; types: BlockType[] }[] = [
  {
    label: 'Heroes & Banners',
    types: ['hero-large', 'hero-page', 'image-banner', 'coming-soon-banner'],
  },
  {
    label: 'Content',
    types: ['text-section', 'rich-text', 'values-grid', 'stats-bar'],
  },
  {
    label: 'Data Grids',
    types: ['featured-species', 'featured-diy', 'article-grid', 'species-grid', 'gear-categories'],
  },
  {
    label: 'Forms',
    types: ['contact-form', 'subscribe-form', 'login-form', 'newsletter-cta'],
  },
  {
    label: 'Navigation & Layout',
    types: ['breadcrumb', 'category-filter', 'cta-buttons', 'spacer', 'four-oh-four'],
  },
];

const BlockPicker: React.FC<Props> = ({ isOpen, onClose, onSelect }) => {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filteredCategories = CATEGORIES.map((cat) => ({
    ...cat,
    types: cat.types.filter((type) =>
      BLOCK_LABELS[type].toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.types.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[80vh] bg-[#1C241D] border border-stone-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Add Block</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Search */}
        <div className="px-6 py-3 border-b border-stone-700">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blocks..."
            autoFocus
            className="w-full rounded-lg border border-stone-700 bg-[#151C16] px-4 py-2.5 text-sm text-white placeholder-stone-500 focus:border-primary focus:outline-none"
          />
        </div>

        {/* Block grid */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {filteredCategories.map((cat) => (
            <div key={cat.label} className="mb-6 last:mb-0">
              <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">
                {cat.label}
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {cat.types.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      onSelect(type);
                      onClose();
                    }}
                    className="flex flex-col items-center gap-2 rounded-xl border border-stone-700 bg-[#151C16] p-4 hover:border-primary hover:bg-primary/5 transition-colors text-center"
                  >
                    <span className="material-symbols-outlined text-2xl text-primary">
                      {BLOCK_ICONS[type]}
                    </span>
                    <span className="text-xs font-medium text-stone-300">
                      {BLOCK_LABELS[type]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlockPicker;
