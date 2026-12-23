import { Link, useLocation } from "react-router";

// Üst menüdeki sayfalar tek bir listede tutulur, yeni link eklemek kolay olur.
const NAV_LINKS = [
  { to: "/", label: "Today" },
  { to: "/friends", label: "Friends" },
  { to: "/profile", label: "Profile" },
];

// Giriş yapılmış sayfaların (Bugün, Arkadaşlar, Profil) ortak çerçevesi ve üst menüsü.
export default function Layout({ title, children }) {
  // Hangi adreste olduğumuzu okuyup menüdeki aktif linki belli ediyoruz.
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-black">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Riven
          </Link>

          <nav aria-label="Main navigation" className="flex items-center gap-6 text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={
                    isActive
                      ? "border-b-2 border-black pb-1 font-bold text-black"
                      : "border-b-2 border-transparent pb-1 text-gray-600 hover:text-black"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        {title && <h1 className="mb-6 text-2xl font-bold">{title}</h1>}
        {children}
      </main>
    </div>
  );
}
