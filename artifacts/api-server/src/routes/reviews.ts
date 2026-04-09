import { Router } from "express";
import { db, reviewsTable } from "@workspace/db";
import { desc, eq, avg, count } from "drizzle-orm";
import { CreateReviewBody, ListReviewsQueryParams, GetReviewSummaryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res): Promise<void> => {
  const parsed = ListReviewsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  let query = db.select().from(reviewsTable).orderBy(desc(reviewsTable.createdAt));
  if (parsed.data.recipeId) {
    const reviews = await db
      .select()
      .from(reviewsTable)
      .where(eq(reviewsTable.recipeId, parsed.data.recipeId))
      .orderBy(desc(reviewsTable.createdAt));
    res.json(reviews);
    return;
  }

  const reviews = await query;
  res.json(reviews);
});

router.post("/", async (req, res): Promise<void> => {
  const parsed = CreateReviewBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid request body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [review] = await db
    .insert(reviewsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(review);
});

router.get("/summary/:recipeId", async (req, res): Promise<void> => {
  const parsed = GetReviewSummaryParams.safeParse({ recipeId: req.params.recipeId });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid recipeId" });
    return;
  }

  const [summary] = await db
    .select({
      averageRating: avg(reviewsTable.rating),
      reviewCount: count(reviewsTable.id),
    })
    .from(reviewsTable)
    .where(eq(reviewsTable.recipeId, parsed.data.recipeId));

  res.json({
    recipeId: parsed.data.recipeId,
    averageRating: Number(summary?.averageRating ?? 0),
    reviewCount: Number(summary?.reviewCount ?? 0),
  });
});

export default router;
