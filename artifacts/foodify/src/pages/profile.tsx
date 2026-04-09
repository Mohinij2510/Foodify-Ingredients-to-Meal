import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { useUserProfile } from "@/context/user-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { User, Edit2, Save, LogOut, Heart, Sparkles, ChefHat } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  const { profile, isLoggedIn, updateProfile, signOut } = useUserProfile();
  const [, setLocation] = useLocation();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(profile?.name || "");
  const [editBio, setEditBio] = useState(profile?.bio || "");

  if (!isLoggedIn) {
    setLocation("/signin");
    return null;
  }

  const handleSave = () => {
    updateProfile({ name: editName, bio: editBio });
    setEditing(false);
  };

  const handleSignOut = () => {
    signOut();
    setLocation("/");
  };

  const dietaryLabels: Record<string, string> = {
    any: "No restrictions", vegetarian: "Vegetarian", vegan: "Vegan",
    pescatarian: "Pescatarian", "non-vegetarian": "Non-Vegetarian"
  };
  const skillLabels: Record<string, string> = {
    beginner: "Beginner Cook", intermediate: "Intermediate Cook", advanced: "Advanced Cook"
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-10 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {/* Avatar + name */}
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center shrink-0">
              {profile?.avatar ? (
                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-primary" />
              )}
            </div>
            <div className="flex-1">
              {editing ? (
                <div className="space-y-2">
                  <Input value={editName} onChange={e => setEditName(e.target.value)} className="h-10 text-lg font-bold rounded-xl" />
                  <Textarea value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Short bio..." className="rounded-xl resize-none text-sm" rows={2} />
                  <div className="flex gap-2">
                    <Button onClick={handleSave} size="sm" className="rounded-lg">
                      <Save className="w-4 h-4 mr-1" /> Save
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setEditing(false)} className="rounded-lg">Cancel</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-serif font-bold">{profile?.name}</h1>
                    <button onClick={() => { setEditName(profile?.name || ""); setEditBio(profile?.bio || ""); setEditing(true); }} className="text-muted-foreground hover:text-foreground transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                  {profile?.email && <p className="text-muted-foreground text-sm">{profile.email}</p>}
                  {profile?.bio && <p className="text-sm mt-1">{profile.bio}</p>}
                </>
              )}
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { icon: <ChefHat className="w-5 h-5 text-primary" />, label: "Skill", value: skillLabels[profile?.cookingSkill || "beginner"] },
              { icon: <Heart className="w-5 h-5 text-primary" />, label: "Diet", value: dietaryLabels[profile?.dietaryPreference || "any"] },
              { icon: <Sparkles className="w-5 h-5 text-primary" />, label: "Cuisines", value: profile?.favoriteCuisines?.length ? `${profile.favoriteCuisines.length} picked` : "None yet" },
            ].map((card, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-4 text-center">
                <div className="flex justify-center mb-2">{card.icon}</div>
                <p className="text-xs text-muted-foreground mb-1">{card.label}</p>
                <p className="text-sm font-medium leading-tight">{card.value}</p>
              </div>
            ))}
          </div>

          {/* Favourite cuisines */}
          {profile?.favoriteCuisines && profile.favoriteCuisines.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5 mb-5">
              <h3 className="font-semibold mb-3">Favourite Cuisines</h3>
              <div className="flex flex-wrap gap-2">
                {profile.favoriteCuisines.map(c => (
                  <span key={c} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">{c}</span>
                ))}
              </div>
            </div>
          )}

          {/* Allergies */}
          {profile?.allergies && profile.allergies.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5 mb-5">
              <h3 className="font-semibold mb-3">Allergies</h3>
              <div className="flex flex-wrap gap-2">
                {profile.allergies.map(a => (
                  <span key={a} className="px-3 py-1 bg-destructive/10 text-destructive rounded-full text-sm font-medium">{a}</span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button variant="outline" onClick={() => setLocation("/profile/setup")} className="rounded-xl flex-1">
              Edit full profile
            </Button>
            <Button variant="destructive" onClick={handleSignOut} className="rounded-xl flex-1">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
