import React from 'react';

interface LinkFieldProps {
  label: string;
  value: { label: string; href: string; icon?: string } | null;
  onChange: (v: { label: string; href: string; icon?: string }) => void;
}

const LinkField: React.FC<LinkFieldProps> = ({ label, value, onChange }) => {
  const link = value || { label: '', href: '', icon: '' };

  const update = (key: string, val: string) => {
    onChange({ ...link, [key]: val });
  };

  return (
    <div className="mb-4">
      <label className="mb-2 block text-sm font-medium text-stone-300">{label}</label>
      <div className="rounded-lg border border-stone-700 bg-[#151C16] p-3 space-y-2">
        <input
          type="text"
          value={link.label}
          onChange={(e) => update('label', e.target.value)}
          placeholder="Button text"
          className="w-full rounded border border-stone-700 bg-[#1C241D] px-3 py-2 text-xs text-white placeholder-stone-500 focus:border-primary focus:outline-none"
        />
        <input
          type="text"
          value={link.href}
          onChange={(e) => update('href', e.target.value)}
          placeholder="/path or URL"
          className="w-full rounded border border-stone-700 bg-[#1C241D] px-3 py-2 text-xs text-white placeholder-stone-500 focus:border-primary focus:outline-none"
        />
        <input
          type="text"
          value={link.icon || ''}
          onChange={(e) => update('icon', e.target.value)}
          placeholder="Icon name (optional)"
          className="w-full rounded border border-stone-700 bg-[#1C241D] px-3 py-2 text-xs text-white placeholder-stone-500 focus:border-primary focus:outline-none"
        />
      </div>
    </div>
  );
};

export default LinkField;
