import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { api } from "./api.js";

// Giriş gerektiren sayfaları sarar. Giriş yoksa /login sayfasına gönderir.
// Kullanımı (App.jsx): <RequireLogin><Today /></RequireLogin>
export default function RequireLogin({ children }) {
  // "loading": henüz sorulmadı, "in": giriş var, "out": giriş yok
  const [status, setStatus] = useState("loading");

  // Sayfa ilk açıldığında bir kere çalışır ([] boş olduğu için).
  useEffect(() => {
    api("/me")
      .then(() => setStatus("in"))
      .catch(() => setStatus("out"));
  }, []);

  if (status === "loading") {
    return <p className="p-6 text-gray-500">Yükleniyor...</p>;
  }
  if (status === "out") {
    // replace: geri tuşuna basınca korumalı sayfaya dönüp tekrar buraya düşmesin.
    return <Navigate to="/login" replace />;
  }
  return children;
}
