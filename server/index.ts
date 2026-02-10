import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import speciesRoutes from './routes/species.js';
import careGuidesRoutes from './routes/care-guides.js';
import diyProjectsRoutes from './routes/diy-projects.js';
import dashboardRoutes from './routes/dashboard.js';
import publishRoutes from './routes/publish.js';
import pageRoutes from './routes/pages.js';
import publicPageRoutes from './routes/public-pages.js';

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors({ origin: 'http://localhost:3002' }));
app.use(express.json({ limit: '5mb' }));

// Public routes
app.use('/api/auth', authRoutes);
app.use('/api/public/pages', publicPageRoutes);

// Protected routes
app.use('/api/species', authMiddleware, speciesRoutes);
app.use('/api/care-guides', authMiddleware, careGuidesRoutes);
app.use('/api/diy-projects', authMiddleware, diyProjectsRoutes);
app.use('/api/dashboard', authMiddleware, dashboardRoutes);
app.use('/api/publish', authMiddleware, publishRoutes);
app.use('/api/pages', authMiddleware, pageRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
