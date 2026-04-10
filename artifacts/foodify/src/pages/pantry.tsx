import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { usePantry } from "@/context/pantry";
import { INGREDIENT_CATEGORIES } from "@/data/ingredients";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChefHat, Search, Plus, Trash2, ShoppingCart, X, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Pantry() {
  const { items, addItem, removeItem, clearPantry, hasItem, allIngredients } = usePantry();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [customIngredient, setCustomIngredient] = useState("");
  const { toast } = useToast();

  const allCategoryIngredients = useMemo(() => {
    return INGREDIENT_CATEGORIES.flatMap(cat =>
      cat.ingredients.map(ing => ({ ingredient: ing, category: cat.name, emoji: cat.emoji }))
    );
  }, []);

  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allCategoryIngredients
      .filter(({ ingredient }) =>
        ingredient.toLowerCase().includes(q) && !hasItem(ingredient)
      )
      .slice(0, 8);
  }, [searchQuery, hasItem, allCategoryIngredients]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const item of items) {
      const existing = map.get(item.category) || [];
      map.set(item.category, [...existing, item]);
    }
    return map;
  }, [items]);

  const handleAdd = (ingredient: string, category: string) => {
    addItem(ingredient, category);
    setSearchQuery("");
    toast({ title: `${ingredient} added to pantry` });
  };

  const handleAddCustom = () => {
    const ing = customIngredient.trim();
    if (!ing) return;
    if (hasItem(ing)) {
      toast({ title: "Already in your pantry", variant: "destructive" });
      return;
    }
    addItem(ing, "Other");
    setCustomIngredient("");
    toast({ title: `${ing} added to pantry` });
  };

  const handleFindRecipes = () => {
    if (allIngredients.length === 0) return;
    setLocation(`/recipes?ingredients=${encodeURIComponent(allIngredients.join(","))}`);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-3xl font-serif font-bold">My Pantry</h1>
            </div>
            <p className="text-muted-foreground">Track what ingredients you have at home</p>
          </div>
          {items.length > 0 && (
            <Button
              onClick={handleFindRecipes}
              className="rounded-full px-6 h-11 font-medium hidden sm:flex"
            >
              <ChefHat className="w-4 h-4 mr-2" />
              Find Recipes ({allIngredients.length})
            </Button>
          )}
        </div>

        {/* Add ingredient search */}
        <div className="bg-card border border-border rounded-2xl p-5 mb-6">
          <h3 className="font-semibold mb-3">Add ingredients</h3>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search ingredients to add..."
              className="pl-9 rounded-xl"
            />
          </div>

          {/* Suggestions */}
          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex flex-wrap gap-2 mb-3"
              >
                {suggestions.map(({ ingredient, category, emoji }) => (
                  <button
                    key={ingredient}
                    onClick={() => handleAdd(ingredient, category)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/5 border border-primary/20 text-foreground rounded-full text-sm hover:bg-primary/10 transition-colors"
                  >
                    <span>{emoji}</span>
                    <span>{ingredient}</span>
                    <Plus className="w-3 h-3 text-primary" />
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Custom ingredient input */}
          <div className="flex gap-2">
            <Input
              value={customIngredient}
              onChange={e => setCustomIngredient(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleAddCustom()}
              placeholder="Type any ingredient and press Enter..."
              className="rounded-xl flex-1"
            />
            <Button onClick={handleAddCustom} variant="outline" className="rounded-xl shrink-0">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
        </div>

        {/* Pantry contents */}
        {items.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-border border-dashed">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">Your pantry is empty</h3>
            <p className="text-muted-foreground mb-6">
              Search for ingredients above or browse categories to add what you have at home.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {INGREDIENT_CATEGORIES.slice(0, 5).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setLocation(`/ingredients/${cat.id}`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm hover:bg-primary/10 transition-colors"
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">{items.length} item{items.length !== 1 ? "s" : ""} in pantry</p>
              <button
                onClick={() => { clearPantry(); toast({ title: "Pantry cleared" }); }}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear all
              </button>
            </div>

            {/* Group by category */}
            <div className="space-y-4 mb-28">
              {Array.from(grouped.entries()).map(([category, catItems]) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card border border-border rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base">
                      {INGREDIENT_CATEGORIES.find(c => c.name === category)?.emoji || "🍽️"}
                    </span>
                    <h3 className="font-semibold text-sm">{category}</h3>
                    <span className="text-xs text-muted-foreground">({catItems.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {catItems.map(item => (
                      <span
                        key={item.ingredient}
                        className="inline-flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-full text-sm group"
                      >
                        {item.ingredient}
                        <button
                          onClick={() => { removeItem(item.ingredient); toast({ title: `${item.ingredient} removed` }); }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Sticky CTA */}
        {items.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 backdrop-blur-sm px-4 py-4">
            <div className="container mx-auto max-w-4xl flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{allIngredients.length}</span> ingredients ready to cook
              </p>
              <Button onClick={handleFindRecipes} className="rounded-full px-6 h-10">
                <ChefHat className="w-4 h-4 mr-2" />
                Find Recipes
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
