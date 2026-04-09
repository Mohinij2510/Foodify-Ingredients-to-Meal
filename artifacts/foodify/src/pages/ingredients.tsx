import { useState, useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INGREDIENT_CATEGORIES, CATEGORY_BY_ID } from "@/data/ingredients";
import { useIngredientsCart } from "@/context/ingredients-cart";
import { Search, ChefHat, X, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function IngredientsPage() {
  const params = useParams<{ category: string }>();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { toggle, isSelected, getCategorySelected, clearAll, clearCategory, totalSelected, allSelected } = useIngredientsCart();

  // Active category from URL param, or default to first
  const [activeCategoryId, setActiveCategoryId] = useState(
    params.category && CATEGORY_BY_ID[params.category] ? params.category : INGREDIENT_CATEGORIES[0].id
  );

  const activeCategory = CATEGORY_BY_ID[activeCategoryId] ?? INGREDIENT_CATEGORIES[0];

  const filteredIngredients = useMemo(() => {
    if (!searchQuery.trim()) return activeCategory.ingredients;
    const q = searchQuery.toLowerCase();
    return activeCategory.ingredients.filter(ing => ing.toLowerCase().includes(q));
  }, [activeCategory, searchQuery]);

  const handleFindRecipes = () => {
    if (allSelected.length === 0) return;
    const ingredients = allSelected.join(",");
    setLocation(`/recipes?ingredients=${encodeURIComponent(ingredients)}`);
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategoryId(catId);
    setSearchQuery("");
    window.history.replaceState({}, "", `${import.meta.env.BASE_URL}ingredients/${catId}`);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 text-muted-foreground text-sm mb-3">
            <button onClick={() => setLocation("/home")} className="hover:text-foreground transition-colors">Home</button>
            <span>›</span>
            <span className="text-foreground font-medium">Ingredients</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-serif font-bold text-foreground">Pick your ingredients</h1>
              <p className="text-muted-foreground mt-1">Select from any category — we'll find recipes matching all of them</p>
            </div>
            {totalSelected > 0 && (
              <button onClick={clearAll} className="text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1">
                <X className="w-3.5 h-3.5" />
                Clear all ({totalSelected})
              </button>
            )}
          </div>
        </div>

        {/* Global selection summary */}
        <AnimatePresence>
          {totalSelected > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-5 bg-primary/5 border border-primary/20 rounded-2xl p-4"
            >
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm font-medium text-foreground shrink-0">{totalSelected} selected:</span>
                {allSelected.map(ing => (
                  <span
                    key={ing}
                    className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {ing}
                    <button
                      onClick={() => {
                        const cat = INGREDIENT_CATEGORIES.find(c => c.ingredients.includes(ing));
                        if (cat) toggle(cat.id, ing);
                      }}
                      className="hover:opacity-70 ml-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category tabs */}
        <div className="mb-5 -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-2 pb-1 min-w-max">
            {INGREDIENT_CATEGORIES.map(cat => {
              const count = getCategorySelected(cat.id).length;
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card border-border hover:border-primary/40 text-foreground"
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                  {count > 0 && (
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
                      isActive ? "bg-white/20" : "bg-primary text-primary-foreground"
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category header + search */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-2xl">{activeCategory.emoji}</span>
            <div>
              <h2 className="font-semibold">{activeCategory.name}</h2>
              <p className="text-xs text-muted-foreground">{activeCategory.ingredients.length} ingredients</p>
            </div>
          </div>
          {getCategorySelected(activeCategoryId).length > 0 && (
            <button onClick={() => clearCategory(activeCategoryId)} className="text-xs text-muted-foreground hover:text-destructive transition-colors">
              Clear {activeCategory.name}
            </button>
          )}
        </div>

        {/* Search bar */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={`Search in ${activeCategory.name}...`}
            className="pl-10 rounded-full bg-card"
          />
        </div>

        {/* Ingredient chips */}
        <div className="mb-28">
          <div className="flex flex-wrap gap-2.5">
            {filteredIngredients.length === 0 ? (
              <p className="text-muted-foreground text-sm py-4">No ingredients match your search.</p>
            ) : (
              filteredIngredients.map((ingredient, i) => {
                const selected = isSelected(ingredient);
                return (
                  <motion.button
                    key={ingredient}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.008 }}
                    onClick={() => toggle(activeCategoryId, ingredient)}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 cursor-pointer
                      ${selected
                        ? "bg-primary text-primary-foreground border-primary shadow-sm scale-105"
                        : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                      }
                    `}
                  >
                    {ingredient}
                    {selected && <X className="inline w-3 h-3 ml-1.5 -mr-0.5" />}
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* CTA footer — sticky */}
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 backdrop-blur-sm px-4 py-4">
          <div className="container mx-auto max-w-5xl flex items-center justify-between gap-4">
            {totalSelected > 0 ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <LayoutGrid className="w-4 h-4 text-primary" />
                  <span className="font-medium">{totalSelected} ingredient{totalSelected !== 1 ? "s" : ""}</span>
                  <span className="text-muted-foreground">across {[...new Set(allSelected.map(ing => INGREDIENT_CATEGORIES.find(c => c.ingredients.includes(ing))?.id))].filter(Boolean).length} categories</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={clearAll} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Clear all
                  </button>
                  <Button onClick={handleFindRecipes} className="rounded-full px-6 h-10 font-medium">
                    <ChefHat className="w-4 h-4 mr-2" />
                    Find Recipes
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground flex items-center gap-2 mx-auto">
                <ChefHat className="w-4 h-4" />
                Tap ingredients from any category, then find matching recipes
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
