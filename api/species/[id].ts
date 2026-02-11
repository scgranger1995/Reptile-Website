import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

function fmt(row: any) {
  return {
    id: row.id, slug: row.slug, name: row.name, scientificName: row.scientific_name,
    difficulty: row.difficulty, image: row.image, tags: row.tags, lifespan: row.lifespan,
    adultSize: row.adult_size, nativeRange: row.native_range, diet: row.diet,
    summary: row.summary, sections: row.sections,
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
      const [row] = await sql`SELECT * FROM species WHERE id = ${id}`;
      if (!row) return res.status(404).json({ error: 'Species not found' });
      return res.json(fmt(row));
    }
    if (req.method === 'PUT') {
      const d = req.body;
      const [existing] = await sql`SELECT id FROM species WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'Species not found' });
      await sql`UPDATE species SET slug=${d.slug}, name=${d.name}, scientific_name=${d.scientificName}, difficulty=${d.difficulty}, image=${d.image}, tags=${JSON.stringify(d.tags)}, lifespan=${d.lifespan}, adult_size=${d.adultSize}, native_range=${d.nativeRange}, diet=${d.diet}, summary=${d.summary}, sections=${JSON.stringify(d.sections)} WHERE id=${id}`;
      const [row] = await sql`SELECT * FROM species WHERE id = ${id}`;
      return res.json(fmt(row));
    }
    if (req.method === 'DELETE') {
      const [existing] = await sql`SELECT id FROM species WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'Species not found' });
      await sql`DELETE FROM species WHERE id = ${id}`;
      return res.json({ message: 'Species deleted' });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
