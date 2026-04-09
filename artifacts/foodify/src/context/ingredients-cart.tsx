import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface IngredientsCartContextType {
  selected: Map<string, Set<string>>;
  totalSelected: number;
  allSelected: string[];
  toggle: (categoryId: string, ingredient: string) => void;
  isSelected: (ingredient: string) => boolean;
  clearAll: () => void;
  clearCategory: (categoryId: string) => void;
  getCategorySelected: (categoryId: string) => string[];
}

const IngredientsCartContext = createContext<IngredientsCartContextType | null>(null);

function loadFromSession(): Map<string, Set<string>> {
  try {
    const raw = sessionStorage.getItem("foodify-ingredients");
    if (!raw) return new Map();
    const parsed: Record<string, string[]> = JSON.parse(raw);
    return new Map(Object.entries(parsed).map(([k, v]) => [k, new Set(v)]));
  } catch {
    return new Map();
  }
}

function saveToSession(map: Map<string, Set<string>>) {
  const obj: Record<string, string[]> = {};
  map.forEach((v, k) => { obj[k] = Array.from(v); });
  sessionStorage.setItem("foodify-ingredients", JSON.stringify(obj));
}

export function IngredientsCartProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Map<string, Set<string>>>(loadFromSession);

  const toggle = useCallback((categoryId: string, ingredient: string) => {
    setSelected(prev => {
      const next = new Map(prev);
      const catSet = new Set(next.get(categoryId) ?? []);
      if (catSet.has(ingredient)) catSet.delete(ingredient);
      else catSet.add(ingredient);
      if (catSet.size === 0) next.delete(categoryId);
      else next.set(categoryId, catSet);
      saveToSession(next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setSelected(new Map());
    sessionStorage.removeItem("foodify-ingredients");
  }, []);

  const clearCategory = useCallback((categoryId: string) => {
    setSelected(prev => {
      const next = new Map(prev);
      next.delete(categoryId);
      saveToSession(next);
      return next;
    });
  }, []);

  const isSelected = useCallback((ingredient: string) => {
    for (const set of selected.values()) {
      if (set.has(ingredient)) return true;
    }
    return false;
  }, [selected]);

  const getCategorySelected = useCallback((categoryId: string) => {
    return Array.from(selected.get(categoryId) ?? []);
  }, [selected]);

  const allSelected = Array.from(selected.values()).flatMap(s => Array.from(s));
  const totalSelected = allSelected.length;

  return (
    <IngredientsCartContext.Provider value={{
      selected, totalSelected, allSelected,
      toggle, isSelected, clearAll, clearCategory, getCategorySelected
    }}>
      {children}
    </IngredientsCartContext.Provider>
  );
}

export function useIngredientsCart() {
  const ctx = useContext(IngredientsCartContext);
  if (!ctx) throw new Error("useIngredientsCart must be used within IngredientsCartProvider");
  return ctx;
}
