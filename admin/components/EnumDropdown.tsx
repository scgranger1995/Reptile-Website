import React from 'react';
import {
  Difficulty,
  AnimalCategory,
  DIYCategory,
} from '../../types';

export interface DropdownOption {
  value: string;
  label: string;
}

interface EnumDropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
}

export const DIFFICULTY_OPTIONS: DropdownOption[] = [
  { value: Difficulty.BEGINNER, label: 'Beginner' },
  { value: Difficulty.INTERMEDIATE, label: 'Intermediate' },
  { value: Difficulty.EXPERT, label: 'Expert' },
];

export const ANIMAL_CATEGORY_OPTIONS: DropdownOption[] = [
  { value: AnimalCategory.LIZARDS, label: 'Lizards' },
  { value: AnimalCategory.SNAKES, label: 'Snakes' },
  { value: AnimalCategory.AMPHIBIANS, label: 'Amphibians' },
  { value: AnimalCategory.INVERTEBRATES, label: 'Invertebrates' },
];

export const DIY_CATEGORY_OPTIONS: DropdownOption[] = [
  { value: DIYCategory.WOOD, label: 'Wood Enclosures' },
  { value: DIYCategory.PVC, label: 'PVC Builds' },
  { value: DIYCategory.BACKGROUNDS, label: 'Backgrounds' },
  { value: DIYCategory.ELECTRONICS, label: 'Electronics' },
];

const EnumDropdown: React.FC<EnumDropdownProps> = ({
  label,
  value,
  onChange,
  options,
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-white mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23a8a29e' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
        }}
      >
        <option value="" disabled>
          Select {label.toLowerCase()}...
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default EnumDropdown;
