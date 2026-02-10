import React from 'react';
import TextField from './TextField';

interface ArrayFieldProps {
  label: string;
  value: Record<string, any>[];
  onChange: (v: Record<string, any>[]) => void;
  fields: { key: string; label: string; placeholder?: string }[];
}

const ArrayField: React.FC<ArrayFieldProps> = ({ label, value, onChange, fields }) => {
  const items = value || [];

  const updateItem = (index: number, key: string, val: string) => {
    const copy = [...items];
    copy[index] = { ...copy[index], [key]: val };
    onChange(copy);
  };

  const addItem = () => {
    const empty: Record<string, any> = {};
    fields.forEach((f) => (empty[f.key] = ''));
    onChange([...items, empty]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="mb-4">
      <label className="mb-2 block text-sm font-medium text-stone-300">{label}</label>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-lg border border-stone-700 bg-[#151C16] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-stone-500">Item {i + 1}</span>
              <button
                type="button"
                onClick={() => removeItem(i)}
                className="text-red-400 hover:text-red-300 text-xs"
              >
                Remove
              </button>
            </div>
            {fields.map((field) => (
              <TextField
                key={field.key}
                label={field.label}
                value={item[field.key] ?? ''}
                onChange={(val) => updateItem(i, field.key, val)}
                placeholder={field.placeholder}
              />
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addItem}
        className="mt-2 flex items-center gap-1 rounded-lg border border-dashed border-stone-600 px-3 py-2 text-xs text-stone-400 hover:border-primary hover:text-primary transition-colors w-full justify-center"
      >
        <span className="material-symbols-outlined text-sm">add</span>
        Add {label}
      </button>
    </div>
  );
};

export default ArrayField;
