import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/recipe-card";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { fetchMealsByQuery, fetchMealsByCategory, fetchMealsByArea, Meal } from "@/lib/mealdb";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function Recipes() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("c") || "";

  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"all" | "video">("all");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async (searchTerm: string, categoryTerm: string) => {
    setIsLoading(true);
    setHasSearched(true);
    
    try {
      let results: Meal[] = [];
      
      if (categoryTerm) {
        results = await fetchMealsByCategory(categoryTerm);
      } else if (searchTerm) {
        results = await fetchMealsByQuery(searchTerm);
      } else {
        // Default popular search
        results = await fetchMealsByQuery("chicken");
      }
      
      setMeals(results || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setMeals([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    performSearch(initialQuery, initialCategory);
  }, [initialQuery, initialCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query, "");
    
    // Update URL without navigation
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set("q", query);
    newUrl.searchParams.delete("c");
    window.history.pushState({}, "", newUrl.toString());
  };

  const filteredMeals = activeTab === "video" 
    ? meals.filter(m => m.strYoutube && m.strYoutube !== "") 
    : meals;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Recipes</h1>
            <p className="text-muted-foreground mt-1">
              {hasSearched ? `Showing results for ${query || initialCategory || "popular"}` : "Discover new recipes"}
            </p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
            <form onSubmit={handleSearch} className="relative flex-1 sm:w-80">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="w-4 h-4" />
              </div>
              <Input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipes..." 
                className="pl-9 pr-4 rounded-full bg-card"
              />
            </form>
            <Button variant="outline" className="rounded-full shrink-0">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="mb-8">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMeals.map((meal, i) => (
              <motion.div
                key={meal.idMeal}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <RecipeCard meal={meal} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-border">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">No recipes found</h3>
            <p className="text-muted-foreground mb-6">We couldn't find anything matching your search.</p>
            <Button onClick={() => performSearch("chicken", "")} variant="outline" className="rounded-full">
              Browse Popular Recipes
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}