import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';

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
    if (req.method === 'GET') {
      const rows = await sql`SELECT * FROM species ORDER BY name`;
      return res.json(rows.map(fmt));
    }
    if (req.method === 'POST') {
      const d = req.body;
      const id = uuid();
      await sql`INSERT INTO species (id, slug, name, scientific_name, difficulty, image, tags, lifespan, adult_size, native_range, diet, summary, sections) VALUES (${id}, ${d.slug}, ${d.name}, ${d.scientificName}, ${d.difficulty}, ${d.image}, ${JSON.stringify(d.tags)}, ${d.lifespan}, ${d.adultSize}, ${d.nativeRange}, ${d.diet}, ${d.summary}, ${JSON.stringify(d.sections)})`;
      const [row] = await sql`SELECT * FROM species WHERE id = ${id}`;
      return res.status(201).json(fmt(row));
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
