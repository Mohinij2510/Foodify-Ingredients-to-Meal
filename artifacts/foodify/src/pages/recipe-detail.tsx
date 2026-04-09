import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { Layout } from "@/components/layout";
import { fetchMealById, Meal } from "@/lib/mealdb";
import { INDIAN_RECIPE_BY_ID } from "@/data/indian-recipes";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Users, Flame, Heart, PlayCircle, Star, MessageSquare } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useListFavorites, 
  useAddFavorite, 
  useRemoveFavorite, 
  getListFavoritesQueryKey,
  useGetReviewSummary,
  getGetReviewSummaryQueryKey,
  useListReviews,
  getListReviewsQueryKey,
  useCreateReview
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";

const reviewSchema = z.object({
  authorName: z.string().min(2, "Name must be at least 2 characters"),
  rating: z.number().min(1).max(5),
  comment: z.string().min(5, "Review must be at least 5 characters"),
});

export default function RecipeDetail() {
  const params = useParams();
  const rawId = params.id || "";
  const [recipe, setRecipe] = useState<Meal | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const isMealDB = rawId.startsWith("mealdb-");
  const isIndianStatic = rawId.startsWith("indian-");
  const actualId = rawId.replace(/^(mealdb-|indian-)/, "");

  const { data: favorites = [] } = useListFavorites();
  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();
  const { data: reviewSummary } = useGetReviewSummary(rawId, {
    query: { queryKey: getGetReviewSummaryQueryKey(rawId) }
  });
  
  const { data: reviews = [], refetch: refetchReviews } = useListReviews(
    { recipeId: rawId },
    { query: { queryKey: getListReviewsQueryKey({ recipeId: rawId }) } }
  );

  const createReview = useCreateReview();

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      authorName: "",
      rating: 5,
      comment: "",
    },
  });

  const onSubmitReview = (values: z.infer<typeof reviewSchema>) => {
    if (!recipe) return;

    createReview.mutate({
      data: {
        recipeId: rawId,
        recipeName: recipe.strMeal,
        recipeImage: recipe.strMealThumb,
        authorName: values.authorName,
        rating: values.rating,
        comment: values.comment
      }
    }, {
      onSuccess: () => {
        toast({ title: "Review submitted successfully" });
        form.reset();
        queryClient.invalidateQueries({ queryKey: getGetReviewSummaryQueryKey(rawId) });
        queryClient.invalidateQueries({ queryKey: getListReviewsQueryKey({ recipeId: rawId }) });
      }
    });
  };

  useEffect(() => {
    const loadRecipe = async () => {
      setIsLoading(true);
      try {
        if (isMealDB) {
          const data = await fetchMealById(actualId);
          setRecipe(data);
        } else if (isIndianStatic) {
          const indianRecipe = INDIAN_RECIPE_BY_ID[actualId];
          if (indianRecipe) {
            setRecipe(indianRecipe as unknown as Meal);
          } else {
            setRecipe(null);
          }
        } else {
          setRecipe(null);
        }
      } catch (error) {
        console.error("Error loading recipe:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (actualId) {
      loadRecipe();
    }
  }, [actualId, isMealDB, isIndianStatic]);

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="w-full h-96 rounded-3xl mb-8" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <div className="space-y-2 mt-8">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
            <div>
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!recipe) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </Layout>
    );
  }

  const favoriteRecord = favorites.find(f => f.recipeId === rawId);
  const isFavorite = !!favoriteRecord;

  const toggleFavorite = () => {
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
          recipeId: rawId,
          recipeName: recipe.strMeal,
          recipeImage: recipe.strMealThumb,
          recipeSource: isMealDB ? "MealDB" : "Indian Food API",
          cuisine: recipe.strArea || "Unknown"
        }
      }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListFavoritesQueryKey() });
          toast({ title: "Added to favorites" });
        }
      });
    }
  };

  // Parse ingredients
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <div className="relative aspect-square md:aspect-auto md:h-full rounded-3xl overflow-hidden shadow-lg border border-border">
            <img 
              src={recipe.strMealThumb} 
              alt={recipe.strMeal} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <button 
                onClick={toggleFavorite}
                className="p-3 rounded-full bg-background/80 backdrop-blur border border-border/50 text-muted-foreground hover:text-primary transition-colors shadow-sm hover:scale-105 active:scale-95"
              >
                <Heart className={`w-6 h-6 ${isFavorite ? "fill-primary text-primary" : ""}`} />
              </button>
            </div>
            {recipe.strYoutube && (
              <a href={recipe.strYoutube} target="_blank" rel="noreferrer" className="absolute bottom-4 right-4 p-3 rounded-full bg-primary/90 text-primary-foreground backdrop-blur hover:bg-primary transition-colors shadow-lg flex items-center gap-2 pr-5">
                <PlayCircle className="w-6 h-6" />
                <span className="font-medium text-sm">Watch Video</span>
              </a>
            )}
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 w-max">
              <span>{recipe.strCategory}</span>
              <span className="w-1 h-1 rounded-full bg-primary"></span>
              <span>{recipe.strArea}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-[1.1] mb-6">
              {recipe.strMeal}
            </h1>
            
            {reviewSummary && reviewSummary.reviewCount > 0 && (
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.round(reviewSummary.averageRating) ? "fill-amber-500" : "text-muted opacity-30"}`} />
                  ))}
                </div>
                <span className="font-medium text-foreground">{reviewSummary.averageRating.toFixed(1)}</span>
                <span className="text-muted-foreground">({reviewSummary.reviewCount} reviews)</span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-6 mb-8 py-6 border-y border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Prep Time</p>
                  <p className="font-medium">15 mins</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Cook Time</p>
                  <p className="font-medium">30 mins</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Servings</p>
                  <p className="font-medium">4 people</p>
                </div>
              </div>
            </div>
            
            {recipe.strTags && (
              <div className="flex flex-wrap gap-2 mb-6">
                {recipe.strTags.split(',').map(tag => (
                  <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}
            
            <Button onClick={toggleFavorite} size="lg" className="rounded-full w-full sm:w-auto h-14 px-8 text-base">
              {isFavorite ? "Saved to Favorites" : "Save Recipe"}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mt-16">
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-3xl p-6 md:p-8 sticky top-24 shadow-sm">
              <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                Ingredients
              </h3>
              <ul className="space-y-3">
                {ingredients.map((item, index) => (
                  <li key={index} className="flex justify-between items-start border-b border-border/50 pb-3 last:border-0">
                    <span className="font-medium text-foreground">{item.ingredient}</span>
                    <span className="text-muted-foreground text-right ml-4 shrink-0">{item.measure}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="mb-16">
              <h3 className="text-3xl font-serif font-bold mb-6">Instructions</h3>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
                {recipe.strInstructions.split(/\r\n|\n/).map((paragraph, index) => {
                  if (!paragraph.trim()) return null;
                  
                  // Check if it's already numbered
                  const isNumbered = /^\d+[\.\)]/.test(paragraph.trim());
                  
                  return (
                    <div key={index} className="flex gap-4 mb-6">
                      {!isNumbered && (
                        <div className="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mt-1">
                          {index + 1}
                        </div>
                      )}
                      <p className={`leading-relaxed ${isNumbered ? 'font-medium' : ''}`}>
                        {paragraph}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-16 pt-16 border-t border-border">
              <h3 className="text-3xl font-serif font-bold mb-8 flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-primary" />
                Reviews
              </h3>

              <div className="bg-card border border-border p-6 rounded-3xl mb-10 shadow-sm">
                <h4 className="font-bold text-lg mb-4">Leave a review</h4>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmitReview)} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="authorName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="rating"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Rating</FormLabel>
                            <div className="flex items-center h-10 gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => field.onChange(star)}
                                  className="focus:outline-none"
                                >
                                  <Star className={`w-6 h-6 ${star <= field.value ? "fill-amber-500 text-amber-500" : "text-muted-foreground opacity-30"}`} />
                                </button>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="comment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Review</FormLabel>
                          <FormControl>
                            <Textarea placeholder="What did you think of this recipe?" className="min-h-[100px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={createReview.isPending} className="rounded-full">
                      {createReview.isPending ? "Submitting..." : "Submit Review"}
                    </Button>
                  </form>
                </Form>
              </div>

              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="border-b border-border/50 pb-6 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium">{review.authorName}</div>
                        <div className="text-sm text-muted-foreground">
                          {format(new Date(review.createdAt), "MMM d, yyyy")}
                        </div>
                      </div>
                      <div className="flex text-amber-500 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-amber-500" : "text-muted opacity-30"}`} />
                        ))}
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}