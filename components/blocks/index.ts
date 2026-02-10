import React from 'react';
import type { BlockType } from '../../types-page-editor';

import HeroLargeBlock from './HeroLargeBlock';
import HeroPageBlock from './HeroPageBlock';
import TextSectionBlock from './TextSectionBlock';
import RichTextBlock from './RichTextBlock';
import ValuesGridBlock from './ValuesGridBlock';
import GearCategoriesBlock from './GearCategoriesBlock';
import NewsletterCtaBlock from './NewsletterCtaBlock';
import FeaturedSpeciesBlock from './FeaturedSpeciesBlock';
import FeaturedDiyBlock from './FeaturedDiyBlock';
import ContactFormBlock from './ContactFormBlock';
import SubscribeFormBlock from './SubscribeFormBlock';
import LoginFormBlock from './LoginFormBlock';
import ComingSoonBannerBlock from './ComingSoonBannerBlock';
import BreadcrumbBlock from './BreadcrumbBlock';
import CategoryFilterBlock from './CategoryFilterBlock';
import ArticleGridBlock from './ArticleGridBlock';
import SpeciesGridBlock from './SpeciesGridBlock';
import FourOhFourBlock from './FourOhFourBlock';
import StatsBarBlock from './StatsBarBlock';
import CtaButtonsBlock from './CtaButtonsBlock';
import ImageBannerBlock from './ImageBannerBlock';
import SpacerBlock from './SpacerBlock';

export const BLOCK_REGISTRY: Record<BlockType, React.FC<{ data: any }>> = {
  'hero-large': HeroLargeBlock,
  'hero-page': HeroPageBlock,
  'text-section': TextSectionBlock,
  'rich-text': RichTextBlock,
  'values-grid': ValuesGridBlock,
  'gear-categories': GearCategoriesBlock,
  'newsletter-cta': NewsletterCtaBlock,
  'featured-species': FeaturedSpeciesBlock,
  'featured-diy': FeaturedDiyBlock,
  'contact-form': ContactFormBlock,
  'subscribe-form': SubscribeFormBlock,
  'login-form': LoginFormBlock,
  'coming-soon-banner': ComingSoonBannerBlock,
  'breadcrumb': BreadcrumbBlock,
  'category-filter': CategoryFilterBlock,
  'article-grid': ArticleGridBlock,
  'species-grid': SpeciesGridBlock,
  'four-oh-four': FourOhFourBlock,
  'stats-bar': StatsBarBlock,
  'cta-buttons': CtaButtonsBlock,
  'image-banner': ImageBannerBlock,
  'spacer': SpacerBlock,
};

export const BLOCK_LABELS: Record<BlockType, string> = {
  'hero-large': 'Large Hero',
  'hero-page': 'Page Hero',
  'text-section': 'Text Section',
  'rich-text': 'Rich Text',
  'values-grid': 'Values Grid',
  'gear-categories': 'Gear Categories',
  'newsletter-cta': 'Newsletter CTA',
  'featured-species': 'Featured Species',
  'featured-diy': 'Featured DIY',
  'contact-form': 'Contact Form',
  'subscribe-form': 'Subscribe Form',
  'login-form': 'Login Form',
  'coming-soon-banner': 'Coming Soon Banner',
  'breadcrumb': 'Breadcrumb',
  'category-filter': 'Category Filter',
  'article-grid': 'Article Grid',
  'species-grid': 'Species Grid',
  'four-oh-four': '404 Content',
  'stats-bar': 'Stats Bar',
  'cta-buttons': 'CTA Buttons',
  'image-banner': 'Image Banner',
  'spacer': 'Spacer',
};

export const BLOCK_ICONS: Record<BlockType, string> = {
  'hero-large': 'panorama',
  'hero-page': 'title',
  'text-section': 'article',
  'rich-text': 'edit_note',
  'values-grid': 'grid_view',
  'gear-categories': 'category',
  'newsletter-cta': 'mail',
  'featured-species': 'pets',
  'featured-diy': 'construction',
  'contact-form': 'contact_mail',
  'subscribe-form': 'notifications',
  'login-form': 'login',
  'coming-soon-banner': 'schedule',
  'breadcrumb': 'chevron_right',
  'category-filter': 'filter_list',
  'article-grid': 'grid_on',
  'species-grid': 'apps',
  'four-oh-four': 'error',
  'stats-bar': 'bar_chart',
  'cta-buttons': 'smart_button',
  'image-banner': 'image',
  'spacer': 'unfold_more',
};
