import { Router, Request, Response } from 'express';
import { JsonStore } from '../storage/json-store.js';
import { SpeciesGuide } from '../../types.js';

const router = Router();
const store = new JsonStore<SpeciesGuide>('species.json');

router.get('/', async (_req: Request, res: Response) => {
  try {
    const species = await store.getAll();
    res.json(species);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch species' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const species = await store.getById(req.params.id);
    if (!species) {
      res.status(404).json({ error: 'Species not found' });
      return;
    }
    res.json(species);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch species' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const species = await store.create(req.body);
    res.status(201).json(species);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create species' });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const species = await store.update(req.params.id, req.body);
    if (!species) {
      res.status(404).json({ error: 'Species not found' });
      return;
    }
    res.json(species);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update species' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await store.delete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Species not found' });
      return;
    }
    res.json({ message: 'Species deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete species' });
  }
});

export default router;
