import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../api.js";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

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
      <p className="mt-2 text-muted">
        Set your daily tasks, check them off every day, stay consistent and level up.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
        <h2 className="text-xl font-bold">Sign up</h2>

        <ErrorMessage message={error} />

        <Input
          label="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
          hint="3-20 characters: letters, digits and _"
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          hint="At least 8 characters"
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Sign up"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-accent hover:underline">
          Log in
        </Link>
      </p>

      <p className="mt-2 text-sm">
        <Link to="/about" className="text-muted underline hover:text-text">
          What is Riven?
        </Link>
      </p>
    </main>
  );
}
