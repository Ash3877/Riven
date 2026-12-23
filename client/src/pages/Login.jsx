import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../api.js";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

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
      <p className="mt-2 text-muted">
        Set your daily tasks, check them off every day, stay consistent and level up.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
        <h2 className="text-xl font-bold">Log in</h2>

        <ErrorMessage message={error} />

        <Input
          label="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Don't have an account?{" "}
        <Link to="/register" className="font-bold text-accent hover:underline">
          Sign up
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
