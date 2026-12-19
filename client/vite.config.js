import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // react: JSX'i tarayıcının anlayacağı JavaScript'e çevirir.
  // tailwindcss: kullandığımız Tailwind sınıflarının CSS'ini üretir.
  plugins: [react(), tailwindcss()],
  server: {
    // Geliştirirken React 5173'te, Express 3000'de çalışır.
    // /api ile başlayan istekleri Express'e aktarıyoruz. Böylece tarayıcı tek adres görür
    // ve cookie'ler sorunsuz gönderilir.
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
