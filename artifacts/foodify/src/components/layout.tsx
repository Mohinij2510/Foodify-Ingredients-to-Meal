import { Link, useLocation } from "wouter";
import { Button } from "./ui/button";
import { Menu, X, UtensilsCrossed, Heart, Sparkles, Search, User, Package } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUserProfile } from "@/context/user-profile";

export function Layout({ children, hideNav = false }: { children: React.ReactNode, hideNav?: boolean }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn, profile, signOut } = useUserProfile();

  const navLinks = [
    { href: "/home", label: "Explore", icon: <Search className="w-4 h-4" /> },
    { href: "/recipes", label: "Recipes", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { href: "/fusion", label: "Fusion", icon: <Sparkles className="w-4 h-4" /> },
    { href: "/favorites", label: "Favorites", icon: <Heart className="w-4 h-4" /> },
    { href: "/pantry", label: "Pantry", icon: <Package className="w-4 h-4" /> },
  ];

  const isActive = (href: string) =>
    location === href || location.startsWith(href + "/");

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      {!hideNav && (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">Foodify</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive(link.href) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}>
                    {link.icon}
                    {link.label}
                  </div>
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              {isLoggedIn ? (
                <Link href="/profile">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                    isActive("/profile") ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                  }`}>
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
                      {profile?.avatar ? (
                        <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-3.5 h-3.5 text-primary" />
                      )}
                    </div>
                    <span className="text-sm font-medium max-w-24 truncate">{profile?.name || "Profile"}</span>
                  </div>
                </Link>
              ) : (
                <>
                  <Link href="/signin">
                    <Button variant="ghost" size="sm" className="font-medium">Sign In</Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="rounded-full shadow-sm font-medium">Get Started</Button>
                  </Link>
                </>
              )}
            </div>

            <button
              className="md:hidden p-2 -mr-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>
      )}

      <AnimatePresence>
        {mobileMenuOpen && !hideNav && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-border bg-background overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium ${
                      isActive(link.href) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </div>
                </Link>
              ))}
              <div className="h-px bg-border my-2" />
              {isLoggedIn ? (
                <>
                  <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-muted">
                      <User className="w-4 h-4" />
                      {profile?.name || "Profile"}
                    </div>
                  </Link>
                  <button
                    onClick={() => { signOut(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-muted text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/signin" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-base px-4 py-6">Sign In</Button>
                  </Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full justify-start text-base px-4 py-6 rounded-xl mt-2">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {!hideNav && (
        <footer className="border-t border-border py-12 bg-muted/30">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground p-1 rounded-md">
                  <UtensilsCrossed className="w-4 h-4" />
                </div>
                <span className="font-serif text-lg font-bold tracking-tight">Foodify</span>
              </Link>
              <p className="text-muted-foreground max-w-sm">
                Discover global cuisines, save your favorite recipes, and create entirely new culinary fusion masterpieces with AI.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/home" className="hover:text-primary transition-colors">Categories</Link></li>
                <li><Link href="/recipes" className="hover:text-primary transition-colors">All Recipes</Link></li>
                <li><Link href="/fusion" className="hover:text-primary transition-colors">Fusion Creator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Account</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {isLoggedIn ? (
                  <>
                    <li><Link href="/profile" className="hover:text-primary transition-colors">My Profile</Link></li>
                    <li><Link href="/favorites" className="hover:text-primary transition-colors">My Favorites</Link></li>
                  </>
                ) : (
                  <>
                    <li><Link href="/signin" className="hover:text-primary transition-colors">Sign In</Link></li>
                    <li><Link href="/signup" className="hover:text-primary transition-colors">Sign Up</Link></li>
                    <li><Link href="/favorites" className="hover:text-primary transition-colors">My Favorites</Link></li>
                  </>
                )}
              </ul>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Foodify. Built with passion.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
