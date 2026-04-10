import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, ChefHat, Info, CheckCircle2, Flame, Wheat, Beef, Droplets, Leaf } from "lucide-react";
import { useListFusionHistory } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function FusionDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: history = [], isLoading } = useListFusionHistory();
  const dish = history.find(d => d.id === id);

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="bg-card border border-border p-8 rounded-[2rem]">
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!dish) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Fusion dish not found</h2>
          <Link href="/fusion">
            <Button>Return to Fusion Creator</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/fusion" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Creator
        </Link>

        <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-primary/10 via-background to-secondary/30 p-8 md:p-12 border-b border-border relative">
            <div className="absolute top-8 right-8 text-primary/20 pointer-events-none">
              <Sparkles className="w-32 h-32" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-background border border-border rounded-full text-sm font-medium text-foreground shadow-sm">
                  {dish.cuisine1}
                </span>
                <span className="text-muted-foreground font-medium">+</span>
                <span className="px-4 py-1.5 bg-background border border-border rounded-full text-sm font-medium text-foreground shadow-sm">
                  {dish.cuisine2}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-[1.1] mb-6">
                {dish.name}
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                {dish.description}
              </p>
              
              <p className="text-xs text-muted-foreground/60 mt-8 font-mono">
                AI Generated on {format(new Date(dish.createdAt), "MMMM d, yyyy")}
              </p>
            </div>
          </div>

          <div className="p-8 md:p-12 grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <div className="sticky top-24">
                <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                  <ChefHat className="w-6 h-6 text-primary" /> Ingredients
                </h3>
                <ul className="space-y-3">
                  {dish.ingredients.map((ingredient, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5 opacity-60" />
                      <span className="text-foreground/90">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-2xl font-serif font-bold mb-6">Preparation</h3>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                {dish.instructions.split(/\r\n|\n/).map((paragraph, index) => {
                  if (!paragraph.trim()) return null;
                  const isNumbered = /^\d+[\.\)]/.test(paragraph.trim());
                  
                  return (
                    <div key={index} className="flex gap-4 mb-6">
                      {!isNumbered && (
                        <div className="shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground font-bold flex items-center justify-center mt-1">
                          {index + 1}
                        </div>
                      )}
                      <p className={`${isNumbered ? 'font-medium' : ''}`}>
                        {paragraph}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Nutrition Info */}
              {dish.nutrition && (
                <div className="mt-10 bg-secondary/30 border border-border rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-4 text-foreground flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500" /> Estimated Nutrition
                    <span className="text-xs font-normal text-muted-foreground ml-1">(per serving)</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      { label: "Calories", value: `${dish.nutrition.calories} kcal`, icon: <Flame className="w-4 h-4 text-orange-500" />, bg: "bg-orange-50 dark:bg-orange-950/30" },
                      { label: "Protein", value: `${dish.nutrition.protein}g`, icon: <Beef className="w-4 h-4 text-red-500" />, bg: "bg-red-50 dark:bg-red-950/30" },
                      { label: "Carbs", value: `${dish.nutrition.carbs}g`, icon: <Wheat className="w-4 h-4 text-amber-500" />, bg: "bg-amber-50 dark:bg-amber-950/30" },
                      { label: "Fat", value: `${dish.nutrition.fat}g`, icon: <Droplets className="w-4 h-4 text-blue-500" />, bg: "bg-blue-50 dark:bg-blue-950/30" },
                      { label: "Fiber", value: `${dish.nutrition.fiber}g`, icon: <Leaf className="w-4 h-4 text-green-500" />, bg: "bg-green-50 dark:bg-green-950/30" },
                    ].map(item => (
                      <div key={item.label} className={`${item.bg} rounded-xl p-3 flex flex-col items-center text-center`}>
                        {item.icon}
                        <span className="font-bold text-base mt-1">{item.value}</span>
                        <span className="text-xs text-muted-foreground">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  {dish.nutrition.servings && (
                    <p className="text-xs text-muted-foreground mt-3">Makes {dish.nutrition.servings} servings · AI-estimated values</p>
                  )}
                </div>
              )}

              {dish.tips && (
                <div className="mt-8 bg-primary/5 border border-primary/20 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-4 -mt-4 pointer-events-none" />
                  <h4 className="font-bold text-lg mb-3 text-foreground flex items-center gap-2 relative z-10">
                    <Info className="w-5 h-5 text-primary" /> Pro Tips
                  </h4>
                  <p className="text-muted-foreground leading-relaxed relative z-10">
                    {dish.tips}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}