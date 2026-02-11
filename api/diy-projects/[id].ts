import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

function fmt(row: any) {
  return {
    id: row.id, slug: row.slug, title: row.title, category: row.category,
    diyCategory: row.diy_category, time: row.time, cost: row.cost,
    difficulty: row.difficulty, description: row.description, image: row.image,
    builds: row.builds, materials: row.materials, tools: row.tools,
    steps: row.steps, suitableSpecies: row.suitable_species,
  };
}

function verifyAuth(req: any): { username: string } | null {
  const h = req.headers.authorization;
  if (!h || !h.startsWith('Bearer ')) return null;
  try { return jwt.verify(h.split(' ')[1], process.env.JWT_SECRET || 'reptile-admin-secret-key') as { username: string }; }
  catch { return null; }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const user = verifyAuth(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const id = req.query.id as string;
    if (req.method === 'GET') {
      const [row] = await sql`SELECT * FROM diy_projects WHERE id = ${id}`;
      if (!row) return res.status(404).json({ error: 'DIY project not found' });
      return res.json(fmt(row));
    }
    if (req.method === 'PUT') {
      const d = req.body;
      const [existing] = await sql`SELECT id FROM diy_projects WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'DIY project not found' });
      await sql`UPDATE diy_projects SET slug=${d.slug}, title=${d.title}, category=${d.category}, diy_category=${d.diyCategory}, time=${d.time}, cost=${d.cost}, difficulty=${d.difficulty}, description=${d.description}, image=${d.image}, builds=${d.builds || 0}, materials=${JSON.stringify(d.materials)}, tools=${JSON.stringify(d.tools)}, steps=${JSON.stringify(d.steps)}, suitable_species=${JSON.stringify(d.suitableSpecies)} WHERE id=${id}`;
      const [row] = await sql`SELECT * FROM diy_projects WHERE id = ${id}`;
      return res.json(fmt(row));
    }
    if (req.method === 'DELETE') {
      const [existing] = await sql`SELECT id FROM diy_projects WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'DIY project not found' });
      await sql`DELETE FROM diy_projects WHERE id = ${id}`;
      return res.json({ message: 'DIY project deleted' });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
