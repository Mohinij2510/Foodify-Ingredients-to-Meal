import { Link } from "wouter";
import { Heart, Star, Clock, User } from "lucide-react";
import { Meal } from "@/lib/mealdb";
import { Button } from "./ui/button";
import { useAddFavorite, useRemoveFavorite, useListFavorites, getListFavoritesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface RecipeCardProps {
  meal: Meal | any; // Any for Indian DB format flexibility
  isIndianDB?: boolean;
}

export function RecipeCard({ meal, isIndianDB = false }: RecipeCardProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const id = isIndianDB ? meal.id?.toString() || meal.name : meal.idMeal;
  const title = isIndianDB ? meal.name : meal.strMeal;
  const image = isIndianDB ? meal.image_url : meal.strMealThumb;
  const area = isIndianDB ? meal.region || "Indian" : meal.strArea;
  const category = isIndianDB ? meal.course : meal.strCategory;
  
  // Real ID format for routing
  const routeId = isIndianDB ? `indian-${id}` : `mealdb-${id}`;

  const { data: favorites = [] } = useListFavorites();
  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();

  const favoriteRecord = favorites.find(f => f.recipeId === routeId);
  const isFavorite = !!favoriteRecord;

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite && favoriteRecord) {
      removeFavorite.mutate({ id: favoriteRecord.id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListFavoritesQueryKey() });
          toast({ title: "Removed from favorites" });
        }
      });
    } else {
      addFavorite.mutate({
        data: {
          recipeId: routeId,
          recipeName: title,
          recipeImage: image || "https://placehold.co/600x400/png?text=No+Image",
          recipeSource: isIndianDB ? "Indian Food API" : "MealDB",
          cuisine: area || "Unknown"
        }
      }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListFavoritesQueryKey() });
          toast({ title: "Added to favorites" });
        }
      });
    }
  };

  // Generate a mock rating between 4.0 and 5.0
  const rating = (4 + Math.random()).toFixed(1);

  return (
    <Link href={`/recipe/${routeId}`}>
      <motion.div 
        whileHover={{ y: -4 }}
        className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col h-full"
      >
        <div className="relative aspect-square md:aspect-[4/3] overflow-hidden bg-muted">
          {image ? (
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary">
              No image
            </div>
          )}
          
          <button 
            onClick={toggleFavorite}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-background/80 backdrop-blur border border-border/50 text-muted-foreground hover:text-primary transition-colors z-10 hover:bg-background"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-primary text-primary" : ""}`} />
          </button>

          {area && (
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-xs font-medium border border-border/50">
              {area}
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-1.5 text-amber-500 text-sm font-medium mb-2">
            <Star className="w-4 h-4 fill-amber-500" />
            <span>{rating}</span>
            <span className="text-muted-foreground font-normal ml-1">({Math.floor(Math.random() * 200) + 12})</span>
          </div>
          
          <h3 className="font-serif text-lg font-bold text-foreground leading-tight mb-2 line-clamp-2">
            {title}
          </h3>
          
          <div className="mt-auto pt-4 flex items-center justify-between text-muted-foreground text-sm">
            <span className="truncate pr-4">{category || "Main"}</span>
            <span className="shrink-0 font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              View <span className="text-lg leading-none transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}