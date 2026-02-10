import { Router, Request, Response } from "express";
import { JsonStore } from "../storage/json-store.js";
import { PageConfig } from "../../types-page-editor.js";

const router = Router();
const store = new JsonStore<PageConfig>("pages.json");

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const page = await store.getById(req.params.id);
    if (!page || !page.publishedAt) {
      res.status(404).json({ error: "Page not found" });
      return;
    }
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch page" });
  }
});

export default router;
