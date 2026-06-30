import { useMemo } from "react";
import RECETARIO, { SEASONS_MAP } from "../data/recetario";

/**
 * Filtra y ordena recetas.
 *
 * LÓGICA DE TEMPORADA:
 *   - recipe.season es un ID (ej: "independencia_argentina")
 *   - El filtro recibe seasonId (string) o "" para "todas"
 *   - "todo_ano" aplica a TODAS las recetas (es la temporada universal)
 *   - Una receta cuya season === "todo_ano" aparece en CUALQUIER filtro de temporada
 *
 * LÓGICA DE CATEGORÍA / MEALTYPE:
 *   - Los valores del JSON son simples strings normalizados (sin " / ")
 *   - Se compara con includes() para soportar coincidencia parcial si hiciera falta
 */
export function useFilteredRecipes({
  search    = "",
  categories = [],
  mealTypes  = [],
  countries  = [],
  seasonId   = "",   // ID de la season, "" = sin filtro
  sortBy     = "default",
}) {
  return useMemo(() => {
    let results = [...RECETARIO];

    // ── 1. Búsqueda por texto libre ──────────────────────────────────────────
    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(q)          ||
          r.description.toLowerCase().includes(q)    ||
          r.mainIngredient.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q)        ||
          r.category.toLowerCase().includes(q)
      );
    }

    // ── 2. Filtro por categoría ───────────────────────────────────────────────
    if (categories.length > 0) {
      results = results.filter((r) => categories.includes(r.category));
    }

    // ── 3. Filtro por tipo de comida ──────────────────────────────────────────
    if (mealTypes.length > 0) {
      results = results.filter((r) => mealTypes.includes(r.mealType));
    }

    // ── 4. Filtro por país ────────────────────────────────────────────────────
    if (countries.length > 0) {
      results = results.filter((r) => countries.includes(r.country));
    }

    // ── 5. Filtro por temporada ───────────────────────────────────────────────
    if (seasonId && seasonId !== "") {
      results = results.filter(
        (r) =>
          r.season === "todo_ano" ||   // siempre visibles
          r.season === seasonId        // coincidencia exacta con el ID
      );
    }

    // ── 6. Ordenamiento ───────────────────────────────────────────────────────
    switch (sortBy) {
      case "time-asc":
        results.sort((a, b) => a.prepTime - b.prepTime);
        break;
      case "time-desc":
        results.sort((a, b) => b.prepTime - a.prepTime);
        break;
      case "alpha":
        results.sort((a, b) => a.title.localeCompare(b.title, "es"));
        break;
      case "ranking":
        results.sort((a, b) => (b.ranking ?? 0) - (a.ranking ?? 0));
        break;
      default:
        break;
    }

    return results;
  }, [search, categories, mealTypes, countries, seasonId, sortBy]);
}
