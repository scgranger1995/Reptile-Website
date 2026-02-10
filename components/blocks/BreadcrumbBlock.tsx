import React from 'react';
import { Breadcrumb } from '../ui/Breadcrumb';

interface BreadcrumbData {
  items?: { label: string; to?: string }[];
}

const BreadcrumbBlock: React.FC<{ data: BreadcrumbData }> = ({ data }) => {
  const items = data.items || [];
  return <Breadcrumb items={items} />;
};

export default BreadcrumbBlock;
