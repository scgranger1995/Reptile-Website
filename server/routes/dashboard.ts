import { Router, Request, Response } from 'express';
import { JsonStore } from '../storage/json-store.js';
import { SpeciesGuide, CareGuideArticle, DIYProject } from '../../types.js';

const router = Router();
const speciesStore = new JsonStore<SpeciesGuide>('species.json');
const careGuidesStore = new JsonStore<CareGuideArticle>('care-guides.json');
const diyProjectsStore = new JsonStore<DIYProject>('diy-projects.json');

router.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [species, careGuides, diyProjects] = await Promise.all([
      speciesStore.getAll(),
      careGuidesStore.getAll(),
      diyProjectsStore.getAll(),
    ]);

    const byDifficulty: Record<string, number> = {};
    const allItems = [
      ...species.map((s) => s.difficulty),
      ...careGuides.map((c) => c.difficulty),
      ...diyProjects.map((d) => d.difficulty),
    ];
    for (const diff of allItems) {
      byDifficulty[diff] = (byDifficulty[diff] || 0) + 1;
    }

    const byCareCategory: Record<string, number> = {};
    for (const guide of careGuides) {
      byCareCategory[guide.category] = (byCareCategory[guide.category] || 0) + 1;
    }

    const byDIYCategory: Record<string, number> = {};
    for (const project of diyProjects) {
      byDIYCategory[project.diyCategory] = (byDIYCategory[project.diyCategory] || 0) + 1;
    }

    res.json({
      speciesCount: species.length,
      careGuidesCount: careGuides.length,
      diyProjectsCount: diyProjects.length,
      byDifficulty,
      byCareCategory,
      byDIYCategory,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

export default router;
