import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

function verifyAuth(req: any): { username: string } | null {
  const h = req.headers.authorization;
  if (!h || !h.startsWith('Bearer ')) return null;
  try { return jwt.verify(h.split(' ')[1], process.env.JWT_SECRET || 'reptile-admin-secret-key') as { username: string }; }
  catch { return null; }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const user = verifyAuth(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  try {
  const sql = neon(process.env.DATABASE_URL!);

  const [species, careGuides, diyProjects] = await Promise.all([
    sql`SELECT difficulty FROM species`,
    sql`SELECT difficulty, category FROM care_guides`,
    sql`SELECT difficulty, diy_category FROM diy_projects`,
  ]);

  const byDifficulty: Record<string, number> = {};
  for (const row of [...species, ...careGuides, ...diyProjects]) {
    const d = row.difficulty;
    byDifficulty[d] = (byDifficulty[d] || 0) + 1;
  }

  const byCareCategory: Record<string, number> = {};
  for (const row of careGuides) {
    byCareCategory[row.category] = (byCareCategory[row.category] || 0) + 1;
  }

  const byDIYCategory: Record<string, number> = {};
  for (const row of diyProjects) {
    byDIYCategory[row.diy_category] = (byDIYCategory[row.diy_category] || 0) + 1;
  }

  return res.json({
    speciesCount: species.length,
    careGuidesCount: careGuides.length,
    diyProjectsCount: diyProjects.length,
    byDifficulty,
    byCareCategory,
    byDIYCategory,
  });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
