import { useQuery } from "@tanstack/react-query";

export interface Meal {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  [key: string]: string | null; // For dynamic ingredients/measures
}

export const fetchMealsByQuery = async (query: string): Promise<Meal[]> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const data = await res.json();
  return data.meals || [];
};

export const fetchMealsByCategory = async (category: string): Promise<Meal[]> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  const data = await res.json();
  return data.meals || [];
};

export const fetchMealsByIngredient = async (ingredient: string): Promise<Meal[]> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
  const data = await res.json();
  return data.meals || [];
};

export const fetchMealsByArea = async (area: string): Promise<Meal[]> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  const data = await res.json();
  return data.meals || [];
};

export const fetchMealById = async (id: string): Promise<Meal | null> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
};

export const fetchRandomMeal = async (): Promise<Meal | null> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/random.php`);
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
};

export const fetchCategories = async (): Promise<{ strCategory: string }[]> => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  const data = await res.json();
  return data.categories || [];
};
