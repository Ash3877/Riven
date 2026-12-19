import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../api.js";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Kurallar (uzunluk, karakterler) sunucuda kontrol edilir, hata olursa mesajı gösteririz.
      // Kayıt aynı zamanda giriş de yapar, yeni kullanıcı doğrudan tutorial'a gider.
      await api("/register", { method: "POST", body: { username, password } });
      navigate("/tutorial");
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
        <h2 className="text-xl font-bold">Kayıt ol</h2>

        {error && <p className="border-2 border-black p-3 font-bold">{error}</p>}

        <label className="flex flex-col gap-1">
          Kullanıcı adı
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            className="border border-gray-300 px-3 py-2"
          />
          <span className="text-sm text-gray-500">3-20 karakter: harf, rakam ve _</span>
        </label>

        <label className="flex flex-col gap-1">
          Şifre
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            className="border border-gray-300 px-3 py-2"
          />
          <span className="text-sm text-gray-500">En az 8 karakter</span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-black py-2 font-bold text-white disabled:opacity-50"
        >
          {loading ? "Kayıt olunuyor..." : "Kayıt ol"}
        </button>
      </form>

      <p className="mt-6 text-sm">
        Zaten hesabın var mı?{" "}
        <Link to="/login" className="font-bold underline">
          Giriş yap
        </Link>
      </p>
    </main>
  );
}
