import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../components/Layout.jsx";
import Button from "../components/Button.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import LevelBadge from "../components/LevelBadge.jsx";
import { api } from "../api.js";

// "2026-12-05" → "5 December 2026"
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Profildeki tek bir satır: solda başlık, sağda değer.
function ProfileRow({ label, children }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-center gap-2 font-bold">{children}</dd>
    </div>
  );
}

// İstatistiklerdeki tek bir kutu: büyük sayı ve altında açıklaması.
function StatBox({ label, value }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();

  // profile, stats ve learnings null iken bilgiler henüz gelmemiştir (yükleniyor).
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [learnings, setLearnings] = useState(null);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    api("/me")
      .then((data) => setProfile(data))
      .catch((err) => setError(err.message));
    api("/me/stats")
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));
    api("/me/learnings")
      .then((data) => setLearnings(data.learnings))
      .catch((err) => setError(err.message));
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await api("/logout", { method: "POST" });
      navigate("/login");
    } catch (err) {
      setError(err.message);
      setLoggingOut(false);
    }
  }

  return (
    <Layout title="Profile">
      <div className="space-y-10">
        <ErrorMessage message={error} />

        {!profile && !error && <p className="text-muted">Loading...</p>}

        {profile && (
          <section>
            <dl className="divide-y divide-line rounded-lg border border-line bg-surface">
              <ProfileRow label="Username">{profile.username}</ProfileRow>
              <ProfileRow label="Level">
                <LevelBadge level={profile.level} size={28} />
                {profile.level}
              </ProfileRow>
              <ProfileRow label="Joined">{formatDate(profile.created_at)}</ProfileRow>
            </dl>
          </section>
        )}

        {stats && (
          <section>
            <h2 className="mb-3 text-lg font-bold">Stats</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatBox label="Total check-ins" value={stats.total_ticks} />
              <StatBox label="Current streak (days)" value={stats.current_streak} />
              <StatBox label="Longest streak (days)" value={stats.longest_streak} />
              <StatBox label="Preparedness tasks" value={stats.weekly_done} />
              <StatBox label="Extra tasks" value={stats.extra_done} />
            </div>
          </section>
        )}

        {stats && (
          <section>
            <h2 className="mb-3 text-lg font-bold">
              Achievements{" "}
              <span className="text-sm font-normal text-muted">
                {stats.achievements.filter((item) => item.unlocked).length} /{" "}
                {stats.achievements.length}
              </span>
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {stats.achievements.map((item) => (
                <li
                  key={item.key}
                  className={
                    item.unlocked
                      ? "flex items-center gap-3 rounded-lg border border-accent bg-surface p-3"
                      : "flex items-center gap-3 rounded-lg border border-line bg-surface p-3 opacity-50"
                  }
                >
                  {/* Açık başarıda yıldız, kilitli başarıda kilit işareti */}
                  <span
                    className={
                      item.unlocked
                        ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-lg"
                        : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-lg"
                    }
                  >
                    {item.unlocked ? "★" : "🔒"}
                  </span>
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="text-sm text-muted">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {learnings && (
          <section>
            <h2 className="mb-3 text-lg font-bold">What I learned</h2>
            {learnings.length === 0 ? (
              <p className="text-sm text-muted">
                Nothing here yet. Complete a weekly preparedness task to save what you learned.
              </p>
            ) : (
              <ul className="space-y-3">
                {learnings.map((item, index) => (
                  <li key={index} className="rounded-lg border border-line bg-surface p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold">{item.title}</h3>
                      <span className="text-sm text-muted">{formatDate(item.completed_at)}</span>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-muted">{item.answer}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {profile && (
          <Button onClick={handleLogout} disabled={loggingOut} className="w-full">
            {loggingOut ? "Logging out..." : "Log out"}
          </Button>
        )}
      </div>
    </Layout>
  );
}
