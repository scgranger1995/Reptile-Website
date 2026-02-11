import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);
    const resource = req.query.resource as string;
    const id = req.query.id as string | undefined;

    if (resource === 'pages' && id) {
      const rows = await sql`SELECT * FROM pages WHERE id = ${id} AND published_at IS NOT NULL`;
      if (rows.length === 0) return res.status(404).json({ error: 'Page not found' });
      const r = rows[0];
      return res.json({ id: r.id, route: r.route, title: r.title, blocks: r.blocks, updatedAt: r.updated_at, publishedAt: r.published_at });
    }

    if (resource === 'species' && !id) {
      const rows = await sql`SELECT * FROM species ORDER BY name`;
      return res.json(rows.map((r: any) => ({ id: r.id, slug: r.slug, name: r.name, scientificName: r.scientific_name, difficulty: r.difficulty, image: r.image, tags: r.tags, lifespan: r.lifespan, adultSize: r.adult_size, nativeRange: r.native_range, diet: r.diet, summary: r.summary, sections: r.sections })));
    }

    if (resource === 'species' && id) {
      const rows = await sql`SELECT * FROM species WHERE slug = ${id}`;
      if (rows.length === 0) return res.status(404).json({ error: 'Species not found' });
      const r = rows[0];
      return res.json({ id: r.id, slug: r.slug, name: r.name, scientificName: r.scientific_name, difficulty: r.difficulty, image: r.image, tags: r.tags, lifespan: r.lifespan, adultSize: r.adult_size, nativeRange: r.native_range, diet: r.diet, summary: r.summary, sections: r.sections });
    }

    if (resource === 'care-guides' && !id) {
      const rows = await sql`SELECT * FROM care_guides ORDER BY title`;
      return res.json(rows.map((r: any) => ({ id: r.id, slug: r.slug, title: r.title, category: r.category, author: r.author, date: r.date, readTime: r.read_time, difficulty: r.difficulty, image: r.image, excerpt: r.excerpt, sections: r.sections, relatedSpecies: r.related_species })));
    }

    if (resource === 'care-guides' && id) {
      const rows = await sql`SELECT * FROM care_guides WHERE slug = ${id}`;
      if (rows.length === 0) return res.status(404).json({ error: 'Care guide not found' });
      const r = rows[0];
      return res.json({ id: r.id, slug: r.slug, title: r.title, category: r.category, author: r.author, date: r.date, readTime: r.read_time, difficulty: r.difficulty, image: r.image, excerpt: r.excerpt, sections: r.sections, relatedSpecies: r.related_species });
    }

    if (resource === 'diy-projects' && !id) {
      const rows = await sql`SELECT * FROM diy_projects ORDER BY title`;
      return res.json(rows.map((r: any) => ({ id: r.id, slug: r.slug, title: r.title, category: r.category, diyCategory: r.diy_category, time: r.time, cost: r.cost, difficulty: r.difficulty, description: r.description, image: r.image, builds: r.builds, materials: r.materials, tools: r.tools, steps: r.steps, suitableSpecies: r.suitable_species })));
    }

    if (resource === 'diy-projects' && id) {
      const rows = await sql`SELECT * FROM diy_projects WHERE slug = ${id}`;
      if (rows.length === 0) return res.status(404).json({ error: 'DIY project not found' });
      const r = rows[0];
      return res.json({ id: r.id, slug: r.slug, title: r.title, category: r.category, diyCategory: r.diy_category, time: r.time, cost: r.cost, difficulty: r.difficulty, description: r.description, image: r.image, builds: r.builds, materials: r.materials, tools: r.tools, steps: r.steps, suitableSpecies: r.suitable_species });
    }

    return res.status(404).json({ error: 'Not found' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
