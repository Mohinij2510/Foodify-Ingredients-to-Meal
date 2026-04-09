import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface UserProfile {
  name: string;
  email: string;
  bio: string;
  avatar: string;
  dietaryPreference: "any" | "vegetarian" | "vegan" | "pescatarian" | "non-vegetarian";
  cookingSkill: "beginner" | "intermediate" | "advanced";
  favoriteCuisines: string[];
  allergies: string[];
  createdAt: string;
}

interface UserProfileContextType {
  profile: UserProfile | null;
  isLoggedIn: boolean;
  saveProfile: (profile: UserProfile) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  signOut: () => void;
  setLoggedIn: (email: string, name?: string) => void;
}

const UserProfileContext = createContext<UserProfileContextType | null>(null);

const PROFILE_KEY = "foodify-profile";
const SESSION_KEY = "foodify-session";

function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function loadSession(): { email: string; name: string } | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(loadProfile);
  const [session, setSession] = useState(loadSession);

  const isLoggedIn = !!session;

  const saveProfile = useCallback((p: UserProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setProfile(p);
  }, []);

  const updateProfile = useCallback((partial: Partial<UserProfile>) => {
    setProfile(prev => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setLoggedIn = useCallback((email: string, name = "") => {
    const s = { email, name };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
    setSession(s);
  }, []);

  const signOut = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
  }, []);

  return (
    <UserProfileContext.Provider value={{ profile, isLoggedIn, saveProfile, updateProfile, signOut, setLoggedIn }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) throw new Error("useUserProfile must be used within UserProfileProvider");
  return ctx;
}
