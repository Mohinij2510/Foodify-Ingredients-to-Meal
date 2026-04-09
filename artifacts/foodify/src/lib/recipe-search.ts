import { Meal, fetchMealsByIngredient, fetchMealsByArea } from "./mealdb";
import { searchIndianByIngredients, INDIAN_RECIPES, IndianRecipe } from "@/data/indian-recipes";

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
  isIndian?: boolean;
}

function indianToResult(r: IndianRecipe, matchCount = 0, matchedIngredients: string[] = []): RecipeResult {
  return {
    idMeal: `indian-${r.idMeal}`,
    strMeal: r.strMeal,
    strMealThumb: r.strMealThumb,
    strCategory: r.strCategory,
    strArea: r.strArea,
    strYoutube: r.strYoutube,
    matchCount,
    matchedIngredients,
    source: "Indian Recipes",
    isIndian: true,
  };
}

/**
 * Search MealDB + Indian static dataset for recipes matching any of the given ingredients.
 * Fetches results for each ingredient, then ranks by number of ingredient matches.
 */
export async function searchByIngredients(ingredients: string[]): Promise<RecipeResult[]> {
  if (!ingredients.length) return [];

  const results = new Map<string, RecipeResult & { matchSet: Set<string> }>();

  // Fetch MealDB per ingredient in parallel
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

  // Add Indian static dataset results
  const indianResults = searchIndianByIngredients(ingredients);
  for (const r of indianResults) {
    const key = `indian-${r.idMeal}`;
    if (!results.has(key)) {
      const matchSet = new Set(r.matchedIngredients);
      results.set(key, {
        ...indianToResult(r, r.matchCount, r.matchedIngredients),
        matchSet
      });
    }
  }

  // Sort by number of matched ingredients (descending), then alphabetically
  return Array.from(results.values())
    .sort((a, b) => (b.matchCount ?? 0) - (a.matchCount ?? 0) || a.strMeal.localeCompare(b.strMeal));
}

/**
 * Fetch Indian recipes from MealDB area filter + static dataset for display on home/explore
 */
export async function fetchAllIndianRecipes(): Promise<RecipeResult[]> {
  const [mealDbIndian, staticIndian] = await Promise.all([
    fetchMealsByArea("Indian").catch(() => []),
    Promise.resolve(INDIAN_RECIPES.map(r => indianToResult(r)))
  ]);

  const seen = new Set<string>(mealDbIndian.map(m => m.idMeal));
  const mealDbResults: RecipeResult[] = mealDbIndian.map(m => ({
    idMeal: m.idMeal,
    strMeal: m.strMeal,
    strMealThumb: m.strMealThumb,
    strCategory: m.strCategory,
    strArea: m.strArea,
    source: "MealDB"
  }));

  const staticResults = staticIndian.filter(r => !seen.has(r.idMeal));
  return [...mealDbResults, ...staticResults];
}
