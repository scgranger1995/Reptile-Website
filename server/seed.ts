import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { SPECIES_DATA } from '../data/species.js';
import { CARE_GUIDE_ARTICLES } from '../data/care-guide-articles.js';
import { DIY_PROJECTS_DATA } from '../data/diy-build-articles.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

async function seed() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  await Promise.all([
    fs.writeFile(
      path.join(DATA_DIR, 'species.json'),
      JSON.stringify(SPECIES_DATA, null, 2),
      'utf-8'
    ),
    fs.writeFile(
      path.join(DATA_DIR, 'care-guides.json'),
      JSON.stringify(CARE_GUIDE_ARTICLES, null, 2),
      'utf-8'
    ),
    fs.writeFile(
      path.join(DATA_DIR, 'diy-projects.json'),
      JSON.stringify(DIY_PROJECTS_DATA, null, 2),
      'utf-8'
    ),
  ]);

  console.log('Seed complete!');
  console.log(`  - species.json: ${SPECIES_DATA.length} entries`);
  console.log(`  - care-guides.json: ${CARE_GUIDE_ARTICLES.length} entries`);
  console.log(`  - diy-projects.json: ${DIY_PROJECTS_DATA.length} entries`);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
