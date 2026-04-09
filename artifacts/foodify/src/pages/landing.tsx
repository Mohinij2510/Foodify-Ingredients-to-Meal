import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";
import { ArrowRight, UtensilsCrossed, Sparkles, Heart, Search } from "lucide-react";

export default function Landing() {
  return (
    <Layout hideNav>
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-chart-3/10 blur-[100px] pointer-events-none" />
        
        <header className="container mx-auto px-6 py-6 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2 group">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">Foodify</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/signin">
              <Button variant="ghost" className="font-medium hidden sm:inline-flex">Sign In</Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 flex flex-col justify-center container mx-auto px-6 relative z-10 pb-20">
          <div className="max-w-4xl mx-auto text-center space-y-8 mt-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Recipe Fusion</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-[1.1] tracking-tight"
            >
              Discover the art <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">of perfect flavor.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Explore thousands of global recipes, save your favorites, and create entirely new culinary masterpieces with our AI fusion engine.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            >
              <Link href="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-base shadow-xl shadow-primary/20 group">
                  Start Cooking
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/home" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-base">
                  Explore Recipes
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full"
          >
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "Global Discovery",
                description: "Search thousands of authentic recipes from cuisines around the world."
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Curate Favorites",
                description: "Build your personal cookbook with recipes you love and want to make again."
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "AI Recipe Fusion",
                description: "Combine Italian pasta with Mexican spices. Let AI generate the perfect fusion dish."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </main>
      </div>
    </Layout>
  );
}