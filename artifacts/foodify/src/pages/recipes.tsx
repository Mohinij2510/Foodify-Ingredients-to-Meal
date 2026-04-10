import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/recipe-card";
import { Search, ChefHat, X, Leaf, Drumstick, Sprout } from "lucide-react";
import { fetchMealsByQuery, fetchMealsByCategory, Meal } from "@/lib/mealdb";
import { searchByIngredients, RecipeResult } from "@/lib/recipe-search";
import { searchIndianFood, IndianFoodResult } from "@/lib/indian-food-api";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const NON_VEG_KEYWORDS = [
  "chicken","beef","pork","lamb","fish","salmon","tuna","shrimp","prawn",
  "bacon","sausage","turkey","duck","ham","mutton","crab","lobster",
  "seafood","meat","venison","anchovies","sardines","tilapia","cod","mussels",
];

function inferDiet(meal: Meal): "vegetarian" | "vegan" | "non-vegetarian" {
  const str = [
    meal.strMeal,
    meal.strCategory,
    meal.strIngredient1, meal.strIngredient2, meal.strIngredient3,
    meal.strIngredient4, meal.strIngredient5, meal.strIngredient6,
  ].filter(Boolean).join(" ").toLowerCase();
  if (NON_VEG_KEYWORDS.some(k => str.includes(k))) return "non-vegetarian";
  if (meal.strCategory?.toLowerCase() === "vegetarian") return "vegetarian";
  return "vegetarian";
}

function toMeal(r: RecipeResult): Meal {
  return {
    idMeal: r.idMeal,
    strMeal: r.strMeal,
    strMealThumb: r.strMealThumb,
    strCategory: r.strCategory ?? "",
    strArea: r.strArea ?? "",
    strInstructions: "",
    strYoutube: r.strYoutube ?? null,
    strTags: null,
    strDrinkAlternate: null,
  };
}

function indianFoodToMeal(r: IndianFoodResult): Meal {
  return {
    idMeal: `indianfood-${r.id.replace("csvind-", "")}`,
    strMeal: r.name,
    strMealThumb: `https://source.unsplash.com/400x300/?${encodeURIComponent(r.name + " indian food")}`,
    strCategory: r.course || "Main Course",
    strArea: "Indian",
    strInstructions: r.instructions,
    strYoutube: null,
    strTags: r.diet,
    strDrinkAlternate: null,
  };
}

type DietFilter = "all" | "vegetarian" | "vegan" | "non-vegetarian";

const DIET_OPTIONS: { value: DietFilter; label: string; icon: React.ReactNode }[] = [
  { value: "all", label: "All", icon: null },
  { value: "vegetarian", label: "Vegetarian", icon: <Leaf className="w-3.5 h-3.5" /> },
  { value: "vegan", label: "Vegan", icon: <Sprout className="w-3.5 h-3.5" /> },
  { value: "non-vegetarian", label: "Non-Veg", icon: <Drumstick className="w-3.5 h-3.5" /> },
];

export default function Recipes() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("c") || "";
  const initialIngredients = searchParams.get("ingredients")
    ? searchParams.get("ingredients")!.split(",").map(s => s.trim()).filter(Boolean)
    : [];

  const [, setLocation] = useLocation();
  const [query, setQuery] = useState(initialQuery);
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [activeTab, setActiveTab] = useState<"all" | "indian">("all");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [ingredientResults, setIngredientResults] = useState<RecipeResult[]>([]);
  const [indianResults, setIndianResults] = useState<IndianFoodResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeIngredients, setActiveIngredients] = useState<string[]>(initialIngredients);

  const isIngredientMode = activeIngredients.length > 0;

  const performSearch = async (searchTerm: string, categoryTerm: string) => {
    setIsLoading(true);
    setHasSearched(true);
    setActiveIngredients([]);
    try {
      let results: Meal[] = [];
      let indian: IndianFoodResult[] = [];
      if (categoryTerm) {
        [results, indian] = await Promise.all([
          fetchMealsByCategory(categoryTerm),
          searchIndianFood({ q: categoryTerm, limit: 30 }),
        ]);
      } else if (searchTerm) {
        [results, indian] = await Promise.all([
          fetchMealsByQuery(searchTerm),
          searchIndianFood({ q: searchTerm, limit: 30 }),
        ]);
      } else {
        [results, indian] = await Promise.all([
          fetchMealsByQuery("chicken"),
          searchIndianFood({ q: "chicken", limit: 30 }),
        ]);
      }
      setMeals(results || []);
      setIndianResults(indian);
      setIngredientResults([]);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setMeals([]);
      setIndianResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const performIngredientSearch = async (ingredients: string[]) => {
    if (!ingredients.length) return;
    setIsLoading(true);
    setHasSearched(true);
    try {
      const [results, indian] = await Promise.all([
        searchByIngredients(ingredients),
        searchIndianFood({ ingredients, limit: 40 }),
      ]);
      setIngredientResults(results);
      setIndianResults(indian);
      setMeals([]);
    } catch (error) {
      console.error("Error fetching ingredient recipes:", error);
      setIngredientResults([]);
      setIndianResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialIngredients.length > 0) {
      performIngredientSearch(initialIngredients);
    } else {
      performSearch(initialQuery, initialCategory);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set("q", query);
    newUrl.searchParams.delete("c");
    newUrl.searchParams.delete("ingredients");
    window.history.pushState({}, "", newUrl.toString());
    performSearch(query, "");
  };

  const removeIngredient = (ingredient: string) => {
    const next = activeIngredients.filter(i => i !== ingredient);
    setActiveIngredients(next);
    if (next.length === 0) {
      setLocation("/home");
    } else {
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.set("ingredients", next.join(","));
      window.history.pushState({}, "", newUrl.toString());
      performIngredientSearch(next);
    }
  };

  const mealdbMeals: Meal[] = useMemo(() => {
    const base = isIngredientMode ? ingredientResults.map(toMeal) : meals;
    if (dietFilter === "all") return base;
    return base.filter(m => inferDiet(m) === dietFilter);
  }, [isIngredientMode, ingredientResults, meals, dietFilter]);

  const indianMeals: Meal[] = useMemo(() => {
    let filtered = indianResults;
    if (dietFilter !== "all") {
      filtered = filtered.filter(r => r.dietCategory === dietFilter);
    }
    return filtered.map(indianFoodToMeal);
  }, [indianResults, dietFilter]);

  const displayMeals: Meal[] = useMemo(() => {
    if (activeTab === "indian") return indianMeals;
    if (activeTab === "all") return [...mealdbMeals, ...indianMeals];
    return mealdbMeals;
  }, [activeTab, mealdbMeals, indianMeals]);

  const getSubtitle = () => {
    if (isIngredientMode) return `Recipes using: ${activeIngredients.join(", ")}`;
    if (query) return `Results for "${query}"`;
    if (initialCategory) return `Category: ${initialCategory}`;
    return "Showing results for popular";
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Recipes</h1>
            <p className="text-muted-foreground mt-1">{getSubtitle()}</p>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <form onSubmit={handleSearch} className="relative flex-1 sm:w-80">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="w-4 h-4" />
              </div>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipes..."
                className="pl-9 pr-4 rounded-full bg-card"
                data-testid="input-recipes-search"
              />
            </form>
            <Button
              variant="outline"
              className="rounded-full shrink-0"
              onClick={() => setLocation("/ingredients")}
              data-testid="button-browse-ingredients"
            >
              <ChefHat className="w-4 h-4 mr-2" />
              Browse by Ingredient
            </Button>
          </div>
        </div>

        {/* Active ingredient filters */}
        {isIngredientMode && activeIngredients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2 mb-6 bg-primary/5 border border-primary/20 rounded-2xl p-4"
          >
            <span className="text-sm font-medium text-foreground shrink-0 flex items-center gap-1.5">
              <ChefHat className="w-4 h-4 text-primary" />
              Filtering by ingredients:
            </span>
            {activeIngredients.map(ing => (
              <Badge
                key={ing}
                variant="secondary"
                className="bg-primary text-primary-foreground px-3 py-1 flex items-center gap-1 rounded-full cursor-pointer hover:bg-primary/80"
                onClick={() => removeIngredient(ing)}
                data-testid={`badge-ingredient-${ing}`}
              >
                {ing}
                <X className="w-3 h-3 ml-1" />
              </Badge>
            ))}
            <button
              className="text-xs text-muted-foreground hover:text-destructive ml-auto transition-colors"
              onClick={() => setLocation("/home")}
            >
              Clear all
            </button>
          </motion.div>
        )}

        {/* Tabs + Diet filter row */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-6">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "all" | "indian")}>
            <TabsList className="bg-muted/50 p-1 rounded-full">
              <TabsTrigger value="all" className="rounded-full px-5 text-sm">All Recipes</TabsTrigger>
              <TabsTrigger value="indian" className="rounded-full px-5 text-sm">Indian ({indianMeals.length})</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Diet filter */}
          <div className="flex gap-1.5">
            {DIET_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setDietFilter(opt.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  dietFilter === opt.value
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="w-full aspect-[4/3] bg-muted animate-pulse rounded-3xl"></div>
                <div className="h-6 bg-muted animate-pulse rounded w-3/4 mt-2"></div>
                <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : displayMeals.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {displayMeals.length} recipe{displayMeals.length !== 1 ? "s" : ""} found
              {indianMeals.length > 0 && activeTab === "all" && ` · including ${indianMeals.length} Indian recipes`}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayMeals.map((meal, i) => {
                const matchInfo = isIngredientMode && !meal.idMeal.startsWith("indianfood-")
                  ? ingredientResults[i]
                  : undefined;
                const isIndian = meal.idMeal.startsWith("indianfood-");
                return (
                  <motion.div
                    key={meal.idMeal}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.04, 0.6) }}
                  >
                    <div className="relative">
                      <RecipeCard meal={meal} />
                      {matchInfo && matchInfo.matchCount && matchInfo.matchCount > 1 && (
                        <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full z-10 shadow">
                          {matchInfo.matchCount}/{activeIngredients.length} match
                        </div>
                      )}
                      {isIndian && (
                        <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full z-10">
                          🇮🇳 Indian
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-border">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">No recipes found</h3>
            <p className="text-muted-foreground mb-6">
              {isIngredientMode
                ? "We couldn't find recipes matching these ingredients. Try selecting different ones."
                : dietFilter !== "all"
                ? `No ${dietFilter} recipes found. Try a different diet filter.`
                : "We couldn't find anything matching your search."}
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button onClick={() => setLocation("/ingredients")} className="rounded-full">
                <ChefHat className="w-4 h-4 mr-2" />
                Browse by Ingredient
              </Button>
              <Button onClick={() => performSearch("chicken", "")} variant="outline" className="rounded-full">
                Browse Popular Recipes
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
