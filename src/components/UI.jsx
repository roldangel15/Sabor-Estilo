// ── DifficultyBadge ──────────────────────────────────────────────────────────
const DIFFICULTY_COLORS = {
  Fácil: "bg-emerald-100 text-emerald-800",
  Media: "bg-amber-100 text-amber-800",
  Difícil: "bg-red-100 text-red-800",
};

export function DifficultyBadge({ difficulty }) {
  return (
    <span
      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
        DIFFICULTY_COLORS[difficulty] || "bg-gray-100 text-gray-700"
      }`}
    >
      {difficulty}
    </span>
  );
}

// ── FilterChip ────────────────────────────────────────────────────────────────
export function FilterChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 whitespace-nowrap ${
        active
          ? "bg-[#2F4F4F] text-white border-[#2F4F4F]"
          : "bg-[#FFFDD0] text-[#2F4F4F] border-[#8a7266] hover:bg-[#2F4F4F] hover:text-white hover:border-[#2F4F4F]"
      }`}
    >
      {label}
    </button>
  );
}

// ── LoadingSpinner ────────────────────────────────────────────────────────────
export function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#E5E1D1] border-t-[#D2691E] rounded-full animate-spin" />
        <p className="font-['Playfair_Display'] text-[#974400] text-lg">
          Preparando tu receta…
        </p>
      </div>
    </div>
  );
}
