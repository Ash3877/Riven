import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";
import { getToday, advanceDay } from "../dates.js";
import { LEVELS, updatePeriod } from "../levels.js";
import { AWARENESS_DAYS } from "../socialTasks.js";

// Fırat: sadece demo modunda bağlanır (bkz. index.js).
// GET /api/demo/status, POST /api/demo/next-day, POST /api/demo/set-level,
// POST /api/demo/next-awareness-day
const router = Router();

// Demo panelinin açık olup olmadığını ve güncel demo tarihini / seviyesini döner.
router.get("/api/demo/status", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);
  res.json({
    today: getToday(),
    level: user.level,
  });
});

// Bugünü ileri alır. days verilmezse 1 gün, verilirse 1-30 gün arası ilerletir.
router.post("/api/demo/next-day", requireLogin, (req, res) => {
  const rawDays = req.body?.days;
  const days = rawDays === undefined ? 1 : Number(rawDays);

  if (!Number.isInteger(days) || days < 1 || days > 30) {
    return res
      .status(400)
      .json({ error: "Days must be a whole number between 1 and 30" });
  }

  const today = advanceDay(days);
  res.json({ today });
});

// Giriş yapan kullanıcıyı daha yüksek bir seviyeye taşır (görev silme olmadığı için düşüş yok).
router.post("/api/demo/set-level", requireLogin, (req, res) => {
  const user = updatePeriod(req.user);
  const targetLevel = Number(req.body?.level);

  if (!Number.isInteger(targetLevel) || targetLevel < 1 || targetLevel > 10) {
    return res
      .status(400)
      .json({ error: "Level must be a whole number between 1 and 10" });
  }

  if (targetLevel <= user.level) {
    return res
      .status(400)
      .json({ error: "You can only jump to a level higher than your current level" });
  }

  // Yeni seviyenin istediği görev sayısı eksikse örnek görevler eklenir.
  const requiredTasks = LEVELS[targetLevel].taskCount;
  const { count: currentTaskCount } = db
    .prepare("SELECT COUNT(*) AS count FROM tasks WHERE user_id = ?")
    .get(user.id);

  const missingCount = Math.max(0, requiredTasks - currentTaskCount);
  if (missingCount > 0) {
    // Birden fazla seviye atlamada aynı isim oluşmasın diye mevcut demo görevlerinden devam eder.
    const { count: existingDemoCount } = db
      .prepare(
        "SELECT COUNT(*) AS count FROM tasks WHERE user_id = ? AND title LIKE 'Demo task %'"
      )
      .get(user.id);

    const insertTask = db.prepare("INSERT INTO tasks (user_id, title) VALUES (?, ?)");
    for (let i = 1; i <= missingCount; i++) {
      insertTask.run(user.id, `Demo task ${existingDemoCount + i}`);
    }
  }

  const today = getToday();
  db.prepare(
    "UPDATE users SET level = ?, period_start = ?, period_result = NULL WHERE id = ?"
  ).run(targetLevel, today, user.id);

  res.json({
    level: targetLevel,
    period_start: today,
    added_tasks: missingCount,
  });
});

// Bugünden sonraki en yakın farkındalık gününü bulur ve o tarihe kadar ilerletir.
router.post("/api/demo/next-awareness-day", requireLogin, (req, res) => {
  const today = getToday();
  const year = Number(today.slice(0, 4));

  // Her farkındalık günü için bugünden kesinlikle sonra olan en yakın tarihi hesapla.
  let nearestDate = null;
  for (const item of AWARENESS_DAYS) {
    const mm = String(item.month).padStart(2, "0");
    const dd = String(item.day).padStart(2, "0");
    let candidate = `${year}-${mm}-${dd}`;
    if (candidate <= today) {
      candidate = `${year + 1}-${mm}-${dd}`;
    }
    if (!nearestDate || candidate < nearestDate) {
      nearestDate = candidate;
    }
  }

  const from = new Date(today + "T00:00:00Z");
  const to = new Date(nearestDate + "T00:00:00Z");
  const diffDays = Math.round((to - from) / (24 * 60 * 60 * 1000));

  const newToday = advanceDay(diffDays);
  res.json({ today: newToday });
});

export default router;
