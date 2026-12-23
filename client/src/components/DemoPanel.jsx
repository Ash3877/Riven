import { useEffect, useState } from "react";
import { api } from "../api.js";
import Button from "./Button.jsx";

// "2026-12-23" -> "23 Dec 2026"
function formatShortDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Giriş yapılmış her sayfada sağ alt köşede duran sunum/demo paneli.
// Normal modda /api/demo/status 404 döner ve bu bileşen hiçbir şey çizmez.
export default function DemoPanel() {
  const [status, setStatus] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api("/demo/status")
      .then((data) => {
        if (!active) return;
        setStatus(data);
        // Sadece mevcut seviyeden yüksek seviyelere gidilebildiği için varsayılanı bir üstü yapıyoruz.
        if (data.level < 10) {
          setSelectedLevel(String(data.level + 1));
        }
      })
      .catch(() => {
        // Normal modda (404) veya oturum yoksa panel görünmez.
      });

    return () => {
      active = false;
    };
  }, []);

  if (!status) {
    return null;
  }

  async function handleAdvanceDays(days) {
    setError("");
    setBusy(true);
    try {
      await api("/demo/next-day", { method: "POST", body: { days } });
      // Her sayfanın yeni tarihi ve güncellenen dönemi görmesi için sayfayı yeniliyoruz.
      window.location.reload();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function handleNextAwarenessDay() {
    setError("");
    setBusy(true);
    try {
      await api("/demo/next-awareness-day", { method: "POST" });
      window.location.reload();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function handleGoToLevel(event) {
    event.preventDefault();
    if (!selectedLevel) return;

    setError("");
    setBusy(true);
    try {
      await api("/demo/set-level", {
        method: "POST",
        body: { level: Number(selectedLevel) },
      });
      window.location.reload();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  // Küçültüldüğünde sadece tek buton görünür, özellikle telefonda içeriği kapatmaz.
  if (collapsed) {
    return (
      <div className="fixed right-4 bottom-4 z-50">
        <Button variant="secondary" onClick={() => setCollapsed(false)}>
          Demo ({formatShortDate(status.today)})
        </Button>
      </div>
    );
  }

  // Mevcut seviyeden 10'a kadar seçilebilecek seviyeler
  const availableLevels = [];
  for (let lvl = status.level + 1; lvl <= 10; lvl++) {
    availableLevels.push(lvl);
  }

  return (
    <aside
      aria-label="Demo controls"
      className="fixed right-4 bottom-4 z-50 w-64 rounded-lg border border-line bg-surface p-3 shadow-lg"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Demo mode</p>
          <p className="text-xs text-muted">
            {formatShortDate(status.today)} · Level {status.level}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          className="cursor-pointer rounded px-2 py-1 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-text"
        >
          Hide
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs font-bold text-danger">
          {error}
        </p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button
          disabled={busy}
          onClick={() => handleAdvanceDays(1)}
          className="px-2 py-1.5 text-xs"
        >
          +1 day
        </Button>
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => handleAdvanceDays(7)}
          className="px-2 py-1.5 text-xs"
        >
          +7 days
        </Button>
      </div>

      <Button
        variant="secondary"
        disabled={busy}
        onClick={handleNextAwarenessDay}
        className="mt-2 w-full px-2 py-1.5 text-xs"
      >
        Next awareness day
      </Button>

      {availableLevels.length > 0 ? (
        <form onSubmit={handleGoToLevel} className="mt-3 flex items-center gap-2">
          <label htmlFor="demo-level-select" className="sr-only">
            Go to level
          </label>
          <select
            id="demo-level-select"
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
            disabled={busy}
            className="flex-1 rounded-lg border border-line bg-surface-2 px-2 py-1.5 text-xs text-text focus:border-accent focus:outline-none disabled:opacity-50"
          >
            {availableLevels.map((lvl) => (
              <option key={lvl} value={lvl}>
                Go to level {lvl}
              </option>
            ))}
          </select>
          <Button
            type="submit"
            variant="secondary"
            disabled={busy}
            className="px-3 py-1.5 text-xs"
          >
            Go
          </Button>
        </form>
      ) : (
        <p className="mt-3 text-xs text-muted">Max level (10) reached.</p>
      )}
    </aside>
  );
}
