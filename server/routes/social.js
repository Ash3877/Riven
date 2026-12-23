import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday, addDays, getWeekStart } from "../dates.js";
import { WEEKLY_TASKS } from "../socialTasks.js";

// Fırat: sosyal görevler (2. aşama).
// GET /api/social, POST /api/social/weekly
const router = Router();

// Haftalık görev döngüsünün başlangıç pazartesisi.
const FIRST_WEEK_START = "2026-01-05";

// Verilen haftanın (pazartesi tarihinin) sıradaki afet görevini bulur; liste bitince başa döner.
export function getWeeklyTask(weekStart) {
  const start = new Date(FIRST_WEEK_START + "T00:00:00Z");
  const current = new Date(weekStart + "T00:00:00Z");
  const diffDays = Math.round((current - start) / (24 * 60 * 60 * 1000));
  const weeksElapsed = Math.floor(diffDays / 7);
  // Negatif farkta bile 0..length-1 aralığında kalması için çift mod kullanıyoruz.
  const index =
    ((weeksElapsed % WEEKLY_TASKS.length) + WEEKLY_TASKS.length) % WEEKLY_TASKS.length;
  return WEEKLY_TASKS[index];
}

// Bu haftanın afet görevini ve kullanıcının tamamlayıp tamamlamadığını döner.
router.get("/api/social", requireLogin, (req, res) => {
  const today = getToday();
  const weekStart = getWeekStart(today);
  const weekEnd = addDays(weekStart, 6);
  const task = getWeeklyTask(weekStart);

  const completion = db
    .prepare(
      `SELECT answer
       FROM social_completions
       WHERE user_id = ? AND type = 'weekly' AND task_key = ? AND period = ?`
    )
    .get(req.user.id, task.key, weekStart);

  res.json({
    weekly: {
      key: task.key,
      title: task.title,
      description: task.description,
      source_name: task.sourceName,
      source_url: task.sourceUrl,
      week_start: weekStart,
      week_end: weekEnd,
      completed: Boolean(completion),
      answer: completion ? completion.answer : null,
    },
  });
});

// Bu haftanın afet görevini kullanıcının "What did you learn?" cevabıyla tamamlar.
router.post("/api/social/weekly", requireLogin, (req, res) => {
  const rawAnswer = req.body?.answer;
  const cleanAnswer = typeof rawAnswer === "string" ? rawAnswer.trim() : "";

  if (cleanAnswer.length < 10 || cleanAnswer.length > 500) {
    return res
      .status(400)
      .json({ error: "Your answer must be between 10 and 500 characters" });
  }

  const today = getToday();
  const weekStart = getWeekStart(today);
  const task = getWeeklyTask(weekStart);

  const existing = db
    .prepare(
      `SELECT id
       FROM social_completions
       WHERE user_id = ? AND type = 'weekly' AND task_key = ? AND period = ?`
    )
    .get(req.user.id, task.key, weekStart);

  if (existing) {
    return res
      .status(409)
      .json({ error: "You have already completed this week's task" });
  }

  db.prepare(
    `INSERT INTO social_completions (user_id, type, task_key, period, answer, completed_at)
     VALUES (?, 'weekly', ?, ?, ?, ?)`
  ).run(req.user.id, task.key, weekStart, cleanAnswer, today);

  res.status(201).json({
    key: task.key,
    period: weekStart,
    answer: cleanAnswer,
    completed_at: today,
  });
});

export default router;
