import { Link } from "react-router";

// App.jsx'teki hiçbir yola uymayan adreslerde (/abc gibi) görünür.
// Sunucu bilinmeyen adreslerde de index.html gönderir, burada React "böyle bir sayfa yok" der.
export default function NotFound() {
  return (
    <main className="mx-auto max-w-sm px-6 py-16 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-lg bg-accent px-5 py-2 font-bold text-text hover:bg-accent-hover"
      >
        Go to Today
      </Link>
    </main>
  );
}
