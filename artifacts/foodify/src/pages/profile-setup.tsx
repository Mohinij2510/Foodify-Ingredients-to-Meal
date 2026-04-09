import { useState } from "react";
import { useLocation } from "wouter";
import { useUserProfile, UserProfile } from "@/context/user-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UtensilsCrossed, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DIETARY_OPTIONS = [
  { value: "any", label: "No restrictions", emoji: "🍽️" },
  { value: "vegetarian", label: "Vegetarian", emoji: "🥗" },
  { value: "vegan", label: "Vegan", emoji: "🌱" },
  { value: "pescatarian", label: "Pescatarian", emoji: "🐟" },
  { value: "non-vegetarian", label: "Non-Vegetarian", emoji: "🥩" },
];

const SKILL_OPTIONS = [
  { value: "beginner", label: "Beginner", desc: "I'm just starting out" },
  { value: "intermediate", label: "Intermediate", desc: "I can handle most recipes" },
  { value: "advanced", label: "Advanced", desc: "I love challenging dishes" },
];

const CUISINE_OPTIONS = [
  "Indian", "Italian", "Chinese", "Mexican", "Japanese", "Mediterranean",
  "Thai", "French", "American", "Middle Eastern", "Korean", "Greek"
];

const ALLERGY_OPTIONS = [
  "Gluten", "Dairy", "Eggs", "Nuts", "Peanuts", "Soy", "Shellfish", "Fish"
];

interface FormState {
  name: string;
  bio: string;
  dietaryPreference: UserProfile["dietaryPreference"];
  cookingSkill: UserProfile["cookingSkill"];
  favoriteCuisines: string[];
  allergies: string[];
}

export default function ProfileSetup() {
  const { saveProfile, profile } = useUserProfile();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({
    name: profile?.name || "",
    bio: profile?.bio || "",
    dietaryPreference: profile?.dietaryPreference || "any",
    cookingSkill: profile?.cookingSkill || "beginner",
    favoriteCuisines: profile?.favoriteCuisines || [],
    allergies: profile?.allergies || [],
  });

  const totalSteps = 4;

  const handleSave = () => {
    const email = JSON.parse(sessionStorage.getItem("foodify-session") || "{}").email || "";
    saveProfile({
      ...form,
      email,
      avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(form.name)}&backgroundColor=e87834`,
      createdAt: profile?.createdAt || new Date().toISOString(),
    });
    setLocation("/home");
  };

  const toggleCuisine = (cuisine: string) => {
    setForm(f => ({
      ...f,
      favoriteCuisines: f.favoriteCuisines.includes(cuisine)
        ? f.favoriteCuisines.filter(c => c !== cuisine)
        : [...f.favoriteCuisines, cuisine]
    }));
  };

  const toggleAllergy = (allergy: string) => {
    setForm(f => ({
      ...f,
      allergies: f.allergies.includes(allergy)
        ? f.allergies.filter(a => a !== allergy)
        : [...f.allergies, allergy]
    }));
  };

  const steps = [
    // Step 0: Basic info
    <div key="basic" className="space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">Your name *</label>
        <Input
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          placeholder="Jane Doe"
          className="h-12 rounded-xl text-base"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Short bio (optional)</label>
        <Textarea
          value={form.bio}
          onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
          placeholder="Food lover, home cook, always experimenting..."
          className="rounded-xl resize-none"
          rows={3}
        />
      </div>
    </div>,

    // Step 1: Dietary preference
    <div key="dietary" className="space-y-3">
      {DIETARY_OPTIONS.map(opt => (
        <button
          key={opt.value}
          onClick={() => setForm(f => ({ ...f, dietaryPreference: opt.value as UserProfile["dietaryPreference"] }))}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
            form.dietaryPreference === opt.value
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/30"
          }`}
        >
          <span className="text-2xl">{opt.emoji}</span>
          <span className="font-medium">{opt.label}</span>
          {form.dietaryPreference === opt.value && (
            <Check className="w-5 h-5 text-primary ml-auto" />
          )}
        </button>
      ))}
    </div>,

    // Step 2: Cooking skill
    <div key="skill" className="space-y-3">
      {SKILL_OPTIONS.map(opt => (
        <button
          key={opt.value}
          onClick={() => setForm(f => ({ ...f, cookingSkill: opt.value as UserProfile["cookingSkill"] }))}
          className={`w-full flex items-start gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
            form.cookingSkill === opt.value
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/30"
          }`}
        >
          <div className="flex-1">
            <div className="font-medium">{opt.label}</div>
            <div className="text-sm text-muted-foreground">{opt.desc}</div>
          </div>
          {form.cookingSkill === opt.value && (
            <Check className="w-5 h-5 text-primary" />
          )}
        </button>
      ))}
    </div>,

    // Step 3: Cuisines + allergies
    <div key="cuisines" className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-3">Favourite cuisines (pick any)</label>
        <div className="flex flex-wrap gap-2">
          {CUISINE_OPTIONS.map(cuisine => (
            <button
              key={cuisine}
              onClick={() => toggleCuisine(cuisine)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                form.favoriteCuisines.includes(cuisine)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border hover:border-primary/50"
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-3">Allergies (optional)</label>
        <div className="flex flex-wrap gap-2">
          {ALLERGY_OPTIONS.map(allergy => (
            <button
              key={allergy}
              onClick={() => toggleAllergy(allergy)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                form.allergies.includes(allergy)
                  ? "bg-destructive text-destructive-foreground border-destructive"
                  : "bg-card border-border hover:border-destructive/30"
              }`}
            >
              {allergy}
            </button>
          ))}
        </div>
      </div>
    </div>
  ];

  const stepTitles = [
    "Tell us about yourself",
    "Dietary preference",
    "Cooking skill level",
    "Favourite cuisines"
  ];

  const canNext = step === 0 ? form.name.trim().length >= 2 : true;

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <span className="font-serif text-2xl font-bold">Foodify</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex gap-1.5 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
          <p className="text-sm text-primary font-medium mb-1">Step {step + 1} of {totalSteps}</p>
          <h1 className="text-2xl font-serif font-bold mb-6">{stepTitles[step]}</h1>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {steps[step]}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(s => s - 1)} className="rounded-xl flex-1">
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </Button>
            )}
            {step < totalSteps - 1 ? (
              <Button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext}
                className="rounded-xl flex-1"
              >
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button onClick={handleSave} className="rounded-xl flex-1" disabled={!form.name.trim()}>
                <Check className="w-4 h-4 mr-2" /> Save Profile
              </Button>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          <button onClick={() => setLocation("/home")} className="hover:text-foreground transition-colors underline">
            Skip for now
          </button>
        </p>
      </div>
    </div>
  );
}
