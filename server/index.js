import express from "express";
import cookieParser from "cookie-parser";
import db from "./db.js";

const app = express();
const PORT = 3000;

// Gelen isteklerin JSON gövdesini okuyup req.body'ye koyar.
app.use(express.json());
// Gelen cookie'leri okuyup req.cookies'e koyar. Oturum token'ı cookie'de duracak.
app.use(cookieParser());

// Geçici deneme adresi: server ve veritabanı çalışıyor mu?
app.get("/api/health", (req, res) => {
  const row = db.prepare("SELECT COUNT(*) AS userCount FROM users").get();
  res.json({ ok: true, userCount: row.userCount });
});

app.listen(PORT, () => {
  console.log(`Server çalışıyor: http://localhost:${PORT}`);
});
