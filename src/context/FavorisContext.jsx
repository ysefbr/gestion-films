import { createContext, useContext, useEffect, useState } from "react";

const FavorisContext = createContext(null);
const STORAGE_KEY = "favoris";

function loadFavoris() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
}

export function FavorisProvider({ children }) {
  const [favoris, setFavoris] = useState(loadFavoris);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoris));
  }, [favoris]);

  function isFavori(id) {
    return favoris.includes(String(id));
  }

  function toggleFavori(id) {
    const key = String(id);
    setFavoris((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }

  function removeFavori(id) {
    const key = String(id);
    setFavoris((prev) => prev.filter((item) => item !== key));
  }

  const value = { favoris, isFavori, toggleFavori, removeFavori };

  return (
    <FavorisContext.Provider value={value}>{children}</FavorisContext.Provider>
  );
}

export function useFavoris() {
  const context = useContext(FavorisContext);
  if (!context) {
    throw new Error("useFavoris doit être utilisé dans un <FavorisProvider>.");
  }
  return context;
}
