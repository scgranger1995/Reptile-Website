import React, { useState, useEffect } from 'react';
import { slugify } from '../utils/slugify';

interface SlugFieldProps {
  value: string;
  onChange: (slug: string) => void;
  sourceValue: string;
  label?: string;
}

const SlugField: React.FC<SlugFieldProps> = ({
  value,
  onChange,
  sourceValue,
  label = 'Slug',
}) => {
  const [autoMode, setAutoMode] = useState(true);

  useEffect(() => {
    if (autoMode && sourceValue) {
      onChange(slugify(sourceValue));
    }
  }, [autoMode, sourceValue, onChange]);

  const toggleAutoMode = () => {
    const nextAuto = !autoMode;
    setAutoMode(nextAuto);
    if (nextAuto && sourceValue) {
      onChange(slugify(sourceValue));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-white">{label}</label>
        <button
          type="button"
          onClick={toggleAutoMode}
          className={`text-xs px-2 py-1 rounded transition-colors ${
            autoMode
              ? 'bg-primary/15 text-primary'
              : 'bg-stone-800 text-stone-400 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">
              {autoMode ? 'link' : 'edit'}
            </span>
            {autoMode ? 'Auto' : 'Manual'}
          </span>
        </button>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => {
          if (!autoMode) {
            onChange(e.target.value);
          }
        }}
        readOnly={autoMode}
        placeholder="url-slug"
        className={`w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
          autoMode ? 'opacity-70 cursor-not-allowed' : ''
        }`}
      />

      {value && (
        <p className="mt-1 text-xs text-stone-500">
          URL path: /{value}
        </p>
      )}
    </div>
  );
};

export default SlugField;
