import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/layout";
import { UtensilsCrossed, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useUserProfile } from "@/context/user-profile";

const signinSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function SignIn() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const { profile, setLoggedIn } = useUserProfile();

  const form = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: z.infer<typeof signinSchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLoggedIn(values.email);
      if (!profile) {
        setLocation("/profile/setup");
      } else {
        setLocation("/home");
      }
    }, 800);
  };

  return (
    <Layout hideNav>
      <div className="min-h-screen flex bg-muted/30">
        <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 relative">
          <Link href="/" className="absolute top-8 left-8 text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-card border border-border p-8 md:p-10 rounded-3xl shadow-sm"
          >
            <div className="flex justify-center mb-8">
              <div className="bg-primary text-primary-foreground p-3 rounded-2xl">
                <UtensilsCrossed className="w-8 h-8" />
              </div>
            </div>
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Welcome back</h1>
              <p className="text-muted-foreground">Sign in to access your saved recipes and fusion creations.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email address</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between items-center">
                        <FormLabel>Password</FormLabel>
                        <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
                      </div>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-12 rounded-xl text-base" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </Form>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup" className="text-primary font-medium hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
        
        <div className="hidden lg:block lg:w-1/2 relative bg-primary/5 border-l border-border/50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center p-12">
             <div className="w-full h-full rounded-3xl bg-gradient-to-br from-primary/20 to-chart-3/20 flex flex-col items-center justify-center text-center p-12 shadow-inner">
               <h2 className="text-4xl font-serif font-bold text-foreground mb-4 max-w-md">Your digital recipe box awaits.</h2>
               <p className="text-lg text-muted-foreground max-w-md">Save your favorite meals from around the world and organize them beautifully.</p>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
