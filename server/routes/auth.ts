import { Router } from 'express';
import { loginHandler } from '../middleware/auth.js';

const router = Router();

router.post('/login', loginHandler);

export default router;
