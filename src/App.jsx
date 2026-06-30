import { RecetaProvider, useRecetas } from "./context/RecetaContext";
import { Navbar }      from "./components/Navbar";
import { Footer }      from "./components/Footer";
import { LoadingSpinner } from "./components/UI";
import HomePage   from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import DetailPage  from "./pages/DetailPage";

// Fuentes de Google Fonts inyectadas como <style> global
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
    *, *::before, *::after { box-sizing: border-box; }
    body { background: #fbf9f8; margin: 0; }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-thumb { background: #D2691E; border-radius: 3px; }
  `}</style>
);

// Router simple basado en el estado de página del contexto
function PageRouter() {
  const { page } = useRecetas();
  if (page === "explore") return <ExplorePage />;
  if (page === "detail")  return <DetailPage />;
  return <HomePage />;
}

// Shell: carga el spinner global, navbar, contenido y footer
function AppShell() {
  const { loading } = useRecetas();
  return (
    <div
      className="min-h-screen bg-[#fbf9f8] text-[#1b1c1c]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <GlobalStyles />
      {loading && <LoadingSpinner />}
      <Navbar />
      <main>
        <PageRouter />
      </main>
      <Footer />
    </div>
  );
}

// Raíz de la aplicación
export default function App() {
  return (
    <RecetaProvider>
      <AppShell />
    </RecetaProvider>
  );
}
