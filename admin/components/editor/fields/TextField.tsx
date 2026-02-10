import React from 'react';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

const TextField: React.FC<TextFieldProps> = ({ label, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="mb-1.5 block text-sm font-medium text-stone-300">{label}</label>
    <input
      type="text"
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
    />
  </div>
);

export default TextField;
