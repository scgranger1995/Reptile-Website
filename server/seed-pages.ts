import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Block {
  id: string;
  type: string;
  data: Record<string, any>;
  settings: { visible: boolean; paddingTop: string; paddingBottom: string };
}

interface PageConfig {
  id: string;
  route: string;
  title: string;
  blocks: Block[];
  updatedAt: string;
  publishedAt: string | null;
}

let counter = 0;
function bid(): string {
  counter++;
  return `blk-${counter.toString().padStart(4, '0')}`;
}

function block(type: string, data: Record<string, any>): Block {
  return {
    id: bid(),
    type,
    data,
    settings: { visible: true, paddingTop: 'none', paddingBottom: 'none' },
  };
}

const pages: PageConfig[] = [
  {
    id: 'home',
    route: '/',
    title: 'Home Page',
    blocks: [
      block('hero-large', {
        backgroundImage:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDl64OsFBOXBA4h0vsNs6dSM_zNUWXdDOTbcr3qJceG7oedY5rBh8clWRxKeex-EgoL6rKg3ZS4mKHtxbIRLgoL_7OjIo66vckf9hkyZZO74g-GQ6O3SGAdtvx5jVabti1f4LMg8pqTG8mSzMgqOOIMoBYcHMscjK4ZI8UnywfuzMo4p91FRMWLh8HuxN1rGN2ZM09YNEudvuohApMKsd2Rc2qFdM_DwrfrHuGMvmI0OzAA0J1yAtP_W1vg-ijB2EfZCmQdW622sTM',
        badgeIcon: 'verified',
        badgeText: 'Expert Reviewed Content',
        title: 'Master the Art of',
        titleAccent: 'Reptile Husbandry',
        subtitle:
          'Discover comprehensive care guides and step-by-step DIY enclosure blueprints designed to help your scaly friends thrive in a naturalistic habitat.',
        primaryCta: { label: 'View Care Guides', href: '/care-guides', icon: 'arrow_forward' },
        secondaryCta: { label: 'Start a Build', href: '/diy-builds', icon: 'construction' },
        stats: [
          { value: '50+', label: 'Species Guides' },
          { value: '2k+', label: 'Community Builds' },
          { value: '100%', label: 'Vet Approved' },
        ],
      }),
      block('featured-species', {
        heading: 'Featured Species Guides',
        subtitle: 'Essential knowledge for keeper success. Select a species to learn about diet, habitat, and lighting.',
        count: 4,
        showViewAll: true,
      }),
      block('featured-diy', {
        heading: 'Latest DIY Enclosures',
        subtitle: 'Get Building',
        count: 3,
        showViewAll: true,
      }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'about',
    route: '/about',
    title: 'About',
    blocks: [
      block('hero-page', {
        title: 'About Tiny Tails and Scales',
        subtitle: 'Our mission is to empower reptile keepers with the knowledge and tools to provide exceptional care.',
      }),
      block('text-section', {
        heading: 'Our Story',
        body: "Tiny Tails and Scales was born from a simple frustration: finding reliable, modern reptile care information shouldn't be this hard. Too many outdated care sheets, conflicting advice, and one-size-fits-all guides were leading new keepers astray. We set out to build the resource we wished we had when we started keeping reptiles.\n\nToday, we combine expert veterinary knowledge with hands-on building expertise to create the most comprehensive reptile husbandry platform online. From detailed species profiles to step-by-step DIY enclosure plans, everything we publish is designed to help your animals thrive.",
      }),
      block('values-grid', {
        heading: 'Our Values',
        columns: 4,
        items: [
          { icon: 'favorite', title: 'Animal Welfare First', description: 'Every piece of advice we publish prioritizes the health and well-being of animals above all else.' },
          { icon: 'science', title: 'Evidence-Based', description: 'Our guides are backed by veterinary science, peer-reviewed research, and decades of keeping experience.' },
          { icon: 'groups', title: 'Community Driven', description: 'We learn from our community of keepers and share knowledge openly to raise the standard of care.' },
          { icon: 'eco', title: 'Conservation Minded', description: 'We support captive-bred animals, ethical sourcing, and habitat conservation efforts worldwide.' },
        ],
      }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'shop',
    route: '/shop',
    title: 'Shop',
    blocks: [
      block('hero-page', {
        title: 'Shop',
        subtitle: 'Curated gear recommendations from experienced keepers. Quality equipment for healthy reptiles.',
      }),
      block('coming-soon-banner', {
        icon: 'storefront',
        heading: 'Coming Soon',
        body: "We're building a curated shop with affiliate links to the best reptile gear. Subscribe to get notified when it launches.",
      }),
      block('gear-categories', {
        heading: 'Gear Categories',
        columns: 4,
        items: [
          { name: 'Heating Equipment', icon: 'local_fire_department', description: 'Heat mats, ceramic heat emitters, radiant heat panels' },
          { name: 'UVB Lighting', icon: 'light_mode', description: 'Linear UVB tubes, mercury vapor bulbs, fixtures' },
          { name: 'Substrates', icon: 'landscape', description: 'Bioactive soil mixes, coconut fiber, cypress mulch' },
          { name: 'Enclosure Hardware', icon: 'hardware', description: 'Locks, hinges, ventilation screens, glass doors' },
          { name: 'Décor & Hides', icon: 'forest', description: 'Cork bark, driftwood, artificial plants, hide boxes' },
          { name: 'Feeding Supplies', icon: 'restaurant', description: 'Tongs, bowls, calcium powder, vitamin supplements' },
          { name: 'Monitoring', icon: 'thermostat', description: 'Digital thermometers, hygrometers, thermostats' },
          { name: 'Cleaning', icon: 'cleaning_services', description: 'Reptile-safe disinfectants, spot cleaners, tools' },
        ],
      }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'contact',
    route: '/contact',
    title: 'Contact',
    blocks: [
      block('hero-page', {
        title: 'Contact Us',
        subtitle: "Have a question, suggestion, or want to collaborate? We'd love to hear from you.",
      }),
      block('contact-form', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'terms',
    route: '/terms',
    title: 'Terms of Service',
    blocks: [
      block('hero-page', { title: 'Terms of Service', subtitle: 'Please read these terms carefully before using our services.' }),
      block('text-section', {
        heading: 'Terms of Service',
        lastUpdated: 'January 2025',
        body: 'By accessing and using Tiny Tails and Scales, you agree to be bound by these terms and conditions.\n\nAll content provided on this website is for informational purposes only. While we strive for accuracy, individual animal needs may vary. Always consult with a qualified veterinarian for specific medical advice.\n\nYou may not reproduce, distribute, or create derivative works from our content without express written permission.',
      }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'privacy',
    route: '/privacy',
    title: 'Privacy Policy',
    blocks: [
      block('hero-page', { title: 'Privacy Policy', subtitle: 'How we collect, use, and protect your information.' }),
      block('text-section', {
        heading: 'Privacy Policy',
        lastUpdated: 'January 2025',
        body: 'At Tiny Tails and Scales, we respect your privacy and are committed to protecting your personal data.\n\nWe collect information you provide directly, such as your email for newsletter subscriptions. We use analytics to understand how visitors use our site.\n\nWe do not sell your personal information to third parties.',
      }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'login',
    route: '/login',
    title: 'Login',
    blocks: [
      block('hero-page', { title: 'Sign In', subtitle: 'Access your account and saved content.' }),
      block('login-form', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'subscribe',
    route: '/subscribe',
    title: 'Subscribe',
    blocks: [
      block('hero-page', {
        title: 'Subscribe',
        subtitle: 'Get the latest care guides, DIY builds, and expert tips delivered to your inbox.',
      }),
      block('subscribe-form', {
        heading: 'Join Our Newsletter',
        body: "Stay up to date with the latest reptile care research, new DIY build plans, and community highlights. We send one email per week — no spam, ever.",
      }),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'not-found',
    route: '/404',
    title: '404 Not Found',
    blocks: [
      block('four-oh-four', {
        heading: '404',
        body: "The page you're looking for doesn't exist or has been moved.",
        icon: 'explore_off',
      }),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'species',
    route: '/species',
    title: 'Species Index',
    blocks: [
      block('hero-page', { title: 'Species Guides', subtitle: 'Comprehensive care profiles for popular reptile species.', badge: 'Expert Reviewed' }),
      block('species-grid', { columns: 4 }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'care-guides',
    route: '/care-guides',
    title: 'Care Guides',
    blocks: [
      block('hero-page', { title: 'Care Guides', subtitle: 'In-depth guides covering nutrition, habitat setup, health, and behavior for every skill level.' }),
      block('article-grid', { columns: 3 }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'diy-builds',
    route: '/diy-builds',
    title: 'DIY Builds',
    blocks: [
      block('hero-page', { title: 'DIY Enclosure Builds', subtitle: 'Step-by-step build plans with materials lists, tools, and pro tips.' }),
      block('article-grid', { columns: 3 }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'care-guides-category',
    route: '/care-guides/:category',
    title: 'Care Guides Category',
    blocks: [
      block('hero-page', { title: 'Care Guides', subtitle: 'Browse by category' }),
      block('category-filter', { items: [] }),
      block('article-grid', { columns: 3 }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'diy-builds-category',
    route: '/diy-builds/:category',
    title: 'DIY Builds Category',
    blocks: [
      block('hero-page', { title: 'DIY Builds', subtitle: 'Browse by category' }),
      block('category-filter', { items: [] }),
      block('article-grid', { columns: 3 }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'care-guide-article',
    route: '/care-guides/article/:slug',
    title: 'Care Guide Article',
    blocks: [
      block('breadcrumb', { items: [{ label: 'Home', to: '/' }, { label: 'Care Guides', to: '/care-guides' }] }),
      block('text-section', { heading: 'Article Title', body: 'Article content loaded from data.' }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'species-detail',
    route: '/species/:slug',
    title: 'Species Detail',
    blocks: [
      block('breadcrumb', { items: [{ label: 'Home', to: '/' }, { label: 'Species', to: '/species' }] }),
      block('text-section', { heading: 'Species Name', body: 'Species content loaded from data.' }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
  {
    id: 'diy-build-article',
    route: '/diy-builds/article/:slug',
    title: 'DIY Build Article',
    blocks: [
      block('breadcrumb', { items: [{ label: 'Home', to: '/' }, { label: 'DIY Builds', to: '/diy-builds' }] }),
      block('text-section', { heading: 'Build Title', body: 'Build content loaded from data.' }),
      block('newsletter-cta', {}),
    ],
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  },
];

async function seed() {
  const outPath = path.join(__dirname, 'data', 'pages.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(pages, null, 2), 'utf-8');
  console.log(`Seeded ${pages.length} pages to ${outPath}`);
}

seed().catch(console.error);
