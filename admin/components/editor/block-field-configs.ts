import type { BlockType } from '../../../types-page-editor';

export type FieldType = 'text' | 'textarea' | 'select' | 'toggle' | 'array' | 'link';

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  rows?: number;
  options?: { value: string; label: string }[];
  arrayFields?: { key: string; label: string; placeholder?: string }[];
}

export const BLOCK_FIELD_CONFIGS: Record<BlockType, FieldConfig[]> = {
  'hero-large': [
    { key: 'title', label: 'Title', type: 'text', placeholder: 'Main heading' },
    { key: 'titleAccent', label: 'Title Accent', type: 'text', placeholder: 'Italic accent text' },
    { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 3 },
    { key: 'backgroundImage', label: 'Background Image URL', type: 'text' },
    { key: 'badgeText', label: 'Badge Text', type: 'text' },
    { key: 'badgeIcon', label: 'Badge Icon', type: 'text', placeholder: 'verified' },
    { key: 'primaryCta', label: 'Primary CTA', type: 'link' },
    { key: 'secondaryCta', label: 'Secondary CTA', type: 'link' },
    {
      key: 'stats',
      label: 'Stats',
      type: 'array',
      arrayFields: [
        { key: 'value', label: 'Value', placeholder: '50+' },
        { key: 'label', label: 'Label', placeholder: 'Species Guides' },
      ],
    },
  ],
  'hero-page': [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 },
    { key: 'badge', label: 'Badge Text', type: 'text' },
  ],
  'text-section': [
    { key: 'heading', label: 'Heading', type: 'text' },
    {
      key: 'headingLevel',
      label: 'Heading Level',
      type: 'select',
      options: [
        { value: 'h2', label: 'H2' },
        { value: 'h3', label: 'H3' },
      ],
    },
    { key: 'body', label: 'Body', type: 'textarea', rows: 8 },
    { key: 'lastUpdated', label: 'Last Updated', type: 'text', placeholder: 'January 2025' },
  ],
  'rich-text': [
    { key: 'content', label: 'HTML Content', type: 'textarea', rows: 12 },
  ],
  'values-grid': [
    { key: 'heading', label: 'Heading', type: 'text' },
    {
      key: 'columns',
      label: 'Columns',
      type: 'select',
      options: [
        { value: '2', label: '2 Columns' },
        { value: '3', label: '3 Columns' },
        { value: '4', label: '4 Columns' },
      ],
    },
    {
      key: 'items',
      label: 'Values',
      type: 'array',
      arrayFields: [
        { key: 'icon', label: 'Icon', placeholder: 'favorite' },
        { key: 'title', label: 'Title' },
        { key: 'description', label: 'Description' },
      ],
    },
  ],
  'gear-categories': [
    { key: 'heading', label: 'Heading', type: 'text' },
    {
      key: 'columns',
      label: 'Columns',
      type: 'select',
      options: [
        { value: '2', label: '2 Columns' },
        { value: '3', label: '3 Columns' },
        { value: '4', label: '4 Columns' },
      ],
    },
    {
      key: 'items',
      label: 'Categories',
      type: 'array',
      arrayFields: [
        { key: 'icon', label: 'Icon', placeholder: 'local_fire_department' },
        { key: 'name', label: 'Name' },
        { key: 'description', label: 'Description' },
      ],
    },
  ],
  'newsletter-cta': [],
  'featured-species': [
    { key: 'heading', label: 'Heading', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
    { key: 'count', label: 'Count', type: 'text', placeholder: '4' },
    { key: 'showViewAll', label: 'Show View All Link', type: 'toggle' },
  ],
  'featured-diy': [
    { key: 'heading', label: 'Heading', type: 'text' },
    { key: 'subtitle', label: 'Kicker Text', type: 'text' },
    { key: 'count', label: 'Count', type: 'text', placeholder: '3' },
    { key: 'showViewAll', label: 'Show View All Link', type: 'toggle' },
  ],
  'contact-form': [
    { key: 'heading', label: 'Heading', type: 'text' },
  ],
  'subscribe-form': [
    { key: 'heading', label: 'Heading', type: 'text' },
    { key: 'body', label: 'Body', type: 'textarea', rows: 3 },
  ],
  'login-form': [],
  'coming-soon-banner': [
    { key: 'icon', label: 'Icon', type: 'text', placeholder: 'storefront' },
    { key: 'heading', label: 'Heading', type: 'text' },
    { key: 'body', label: 'Body', type: 'textarea', rows: 3 },
  ],
  'breadcrumb': [
    {
      key: 'items',
      label: 'Breadcrumbs',
      type: 'array',
      arrayFields: [
        { key: 'label', label: 'Label' },
        { key: 'to', label: 'Link', placeholder: '/path' },
      ],
    },
  ],
  'category-filter': [
    {
      key: 'items',
      label: 'Filters',
      type: 'array',
      arrayFields: [
        { key: 'label', label: 'Label' },
        { key: 'to', label: 'Link' },
      ],
    },
    { key: 'activeValue', label: 'Active Value', type: 'text' },
  ],
  'article-grid': [
    { key: 'heading', label: 'Heading', type: 'text' },
    {
      key: 'columns',
      label: 'Columns',
      type: 'select',
      options: [
        { value: '2', label: '2 Columns' },
        { value: '3', label: '3 Columns' },
        { value: '4', label: '4 Columns' },
      ],
    },
  ],
  'species-grid': [
    { key: 'heading', label: 'Heading', type: 'text' },
    {
      key: 'columns',
      label: 'Columns',
      type: 'select',
      options: [
        { value: '2', label: '2 Columns' },
        { value: '3', label: '3 Columns' },
        { value: '4', label: '4 Columns' },
      ],
    },
  ],
  'four-oh-four': [
    { key: 'heading', label: 'Heading', type: 'text', placeholder: '404' },
    { key: 'body', label: 'Body', type: 'textarea', rows: 2 },
    { key: 'icon', label: 'Icon', type: 'text', placeholder: 'explore_off' },
  ],
  'stats-bar': [
    {
      key: 'stats',
      label: 'Stats',
      type: 'array',
      arrayFields: [
        { key: 'value', label: 'Value', placeholder: '50+' },
        { key: 'label', label: 'Label', placeholder: 'Species' },
      ],
    },
  ],
  'cta-buttons': [
    {
      key: 'align',
      label: 'Alignment',
      type: 'select',
      options: [
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
      ],
    },
    {
      key: 'buttons',
      label: 'Buttons',
      type: 'array',
      arrayFields: [
        { key: 'label', label: 'Label' },
        { key: 'href', label: 'Link' },
        { key: 'icon', label: 'Icon' },
      ],
    },
  ],
  'image-banner': [
    { key: 'src', label: 'Image URL', type: 'text' },
    { key: 'alt', label: 'Alt Text', type: 'text' },
    {
      key: 'height',
      label: 'Height',
      type: 'select',
      options: [
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'lg', label: 'Large' },
      ],
    },
    { key: 'rounded', label: 'Rounded Corners', type: 'toggle' },
  ],
  'spacer': [
    {
      key: 'height',
      label: 'Height',
      type: 'select',
      options: [
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'lg', label: 'Large' },
        { value: 'xl', label: 'Extra Large' },
      ],
    },
  ],
};
