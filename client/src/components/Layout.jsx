import { Link, useLocation } from "react-router";
import DemoPanel from "./DemoPanel.jsx";

// Üst menüdeki sayfalar tek bir listede tutulur, yeni link eklemek kolay olur.
const NAV_LINKS = [
  { to: "/", label: "Today" },
  { to: "/friends", label: "Friends" },
  { to: "/profile", label: "Profile" },
  { to: "/about", label: "About" },
];

// Giriş yapılmış sayfaların (Today, Friends, Profile) ortak çerçevesi ve üst menüsü.
export default function Layout({ title, children }) {
  // Hangi adreste olduğumuzu okuyup menüdeki aktif linki belli ediyoruz.
  const location = useLocation();

  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="text-xl font-bold tracking-tight text-text">
            Riven
          </Link>

          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-6 text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={
                    isActive
                      ? "border-b-2 border-accent pb-1 font-bold text-text"
                      : "border-b-2 border-transparent pb-1 text-muted transition-colors hover:text-text"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* pb-40: demo paneli özellikle telefonda sayfanın altındaki içeriği kapatmasın. */}
      <main className="mx-auto max-w-2xl px-4 pt-8 pb-40 sm:px-6">
        {title && <h1 className="mb-6 text-2xl font-bold text-text">{title}</h1>}
        {children}
      </main>

      {/* Demo modunda sağ alt köşede görünür; normal modda hiçbir şey çizmez. */}
      <DemoPanel />
    </div>
  );
}
