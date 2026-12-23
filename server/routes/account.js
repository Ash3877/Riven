import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday, addDays } from "../dates.js";
import { WEEKLY_TASKS } from "../socialTasks.js";

// Alper: kayıt, giriş, çıkış, profil.
// POST /api/register, POST /api/login, POST /api/logout, GET /api/me, PATCH /api/me,
// GET /api/me/learnings, GET /api/me/stats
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

// Başarılar veritabanında tutulmaz. Her biri bir sayıya ve bir hedefe bakar:
// stat: aşağıdaki stats nesnesindeki alan, goal: başarının açılması için gereken değer.
const ACHIEVEMENTS = [
  { key: "first-check-in", title: "First step", description: "Make your first check-in", stat: "total_ticks", goal: 1 },
  { key: "streak-3", title: "On a roll", description: "Check in 3 days in a row", stat: "longest_streak", goal: 3 },
  { key: "streak-7", title: "Full week", description: "Check in 7 days in a row", stat: "longest_streak", goal: 7 },
  { key: "check-ins-100", title: "Hundred", description: "Reach 100 check-ins", stat: "total_ticks", goal: 100 },
  { key: "level-3", title: "Climbing", description: "Reach level 3", stat: "level", goal: 3 },
  { key: "level-5", title: "Halfway there", description: "Reach level 5", stat: "level", goal: 5 },
  { key: "level-10", title: "Legend", description: "Reach level 10", stat: "level", goal: 10 },
  { key: "first-weekly", title: "Prepared", description: "Complete a weekly preparedness task", stat: "weekly_done", goal: 1 },
  { key: "weekly-4", title: "Ready for anything", description: "Complete 4 weekly preparedness tasks", stat: "weekly_done", goal: 4 },
  { key: "extra-10", title: "Helping hand", description: "Complete 10 extra tasks", stat: "extra_done", goal: 10 },
];

// Seriler: en az bir check-in yapılan gün sayılır. dates: küçükten büyüğe sıralı, tekrarsız "YYYY-MM-DD" listesi.
function getStreaks(dates, today) {
  // En uzun seri: bir gün öncekinin hemen ardından geliyorsa seri devam eder, gelmiyorsa 1'den başlar.
  let longest = 0;
  let run = 0;
  for (let i = 0; i < dates.length; i++) {
    run = i > 0 && dates[i] === addDays(dates[i - 1], 1) ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  // Şu anki seri: bugünden geriye doğru sayılır. Bugün henüz check-in yoksa seri bozulmuş sayılmaz, dünden başlanır.
  const days = new Set(dates);
  let day = days.has(today) ? today : addDays(today, -1);
  let current = 0;
  while (days.has(day)) {
    current++;
    day = addDays(day, -1);
  }

  return { current, longest };
}

router.get("/api/me/stats", requireLogin, (req, res) => {
  // Kullanıcının check-in yaptığı günler, her gün bir kez.
  const dates = db
    .prepare(
      `SELECT DISTINCT completions.date AS date
       FROM completions
       JOIN tasks ON tasks.id = completions.task_id
       WHERE tasks.user_id = ?
       ORDER BY completions.date`
    )
    .all(req.user.id)
    .map((row) => row.date);

  const { total_ticks } = db
    .prepare(
      `SELECT COUNT(*) AS total_ticks
       FROM completions
       JOIN tasks ON tasks.id = completions.task_id
       WHERE tasks.user_id = ?`
    )
    .get(req.user.id);

  const countSocial = db.prepare(
    "SELECT COUNT(*) AS count FROM social_completions WHERE user_id = ? AND type = ?"
  );
  const weekly_done = countSocial.get(req.user.id, "weekly").count;
  const extra_done = countSocial.get(req.user.id, "extra").count;

  const streaks = getStreaks(dates, getToday());

  const stats = {
    total_ticks,
    current_streak: streaks.current,
    longest_streak: streaks.longest,
    weekly_done,
    extra_done,
    level: req.user.level,
  };

  const achievements = ACHIEVEMENTS.map((item) => ({
    key: item.key,
    title: item.title,
    description: item.description,
    unlocked: stats[item.stat] >= item.goal,
  }));

  res.json({
    total_ticks: stats.total_ticks,
    current_streak: stats.current_streak,
    longest_streak: stats.longest_streak,
    weekly_done: stats.weekly_done,
    extra_done: stats.extra_done,
    achievements,
  });
});

export default router;
