import { useState, useMemo } from "react";
import { useFilteredRecipes } from "../hooks/useFilteredRecipes";
import { RecipeCard } from "../components/RecipeCard";
import { FilterChip } from "../components/UI";
import { SearchIcon, FilterIcon } from "../components/Icons";
import RECETARIO, { SEASONS } from "../data/recetario";

// ── Opciones derivadas del JSON normalizado ───────────────────────────────────
const ALL_CATEGORIES = [...new Set(RECETARIO.map((r) => r.category))].sort();
const ALL_MEALS      = [...new Set(RECETARIO.map((r) => r.mealType))].sort();
const ALL_COUNTRIES  = [...new Set(RECETARIO.map((r) => r.country))].sort();

// Solo mostramos temporadas que tenga al menos una receta
const USED_SEASON_IDS = new Set(RECETARIO.map((r) => r.season));
const AVAILABLE_SEASONS = SEASONS.filter((s) => USED_SEASON_IDS.has(s.id));

const SORT_OPTIONS = [
  { value: "default",    label: "Relevancia" },
  { value: "ranking",    label: "Mejor valoradas" },
  { value: "alpha",      label: "A–Z" },
  { value: "time-asc",   label: "Tiempo ↑" },
  { value: "time-desc",  label: "Tiempo ↓" },
];

// Alterna un valor dentro de un array
function toggle(list, setList, val) {
  setList((prev) =>
    prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
  );
}

export default function ExplorePage() {
  const [search,     setSearch]     = useState("");
  const [categories, setCategories] = useState([]);
  const [mealTypes,  setMealTypes]  = useState([]);
  const [countries,  setCountries]  = useState([]);
  const [seasonId,   setSeasonId]   = useState("");   // "" = todas
  const [sortBy,     setSortBy]     = useState("default");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const results = useFilteredRecipes({
    search, categories, mealTypes, countries, seasonId, sortBy,
  });

  const hasFilters = useMemo(
    () =>
      categories.length || mealTypes.length || countries.length ||
      seasonId !== "" || search.trim(),
    [categories, mealTypes, countries, seasonId, search]
  );

  const clearAll = () => {
    setSearch(""); setCategories([]); setMealTypes([]);
    setCountries([]); setSeasonId("");
  };

  // ── Panel de filtros (reutilizado en desktop y drawer móvil) ─────────────
  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Categoría */}
      <FilterGroup title="Categoría">
        {ALL_CATEGORIES.map((c) => (
          <FilterChip
            key={c} label={c}
            active={categories.includes(c)}
            onClick={() => toggle(categories, setCategories, c)}
          />
        ))}
      </FilterGroup>

      {/* Tipo de comida */}
      <FilterGroup title="Tipo de Comida">
        {ALL_MEALS.map((m) => (
          <FilterChip
            key={m} label={m}
            active={mealTypes.includes(m)}
            onClick={() => toggle(mealTypes, setMealTypes, m)}
          />
        ))}
      </FilterGroup>

      {/* País */}
      <FilterGroup title="País de Origen">
        {ALL_COUNTRIES.map((c) => (
          <FilterChip
            key={c} label={c}
            active={countries.includes(c)}
            onClick={() => toggle(countries, setCountries, c)}
          />
        ))}
      </FilterGroup>

      {/* Temporada — select nativo para la lista larga */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#8a7266] mb-3">
          Temporada / Festividad
        </h3>
        <select
          value={seasonId}
          onChange={(e) => setSeasonId(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-[#E5E1D1] bg-[#fbf9f8]
                     text-sm text-[#333] focus:outline-none focus:border-[#D2691E] transition-colors"
        >
          <option value="">Todas las temporadas</option>
          {AVAILABLE_SEASONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        {/* Badge de temporada activa */}
        {seasonId && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs bg-[#2F4F4F] text-white px-3 py-1 rounded-full">
              {AVAILABLE_SEASONS.find((s) => s.id === seasonId)?.name}
            </span>
            <button
              onClick={() => setSeasonId("")}
              className="text-xs text-[#D2691E] hover:underline"
            >
              ✕ quitar
            </button>
          </div>
        )}
      </div>

      {hasFilters && (
        <button
          onClick={clearAll}
          className="text-sm text-[#D2691E] font-semibold hover:underline"
        >
          Limpiar todos los filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-10">
      {/* Encabezado */}
      <div className="mb-8">
        <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#333333] mb-2">
          Explorar Recetas
        </h1>
        <p className="text-[#564338]">
          Descubre platos de Argentina, Bolivia, Chile, Perú y Paraguay.
        </p>
      </div>

      {/* Barra búsqueda + ordenamiento */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a7266]">
            <SearchIcon />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Busca por nombre, ingrediente, país, categoría…"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#E5E1D1] bg-white
                       text-sm text-[#333] placeholder-[#8a7266]
                       focus:outline-none focus:border-[#D2691E] transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7266] hover:text-[#333] text-lg"
            >
              ×
            </button>
          )}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 rounded-lg border border-[#E5E1D1] bg-white
                     text-sm text-[#333] focus:outline-none focus:border-[#D2691E]"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              Ordenar: {o.label}
            </option>
          ))}
        </select>

        {/* Botón filtros móvil */}
        <button
          className="sm:hidden flex items-center gap-2 px-4 py-3 bg-[#2F4F4F]
                     text-white rounded-lg text-sm font-semibold"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          <FilterIcon />
          Filtros
          {hasFilters
            ? ` (${categories.length + mealTypes.length + countries.length + (seasonId ? 1 : 0)})`
            : ""}
        </button>
      </div>

      {/* Chips activos (resumen visual de filtros aplicados) */}
      {hasFilters && (
        <div className="flex flex-wrap gap-2 mb-5">
          {categories.map((c) => (
            <ActiveChip key={c} label={c} onRemove={() => toggle(categories, setCategories, c)} />
          ))}
          {mealTypes.map((m) => (
            <ActiveChip key={m} label={m} onRemove={() => toggle(mealTypes, setMealTypes, m)} />
          ))}
          {countries.map((c) => (
            <ActiveChip key={c} label={c} onRemove={() => toggle(countries, setCountries, c)} />
          ))}
          {seasonId && (
            <ActiveChip
              label={AVAILABLE_SEASONS.find((s) => s.id === seasonId)?.name || seasonId}
              onRemove={() => setSeasonId("")}
            />
          )}
          <button onClick={clearAll} className="text-xs text-[#D2691E] font-semibold hover:underline ml-1">
            Limpiar todo
          </button>
        </div>
      )}

      {/* Drawer filtros móvil */}
      {sidebarOpen && (
        <div className="sm:hidden bg-white rounded-xl border border-[#E5E1D1] p-5 mb-6">
          <FilterPanel />
        </div>
      )}

      {/* Layout principal */}
      <div className="flex gap-8">
        {/* Sidebar desktop */}
        <aside className="hidden sm:block w-64 shrink-0">
          <div className="bg-white rounded-xl border border-[#E5E1D1] p-5 sticky top-24">
            <h2 className="font-['Playfair_Display'] font-semibold text-lg text-[#333333] mb-5">
              Filtros
            </h2>
            <FilterPanel />
          </div>
        </aside>

        {/* Grilla */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[#564338] mb-4">
            <span className="font-semibold text-[#333]">{results.length}</span>{" "}
            receta{results.length !== 1 ? "s" : ""} encontrada{results.length !== 1 ? "s" : ""}
          </p>

          {results.length === 0 ? (
            <EmptyState onClear={clearAll} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {results.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Subcomponentes locales ────────────────────────────────────────────────────

function FilterGroup({ title, children }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-[#8a7266] mb-3">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function ActiveChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-[#2F4F4F] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:opacity-70 transition-opacity text-sm leading-none">
        ×
      </button>
    </span>
  );
}

function EmptyState({ onClear }) {
  return (
    <div className="text-center py-20 text-[#8a7266]">
      <p className="text-5xl mb-4">🔍</p>
      <p className="font-['Playfair_Display'] text-xl mb-2">Sin resultados</p>
      <p className="text-sm">Intenta ajustar los filtros o el término de búsqueda.</p>
      <button
        onClick={onClear}
        className="mt-4 text-[#D2691E] font-semibold hover:underline text-sm"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
