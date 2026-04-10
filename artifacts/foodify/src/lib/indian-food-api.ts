const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export interface IndianFoodResult {
  id: string;
  name: string;
  ingredients: string;
  ingredientList: string[];
  course: string;
  diet: string;
  dietCategory: "vegetarian" | "vegan" | "non-vegetarian";
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  instructions: string;
  url: string;
}

export async function searchIndianFood(params: {
  q?: string;
  ingredients?: string[];
  diet?: string;
  limit?: number;
}): Promise<IndianFoodResult[]> {
  const url = new URL(`${BASE}/api/indian-food/search`, window.location.origin);
  if (params.q) url.searchParams.set("q", params.q);
  if (params.ingredients?.length) url.searchParams.set("ingredients", params.ingredients.join(","));
  if (params.diet && params.diet !== "all") url.searchParams.set("diet", params.diet);
  if (params.limit) url.searchParams.set("limit", String(params.limit));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Indian food API error");
  const data: { results: IndianFoodResult[] } = await res.json();
  return data.results;
}

export async function getIndianFoodById(id: string): Promise<IndianFoodResult | null> {
  const actualId = id.replace(/^indianfood-/, "csvind-");
  const res = await fetch(`${BASE}/api/indian-food/recipe/${actualId}`);
  if (!res.ok) return null;
  return res.json();
}
