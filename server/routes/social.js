import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday, addDays, getWeekStart } from "../dates.js";
import { WEEKLY_TASKS, AWARENESS_DAYS, EXTRA_TASKS } from "../socialTasks.js";

// Fırat: sosyal görevler (2. aşama).
// GET /api/social, POST /api/social/weekly, POST /api/social/extra/:key
const router = Router();

// Haftalık ve günlük sosyal görev döngülerinin ortak başlangıç tarihi (Pazartesi).
const CYCLE_START = "2026-01-05";

// Verilen haftanın (pazartesi tarihinin) sıradaki afet görevini bulur; liste bitince başa döner.
export function getWeeklyTask(weekStart) {
  const start = new Date(CYCLE_START + "T00:00:00Z");
  const current = new Date(weekStart + "T00:00:00Z");
  const diffDays = Math.round((current - start) / (24 * 60 * 60 * 1000));
  const weeksElapsed = Math.floor(diffDays / 7);
  // Negatif farkta bile 0..length-1 aralığında kalması için çift mod kullanıyoruz.
  const index =
    ((weeksElapsed % WEEKLY_TASKS.length) + WEEKLY_TASKS.length) % WEEKLY_TASKS.length;
  return WEEKLY_TASKS[index];
}

// Verilen tarih bir farkındalık günüyse o kaydı döner, değilse null.
function getAwarenessDay(date) {
  const [, monthStr, dayStr] = date.split("-");
  const month = Number(monthStr);
  const day = Number(dayStr);
  return AWARENESS_DAYS.find((item) => item.month === month && item.day === day) || null;
}

// Verilen günün sıradaki 2 ekstra sosyal görevini döner; herkes aynı gün aynı görevleri görür.
export function getDailyExtraTasks(date) {
  const start = new Date(CYCLE_START + "T00:00:00Z");
  const current = new Date(date + "T00:00:00Z");
  const daysElapsed = Math.round((current - start) / (24 * 60 * 60 * 1000));
  const length = EXTRA_TASKS.length;

  const firstIndex = (((2 * daysElapsed) % length) + length) % length;
  const secondIndex = (((2 * daysElapsed + 1) % length) + length) % length;
  return [EXTRA_TASKS[firstIndex], EXTRA_TASKS[secondIndex]];
}

// Bu haftanın afet görevini, varsa bugünün farkındalık gününü ve bugünün 2 ekstra görevini döner.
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

  const awarenessDay = getAwarenessDay(today);
  const awareness = awarenessDay
    ? {
        key: awarenessDay.key,
        title: awarenessDay.title,
        description: awarenessDay.description,
        source_name: awarenessDay.sourceName,
        source_url: awarenessDay.sourceUrl,
      }
    : null;

  const completedExtraRows = db
    .prepare(
      `SELECT task_key
       FROM social_completions
       WHERE user_id = ? AND type = 'extra' AND period = ?`
    )
    .all(req.user.id, today);
  const completedExtraKeys = new Set(completedExtraRows.map((row) => row.task_key));

  const extras = getDailyExtraTasks(today).map((item) => ({
    key: item.key,
    title: item.title,
    description: item.description,
    source_name: item.sourceName,
    source_url: item.sourceUrl,
    completed: completedExtraKeys.has(item.key),
  }));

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
    awareness,
    extras,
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

// Bugünün ekstra görevlerinden birini tamamlar (geri alma yoktur).
router.post("/api/social/extra/:key", requireLogin, (req, res) => {
  const key = req.params.key;
  const today = getToday();
  const todaysExtras = getDailyExtraTasks(today);

  // Sadece bugünün listesindeki 2 ekstra görev tamamlanabilir.
  const isAvailableToday = todaysExtras.some((item) => item.key === key);
  if (!isAvailableToday) {
    return res.status(400).json({ error: "This extra task is not available today" });
  }

  const existing = db
    .prepare(
      `SELECT id
       FROM social_completions
       WHERE user_id = ? AND type = 'extra' AND task_key = ? AND period = ?`
    )
    .get(req.user.id, key, today);

  if (existing) {
    return res
      .status(409)
      .json({ error: "You have already completed this extra task today" });
  }

  db.prepare(
    `INSERT INTO social_completions (user_id, type, task_key, period, answer, completed_at)
     VALUES (?, 'extra', ?, ?, NULL, ?)`
  ).run(req.user.id, key, today, today);

  res.status(201).json({
    key,
    completed_at: today,
  });
});

export default router;
