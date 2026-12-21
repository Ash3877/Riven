import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday } from "../dates.js";
import { LEVELS, updatePeriod } from "../levels.js";

// Fırat: bugün, görevler, tikler.
// GET /api/today, POST /api/tasks, PUT /api/tasks/:id,
// POST /api/tasks/:id/complete, DELETE /api/tasks/:id/complete
const router = Router();

// Görev adını temizleyip 1-60 karakter kuralını kontrol eder.
function parseTitle(rawTitle) {
  if (typeof rawTitle !== "string") {
    return null;
  }
  const cleanTitle = rawTitle.trim();
  if (cleanTitle.length < 1 || cleanTitle.length > 60) {
    return null;
  }
  return cleanTitle;
}

router.post("/api/tasks", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);
  const { title } = req.body ?? {};
  const cleanTitle = parseTitle(title);

  if (!cleanTitle) {
    return res.status(400).json({ error: "Görev adı 1-60 karakter olmalı" });
  }

  const requiredCount = LEVELS[user.level].taskCount;
  const { count } = db
    .prepare("SELECT COUNT(*) AS count FROM tasks WHERE user_id = ?")
    .get(user.id);

  if (count >= requiredCount) {
    return res.status(400).json({ error: "Bu seviyedeki görev sınırına ulaştın" });
  }

  const result = db
    .prepare("INSERT INTO tasks (user_id, title) VALUES (?, ?)")
    .run(user.id, cleanTitle);
  const taskId = Number(result.lastInsertRowid);

  // Seviyenin istediği görev sayısına ulaşıldığı an yeni dönem bugün başlar.
  let periodStart = user.period_start;
  if (count + 1 === requiredCount && !periodStart) {
    periodStart = getToday();
    db.prepare("UPDATE users SET period_start = ? WHERE id = ?").run(periodStart, user.id);
  }

  res.status(201).json({
    id: taskId,
    title: cleanTitle,
    period_start: periodStart,
  });
});

router.put("/api/tasks/:id", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);
  const taskId = Number(req.params.id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return res.status(400).json({ error: "Geçersiz görev" });
  }

  const { title } = req.body ?? {};
  const cleanTitle = parseTitle(title);

  if (!cleanTitle) {
    return res.status(400).json({ error: "Görev adı 1-60 karakter olmalı" });
  }

  const task = db
    .prepare("SELECT id, user_id, title FROM tasks WHERE id = ?")
    .get(taskId);

  if (!task) {
    return res.status(404).json({ error: "Görev bulunamadı" });
  }

  // Bir kullanıcı başka bir kullanıcının görevini değiştiremez.
  if (task.user_id !== user.id) {
    return res.status(403).json({ error: "Başka bir kullanıcının görevini değiştiremezsin" });
  }

  // Aktif dönem başlamış ve bu dönemde en az bir tik atılmışsa görev adı kilitlenir.
  if (user.period_start) {
    const { count } = db
      .prepare(
        `SELECT COUNT(*) AS count
         FROM completions
         JOIN tasks ON tasks.id = completions.task_id
         WHERE tasks.user_id = ? AND completions.date >= ?`
      )
      .get(user.id, user.period_start);

    if (count > 0) {
      return res
        .status(400)
        .json({ error: "Bu dönemde tik atıldığı için görev adı değiştirilemez" });
    }
  }

  db.prepare("UPDATE tasks SET title = ? WHERE id = ?").run(cleanTitle, taskId);

  res.json({
    id: taskId,
    title: cleanTitle,
  });
});

router.post("/api/tasks/:id/complete", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);

  const taskId = Number(req.params.id);
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return res.status(400).json({ error: "Geçersiz görev" });
  }

  const task = db.prepare("SELECT id, user_id FROM tasks WHERE id = ?").get(taskId);
  if (!task) {
    return res.status(404).json({ error: "Görev bulunamadı" });
  }
  if (task.user_id !== user.id) {
    return res.status(403).json({ error: "Başka bir kullanıcının görevine tik atamazsın" });
  }

  // Eksik görev varsa dönem henüz başlamamıştır, tik atılamaz.
  if (!user.period_start) {
    return res.status(400).json({ error: "Önce bu seviyenin görevlerini tamamlamalısın" });
  }

  // Tarihi her zaman sunucu belirler; tarayıcıdan tarih alınmaz.
  const today = getToday();

  // UNIQUE (task_id, date) ve OR IGNORE sayesinde aynı gün ikinci tik oluşmaz.
  const result = db
    .prepare("INSERT OR IGNORE INTO completions (task_id, date) VALUES (?, ?)")
    .run(taskId, today);

  res.status(result.changes > 0 ? 201 : 200).json({
    task_id: taskId,
    date: today,
    completed: true,
  });
});

router.delete("/api/tasks/:id/complete", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);

  const taskId = Number(req.params.id);
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return res.status(400).json({ error: "Geçersiz görev" });
  }

  const task = db.prepare("SELECT id, user_id FROM tasks WHERE id = ?").get(taskId);
  if (!task) {
    return res.status(404).json({ error: "Görev bulunamadı" });
  }
  if (task.user_id !== user.id) {
    return res.status(403).json({ error: "Başka bir kullanıcının tikini kaldıramazsın" });
  }

  if (!user.period_start) {
    return res.status(400).json({ error: "Önce bu seviyenin görevlerini tamamlamalısın" });
  }

  // Sadece bugünkü tik silinir; geçmiş günlerin tikleri korunur.
  const today = getToday();
  db.prepare("DELETE FROM completions WHERE task_id = ? AND date = ?").run(taskId, today);

  res.json({
    task_id: taskId,
    date: today,
    completed: false,
  });
});

export default router;
