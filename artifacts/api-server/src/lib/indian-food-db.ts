import { parse } from "csv-parse/sync";
import * as fs from "fs";
import * as path from "path";

export interface IndianFoodRecipe {
  id: string;
  name: string;
  translatedName: string;
  ingredients: string;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  cuisine: string;
  course: string;
  diet: string;
  instructions: string;
  url: string;
  ingredientList: string[];
  dietCategory: "vegetarian" | "vegan" | "non-vegetarian";
}

let _recipes: IndianFoodRecipe[] | null = null;

function normalizeDiet(diet: string): IndianFoodRecipe["dietCategory"] {
  const d = diet.toLowerCase();
  if (d.includes("vegan")) return "vegan";
  if (d.includes("non vegetarian") || d.includes("non-vegetarian")) return "non-vegetarian";
  return "vegetarian";
}

function parseIngredients(raw: string): string[] {
  return raw
    .split(",")
    .map(i => i.trim().replace(/^\d+[\d\/\-\.]*\s*(cup|tablespoon|teaspoon|tbsp|tsp|gram|grams|kg|ml|litre|liter|inch|sprig|pinch|clove|cloves|bunch|pound|oz|to taste|as required|as needed)?s?\s*/i, "").trim())
    .filter(i => i.length > 2 && i.length < 60);
}

export function loadRecipes(): IndianFoodRecipe[] {
  if (_recipes) return _recipes;

  const filePath = path.join(__dirname, "../data/indianfood.csv");
  let content: string;
  try {
    content = fs.readFileSync(filePath, "utf-8");
    // Remove BOM if present
    if (content.charCodeAt(0) === 0xFEFF) content = content.slice(1);
  } catch {
    console.error("Indian food CSV not found at", filePath);
    return [];
  }

  const records = parse(content, {
    columns: true,
    skip_empty_lines: true,
    relax_quotes: true,
    relax_column_count: true,
  }) as Record<string, string>[];

  _recipes = records
    .filter(r => r["TranslatedRecipeName"] && r["TranslatedIngredients"] && r["TranslatedInstructions"])
    .map((r, i) => {
      const rawIngredients = r["TranslatedIngredients"] || r["Ingredients"] || "";
      return {
        id: `csvind-${r["Srno"] || i}`,
        name: r["TranslatedRecipeName"] || r["RecipeName"],
        translatedName: r["TranslatedRecipeName"] || r["RecipeName"],
        ingredients: rawIngredients,
        prepTime: parseInt(r["PrepTimeInMins"] || "0"),
        cookTime: parseInt(r["CookTimeInMins"] || "0"),
        totalTime: parseInt(r["TotalTimeInMins"] || "0"),
        servings: parseInt(r["Servings"] || "2"),
        cuisine: r["Cuisine"] || "Indian",
        course: r["Course"] || "Main Course",
        diet: r["Diet"] || "Vegetarian",
        instructions: r["TranslatedInstructions"] || r["Instructions"] || "",
        url: r["URL"] || "",
        ingredientList: parseIngredients(rawIngredients),
        dietCategory: normalizeDiet(r["Diet"] || ""),
      };
    });

  console.info(`Loaded ${_recipes.length} Indian food recipes from CSV`);
  return _recipes;
}

export function searchByName(query: string, diet?: string, limit = 40): IndianFoodRecipe[] {
  const recipes = loadRecipes();
  const q = query.toLowerCase();
  return recipes
    .filter(r => {
      const matchName = r.name.toLowerCase().includes(q);
      const matchDiet = !diet || diet === "all" || r.dietCategory === diet;
      return matchName && matchDiet;
    })
    .slice(0, limit);
}

export function searchByIngredients(ingredients: string[], diet?: string, limit = 60): IndianFoodRecipe[] {
  if (!ingredients.length) return [];
  const recipes = loadRecipes();
  const lowerIngredients = ingredients.map(i => i.toLowerCase());

  return recipes
    .map(recipe => {
      const recipeIngLower = recipe.ingredientList.map(i => i.toLowerCase());
      const recipeIngFull = recipe.ingredients.toLowerCase();
      const matched = lowerIngredients.filter(ing =>
        recipeIngLower.some(ri => ri.includes(ing) || ing.includes(ri)) ||
        recipeIngFull.includes(ing)
      );
      return { recipe, matchCount: matched.length };
    })
    .filter(r => {
      const dietMatch = !diet || diet === "all" || r.recipe.dietCategory === diet;
      return r.matchCount > 0 && dietMatch;
    })
    .sort((a, b) => b.matchCount - a.matchCount)
    .slice(0, limit)
    .map(r => r.recipe);
}

export function getByDiet(diet: string, limit = 50): IndianFoodRecipe[] {
  const recipes = loadRecipes();
  return recipes
    .filter(r => diet === "all" || r.dietCategory === diet)
    .slice(0, limit);
}

export function getById(id: string): IndianFoodRecipe | undefined {
  return loadRecipes().find(r => r.id === id);
}
