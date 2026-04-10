import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface PantryItem {
  ingredient: string;
  category: string;
  addedAt: string;
}

interface PantryContextType {
  items: PantryItem[];
  allIngredients: string[];
  addItem: (ingredient: string, category: string) => void;
  removeItem: (ingredient: string) => void;
  hasItem: (ingredient: string) => boolean;
  clearPantry: () => void;
  totalCount: number;
}

const PantryContext = createContext<PantryContextType | null>(null);

const PANTRY_KEY = "foodify-pantry";

function loadPantry(): PantryItem[] {
  try {
    const raw = localStorage.getItem(PANTRY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function savePantry(items: PantryItem[]) {
  localStorage.setItem(PANTRY_KEY, JSON.stringify(items));
}

export function PantryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PantryItem[]>(loadPantry);

  const addItem = useCallback((ingredient: string, category: string) => {
    setItems(prev => {
      if (prev.some(i => i.ingredient.toLowerCase() === ingredient.toLowerCase())) return prev;
      const next = [...prev, { ingredient, category, addedAt: new Date().toISOString() }];
      savePantry(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((ingredient: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.ingredient.toLowerCase() !== ingredient.toLowerCase());
      savePantry(next);
      return next;
    });
  }, []);

  const hasItem = useCallback((ingredient: string) => {
    return items.some(i => i.ingredient.toLowerCase() === ingredient.toLowerCase());
  }, [items]);

  const clearPantry = useCallback(() => {
    setItems([]);
    localStorage.removeItem(PANTRY_KEY);
  }, []);

  return (
    <PantryContext.Provider value={{
      items,
      allIngredients: items.map(i => i.ingredient),
      addItem,
      removeItem,
      hasItem,
      clearPantry,
      totalCount: items.length,
    }}>
      {children}
    </PantryContext.Provider>
  );
}

export function usePantry() {
  const ctx = useContext(PantryContext);
  if (!ctx) throw new Error("usePantry must be used within PantryProvider");
  return ctx;
}
