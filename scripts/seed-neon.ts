import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_fObmit6Dc2nu@ep-raspy-fire-air77cwu-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require';

const sql = neon(DATABASE_URL);

async function run() {
  console.log('Running schema...');

  await sql`CREATE TABLE IF NOT EXISTS species (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    scientific_name TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    image TEXT,
    tags JSONB DEFAULT '[]',
    lifespan TEXT,
    adult_size TEXT,
    native_range TEXT,
    diet TEXT,
    summary TEXT,
    sections JSONB DEFAULT '[]'
  )`;

  await sql`CREATE TABLE IF NOT EXISTS care_guides (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    author TEXT,
    date TEXT,
    read_time TEXT,
    difficulty TEXT NOT NULL,
    image TEXT,
    excerpt TEXT,
    sections JSONB DEFAULT '[]',
    related_species JSONB DEFAULT '[]'
  )`;

  await sql`CREATE TABLE IF NOT EXISTS diy_projects (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT,
    diy_category TEXT NOT NULL,
    time TEXT,
    cost TEXT,
    difficulty TEXT NOT NULL,
    description TEXT,
    image TEXT,
    builds INTEGER DEFAULT 0,
    materials JSONB DEFAULT '[]',
    tools JSONB DEFAULT '[]',
    steps JSONB DEFAULT '[]',
    suitable_species JSONB DEFAULT '[]'
  )`;

  await sql`CREATE TABLE IF NOT EXISTS pages (
    id TEXT PRIMARY KEY,
    route TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    blocks JSONB DEFAULT '[]',
    updated_at TEXT,
    published_at TEXT
  )`;

  console.log('Schema created.');

  // Load JSON data
  const dataDir = join(__dirname, '..', 'server', 'data');

  // Species
  const species = JSON.parse(readFileSync(join(dataDir, 'species.json'), 'utf-8'));
  console.log(`Seeding ${species.length} species...`);
  for (const s of species) {
    await sql`INSERT INTO species (id, slug, name, scientific_name, difficulty, image, tags, lifespan, adult_size, native_range, diet, summary, sections)
      VALUES (${s.id}, ${s.slug}, ${s.name}, ${s.scientificName}, ${s.difficulty}, ${s.image}, ${JSON.stringify(s.tags)}, ${s.lifespan}, ${s.adultSize}, ${s.nativeRange}, ${s.diet}, ${s.summary}, ${JSON.stringify(s.sections)})
      ON CONFLICT (id) DO NOTHING`;
  }

  // Care guides
  const careGuides = JSON.parse(readFileSync(join(dataDir, 'care-guides.json'), 'utf-8'));
  console.log(`Seeding ${careGuides.length} care guides...`);
  for (const c of careGuides) {
    await sql`INSERT INTO care_guides (id, slug, title, category, author, date, read_time, difficulty, image, excerpt, sections, related_species)
      VALUES (${c.id}, ${c.slug}, ${c.title}, ${c.category}, ${c.author}, ${c.date}, ${c.readTime}, ${c.difficulty}, ${c.image}, ${c.excerpt}, ${JSON.stringify(c.sections)}, ${JSON.stringify(c.relatedSpecies || [])})
      ON CONFLICT (id) DO NOTHING`;
  }

  // DIY projects
  const diyProjects = JSON.parse(readFileSync(join(dataDir, 'diy-projects.json'), 'utf-8'));
  console.log(`Seeding ${diyProjects.length} DIY projects...`);
  for (const d of diyProjects) {
    await sql`INSERT INTO diy_projects (id, slug, title, category, diy_category, time, cost, difficulty, description, image, builds, materials, tools, steps, suitable_species)
      VALUES (${d.id}, ${d.slug}, ${d.title}, ${d.category}, ${d.diyCategory}, ${d.time}, ${d.cost}, ${d.difficulty}, ${d.description}, ${d.image}, ${d.builds || 0}, ${JSON.stringify(d.materials)}, ${JSON.stringify(d.tools)}, ${JSON.stringify(d.steps)}, ${JSON.stringify(d.suitableSpecies)})
      ON CONFLICT (id) DO NOTHING`;
  }

  // Pages
  const pages = JSON.parse(readFileSync(join(dataDir, 'pages.json'), 'utf-8'));
  console.log(`Seeding ${pages.length} pages...`);
  for (const p of pages) {
    await sql`INSERT INTO pages (id, route, title, blocks, updated_at, published_at)
      VALUES (${p.id}, ${p.route}, ${p.title}, ${JSON.stringify(p.blocks)}, ${p.updatedAt}, ${p.publishedAt})
      ON CONFLICT (id) DO NOTHING`;
  }

  console.log('Done! All data seeded into Neon.');
}

run().catch(console.error);
