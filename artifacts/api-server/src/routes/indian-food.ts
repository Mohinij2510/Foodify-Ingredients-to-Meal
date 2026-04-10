import { Router } from "express";
import { searchByName, searchByIngredients, getByDiet, getById } from "../lib/indian-food-db";

const router = Router();

router.get("/search", (req, res): void => {
  const q = (req.query.q as string || "").trim();
  const diet = (req.query.diet as string || "all").toLowerCase();
  const ingredientsParam = req.query.ingredients as string || "";
  const limit = Math.min(parseInt(req.query.limit as string || "40"), 100);

  let results;
  if (ingredientsParam) {
    const ingredients = ingredientsParam.split(",").map(s => s.trim()).filter(Boolean);
    results = searchByIngredients(ingredients, diet, limit);
  } else if (q) {
    results = searchByName(q, diet, limit);
  } else {
    results = getByDiet(diet, limit);
  }

  res.json({ results, total: results.length });
});

router.get("/recipe/:id", (req, res): void => {
  const recipe = getById(req.params.id);
  if (!recipe) {
    res.status(404).json({ error: "Recipe not found" });
    return;
  }
  res.json(recipe);
});

export default router;
