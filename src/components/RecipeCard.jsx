import { useRecetas } from "../context/RecetaContext";
import { HeartIcon, ClockIcon, GlobeIcon } from "./Icons";
import { DifficultyBadge } from "./UI";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop";

/**
 * Tarjeta de receta reutilizable.
 *
 * @param {object}  props
 * @param {object}  props.recipe  - Objeto receta del recetario
 * @param {boolean} props.compact - Si es true, oculta la descripción
 */
export function RecipeCard({ recipe, compact = false }) {
  const { toggleFavorite, favorites, navigateTo } = useRecetas();
  const isFav = favorites.includes(recipe.id);

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden border border-[#E5E1D1]
                 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => navigateTo("detail", recipe.id)}
    >
      {/* Imagen */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src = FALLBACK_IMAGE;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Botón favorito */}
        <button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm
                     flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(recipe.id);
          }}
          aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          <HeartIcon filled={isFav} size={18} />
        </button>

        {/* Badge categoría */}
        <span className="absolute top-3 left-3 bg-[#D2691E] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {recipe.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#333333] leading-snug mb-1 group-hover:text-[#974400] transition-colors">
          {recipe.title}
        </h3>

        {!compact && (
          <p className="text-sm text-[#564338] leading-relaxed mb-3 line-clamp-2">
            {recipe.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3 text-xs text-[#8a7266]">
            <span className="flex items-center gap-1">
              <ClockIcon />
              {recipe.prepTime} min
            </span>
            <span className="flex items-center gap-1">
              <GlobeIcon />
              {recipe.country}
            </span>
          </div>
          <DifficultyBadge difficulty={recipe.difficulty} />
        </div>
      </div>
    </div>
  );
}
