import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Landing from "@/pages/landing";
import SignIn from "@/pages/signin";
import SignUp from "@/pages/signup";
import Home from "@/pages/home";
import Recipes from "@/pages/recipes";
import RecipeDetail from "@/pages/recipe-detail";
import Favorites from "@/pages/favorites";
import Fusion from "@/pages/fusion";
import FusionDetail from "@/pages/fusion-detail";
import IngredientsPage from "@/pages/ingredients";
import ProfileSetup from "@/pages/profile-setup";
import Profile from "@/pages/profile";
import Pantry from "@/pages/pantry";

import { IngredientsCartProvider } from "@/context/ingredients-cart";
import { UserProfileProvider } from "@/context/user-profile";
import { PantryProvider } from "@/context/pantry";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/signin" component={SignIn} />
      <Route path="/signup" component={SignUp} />
      <Route path="/home" component={Home} />
      <Route path="/recipes" component={Recipes} />
      <Route path="/recipe/:id" component={RecipeDetail} />
      <Route path="/favorites" component={Favorites} />
      <Route path="/fusion" component={Fusion} />
      <Route path="/fusion/:id" component={FusionDetail} />
      <Route path="/ingredients" component={IngredientsPage} />
      <Route path="/ingredients/:category" component={IngredientsPage} />
      <Route path="/profile" component={Profile} />
      <Route path="/profile/setup" component={ProfileSetup} />
      <Route path="/pantry" component={Pantry} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProfileProvider>
        <IngredientsCartProvider>
          <PantryProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
          </PantryProvider>
        </IngredientsCartProvider>
      </UserProfileProvider>
    </QueryClientProvider>
  );
}

export default App;
