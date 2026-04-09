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

const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function SignUp() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const { setLoggedIn } = useUserProfile();

  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = (values: z.infer<typeof signupSchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLoggedIn(values.email, values.name);
      // New users always go to profile setup
      setLocation("/profile/setup");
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
              <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Create an account</h1>
              <p className="text-muted-foreground">Join Foodify to start saving and creating recipes.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-12 rounded-xl text-base mt-2" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Sign Up"}
                </Button>
              </form>
            </Form>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <Link href="/signin" className="text-primary font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
        
        <div className="hidden lg:block lg:w-1/2 relative bg-secondary/30 border-l border-border/50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center p-12">
             <div className="w-full h-full rounded-3xl bg-gradient-to-tr from-secondary/50 to-chart-4/10 flex flex-col items-center justify-center text-center p-12 shadow-inner">
               <h2 className="text-4xl font-serif font-bold text-foreground mb-4 max-w-md">Discover culinary magic.</h2>
               <p className="text-lg text-muted-foreground max-w-md">Combine cuisines with AI and unlock recipes you never imagined possible.</p>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
