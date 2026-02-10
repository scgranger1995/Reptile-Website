import { Router, Request, Response } from "express";
import { JsonStore } from "../storage/json-store.js";
import { PageConfig } from "../../types-page-editor.js";

const router = Router();
const store = new JsonStore<PageConfig>("pages.json");

router.get("/", async (_req: Request, res: Response) => {
  try {
    const pages = await store.getAll();
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch pages" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const page = await store.getById(req.params.id);
    if (!page) {
      res.status(404).json({ error: "Page not found" });
      return;
    }
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch page" });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const existing = await store.getById(req.params.id);
    if (!existing) {
      res.status(404).json({ error: "Page not found" });
      return;
    }
    const updates: Partial<PageConfig> = {
      ...req.body,
      updatedAt: new Date().toISOString(),
    };
    if (req.body.blocks) {
      updates.blocks = req.body.blocks;
    }
    const page = await store.update(req.params.id, updates);
    if (!page) {
      res.status(404).json({ error: "Page not found" });
      return;
    }
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: "Failed to update page" });
  }
});

export default router;
