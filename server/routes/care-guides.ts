import { Router, Request, Response } from 'express';
import { JsonStore } from '../storage/json-store.js';
import { CareGuideArticle } from '../../types.js';

const router = Router();
const store = new JsonStore<CareGuideArticle>('care-guides.json');

router.get('/', async (_req: Request, res: Response) => {
  try {
    const guides = await store.getAll();
    res.json(guides);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch care guides' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const guide = await store.getById(req.params.id);
    if (!guide) {
      res.status(404).json({ error: 'Care guide not found' });
      return;
    }
    res.json(guide);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch care guide' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const guide = await store.create(req.body);
    res.status(201).json(guide);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create care guide' });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const guide = await store.update(req.params.id, req.body);
    if (!guide) {
      res.status(404).json({ error: 'Care guide not found' });
      return;
    }
    res.json(guide);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update care guide' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await store.delete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Care guide not found' });
      return;
    }
    res.json({ message: 'Care guide deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete care guide' });
  }
});

export default router;
