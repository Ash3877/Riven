import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday } from "../dates.js";
import { WEEKLY_TASKS } from "../socialTasks.js";

// Alper: kayıt, giriş, çıkış, profil.
// POST /api/register, POST /api/login, POST /api/logout, GET /api/me, PATCH /api/me,
// GET /api/me/learnings
const router = Router();

// "Beni hatırla": oturum 30 gün geçerli.
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;

// Kullanıcı adı: 3-20 karakter, sadece İngilizce harf, rakam ve _.
// Türkçe harfler yok, çünkü SQLite'ın COLLATE NOCASE'i sadece İngilizce harflerde
// büyük-küçük farkını yok sayar ("Ş" ile "ş" farklı kabul edilirdi).
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;

// Yeni oturum açar: rastgele token üretir, veritabanına ve cookie'ye yazar.
function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MS).toISOString();

  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
    token,
    userId,
    expiresAt
  );

  // httpOnly: JavaScript cookie'yi okuyamaz. sameSite "lax": başka sitelerden gelen
  // isteklere cookie eklenmez. maxAge: tarayıcı kapansa da cookie 30 gün kalır.
  res.cookie("token", token, { httpOnly: true, sameSite: "lax", maxAge: SESSION_MS });
}

router.post("/api/register", (req, res) => {
  // Gövde hiç gönderilmezse req.body undefined olur, bu yüzden boş nesneye düşüyoruz.
  const { username, password } = req.body ?? {};

  if (typeof username !== "string" || !USERNAME_PATTERN.test(username)) {
    return res
      .status(400)
      .json({ error: "Username must be 3-20 characters and contain only letters, digits and _" });
  }
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters" });
  }

  const existing = db.prepare("SELECT id FROM users WHERE username = ?").get(username);
  if (existing) {
    return res.status(409).json({ error: "This username is already taken" });
  }

  // Şifrenin kendisi değil, hash'i saklanır. 10: hash'in kaç tur hesaplanacağı (yavaşlık = güvenlik).
  const passwordHash = bcrypt.hashSync(password, 10);
  const result = db
    .prepare("INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)")
    .run(username, passwordHash, getToday());

  const userId = Number(result.lastInsertRowid);
  startSession(res, userId);
  res.status(201).json({ id: userId, username });
});

router.post("/api/login", (req, res) => {
  const { username, password } = req.body ?? {};

  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const user = db
    .prepare("SELECT id, username, password_hash FROM users WHERE username = ?")
    .get(username);

  // Kullanıcı yoksa da şifre yanlışsa da aynı mesaj: hangisinin yanlış olduğunu söylemiyoruz,
  // yoksa biri hangi kullanıcı adlarının var olduğunu deneyerek öğrenebilirdi.
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: "Wrong username or password" });
  }

  startSession(res, user.id);
  res.json({ id: user.id, username: user.username });
});

router.post("/api/logout", requireLogin, (req, res) => {
  // Oturumu veritabanından silince token bir daha işe yaramaz.
  db.prepare("DELETE FROM sessions WHERE token = ?").run(req.cookies.token);
  res.clearCookie("token");
  res.json({ ok: true });
});

router.get("/api/me", requireLogin, (req, res) => {
  // Toplam tik kaydedilmez, kullanıcının görevlerine ait tiklerden sayılır.
  const row = db
    .prepare(
      `SELECT COUNT(*) AS total_ticks
       FROM completions
       JOIN tasks ON tasks.id = completions.task_id
       WHERE tasks.user_id = ?`
    )
    .get(req.user.id);

  res.json({
    username: req.user.username,
    level: req.user.level,
    total_ticks: row.total_ticks,
    created_at: req.user.created_at,
    tutorial_done: req.user.tutorial_done,
  });
});

// Kullanıcı sadece şu iki şeyi değiştirebilir, seviye gibi alanlara buradan dokunulamaz:
//   { tutorial_done: true }  → tutorial bitti
//   { period_result: null }  → dönem sonucu mesajı kapatıldı
router.patch("/api/me", requireLogin, (req, res) => {
  const body = req.body ?? {};

  if (body.tutorial_done === true) {
    db.prepare("UPDATE users SET tutorial_done = 1 WHERE id = ?").run(req.user.id);
  } else if (body.period_result === null) {
    db.prepare("UPDATE users SET period_result = NULL WHERE id = ?").run(req.user.id);
  } else {
    return res.status(400).json({ error: "Invalid request" });
  }

  res.json({ ok: true });
});

// "What I learned": kullanıcının haftalık afet görevlerine yazdığı cevaplar, en yeni en üstte.
router.get("/api/me/learnings", requireLogin, (req, res) => {
  const rows = db
    .prepare(
      `SELECT task_key, answer, completed_at
       FROM social_completions
       WHERE user_id = ? AND type = 'weekly'
       ORDER BY completed_at DESC, id DESC`
    )
    .all(req.user.id);

  // Tabloda sadece görevin key'i var, başlığı socialTasks.js'ten buluyoruz.
  const learnings = rows.map((row) => {
    const task = WEEKLY_TASKS.find((item) => item.key === row.task_key);
    return {
      title: task ? task.title : row.task_key,
      answer: row.answer,
      completed_at: row.completed_at,
    };
  });

  res.json({ learnings });
});

export default router;
