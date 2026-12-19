import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../api.js";

export default function Login() {
  const navigate = useNavigate();

  // Formdaki her alanın değeri state'te tutulur, input her değiştiğinde güncellenir.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    // Formun varsayılan davranışı sayfayı yenilemektir, bunu engelliyoruz.
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api("/login", { method: "POST", body: { username, password } });
      // Tutorial'ı bitirmemiş kullanıcı önce tutorial'ı görür.
      const me = await api("/me");
      navigate(me.tutorial_done ? "/" : "/tutorial");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="text-3xl font-bold">Riven</h1>
      <p className="mt-2 text-gray-600">
        Günlük görevlerini koy, her gün tik at, istikrarlı ol ve seviye atla.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
        <h2 className="text-xl font-bold">Giriş yap</h2>

        {error && <p className="border-2 border-black p-3 font-bold">{error}</p>}

        <label className="flex flex-col gap-1">
          Kullanıcı adı
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            className="border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          Şifre
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            className="border border-gray-300 px-3 py-2"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-black py-2 font-bold text-white disabled:opacity-50"
        >
          {loading ? "Giriş yapılıyor..." : "Giriş yap"}
        </button>
      </form>

      <p className="mt-6 text-sm">
        Hesabın yok mu?{" "}
        <Link to="/register" className="font-bold underline">
          Kayıt ol
        </Link>
      </p>
    </main>
  );
}
