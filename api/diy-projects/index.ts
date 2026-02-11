import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';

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
    if (req.method === 'GET') {
      const rows = await sql`SELECT * FROM diy_projects ORDER BY title`;
      return res.json(rows.map(fmt));
    }
    if (req.method === 'POST') {
      const d = req.body;
      const id = uuid();
      await sql`INSERT INTO diy_projects (id, slug, title, category, diy_category, time, cost, difficulty, description, image, builds, materials, tools, steps, suitable_species) VALUES (${id}, ${d.slug}, ${d.title}, ${d.category}, ${d.diyCategory}, ${d.time}, ${d.cost}, ${d.difficulty}, ${d.description}, ${d.image}, ${d.builds || 0}, ${JSON.stringify(d.materials)}, ${JSON.stringify(d.tools)}, ${JSON.stringify(d.steps)}, ${JSON.stringify(d.suitableSpecies)})`;
      const [row] = await sql`SELECT * FROM diy_projects WHERE id = ${id}`;
      return res.status(201).json(fmt(row));
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
