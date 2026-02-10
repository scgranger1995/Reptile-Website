import React from 'react';

interface SpacerData {
  height?: 'sm' | 'md' | 'lg' | 'xl';
}

const HEIGHT_MAP: Record<string, string> = {
  sm: 'h-4',
  md: 'h-8',
  lg: 'h-16',
  xl: 'h-24',
};

const SpacerBlock: React.FC<{ data: SpacerData }> = ({ data }) => {
  const cls = HEIGHT_MAP[data.height || 'md'] || 'h-8';
  return <div className={cls} />;
};

export default SpacerBlock;
