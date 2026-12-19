import express from "express";
import cookieParser from "cookie-parser";
import db from "./db.js";
import accountRoutes from "./routes/account.js";
import tasksRoutes from "./routes/tasks.js";
import friendsRoutes from "./routes/friends.js";
import demoRoutes from "./routes/demo.js";

const app = express();
const PORT = 3000;

// "node index.js --demo" ile açılırsa demo modu çalışır.
const isDemo = process.argv.includes("--demo");

// Gelen isteklerin JSON gövdesini okuyup req.body'ye koyar.
app.use(express.json());
// Gelen cookie'leri okuyup req.cookies'e koyar. Oturum token'ı cookie'de duracak.
app.use(cookieParser());

// Geçici deneme adresi: server ve veritabanı çalışıyor mu?
app.get("/api/health", (req, res) => {
  const row = db.prepare("SELECT COUNT(*) AS userCount FROM users").get();
  res.json({ ok: true, userCount: row.userCount });
});

// Her bölüm kendi dosyasında. Yollar dosyaların içinde tam yazılır: "/api/login" gibi.
app.use(accountRoutes);
app.use(tasksRoutes);
app.use(friendsRoutes);

// Normal modda demo endpoint'leri hiç yoktur.
if (isDemo) {
  app.use(demoRoutes);
}

app.listen(PORT, () => {
  console.log(`Server çalışıyor: http://localhost:${PORT}`);
  if (isDemo) {
    console.log("Demo modu açık");
  }
});
