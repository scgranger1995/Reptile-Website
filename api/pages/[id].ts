import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

function fmt(row: any) {
  return {
    id: row.id, route: row.route, title: row.title,
    blocks: row.blocks, updatedAt: row.updated_at, publishedAt: row.published_at,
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
      const [row] = await sql`SELECT * FROM pages WHERE id = ${id}`;
      if (!row) return res.status(404).json({ error: 'Page not found' });
      return res.json(fmt(row));
    }
    if (req.method === 'PUT') {
      const [existing] = await sql`SELECT id FROM pages WHERE id = ${id}`;
      if (!existing) return res.status(404).json({ error: 'Page not found' });
      const updates = req.body;
      const now = new Date().toISOString();
      if (updates.blocks !== undefined) {
        await sql`UPDATE pages SET blocks=${JSON.stringify(updates.blocks)}, updated_at=${now} WHERE id=${id}`;
      }
      if (updates.publishedAt !== undefined) {
        await sql`UPDATE pages SET published_at=${updates.publishedAt}, updated_at=${now} WHERE id=${id}`;
      }
      if (updates.title !== undefined) {
        await sql`UPDATE pages SET title=${updates.title}, updated_at=${now} WHERE id=${id}`;
      }
      const [row] = await sql`SELECT * FROM pages WHERE id = ${id}`;
      return res.json(fmt(row));
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
