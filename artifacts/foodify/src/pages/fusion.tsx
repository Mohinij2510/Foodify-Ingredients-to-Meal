import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Utensils, History, ArrowRight } from "lucide-react";
import { useGenerateFusion, useListFusionHistory, getListFusionHistoryQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const CUISINES = [
  "Italian", "Mexican", "Japanese", "Indian", "Chinese", "Thai", 
  "French", "Greek", "Spanish", "Korean", "Vietnamese", "Lebanese"
];

export default function Fusion() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [cuisine1, setCuisine1] = useState("");
  const [cuisine2, setCuisine2] = useState("");
  const [dish1, setDish1] = useState("");
  const [dish2, setDish2] = useState("");

  const generateFusion = useGenerateFusion();
  const { data: history = [], isLoading: isLoadingHistory } = useListFusionHistory();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cuisine1 || !cuisine2) {
      toast({ title: "Please select two cuisines to fuse", variant: "destructive" });
      return;
    }
    if (cuisine1 === cuisine2) {
      toast({ title: "Please select different cuisines", variant: "destructive" });
      return;
    }

    generateFusion.mutate({
      data: {
        cuisine1,
        cuisine2,
        dishName1: dish1 || undefined,
        dishName2: dish2 || undefined
      }
    }, {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: getListFusionHistoryQueryKey() });
        toast({ title: "Fusion complete!" });
        setLocation(`/fusion/${data.id}`);
      },
      onError: () => {
        toast({ title: "Failed to generate fusion", variant: "destructive" });
      }
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl text-primary mb-6">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            AI Recipe Fusion
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Combine distinct culinary traditions into a single harmonious dish. 
            Our AI creates complete recipes, bridging flavors and techniques seamlessly.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 mb-16">
          <div className="md:col-span-3">
            <div className="bg-card border border-border rounded-[2rem] p-6 md:p-10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
              
              <h2 className="text-2xl font-serif font-bold mb-6">Create New Fusion</h2>
              
              <form onSubmit={handleGenerate} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                  {/* First Cuisine */}
                  <div className="space-y-4 bg-muted/30 p-5 rounded-2xl border border-border/50">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">Base Cuisine 1 *</label>
                      <select 
                        value={cuisine1} 
                        onChange={(e) => setCuisine1(e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
                      >
                        <option value="">Select Cuisine</option>
                        {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-muted-foreground">Specific Dish (Optional)</label>
                      <Input 
                        value={dish1} 
                        onChange={(e) => setDish1(e.target.value)}
                        placeholder="e.g., Pad Thai" 
                        className="h-12 rounded-xl bg-background"
                      />
                    </div>
                  </div>

                  {/* Decorative + icon in the middle on desktop */}
                  <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-primary-foreground rounded-full items-center justify-center font-bold text-xl shadow-lg z-10 border-4 border-card">
                    +
                  </div>

                  {/* Second Cuisine */}
                  <div className="space-y-4 bg-muted/30 p-5 rounded-2xl border border-border/50">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">Base Cuisine 2 *</label>
                      <select 
                        value={cuisine2} 
                        onChange={(e) => setCuisine2(e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
                      >
                        <option value="">Select Cuisine</option>
                        {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-muted-foreground">Specific Dish (Optional)</label>
                      <Input 
                        value={dish2} 
                        onChange={(e) => setDish2(e.target.value)}
                        placeholder="e.g., Tacos" 
                        className="h-12 rounded-xl bg-background"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full rounded-xl h-14 text-base font-bold shadow-md hover:shadow-lg transition-all group"
                    disabled={generateFusion.isPending || !cuisine1 || !cuisine2}
                  >
                    {generateFusion.isPending ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 animate-pulse" /> Generating Culinary Magic...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Utensils className="w-5 h-5" /> Generate Fusion Recipe
                      </span>
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Our AI model takes ~10 seconds to design the perfect recipe combination.
                  </p>
                </div>
              </form>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-card border border-border rounded-[2rem] p-6 shadow-sm h-full flex flex-col">
              <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                <History className="w-5 h-5 text-primary" /> Recent Fusions
              </h2>
              
              <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {isLoadingHistory ? (
                  [1, 2, 3].map(i => (
                    <div key={i} className="h-24 bg-muted animate-pulse rounded-2xl" />
                  ))
                ) : history.length > 0 ? (
                  history.slice(0, 5).map((item, i) => (
                    <Link key={item.id} href={`/fusion/${item.id}`}>
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 rounded-2xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer group"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-sm leading-tight text-foreground group-hover:text-primary transition-colors pr-4">{item.name}</h4>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <span className="bg-secondary px-2 py-0.5 rounded-full">{item.cuisine1}</span>
                          <span>+</span>
                          <span className="bg-secondary px-2 py-0.5 rounded-full">{item.cuisine2}</span>
                        </div>
                      </motion.div>
                    </Link>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10 opacity-60">
                    <Sparkles className="w-8 h-8 mb-3" />
                    <p className="text-sm font-medium">No history yet.</p>
                    <p className="text-xs mt-1">Generate your first fusion to see it here.</p>
                  </div>
                )}
              </div>
              
              {history.length > 5 && (
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View all history</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}