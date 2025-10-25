// src/store/favorites.tsx
import React, { createContext, useContext, useMemo, useState } from 'react';

export type FavoritesCtx = {
  ids: string[];
  toggle: (id: string) => void;
  isFavorite: (id: string) => boolean;
  clear: () => void;
};

const FavoritesContext = createContext<FavoritesCtx | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  const isFavorite = (id: string) => ids.includes(id);
  const clear = () => setIds([]);

  const value = useMemo(() => ({ ids, toggle, isFavorite, clear }), [ids]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
