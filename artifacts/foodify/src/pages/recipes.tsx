import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/recipe-card";
import { Search, SlidersHorizontal, ChefHat, X } from "lucide-react";
import { fetchMealsByQuery, fetchMealsByCategory, Meal } from "@/lib/mealdb";
import { searchByIngredients, RecipeResult } from "@/lib/recipe-search";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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

export default function Recipes() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("c") || "";
  const initialIngredients = searchParams.get("ingredients")
    ? searchParams.get("ingredients")!.split(",").map(s => s.trim()).filter(Boolean)
    : [];

  const [, setLocation] = useLocation();
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"all" | "video">("all");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [ingredientResults, setIngredientResults] = useState<RecipeResult[]>([]);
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
      if (categoryTerm) {
        results = await fetchMealsByCategory(categoryTerm);
      } else if (searchTerm) {
        results = await fetchMealsByQuery(searchTerm);
      } else {
        results = await fetchMealsByQuery("chicken");
      }
      setMeals(results || []);
      setIngredientResults([]);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setMeals([]);
    } finally {
      setIsLoading(false);
    }
  };

  const performIngredientSearch = async (ingredients: string[]) => {
    if (!ingredients.length) return;
    setIsLoading(true);
    setHasSearched(true);
    try {
      const results = await searchByIngredients(ingredients);
      setIngredientResults(results);
      setMeals([]);
    } catch (error) {
      console.error("Error fetching ingredient recipes:", error);
      setIngredientResults([]);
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

  const displayMeals: Meal[] = isIngredientMode
    ? ingredientResults.map(toMeal)
    : meals;

  const filteredMeals = activeTab === "video"
    ? displayMeals.filter(m => m.strYoutube && m.strYoutube !== "")
    : displayMeals;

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

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "all" | "video")} className="mb-6">
          <TabsList className="bg-muted/50 p-1 rounded-full">
            <TabsTrigger value="all" className="rounded-full px-6">All Recipes</TabsTrigger>
            <TabsTrigger value="video" className="rounded-full px-6">Video Tutorials</TabsTrigger>
          </TabsList>
        </Tabs>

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
        ) : filteredMeals.length > 0 ? (
          <>
            {isIngredientMode && (
              <p className="text-sm text-muted-foreground mb-4">
                Found {filteredMeals.length} recipe{filteredMeals.length !== 1 ? "s" : ""} — sorted by best ingredient match
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMeals.map((meal, i) => {
                const matchInfo = isIngredientMode ? ingredientResults[i] : undefined;
                return (
                  <motion.div
                    key={meal.idMeal}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <div className="relative">
                      <RecipeCard meal={meal} />
                      {matchInfo && matchInfo.matchCount && matchInfo.matchCount > 1 && (
                        <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full z-10 shadow">
                          {matchInfo.matchCount}/{activeIngredients.length} match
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
