import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChefHat, Wheat, Cherry, Fish, Cookie, Droplets, Leaf } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = [
  { name: "Vegetables", icon: <Leaf className="w-6 h-6" />, color: "bg-green-100 text-green-700" },
  { name: "Meats & Poultry", icon: <Fish className="w-6 h-6" />, color: "bg-red-100 text-red-700" },
  { name: "Grains & Cereals", icon: <Wheat className="w-6 h-6" />, color: "bg-amber-100 text-amber-700" },
  { name: "Dairy & Eggs", icon: <Droplets className="w-6 h-6" />, color: "bg-blue-100 text-blue-700" },
  { name: "Fruits", icon: <Cherry className="w-6 h-6" />, color: "bg-pink-100 text-pink-700" },
  { name: "Baking", icon: <Cookie className="w-6 h-6" />, color: "bg-orange-100 text-orange-700" },
  { name: "Sauces & Spreads", icon: <Droplets className="w-6 h-6" />, color: "bg-yellow-100 text-yellow-700" },
  { name: "Herbs & Spices", icon: <ChefHat className="w-6 h-6" />, color: "bg-emerald-100 text-emerald-700" },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/recipes?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Hero Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden bg-card border border-border shadow-sm mb-16 p-8 md:p-16 flex flex-col items-center text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-chart-3/5 pointer-events-none" />
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-foreground max-w-2xl leading-[1.1] tracking-tight mb-6"
          >
            What are you craving today?
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-xl mb-10"
          >
            Search by recipe, ingredient, or cuisine. Discover your next favorite meal.
          </motion.p>
          
          <motion.form 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch} 
            className="w-full max-w-2xl relative flex items-center z-10"
          >
            <div className="absolute left-4 text-muted-foreground">
              <Search className="w-6 h-6" />
            </div>
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipes, ingredients..." 
              className="h-16 pl-14 pr-32 rounded-full text-lg shadow-lg border-primary/20 bg-background/80 backdrop-blur focus-visible:ring-primary focus-visible:ring-offset-2"
            />
            <Button type="submit" size="lg" className="absolute right-2 h-12 rounded-full px-6 font-medium">
              Search
            </Button>
          </motion.form>
        </div>

        {/* Categories Section */}
        <div className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground">Explore by Category</h2>
              <p className="text-muted-foreground mt-1">Find recipes based on what's in your pantry</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + (i * 0.05) }}
              >
                <Link href={`/recipes?c=${encodeURIComponent(category.name)}`}>
                  <div className="group cursor-pointer bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all rounded-3xl p-6 flex flex-col items-center text-center gap-4 h-full">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                      {category.icon}
                    </div>
                    <span className="font-medium text-foreground">{category.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action card */}
        <div className="bg-primary text-primary-foreground rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
          <div className="relative z-10 md:w-2/3 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Feeling creative?</h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mb-0">
              Try our AI-powered Fusion Creator to combine your favorite cuisines into something entirely new.
            </p>
          </div>
          <div className="relative z-10">
            <Link href="/fusion">
              <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 text-base shadow-lg hover:shadow-xl transition-shadow text-primary font-bold">
                Try Fusion Creator
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}