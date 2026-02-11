CREATE TABLE IF NOT EXISTS species (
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
);

CREATE TABLE IF NOT EXISTS care_guides (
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
);

CREATE TABLE IF NOT EXISTS diy_projects (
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
);

CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  route TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  blocks JSONB DEFAULT '[]',
  updated_at TEXT,
  published_at TEXT
);
