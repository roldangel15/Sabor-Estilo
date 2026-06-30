import { useState, useEffect, useMemo } from "react";
import { useRecetas } from "../context/RecetaContext";
import { useRandomRecipes } from "../hooks/useRandomRecipes";
import { RecipeCard } from "../components/RecipeCard";
import { FilterChip } from "../components/UI";
import { SearchIcon } from "../components/Icons";
import RECETARIO, { SEASONS, SEASONS_MAP } from "../data/recetario";

// ── Hero slides ────────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop",
    tag: "INDEPENDENCIA DEL PERÚ",
    title: "Ceviche Peruano con Leche de Tigre",
    desc: "El plato bandera del Perú: pescado fresco curado en limón con ají limo, cilantro, camote y choclo.",
    recipeId: "rec-per-001",
  },
  {
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&auto=format&fit=crop",
    tag: "REVOLUCIÓN DE MAYO",
    title: "Locro Tradicional del 25 de Mayo",
    desc: "Guiso espeso de maíz, porotos y chorizo colorado. El plato insignia de las fiestas patrias argentinas.",
    recipeId: "rec-arg-002",
  },
  {
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&auto=format&fit=crop",
    tag: "GRAN PODER · BOLIVIA",
    title: "Pique Macho Cochabambino",
    desc: "Carne, salchichas, papas fritas y locoto. El plato festivo más abundante del corazón de Bolivia.",
    recipeId: "rec-bol-002",
  },
  {
    image: "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=1600&auto=format&fit=crop",
    tag: "FIESTAS PATRIAS · CHILE",
    title: "Empanadas de Pino Chilenas",
    desc: "El ícono del 18 de septiembre: masa dorada rellena de pino, aceituna, pasas y huevo duro.",
    recipeId: "rec-chl-001",
  },
];

// Temporadas destacadas en el Home (las que tienen más recetas o son icónicas)
const FEATURED_SEASONS = [
  { id: "revolucion_mayo",        emoji: "🇦🇷", color: "bg-sky-50 border-sky-200" },
  { id: "carnaval_oruro",         emoji: "🎭", color: "bg-orange-50 border-orange-200" },
  { id: "independencia_peru",     emoji: "🇵🇪", color: "bg-red-50 border-red-200" },
  { id: "fiestas_patrias_chile",  emoji: "🇨🇱", color: "bg-blue-50 border-blue-200" },
  { id: "gran_poder",             emoji: "🎆", color: "bg-purple-50 border-purple-200" },
  { id: "independencia_paraguay", emoji: "🇵🇾", color: "bg-green-50 border-green-200" },
  { id: "todo_ano",               emoji: "🌿", color: "bg-emerald-50 border-emerald-200" },
  { id: "mistura",                emoji: "🍽️", color: "bg-amber-50 border-amber-200" },
];

const MEAL_FILTERS = [
  { label: "Todos",     value: "" },
  { label: "Desayuno",  value: "Desayuno" },
  { label: "Almuerzo",  value: "Almuerzo" },
  { label: "Cena",      value: "Cena" },
  { label: "Postre",    value: "Postre" },
];

export default function HomePage() {
  const { navigateTo, favorites } = useRecetas();
  const [heroIdx,      setHeroIdx]      = useState(0);
  const [activeMeal,   setActiveMeal]   = useState("");   // mealType filter, "" = todos
  const [searchVal,    setSearchVal]    = useState("");
  const randomRecipes = useRandomRecipes(6);
  const favRecipes    = RECETARIO.filter((r) => favorites.includes(r.id));

  // Auto-avance hero cada 5 s
  useEffect(() => {
    const id = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  // Recetas mostradas en la grilla del home
  const displayedRecipes = useMemo(() => {
    // Si hay texto de búsqueda, busca en todo el catálogo
    if (searchVal.trim()) {
      const q = searchVal.toLowerCase();
      return RECETARIO.filter(
        (r) =>
          r.title.toLowerCase().includes(q)          ||
          r.category.toLowerCase().includes(q)       ||
          r.mainIngredient.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q)        ||
          r.description.toLowerCase().includes(q)
      ).slice(0, 9);
    }
    // Si hay filtro de tipo de comida, filtra las aleatorias
    if (activeMeal) {
      return randomRecipes.filter((r) => r.mealType === activeMeal);
    }
    return randomRecipes;
  }, [searchVal, activeMeal, randomRecipes]);

  const slide = HERO_SLIDES[heroIdx];

  return (
    <div>
      {/* ── Hero Carousel ─────────────────────────────────────────────────── */}
      <section className="relative h-[560px] md:h-[700px] overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroIdx ? "opacity-100" : "opacity-0"}`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 to-black/10" />
          </div>
        ))}

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 md:px-16 text-white">
            <span className="inline-block bg-[#D2691E] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              {slide.tag}
            </span>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl font-bold max-w-2xl leading-tight mb-4">
              {slide.title}
            </h1>
            <p className="text-white/85 text-lg max-w-xl mb-8">{slide.desc}</p>
            <button
              onClick={() => navigateTo("detail", slide.recipeId)}
              className="bg-[#D2691E] hover:bg-[#974400] text-white px-8 py-3.5 rounded-lg font-semibold uppercase tracking-wide transition-all hover:scale-105 active:scale-95"
            >
              Ver Receta Completa →
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`h-1 rounded-full transition-all duration-300 ${i === heroIdx ? "w-10 bg-white" : "w-4 bg-white/40"}`}
            />
          ))}
        </div>
      </section>

      {/* ── Búsqueda + Filtro rápido ───────────────────────────────────────── */}
      <section className="bg-[#FDFDFB] py-8 border-b border-[#E5E1D1]">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333333]">
              ¿Qué cocinamos hoy?
            </h2>
            <div className="relative w-full md:w-80">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a7266]">
                <SearchIcon />
              </span>
              <input
                value={searchVal}
                onChange={(e) => { setSearchVal(e.target.value); setActiveMeal(""); }}
                placeholder="Buscar recetas, ingredientes, país…"
                className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-[#E5E1D1] bg-[#fbf9f8]
                           text-sm text-[#333] placeholder-[#8a7266]
                           focus:outline-none focus:border-[#D2691E] transition-colors"
              />
              {searchVal && (
                <button
                  onClick={() => setSearchVal("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7266] hover:text-[#333] text-lg"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Chips de tipo de comida */}
          <div className="flex flex-wrap gap-2">
            {MEAL_FILTERS.map((f) => (
              <FilterChip
                key={f.value}
                label={f.label}
                active={activeMeal === f.value && !searchVal}
                onClick={() => { setActiveMeal(f.value); setSearchVal(""); }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Grilla de recetas ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 md:px-16 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333333]">
            {searchVal
              ? `Resultados para "${searchVal}"`
              : activeMeal
              ? `Recetas de ${activeMeal}`
              : "Recetas del Momento"}
          </h2>
          <button
            onClick={() => navigateTo("explore")}
            className="text-sm font-semibold text-[#D2691E] hover:underline"
          >
            Ver todas →
          </button>
        </div>

        {displayedRecipes.length === 0 ? (
          <div className="text-center py-16 text-[#8a7266]">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="font-['Playfair_Display'] text-xl mb-2">Sin resultados</p>
            <p className="text-sm">Intenta con otro término o filtro.</p>
            <button
              onClick={() => { setSearchVal(""); setActiveMeal(""); }}
              className="mt-3 text-[#D2691E] font-semibold hover:underline text-sm"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedRecipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        )}
      </section>

      {/* ── Mis Favoritas ─────────────────────────────────────────────────── */}
      {favRecipes.length > 0 && (
        <section className="bg-[#f0eded] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-16">
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333333] mb-6">
              ❤️ Mis Favoritas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {favRecipes.map((r) => (
                <RecipeCard key={r.id} recipe={r} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Explorar por Temporada / Festividad ───────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 md:px-16 py-12">
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333333] mb-2">
          Explorar por Temporada y Festividad
        </h2>
        <p className="text-[#564338] mb-6">
          Recetas pensadas para cada celebración del calendario latinoamericano.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURED_SEASONS.map(({ id, emoji, color }) => {
            const season = SEASONS_MAP[id];
            if (!season) return null;
            const count = RECETARIO.filter(
              (r) => r.season === id || (id === "todo_ano" && true)
            ).length;
            return (
              <button
                key={id}
                onClick={() => navigateTo("explore")}
                className={`${color} border rounded-xl p-5 text-left hover:shadow-md transition-all hover:-translate-y-0.5 active:scale-95`}
              >
                <div className="text-3xl mb-2">{emoji}</div>
                <div className="font-['Playfair_Display'] font-semibold text-sm text-[#333333] leading-snug">
                  {season.name}
                </div>
                <div className="text-xs text-[#8a7266] mt-1">
                  {count} receta{count !== 1 ? "s" : ""}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigateTo("explore")}
            className="text-sm font-semibold text-[#D2691E] hover:underline"
          >
            Ver todas las festividades en Explorar →
          </button>
        </div>
      </section>

      {/* ── Países representados ──────────────────────────────────────────── */}
      <section className="bg-[#333333] py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-white mb-6">
            Cocinas del Cono Sur
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { country: "Argentina", flag: "🇦🇷" },
              { country: "Bolivia",   flag: "🇧🇴" },
              { country: "Chile",     flag: "🇨🇱" },
              { country: "Perú",      flag: "🇵🇪" },
              { country: "Paraguay",  flag: "🇵🇾" },
            ].map(({ country, flag }) => {
              const count = RECETARIO.filter((r) => r.country === country).length;
              return (
                <button
                  key={country}
                  onClick={() => navigateTo("explore")}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-5 text-left transition-all hover:-translate-y-0.5"
                >
                  <div className="text-3xl mb-2">{flag}</div>
                  <div className="font-semibold text-white">{country}</div>
                  <div className="text-xs text-white/60 mt-1">
                    {count} receta{count !== 1 ? "s" : ""}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
