import { Meal, fetchMealsByIngredient } from "./mealdb";

export interface RecipeResult {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strYoutube?: string | null;
  matchCount?: number;
  matchedIngredients?: string[];
  source?: string;
}

/**
 * Search MealDB for recipes matching any/all of the given ingredients.
 * Fetches results for each ingredient, then ranks by number of ingredient matches.
 */
export async function searchByIngredients(ingredients: string[]): Promise<RecipeResult[]> {
  if (!ingredients.length) return [];

  const results = new Map<string, RecipeResult & { matchSet: Set<string> }>();

  // Fetch meals for each ingredient in parallel
  const fetchPromises = ingredients.map(async (ingredient) => {
    try {
      const meals = await fetchMealsByIngredient(encodeURIComponent(ingredient));
      return { ingredient, meals };
    } catch {
      return { ingredient, meals: [] as Meal[] };
    }
  });

  const allResults = await Promise.all(fetchPromises);

  for (const { ingredient, meals } of allResults) {
    for (const meal of meals) {
      const existing = results.get(meal.idMeal);
      if (existing) {
        existing.matchSet.add(ingredient);
        existing.matchCount = existing.matchSet.size;
        existing.matchedIngredients = Array.from(existing.matchSet);
      } else {
        const matchSet = new Set([ingredient]);
        results.set(meal.idMeal, {
          idMeal: meal.idMeal,
          strMeal: meal.strMeal,
          strMealThumb: meal.strMealThumb,
          strCategory: meal.strCategory || undefined,
          strArea: meal.strArea || undefined,
          strYoutube: meal.strYoutube,
          matchCount: 1,
          matchSet,
          matchedIngredients: [ingredient],
          source: "MealDB"
        });
      }
    }
  }

  // Sort by number of matched ingredients (descending), then alphabetically
  return Array.from(results.values())
    .sort((a, b) => (b.matchCount ?? 0) - (a.matchCount ?? 0) || a.strMeal.localeCompare(b.strMeal));
}
