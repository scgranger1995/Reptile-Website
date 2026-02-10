import React from 'react';
import { CategoryFilter } from '../ui/CategoryFilter';

interface CategoryFilterData {
  items?: { label: string; to: string }[];
  activeValue?: string;
}

const CategoryFilterBlock: React.FC<{ data: CategoryFilterData }> = ({ data }) => (
  <CategoryFilter items={data.items || []} activeValue={data.activeValue} />
);

export default CategoryFilterBlock;
