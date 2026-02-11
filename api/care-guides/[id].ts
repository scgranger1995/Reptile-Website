import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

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
    const id = req.query.id as string;
    if (req.method === 'GET') {
      const [row] = await sql`SELECT * FROM care_guides WHERE id = ${id}`;
      if (!row) return res.status(404).json({ error: 'Care guide not found' });
      return res.json(fmt(row));
    }
    if (req.method === 'PUT') {
      const d = req.body;
      const [existing] = await sql`SELECT id FROM care_guides WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'Care guide not found' });
      await sql`UPDATE care_guides SET slug=${d.slug}, title=${d.title}, category=${d.category}, author=${d.author}, date=${d.date}, read_time=${d.readTime}, difficulty=${d.difficulty}, image=${d.image}, excerpt=${d.excerpt}, sections=${JSON.stringify(d.sections)}, related_species=${JSON.stringify(d.relatedSpecies || [])} WHERE id=${id}`;
      const [row] = await sql`SELECT * FROM care_guides WHERE id = ${id}`;
      return res.json(fmt(row));
    }
    if (req.method === 'DELETE') {
      const [existing] = await sql`SELECT id FROM care_guides WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'Care guide not found' });
      await sql`DELETE FROM care_guides WHERE id = ${id}`;
      return res.json({ message: 'Care guide deleted' });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
