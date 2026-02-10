import React from 'react';

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}) => (
  <div className="mb-4">
    <label className="mb-1.5 block text-sm font-medium text-stone-300">{label}</label>
    <textarea
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors resize-y"
    />
  </div>
);

export default TextAreaField;
