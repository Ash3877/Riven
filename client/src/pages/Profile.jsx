import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../components/Layout.jsx";
import { api } from "../api.js";

// "2026-12-05" → "5 Aralık 2026"
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Profildeki tek bir satır: solda başlık, sağda değer.
function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between py-3">
      <dt className="text-gray-600">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();

  // profile null iken bilgiler henüz gelmemiştir (yükleniyor).
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    api("/me")
      .then((data) => setProfile(data))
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
    <Layout title="Profil">
      {error && <p className="mb-4 border-2 border-black p-3 font-bold">{error}</p>}

      {!profile && !error && <p className="text-gray-500">Yükleniyor...</p>}

      {profile && (
        <>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            <ProfileRow label="Kullanıcı adı" value={profile.username} />
            <ProfileRow label="Seviye" value={profile.level} />
            <ProfileRow label="Toplam tik" value={profile.total_ticks} />
            <ProfileRow label="Katılma tarihi" value={formatDate(profile.created_at)} />
          </dl>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-8 w-full bg-black py-2 font-bold text-white disabled:opacity-50"
          >
            {loggingOut ? "Çıkış yapılıyor..." : "Çıkış yap"}
          </button>
        </>
      )}
    </Layout>
  );
}
