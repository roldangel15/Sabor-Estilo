import RECETARIO, { SEASONS_MAP } from "../data/recetario";
import { useState, useEffect } from "react";
import { useRecetas } from "../context/RecetaContext";
import { RecipeCard } from "../components/RecipeCard";
import { DifficultyBadge } from "../components/UI";
import { HeartIcon, ClockIcon, UsersIcon, GlobeIcon } from "../components/Icons";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop";

const TABS = ["ingredientes", "preparación", "video"];

export default function DetailPage() {
  const { selectedId, recipeById, toggleFavorite, favorites, navigateTo } =
    useRecetas();

  const recipe = recipeById(selectedId);

  const [activeTab,    setActiveTab]    = useState("ingredientes");
  const [servings,     setServings]     = useState(4);
  const [checkedSteps, setCheckedSteps] = useState([]);

  // Reinicia estado local cuando cambia la receta
  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 4);
      setCheckedSteps([]);
      setActiveTab("ingredientes");
    }
  }, [selectedId, recipe]);

  if (!recipe) {
    return (
      <div className="text-center py-24">
        <p className="font-['Playfair_Display'] text-2xl text-[#333]">
          Receta no encontrada.
        </p>
        <button
          onClick={() => navigateTo("home")}
          className="mt-4 text-[#D2691E] font-semibold hover:underline"
        >
          ← Volver al inicio
        </button>
      </div>
    );
  }

  const isFav = favorites.includes(recipe.id);
  const ratio = servings / (recipe.servings || 4);
  const similarRecipes = (recipe.similarRecipesIds || [])
    .map((id) => recipeById(id))
    .filter(Boolean);

  const toggleStep = (i) =>
    setCheckedSteps((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );

  // Escala cantidades numéricas de un string como "300 g" → "600 g"
  const scaleAmount = (amount) =>
    amount.replace(/[\d.]+/, (n) => {
      const scaled = parseFloat(n) * ratio;
      return scaled % 1 === 0 ? scaled : scaled.toFixed(1);
    });

  return (
    <div>
      {/* ── Hero ── */}
      <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* Contenido sobre el hero */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 md:px-16 pb-10 text-white">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-white/70 mb-4">
              <button onClick={() => navigateTo("home")} className="hover:text-white">
                Inicio
              </button>
              <span>/</span>
              <button onClick={() => navigateTo("explore")} className="hover:text-white">
                Explorar
              </button>
              <span>/</span>
              <span className="text-white">{recipe.title}</span>
            </nav>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-[#D2691E] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {recipe.category}
              </span>
              <span className="bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <GlobeIcon /> {recipe.country}
              </span>
              <DifficultyBadge difficulty={recipe.difficulty} />
            </div>

            <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold mb-3 leading-tight max-w-3xl">
              {recipe.title}
            </h1>
            <p className="text-white/85 text-lg max-w-2xl mb-6">
              {recipe.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 p-5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 max-w-md">
              <StatBox value={recipe.prepTime} label="Minutos" />
              <StatBox value={recipe.servings} label="Porciones" border />
              <StatBox value={recipe.ingredients?.length ?? 0} label="Ingredientes" />
            </div>
          </div>
        </div>

        {/* Botón favorito */}
        <button
          onClick={() => toggleFavorite(recipe.id)}
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm
                     flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          <HeartIcon filled={isFav} size={22} />
        </button>
      </div>

      {/* ── Cuerpo ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-10">
        <div className="flex gap-10">
          {/* Columna principal */}
          <div className="flex-1 min-w-0">
            {/* Tabs */}
            <div className="flex gap-1 mb-8 border-b border-[#E5E1D1]">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${
                    activeTab === tab
                      ? "border-[#D2691E] text-[#D2691E]"
                      : "border-transparent text-[#564338] hover:text-[#D2691E]"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab: Ingredientes */}
            {activeTab === "ingredientes" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333]">
                    Ingredientes
                  </h2>
                  {/* Escalador de porciones */}
                  <div className="flex items-center gap-3 bg-[#f0eded] rounded-full px-4 py-2">
                    <PortionButton onClick={() => setServings((s) => Math.max(1, s - 1))}>
                      −
                    </PortionButton>
                    <span className="text-sm font-semibold text-[#333] flex items-center gap-1">
                      <UsersIcon /> {servings} porciones
                    </span>
                    <PortionButton onClick={() => setServings((s) => s + 1)}>
                      +
                    </PortionButton>
                  </div>
                </div>

                <ul className="space-y-3">
                  {recipe.ingredients?.map((ing, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between py-3 border-b border-[#f0eded]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#D2691E] shrink-0" />
                        <span className="text-[#333]">{ing.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-[#974400] bg-[#FFFDD0] px-3 py-1 rounded-full">
                        {scaleAmount(ing.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tab: Preparación */}
            {activeTab === "preparación" && (
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333] mb-5">
                  Preparación
                </h2>
                <p className="text-sm text-[#8a7266] mb-4">
                  Haz clic en cada paso para marcarlo como completado.
                </p>

                <div className="space-y-4">
                  {recipe.instructions?.map((step, i) => {
                    const done = checkedSteps.includes(i);
                    return (
                      <div
                        key={i}
                        onClick={() => toggleStep(i)}
                        className={`flex gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                          done
                            ? "bg-[#f0eded] border-[#E5E1D1] opacity-60"
                            : "bg-white border-[#E5E1D1] hover:border-[#D2691E]"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition-colors ${
                            done
                              ? "bg-[#D2691E] text-white"
                              : "bg-[#FFFDD0] text-[#974400]"
                          }`}
                        >
                          {done ? "✓" : i + 1}
                        </div>
                        <p
                          className={`text-[#333] leading-relaxed ${
                            done ? "line-through text-[#8a7266]" : ""
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Celebración al terminar */}
                {checkedSteps.length === recipe.instructions?.length && (
                  <div className="mt-8 p-5 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                    <p className="text-2xl mb-2">🎉</p>
                    <p className="font-['Playfair_Display'] text-lg font-semibold text-emerald-800">
                      ¡Receta completada!
                    </p>
                    <p className="text-sm text-emerald-600 mt-1">
                      Espero que lo disfrutes tanto como prepararla.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Video */}
            {activeTab === "video" && (
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#333] mb-5">
                  Video Tutorial
                </h2>
                <div className="aspect-video rounded-xl overflow-hidden bg-black">
                  <iframe
                    src={recipe.videoUrl}
                    title={recipe.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar desktop */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-6">
            {/* Info card */}
            <div className="bg-white rounded-xl border border-[#E5E1D1] p-5">
              <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#333] mb-4">
                Información
              </h3>
              <dl className="space-y-3 text-sm">
                {[
                  { label: "Tiempo",     val: `${recipe.prepTime} minutos` },
                  { label: "Porciones",  val: `${recipe.servings} personas` },
                  { label: "Dificultad", val: recipe.difficulty },
                  { label: "País",       val: recipe.country },
                  { label: "Tipo",       val: recipe.mealType },
                  { label: "Temporada",  val: SEASONS_MAP[recipe.season]?.name ?? recipe.season },
                ].map(({ label, val }) => (
                  <div
                    key={label}
                    className="flex justify-between items-center py-2 border-b border-[#f0eded]"
                  >
                    <dt className="text-[#8a7266] font-medium">{label}</dt>
                    <dd className="text-[#333] font-semibold text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Recetas similares */}
            {similarRecipes.length > 0 && (
              <div className="bg-white rounded-xl border border-[#E5E1D1] p-5">
                <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#333] mb-4">
                  También te puede gustar
                </h3>
                <div className="space-y-3">
                  {similarRecipes.map((r) => (
                    <SimilarRecipeRow key={r.id} recipe={r} />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Recetas similares en móvil */}
        {similarRecipes.length > 0 && (
          <div className="lg:hidden mt-10">
            <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#333] mb-4">
              También te puede gustar
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {similarRecipes.map((r) => (
                <RecipeCard key={r.id} recipe={r} compact />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Subcomponentes locales ────────────────────────────────────────────────────

function StatBox({ value, label, border }) {
  return (
    <div className={`text-center ${border ? "border-x border-white/20" : ""}`}>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-white/70 uppercase tracking-wide mt-1">{label}</div>
    </div>
  );
}

function PortionButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="w-6 h-6 rounded-full bg-white shadow text-[#333] font-bold
                 flex items-center justify-center
                 hover:bg-[#D2691E] hover:text-white transition-colors"
    >
      {children}
    </button>
  );
}

function SimilarRecipeRow({ recipe }) {
  const { navigateTo } = useRecetas();
  return (
    <button
      onClick={() => navigateTo("detail", recipe.id)}
      className="w-full flex gap-3 items-center text-left hover:bg-[#f0eded]
                 rounded-lg p-2 -mx-2 transition-colors group"
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-14 h-14 rounded-lg object-cover shrink-0"
        onError={(e) => {
          e.target.src =
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&auto=format&fit=crop";
        }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-[#333] line-clamp-2 group-hover:text-[#D2691E] transition-colors">
          {recipe.title}
        </p>
        <p className="text-xs text-[#8a7266] mt-0.5 flex items-center gap-1">
          <ClockIcon /> {recipe.prepTime} min
        </p>
      </div>
    </button>
  );
}
