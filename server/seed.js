import bcrypt from "bcryptjs";
import db from "./db.js";
import { getToday, addDays, getWeekStart } from "./dates.js";
import { getWeeklyTask, getDailyExtraTasks } from "./routes/social.js";

// Veritabanını temizle. Foreign key kuralları açık olduğu için
// önce alt tablolar, en son users tablosu silinir.
db.exec(`
  DELETE FROM social_completions;
  DELETE FROM completions;
  DELETE FROM tasks;
  DELETE FROM sessions;
  DELETE FROM friendships;
  DELETE FROM users;
`);

const today = getToday();
// Sunumda bütün örnek hesapların şifresi aynı: riven123
const passwordHash = bcrypt.hashSync("riven123", 10);

const insertUser = db.prepare(
  `INSERT INTO users (username, password_hash, level, period_start, period_result, tutorial_done, created_at)
   VALUES (?, ?, ?, ?, NULL, 1, ?)`
);
const insertTask = db.prepare(
  "INSERT INTO tasks (user_id, title) VALUES (?, ?)"
);
const insertCompletion = db.prepare(
  "INSERT INTO completions (task_id, date) VALUES (?, ?)"
);
const insertFriendship = db.prepare(
  "INSERT INTO friendships (requester_id, receiver_id, status) VALUES (?, ?, ?)"
);

// Bir kullanıcıyı, görevlerini ve geçmiş günlere yayılan tiklerini oluşturur.
function createUserWithData({ username, level, periodStart, createdAt, taskTitles, tickCount }) {
  const userResult = insertUser.run(username, passwordHash, level, periodStart, createdAt);
  const userId = userResult.lastInsertRowid;

  const taskIds = [];
  for (const title of taskTitles) {
    const taskResult = insertTask.run(userId, title);
    taskIds.push(taskResult.lastInsertRowid);
  }

  // Tikleri dönem başlangıcından başlayarak gün gün dağıt; bugüne tik koyma.
  let added = 0;
  let dayOffset = 0;
  while (added < tickCount) {
    const date = addDays(periodStart, dayOffset);
    if (date >= today) {
      break;
    }
    for (const taskId of taskIds) {
      if (added >= tickCount) {
        break;
      }
      insertCompletion.run(taskId, date);
      added++;
    }
    dayOffset++;
  }

  return userId;
}

// 1. demo kullanıcısı: 2. seviye, dönemin 7. ve son günü (period_start = bugün - 6).
// Bugüne kadar 10 tik var, bugün henüz tik yok. Bir görev işaretlenince 11/14 (%75+) olur.
const demoId = createUserWithData({
  username: "demo",
  level: 2,
  periodStart: addDays(today, -6),
  createdAt: addDays(today, -14),
  taskTitles: ["Study for 1 hour", "Exercise for 30 minutes"],
  tickCount: 10,
});

// 2. Farklı seviyelerde 3 arkadaş (5., 3. ve 1. seviye)
const zeynepId = createUserWithData({
  username: "zeynep",
  level: 5,
  periodStart: addDays(today, -5),
  createdAt: addDays(today, -45),
  taskTitles: [
    "Study for 1 hour",
    "Walk for 30 minutes",
    "Read 20 pages",
    "Drink 2L of water",
    "Sleep early",
  ],
  tickCount: 25,
});

const keremId = createUserWithData({
  username: "kerem",
  level: 3,
  periodStart: addDays(today, -4),
  createdAt: addDays(today, -25),
  taskTitles: ["Solve an algorithm problem", "Work out for 30 minutes", "Practice English"],
  tickCount: 12,
});

const elifId = createUserWithData({
  username: "elif",
  level: 1,
  periodStart: addDays(today, -3),
  createdAt: addDays(today, -5),
  taskTitles: ["Review lecture notes", "Stretch for 15 minutes"],
  tickCount: 6,
});

// 3. demo kullanıcısına bekleyen arkadaşlık isteği göndermiş kullanıcı
const mertId = createUserWithData({
  username: "mert",
  level: 2,
  periodStart: addDays(today, -3),
  createdAt: addDays(today, -12),
  taskTitles: ["Practice coding", "Read a book"],
  tickCount: 5,
});

// Arkadaşlık kayıtları: iki yönlü sorguları da test edebilmek için yönler karışık
insertFriendship.run(demoId, zeynepId, "accepted");
insertFriendship.run(keremId, demoId, "accepted");
insertFriendship.run(demoId, elifId, "accepted");
insertFriendship.run(mertId, demoId, "pending");

// 4. demo kullanıcısına geçmiş 2 haftadan örnek "What I learned" kayıtları ekle.
// Bu hafta boş bırakılır ki sunumda Bugün sayfasındaki afet görevi doldurulabilsin.
const SAMPLE_ANSWERS = {
  "shut-off-utilities":
    "I located the main gas valve, water shut-off valve, and electrical breaker panel at home and learned how to turn each off safely.",
  "smoke-alarm":
    "I tested every smoke alarm at home and noted when the batteries should be replaced.",
  "assembly-area":
    "I looked up our nearest AFAD emergency assembly area on e-Devlet and walked the route from home.",
  "emergency-kit":
    "I put together a checklist for a home emergency kit with water, a flashlight, batteries, and first aid supplies.",
};

const insertSocialCompletion = db.prepare(
  `INSERT INTO social_completions (user_id, type, task_key, period, answer, completed_at)
   VALUES (?, 'weekly', ?, ?, ?, ?)`
);

const thisWeekStart = getWeekStart(today);
for (const weeksAgo of [1, 2]) {
  const pastWeekStart = addDays(thisWeekStart, -7 * weeksAgo);
  const pastTask = getWeeklyTask(pastWeekStart);
  const answer =
    SAMPLE_ANSWERS[pastTask.key] ||
    `I reviewed the official ${pastTask.sourceName} guide for "${pastTask.title}" and noted the main steps to follow.`;
  insertSocialCompletion.run(
    demoId,
    pastTask.key,
    pastWeekStart,
    answer,
    addDays(pastWeekStart, 3)
  );
}

// 5. demo kullanıcısına geçmiş 3 günden 3 ekstra görev kaydı ekle (Profil istatistikleri için).
// Bugünün ekstra görevleri boş bırakılır ki Bugün sayfasında "Done" butonu denenebilsin.
const insertExtraCompletion = db.prepare(
  `INSERT INTO social_completions (user_id, type, task_key, period, answer, completed_at)
   VALUES (?, 'extra', ?, ?, NULL, ?)`
);

for (const daysAgo of [1, 2, 3]) {
  const pastDate = addDays(today, -daysAgo);
  const [firstExtra] = getDailyExtraTasks(pastDate);
  insertExtraCompletion.run(demoId, firstExtra.key, pastDate, pastDate);
}

console.log("Database reset and sample data loaded.");
console.log("Demo account: demo / riven123");
