import { useState, useRef, useEffect } from "react";
import { useRecetas } from "../context/RecetaContext";
import { HeartIcon, SearchIcon, MenuIcon, CloseIcon } from "./Icons";
import RECETARIO from "../data/recetario";

const NAV_LINKS = [
  { label: "Inicio",   target: "home" },
  { label: "Explorar", target: "explore" },
];

// Busca en título, categoría, ingrediente principal y país
function searchRecipes(query) {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return RECETARIO.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.mainIngredient.toLowerCase().includes(q) ||
      r.country.toLowerCase().includes(q)
  ).slice(0, 6); // máximo 6 sugerencias
}

export function Navbar() {
  const { navigateTo, page, favorites } = useRecetas();
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [query,       setQuery]       = useState("");
  const [activeIdx,   setActiveIdx]   = useState(-1); // navegación con teclado

  const results    = searchRecipes(query);
  const inputRef   = useRef(null);
  const wrapperRef = useRef(null);

  // Foco automático al abrir
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setActiveIdx(-1);
    }
  }, [searchOpen]);

  // Cierra el dropdown al hacer clic fuera
  useEffect(() => {
    function onClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Cierra con Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function handleKeyDown(e) {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter" && activeIdx >= 0) {
      goToRecipe(results[activeIdx].id);
    }
  }

  function goToRecipe(id) {
    setSearchOpen(false);
    navigateTo("detail", id);
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FDFDFB] border-b border-[#E5E1D1] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-16 h-16 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => navigateTo("home")}
          className="font-['Playfair_Display'] text-2xl font-bold text-[#D2691E] hover:opacity-80 transition-opacity shrink-0"
        >
          Sabor &amp; Estilo
        </button>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l.target}
              onClick={() => navigateTo(l.target)}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-200 pb-0.5 ${
                page === l.target
                  ? "text-[#D2691E] border-b-2 border-[#D2691E]"
                  : "text-[#564338] hover:text-[#D2691E]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-3">

          {/* ── Buscador con dropdown ── */}
          <div ref={wrapperRef} className="relative hidden md:block">

            {/* Botón / input toggle */}
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-white border border-[#D2691E] rounded-lg px-3 py-1.5 shadow-md w-72">
                <SearchIcon size={16} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setActiveIdx(-1); }}
                  onKeyDown={handleKeyDown}
                  placeholder="Buscar recetas…"
                  className="flex-1 text-sm text-[#333] placeholder-[#8a7266] outline-none bg-transparent"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="text-[#8a7266] hover:text-[#333] text-lg leading-none"
                    aria-label="Limpiar"
                  >
                    ×
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 bg-[#D2691E] text-white px-4 py-2 rounded-lg
                           text-sm font-semibold hover:bg-[#974400] transition-colors"
              >
                <SearchIcon />
                Buscar
              </button>
            )}

            {/* Dropdown de resultados */}
            {searchOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-[#E5E1D1] shadow-xl overflow-hidden z-50">
                {query.trim() === "" ? (
                  /* Estado inicial: sugerencias rápidas */
                  <div className="p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#8a7266] mb-3">
                      Búsquedas populares
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Pollo", "Maní", "Postre", "Bolivia", "México"].map((s) => (
                        <button
                          key={s}
                          onClick={() => setQuery(s)}
                          className="text-xs px-3 py-1.5 rounded-full bg-[#f0eded] text-[#564338]
                                     hover:bg-[#D2691E] hover:text-white transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  /* Sin resultados */
                  <div className="p-6 text-center text-[#8a7266]">
                    <p className="text-2xl mb-2">🔍</p>
                    <p className="text-sm font-semibold">Sin resultados</p>
                    <p className="text-xs mt-1">Intenta con otro término</p>
                  </div>
                ) : (
                  /* Lista de resultados */
                  <ul>
                    {results.map((r, i) => (
                      <li key={r.id}>
                        <button
                          onClick={() => goToRecipe(r.id)}
                          onMouseEnter={() => setActiveIdx(i)}
                          className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                            activeIdx === i
                              ? "bg-[#FFFDD0]"
                              : "hover:bg-[#f0eded]"
                          }`}
                        >
                          {/* Miniatura */}
                          <img
                            src={r.image}
                            alt={r.title}
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                            onError={(e) => {
                              e.target.src =
                                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop";
                            }}
                          />
                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#333] truncate">
                              {r.title}
                            </p>
                            <p className="text-xs text-[#8a7266] mt-0.5">
                              {r.category} · {r.country} · {r.prepTime} min
                            </p>
                          </div>
                          {/* Flecha */}
                          <span className="text-[#D2691E] text-sm shrink-0">→</span>
                        </button>
                      </li>
                    ))}

                    {/* Pie: ver todos en Explorar */}
                    <li className="border-t border-[#f0eded]">
                      <button
                        onClick={() => {
                          setSearchOpen(false);
                          navigateTo("explore");
                        }}
                        className="w-full text-center text-xs font-semibold text-[#D2691E]
                                   py-3 hover:bg-[#f0eded] transition-colors"
                      >
                        Ver todos los resultados en Explorar →
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Favoritos */}
          <button
            onClick={() => navigateTo("explore")}
            className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f0eded] transition-colors"
            aria-label="Favoritos"
          >
            <HeartIcon filled={favorites.length > 0} size={20} />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D2691E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Hamburguesa (móvil) */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menú"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="md:hidden bg-[#FDFDFB] border-t border-[#E5E1D1] px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((l) => (
            <button
              key={l.target}
              onClick={() => { navigateTo(l.target); setMenuOpen(false); }}
              className="text-left text-sm font-semibold uppercase tracking-wider text-[#564338] hover:text-[#D2691E] transition-colors"
            >
              {l.label}
            </button>
          ))}

          {/* Búsqueda en móvil */}
          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a7266]">
              <SearchIcon size={16} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar recetas…"
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E1D1] bg-[#fbf9f8]
                         text-sm text-[#333] placeholder-[#8a7266] focus:outline-none focus:border-[#D2691E]"
            />
            {query && (
              <div className="mt-2 bg-white rounded-xl border border-[#E5E1D1] overflow-hidden shadow-lg">
                {searchRecipes(query).length === 0 ? (
                  <p className="text-center text-sm text-[#8a7266] py-4">Sin resultados</p>
                ) : (
                  searchRecipes(query).map((r) => (
                    <button
                      key={r.id}
                      onClick={() => { goToRecipe(r.id); setMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#f0eded] transition-colors"
                    >
                      <img
                        src={r.image} alt={r.title}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop"; }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#333] truncate">{r.title}</p>
                        <p className="text-xs text-[#8a7266]">{r.category} · {r.country}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
