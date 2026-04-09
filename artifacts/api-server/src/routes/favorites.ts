import { Router } from "express";
import { db, favoritesTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { AddFavoriteBody, RemoveFavoriteParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res): Promise<void> => {
  const favorites = await db.select().from(favoritesTable).orderBy(desc(favoritesTable.createdAt));
  res.json(favorites);
});

router.post("/", async (req, res): Promise<void> => {
  const parsed = AddFavoriteBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid request body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [favorite] = await db
    .insert(favoritesTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(favorite);
});

router.delete("/:id", async (req, res): Promise<void> => {
  const parsed = RemoveFavoriteParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  await db.delete(favoritesTable).where(eq(favoritesTable.id, parsed.data.id));
  res.json({ success: true });
});

export default router;
