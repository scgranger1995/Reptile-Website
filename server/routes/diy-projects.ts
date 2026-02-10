import { Router, Request, Response } from 'express';
import { JsonStore } from '../storage/json-store.js';
import { DIYProject } from '../../types.js';

const router = Router();
const store = new JsonStore<DIYProject>('diy-projects.json');

router.get('/', async (_req: Request, res: Response) => {
  try {
    const projects = await store.getAll();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch DIY projects' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const project = await store.getById(req.params.id);
    if (!project) {
      res.status(404).json({ error: 'DIY project not found' });
      return;
    }
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch DIY project' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const project = await store.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create DIY project' });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const project = await store.update(req.params.id, req.body);
    if (!project) {
      res.status(404).json({ error: 'DIY project not found' });
      return;
    }
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update DIY project' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await store.delete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'DIY project not found' });
      return;
    }
    res.json({ message: 'DIY project deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete DIY project' });
  }
});

export default router;
