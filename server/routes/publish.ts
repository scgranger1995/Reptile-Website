import { Router, Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { JsonStore } from '../storage/json-store.js';
import { SpeciesGuide, CareGuideArticle, DIYProject } from '../../types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const speciesStore = new JsonStore<SpeciesGuide>('species.json');
const careGuidesStore = new JsonStore<CareGuideArticle>('care-guides.json');
const diyProjectsStore = new JsonStore<DIYProject>('diy-projects.json');

const DATA_OUTPUT_DIR = path.join(__dirname, '..', '..', 'data');

// Maps from enum string values to enum reference strings
const DIFFICULTY_MAP: Record<string, string> = {
  'Beginner': 'Difficulty.BEGINNER',
  'Intermediate': 'Difficulty.INTERMEDIATE',
  'Expert': 'Difficulty.EXPERT',
};

const ANIMAL_CATEGORY_MAP: Record<string, string> = {
  'lizards': 'AnimalCategory.LIZARDS',
  'snakes': 'AnimalCategory.SNAKES',
  'amphibians': 'AnimalCategory.AMPHIBIANS',
  'invertebrates': 'AnimalCategory.INVERTEBRATES',
};

const DIY_CATEGORY_MAP: Record<string, string> = {
  'wood-enclosures': 'DIYCategory.WOOD',
  'pvc-builds': 'DIYCategory.PVC',
  'backgrounds': 'DIYCategory.BACKGROUNDS',
  'electronics': 'DIYCategory.ELECTRONICS',
};

function escapeString(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
}

function formatValue(value: unknown, indent: number, enumKey?: string): string {
  const pad = '  '.repeat(indent);
  const innerPad = '  '.repeat(indent + 1);

  if (value === null || value === undefined) {
    return 'undefined';
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }

  if (typeof value === 'string') {
    // Check if this string should be an enum reference
    if (enumKey === 'difficulty' && DIFFICULTY_MAP[value]) {
      return DIFFICULTY_MAP[value];
    }
    if (enumKey === 'category' && ANIMAL_CATEGORY_MAP[value]) {
      return ANIMAL_CATEGORY_MAP[value];
    }
    if (enumKey === 'diyCategory' && DIY_CATEGORY_MAP[value]) {
      return DIY_CATEGORY_MAP[value];
    }
    return `'${escapeString(value)}'`;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';

    // Check if it's an array of simple strings
    const allStrings = value.every((v) => typeof v === 'string');
    if (allStrings && value.length <= 6) {
      const items = value.map((v) => `'${escapeString(v as string)}'`).join(', ');
      const oneLiner = `[${items}]`;
      if (oneLiner.length < 100) return oneLiner;
    }

    const items = value.map((item) => {
      return `${innerPad}${formatValue(item, indent + 1)}`;
    });
    return `[\n${items.join(',\n')},\n${pad}]`;
  }

  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const entries = Object.entries(obj);
    if (entries.length === 0) return '{}';

    const props = entries.map(([key, val]) => {
      return `${innerPad}${key}: ${formatValue(val, indent + 1, key)}`;
    });
    return `{\n${props.join(',\n')},\n${pad}}`;
  }

  return String(value);
}

function formatItemArray(items: unknown[], indent: number): string {
  if (items.length === 0) return '[]';
  const pad = '  '.repeat(indent);
  const formatted = items.map((item) => {
    return `${pad}${formatValue(item, indent)}`;
  });
  return `[\n${formatted.join(',\n')},\n]`;
}

router.post('/', async (_req: Request, res: Response) => {
  try {
    const [species, careGuides, diyProjects] = await Promise.all([
      speciesStore.getAll(),
      careGuidesStore.getAll(),
      diyProjectsStore.getAll(),
    ]);

    // Generate species.ts
    const speciesTs = `import { Difficulty, SpeciesGuide } from '../types';

export const SPECIES_DATA: SpeciesGuide[] = ${formatItemArray(species, 1)};
`;

    // Generate care-guide-articles.ts
    const careGuidesTs = `import { CareGuideArticle, AnimalCategory, Difficulty } from '../types';

export const CARE_GUIDE_ARTICLES: CareGuideArticle[] = ${formatItemArray(careGuides, 1)};
`;

    // Generate diy-build-articles.ts
    const diyProjectsTs = `import { DIYProject, DIYCategory, Difficulty } from '../types';

export const DIY_PROJECTS_DATA: DIYProject[] = ${formatItemArray(diyProjects, 1)};
`;

    await Promise.all([
      fs.writeFile(path.join(DATA_OUTPUT_DIR, 'species.ts'), speciesTs, 'utf-8'),
      fs.writeFile(path.join(DATA_OUTPUT_DIR, 'care-guide-articles.ts'), careGuidesTs, 'utf-8'),
      fs.writeFile(path.join(DATA_OUTPUT_DIR, 'diy-build-articles.ts'), diyProjectsTs, 'utf-8'),
    ]);

    res.json({
      message: 'Published successfully',
      files: ['data/species.ts', 'data/care-guide-articles.ts', 'data/diy-build-articles.ts'],
      counts: {
        species: species.length,
        careGuides: careGuides.length,
        diyProjects: diyProjects.length,
      },
    });
  } catch (err) {
    console.error('Publish error:', err);
    res.status(500).json({ error: 'Failed to publish data files' });
  }
});

export default router;
