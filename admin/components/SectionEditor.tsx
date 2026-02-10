import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { ArticleSection } from '../../types';

interface SectionEditorProps {
  sections?: ArticleSection[];
  value?: ArticleSection[];
  onChange: (sections: ArticleSection[]) => void;
  label?: string;
}

interface AutoResizeTextareaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minRows?: number;
}

const AutoResizeTextarea: React.FC<AutoResizeTextareaProps> = ({
  value,
  onChange,
  placeholder,
  minRows = 4,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={minRows}
      className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
    />
  );
};

const SectionEditor: React.FC<SectionEditorProps> = ({
  sections: sectionsProp,
  value: valueProp,
  onChange,
  label = 'Sections',
}) => {
  const value = sectionsProp ?? valueProp ?? [];
  const [collapsedSections, setCollapsedSections] = useState<Set<number>>(
    new Set()
  );
  const [pendingRemove, setPendingRemove] = useState<number | null>(null);

  const toggleCollapse = useCallback((index: number) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  const updateSection = useCallback(
    (index: number, field: keyof ArticleSection, fieldValue: string) => {
      const updated = value.map((section, i) =>
        i === index ? { ...section, [field]: fieldValue } : section
      );
      onChange(updated);
    },
    [value, onChange]
  );

  const addSection = useCallback(() => {
    onChange([...value, { heading: '', content: '' }]);
  }, [value, onChange]);

  const removeSection = useCallback(
    (index: number) => {
      onChange(value.filter((_, i) => i !== index));
      setPendingRemove(null);
      // Update collapsed state
      setCollapsedSections((prev) => {
        const next = new Set<number>();
        prev.forEach((i) => {
          if (i < index) next.add(i);
          else if (i > index) next.add(i - 1);
        });
        return next;
      });
    },
    [value, onChange]
  );

  const moveSection = useCallback(
    (index: number, direction: 'up' | 'down') => {
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= value.length) return;
      const updated = [...value];
      [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
      onChange(updated);

      // Update collapsed state to follow the moved sections
      setCollapsedSections((prev) => {
        const next = new Set<number>();
        prev.forEach((i) => {
          if (i === index) next.add(newIndex);
          else if (i === newIndex) next.add(index);
          else next.add(i);
        });
        return next;
      });
    },
    [value, onChange]
  );

  return (
    <div>
      <label className="block text-sm font-medium text-white mb-3">
        {label}
      </label>

      {value.length === 0 && (
        <p className="text-stone-500 text-sm mb-3">
          No sections yet. Click "Add Section" to get started.
        </p>
      )}

      <div className="space-y-3">
        {value.map((section, index) => {
          const isCollapsed = collapsedSections.has(index);
          const isConfirmingRemove = pendingRemove === index;

          return (
            <div
              key={index}
              className="bg-[#112112] border border-stone-700 rounded-lg overflow-hidden"
            >
              {/* Section Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-700/50">
                <span className="text-xs font-bold text-stone-500 bg-stone-800 px-2 py-0.5 rounded">
                  {index + 1}
                </span>
                <span className="flex-1 text-sm text-white truncate">
                  {section.heading || 'Untitled Section'}
                </span>

                {/* Move Up */}
                <button
                  type="button"
                  onClick={() => moveSection(index, 'up')}
                  disabled={index === 0}
                  className="p-1 text-stone-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Move up"
                >
                  <span className="material-symbols-outlined text-lg">
                    arrow_upward
                  </span>
                </button>

                {/* Move Down */}
                <button
                  type="button"
                  onClick={() => moveSection(index, 'down')}
                  disabled={index === value.length - 1}
                  className="p-1 text-stone-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Move down"
                >
                  <span className="material-symbols-outlined text-lg">
                    arrow_downward
                  </span>
                </button>

                {/* Collapse/Expand */}
                <button
                  type="button"
                  onClick={() => toggleCollapse(index)}
                  className="p-1 text-stone-400 hover:text-white transition-colors"
                  title={isCollapsed ? 'Expand' : 'Collapse'}
                >
                  <span className="material-symbols-outlined text-lg">
                    {isCollapsed ? 'expand_more' : 'expand_less'}
                  </span>
                </button>

                {/* Remove */}
                {isConfirmingRemove ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => removeSection(index)}
                      className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingRemove(null)}
                      className="text-xs border border-stone-700 text-stone-300 px-2 py-1 rounded hover:bg-stone-800 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPendingRemove(index)}
                    className="p-1 text-stone-400 hover:text-red-400 transition-colors"
                    title="Remove section"
                  >
                    <span className="material-symbols-outlined text-lg">
                      delete
                    </span>
                  </button>
                )}
              </div>

              {/* Section Body */}
              {!isCollapsed && (
                <div className="px-4 py-3 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-400 mb-1">
                      Heading
                    </label>
                    <input
                      type="text"
                      value={section.heading}
                      onChange={(e) =>
                        updateSection(index, 'heading', e.target.value)
                      }
                      placeholder="Section heading"
                      className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-400 mb-1">
                      Content
                    </label>
                    <AutoResizeTextarea
                      value={section.content}
                      onChange={(val) =>
                        updateSection(index, 'content', val)
                      }
                      placeholder="Section content..."
                      minRows={4}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addSection}
        className="mt-3 flex items-center gap-2 border border-stone-700 text-stone-300 px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors text-sm"
      >
        <span className="material-symbols-outlined text-base">add</span>
        Add Section
      </button>
    </div>
  );
};

export default SectionEditor;
