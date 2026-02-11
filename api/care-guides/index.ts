import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';

function fmt(row: any) {
  return {
    id: row.id, slug: row.slug, title: row.title, category: row.category,
    author: row.author, date: row.date, readTime: row.read_time,
    difficulty: row.difficulty, image: row.image, excerpt: row.excerpt,
    sections: row.sections, relatedSpecies: row.related_species,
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
      const rows = await sql`SELECT * FROM care_guides ORDER BY title`;
      return res.json(rows.map(fmt));
    }
    if (req.method === 'POST') {
      const d = req.body;
      const id = uuid();
      await sql`INSERT INTO care_guides (id, slug, title, category, author, date, read_time, difficulty, image, excerpt, sections, related_species) VALUES (${id}, ${d.slug}, ${d.title}, ${d.category}, ${d.author}, ${d.date}, ${d.readTime}, ${d.difficulty}, ${d.image}, ${d.excerpt}, ${JSON.stringify(d.sections)}, ${JSON.stringify(d.relatedSpecies || [])})`;
      const [row] = await sql`SELECT * FROM care_guides WHERE id = ${id}`;
      return res.status(201).json(fmt(row));
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
