import React from 'react';
import { PageHero } from '../ui/PageHero';

interface HeroPageData {
  title: string;
  subtitle: string;
  badge?: string;
}

const HeroPageBlock: React.FC<{ data: HeroPageData }> = ({ data }) => (
  <PageHero title={data.title} subtitle={data.subtitle} badge={data.badge} />
);

export default HeroPageBlock;
