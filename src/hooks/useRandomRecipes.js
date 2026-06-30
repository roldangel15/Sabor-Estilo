import { useMemo } from "react";
import RECETARIO from "../data/recetario";

/**
 * Devuelve `count` recetas aleatorias.
 * Opcionalmente filtradas por `seasonId` (ID de temporada).
 * Si seasonId === "" devuelve del pool completo.
 *
 * @param {number} count
 * @param {string} seasonId  - "" | "todo_ano" | "gran_poder" | ...
 * @returns {object[]}
 */
export function useRandomRecipes(count = 6, seasonId = "") {
  return useMemo(() => {
    let pool = [...RECETARIO];

    if (seasonId && seasonId !== "") {
      pool = pool.filter(
        (r) => r.season === "todo_ano" || r.season === seasonId
      );
    }

    return pool.sort(() => Math.random() - 0.5).slice(0, count);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
