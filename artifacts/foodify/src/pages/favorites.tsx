import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { useListFavorites, getListFavoritesQueryKey, useRemoveFavorite } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Heart, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Favorites() {
  const { data: favorites = [], isLoading } = useListFavorites();
  const removeFavorite = useRemoveFavorite();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const filteredFavorites = favorites.filter(f => 
    f.recipeName.toLowerCase().includes(search.toLowerCase()) || 
    f.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  const handleRemove = (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    removeFavorite.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListFavoritesQueryKey() });
      }
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 min-h-[70vh]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">My Favorites</h1>
            <p className="text-muted-foreground mt-1">
              Your personal cookbook. {favorites.length} saved recipes.
            </p>
          </div>
          
          <div className="w-full md:w-auto relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Search className="w-4 h-4" />
            </div>
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search favorites..." 
              className="pl-9 pr-4 rounded-full bg-card md:w-64"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="w-full aspect-[4/3] bg-muted animate-pulse rounded-3xl"></div>
                <div className="h-6 bg-muted animate-pulse rounded w-3/4 mt-2"></div>
              </div>
            ))}
          </div>
        ) : filteredFavorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFavorites.map((fav, i) => (
              <Link key={fav.id} href={`/recipe/${fav.recipeId}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img 
                      src={fav.recipeImage} 
                      alt={fav.recipeName} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    <button 
                      onClick={(e) => handleRemove(fav.id, e)}
                      className="absolute top-4 right-4 p-2.5 rounded-full bg-background/80 backdrop-blur border border-border/50 text-muted-foreground hover:text-primary transition-colors z-10 hover:bg-background"
                      title="Remove from favorites"
                    >
                      <Heart className="w-5 h-5 fill-primary text-primary" />
                    </button>

                    <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-xs font-medium border border-border/50">
                      {fav.cuisine}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-bold text-foreground leading-tight mb-2 line-clamp-2">
                      {fav.recipeName}
                    </h3>
                    <div className="mt-auto pt-4 flex items-center justify-between text-muted-foreground text-sm">
                      <span className="truncate">{fav.recipeSource}</span>
                      <span className="shrink-0 font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        View <span className="text-lg leading-none ml-1">→</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-card rounded-3xl border border-border max-w-2xl mx-auto mt-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">No favorites yet</h3>
            <p className="text-muted-foreground mb-8">
              {search ? "No saved recipes match your search." : "Start exploring and save the recipes you love."}
            </p>
            <Link href="/home">
              <Button size="lg" className="rounded-full px-8">
                Explore Recipes
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}