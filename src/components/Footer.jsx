import { useRecetas } from "../context/RecetaContext";

const CATEGORIES = ["Plato Fuerte", "Entrada", "Postre", "Sopa", "Desayuno"];

export function Footer() {
  const { navigateTo } = useRecetas();

  return (
    <footer className="bg-[#333333] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Marca */}
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#D2691E] mb-3">
              Sabor &amp; Estilo
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Arte culinario editorial para quienes ven la cocina como un acto
              creativo y un estilo de vida.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="font-semibold uppercase tracking-widest text-xs text-gray-400 mb-4">
              Navegación
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigateTo("home")}
                  className="hover:text-[#D2691E] transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("explore")}
                  className="hover:text-[#D2691E] transition-colors"
                >
                  Explorar Recetas
                </button>
              </li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h3 className="font-semibold uppercase tracking-widest text-xs text-gray-400 mb-4">
              Categorías
            </h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <span
                  key={c}
                  className="text-xs bg-[#2F4F4F] text-white px-3 py-1 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Sabor &amp; Estilo · Arte culinario
          editorial
        </div>
      </div>
    </footer>
  );
}
