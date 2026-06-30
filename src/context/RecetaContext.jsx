import { createContext, useContext, useState, useCallback } from "react";
import RECETARIO from "../data/recetario";

const RecetaContext = createContext(null);

export function RecetaProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("se_favorites") || "[]");
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState("home"); // "home" | "explore" | "detail"
  const [selectedId, setSelectedId] = useState(null);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      try {
        localStorage.setItem("se_favorites", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const navigateTo = useCallback((target, id = null) => {
    setLoading(true);
    setTimeout(() => {
      setPage(target);
      setSelectedId(id);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  }, []);

  const recipeById = useCallback(
    (id) => RECETARIO.find((r) => r.id === id),
    []
  );

  return (
    <RecetaContext.Provider
      value={{
        favorites,
        toggleFavorite,
        loading,
        page,
        navigateTo,
        selectedId,
        recipeById,
        allRecipes: RECETARIO,
      }}
    >
      {children}
    </RecetaContext.Provider>
  );
}

export function useRecetas() {
  const ctx = useContext(RecetaContext);
  if (!ctx) throw new Error("useRecetas debe usarse dentro de RecetaProvider");
  return ctx;
}
