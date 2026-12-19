import db from "./db.js";
import { getToday, addDays } from "./dates.js";

// Oyun kurallarındaki seviye tablosu tek yerde burada durur.
// 10. seviye son seviyedir; dönem süresi ve gereken oran yoktur.
export const LEVELS = {
  1: { taskCount: 2, days: 7, requiredRate: 70 },
  2: { taskCount: 2, days: 7, requiredRate: 75 },
  3: { taskCount: 3, days: 7, requiredRate: 80 },
  4: { taskCount: 4, days: 10, requiredRate: 80 },
  5: { taskCount: 5, days: 10, requiredRate: 85 },
  6: { taskCount: 6, days: 14, requiredRate: 85 },
  7: { taskCount: 7, days: 14, requiredRate: 85 },
  8: { taskCount: 8, days: 21, requiredRate: 90 },
  9: { taskCount: 9, days: 21, requiredRate: 90 },
  10: { taskCount: 10, days: null, requiredRate: null },
};

// Dönem bittiyse sonucu hesaplar, veritabanını günceller ve güncel kullanıcıyı döner.
// Gece çalışan ayrı bir program yerine isteklerin başında çağrılır.
export function updatePeriod(user) {
  // Görev eklenmesi bekleniyorsa aktif bir dönem yoktur.
  if (!user.period_start) {
    return user;
  }

  const currentLevel = LEVELS[user.level];

  // 10. seviyede dönem kontrolü yapılmaz, kullanıcı tik atmaya devam eder.
  if (!currentLevel || currentLevel.days === null) {
    return user;
  }

  const today = getToday();
  const periodEnd = addDays(user.period_start, currentLevel.days - 1);

  // Bugün dönemin son gününü geçmediyse dönem hâlâ devam ediyor.
  if (today <= periodEnd) {
    return user;
  }

  // Sadece bu dönemin tarihleri arasındaki tikleri say.
  const row = db
    .prepare(
      `SELECT COUNT(*) AS count
       FROM completions
       JOIN tasks ON tasks.id = completions.task_id
       WHERE tasks.user_id = ?
         AND completions.date >= ?
         AND completions.date <= ?`
    )
    .get(user.id, user.period_start, periodEnd);

  const totalTicks = row.count;

  // Ondalık yuvarlama hatası olmasın diye başarı kontrolü tam sayıyla yapılır.
  const passed =
    totalTicks * 100 >=
    currentLevel.requiredRate * currentLevel.taskCount * currentLevel.days;

  let newLevel = user.level;
  let newPeriodStart = today;
  let newPeriodResult = "failed";

  if (passed) {
    newLevel = user.level + 1;
    const nextLevel = LEVELS[newLevel];
    // Yeni seviye daha fazla görev istiyorsa görev eklenene kadar dönem başlamaz.
    newPeriodStart = nextLevel.taskCount > currentLevel.taskCount ? null : today;
    newPeriodResult = "passed";
  }

  db.prepare(
    "UPDATE users SET level = ?, period_start = ?, period_result = ? WHERE id = ?"
  ).run(newLevel, newPeriodStart, newPeriodResult, user.id);

  return {
    ...user,
    level: newLevel,
    period_start: newPeriodStart,
    period_result: newPeriodResult,
  };
}
