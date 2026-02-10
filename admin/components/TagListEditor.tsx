import React, { useState, useCallback } from 'react';

interface TagListEditorProps {
  tags?: string[];
  value?: string[];
  onChange: (tags: string[]) => void;
  label: string;
  placeholder?: string;
}

const TagListEditor: React.FC<TagListEditorProps> = ({
  tags: tagsProp,
  value: valueProp,
  onChange,
  label,
  placeholder = 'Add a tag...',
}) => {
  const value = tagsProp ?? valueProp ?? [];
  const [inputValue, setInputValue] = useState('');

  const addTags = useCallback(
    (raw: string) => {
      const newTags = raw
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0 && !value.includes(t));
      if (newTags.length > 0) {
        onChange([...value, ...newTags]);
      }
      setInputValue('');
    },
    [value, onChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (inputValue.trim()) {
          addTags(inputValue);
        }
      }
    },
    [inputValue, addTags]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      const pasted = e.clipboardData.getData('text');
      if (pasted.includes(',')) {
        e.preventDefault();
        addTags(pasted);
      }
    },
    [addTags]
  );

  const removeTag = useCallback(
    (tagToRemove: string) => {
      onChange(value.filter((tag) => tag !== tagToRemove));
    },
    [value, onChange]
  );

  return (
    <div>
      <label className="block text-sm font-medium text-white mb-2">
        {label}
      </label>

      {/* Tag Chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 bg-primary/15 text-primary text-sm px-3 py-1 rounded-full"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="hover:text-white transition-colors ml-0.5"
                aria-label={`Remove ${tag}`}
              >
                <span className="material-symbols-outlined text-sm">
                  close
                </span>
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input Row */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <button
          type="button"
          onClick={() => {
            if (inputValue.trim()) addTags(inputValue);
          }}
          className="border border-stone-700 text-stone-300 px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors text-sm"
        >
          Add
        </button>
      </div>
      <p className="mt-1 text-xs text-stone-500">
        Press Enter or paste comma-separated values
      </p>
    </div>
  );
};

export default TagListEditor;
