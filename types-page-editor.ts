export type BlockType =
  | 'hero-large'
  | 'hero-page'
  | 'text-section'
  | 'rich-text'
  | 'values-grid'
  | 'gear-categories'
  | 'newsletter-cta'
  | 'featured-species'
  | 'featured-diy'
  | 'contact-form'
  | 'subscribe-form'
  | 'login-form'
  | 'coming-soon-banner'
  | 'breadcrumb'
  | 'category-filter'
  | 'article-grid'
  | 'species-grid'
  | 'four-oh-four'
  | 'stats-bar'
  | 'cta-buttons'
  | 'image-banner'
  | 'spacer';

export interface BlockSettings {
  visible?: boolean;
  paddingTop?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  paddingBottom?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export interface Block {
  id: string;
  type: BlockType;
  data: Record<string, any>;
  settings: BlockSettings;
}

export interface PageConfig {
  id: string;
  route: string;
  title: string;
  blocks: Block[];
  updatedAt: string;
  publishedAt: string | null;
}
