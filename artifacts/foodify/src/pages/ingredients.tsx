import { useState, useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INGREDIENT_CATEGORIES, CATEGORY_BY_ID } from "@/data/ingredients";
import { Search, ChevronRight, ChefHat, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function IngredientsPage() {
  const params = useParams<{ category: string }>();
  const [, setLocation] = useLocation();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const category = CATEGORY_BY_ID[params.category ?? ""];

  // If no valid category, show all categories
  const allIngredients = useMemo(() => {
    if (!category) return [];
    return category.ingredients;
  }, [category]);

  const filteredIngredients = useMemo(() => {
    if (!searchQuery.trim()) return allIngredients;
    const q = searchQuery.toLowerCase();
    return allIngredients.filter(ing => ing.toLowerCase().includes(q));
  }, [allIngredients, searchQuery]);

  const toggle = (ingredient: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(ingredient)) next.delete(ingredient);
      else next.add(ingredient);
      return next;
    });
  };

  const handleFindRecipes = () => {
    if (selected.size === 0) return;
    const ingredients = Array.from(selected).join(",");
    setLocation(`/recipes?ingredients=${encodeURIComponent(ingredients)}`);
  };

  if (!category) {
    // Show all categories as selection landing
    return (
      <Layout>
        <div className="container mx-auto px-4 py-10 max-w-4xl">
          <h1 className="text-3xl font-serif font-bold mb-2">Choose a Category</h1>
          <p className="text-muted-foreground mb-8">Select an ingredient category to browse and pick ingredients.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {INGREDIENT_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setLocation(`/ingredients/${cat.id}`)}
                className="flex flex-col items-center gap-3 bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all rounded-2xl p-6 text-center cursor-pointer"
              >
                <span className="text-4xl">{cat.emoji}</span>
                <span className="font-semibold text-foreground">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.ingredients.length} ingredients</span>
              </button>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 text-muted-foreground text-sm mb-4">
            <button onClick={() => setLocation("/home")} className="hover:text-foreground transition-colors">
              Home
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground font-medium">{category.name}</span>
          </div>

          <div className="flex items-center gap-4 mb-2">
            <span className="text-5xl">{category.emoji}</span>
            <div>
              <h1 className="text-3xl font-serif font-bold text-foreground">{category.name}</h1>
              <p className="text-muted-foreground mt-1">{category.description} · {category.ingredients.length} ingredients</p>
            </div>
          </div>
        </motion.div>

        {/* Search bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={`Search in ${category.name}...`}
            className="pl-10 rounded-full bg-card"
            data-testid="input-ingredient-search"
          />
        </div>

        {/* Selected summary bar */}
        <AnimatePresence>
          {selected.size > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-primary/5 border border-primary/20 rounded-2xl p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-foreground shrink-0">
                  {selected.size} selected:
                </span>
                {Array.from(selected).map(ing => (
                  <span
                    key={ing}
                    className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {ing}
                    <button onClick={() => toggle(ing)} className="ml-1 hover:opacity-70">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ingredient chips */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2.5">
            {filteredIngredients.length === 0 ? (
              <p className="text-muted-foreground text-sm py-4">No ingredients match your search.</p>
            ) : (
              filteredIngredients.map((ingredient, i) => {
                const isSelected = selected.has(ingredient);
                return (
                  <motion.button
                    key={ingredient}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.01 }}
                    onClick={() => toggle(ingredient)}
                    data-testid={`chip-ingredient-${ingredient.replace(/\s+/g, "-")}`}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 cursor-pointer
                      ${isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-sm scale-105"
                        : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                      }
                    `}
                  >
                    {ingredient}
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* CTA footer */}
        <div className="sticky bottom-6 z-20 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-background/90 backdrop-blur border border-border rounded-full px-6 py-3 shadow-xl flex items-center gap-4"
          >
            {selected.size > 0 ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {selected.size} ingredient{selected.size !== 1 ? "s" : ""} selected
                </span>
                <Button
                  onClick={handleFindRecipes}
                  className="rounded-full px-6 h-10 font-medium"
                  data-testid="button-find-recipes"
                >
                  <ChefHat className="w-4 h-4 mr-2" />
                  Find Recipes
                </Button>
                <button
                  onClick={() => setSelected(new Set())}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Clear all
                </button>
              </>
            ) : (
              <span className="text-sm text-muted-foreground flex items-center gap-2">
                <ChefHat className="w-4 h-4" />
                Tap ingredients to select them, then find recipes
              </span>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
