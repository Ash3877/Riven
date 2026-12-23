-- Riven veritabanı tabloları.
-- IF NOT EXISTS sayesinde server her açıldığında çalıştırılabilir, var olan veri silinmez.

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY,
  username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  level         INTEGER NOT NULL DEFAULT 1,
  period_start  TEXT,                        -- NULL: görev eklenmesi bekleniyor
  period_result TEXT,                        -- passed, failed veya NULL
  tutorial_done INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token      TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id),
  expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tasks (
  id      INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS completions (
  id      INTEGER PRIMARY KEY,
  task_id INTEGER NOT NULL REFERENCES tasks(id),
  date    TEXT NOT NULL,
  UNIQUE (task_id, date)
);

CREATE TABLE IF NOT EXISTS friendships (
  id           INTEGER PRIMARY KEY,
  requester_id INTEGER NOT NULL REFERENCES users(id),
  receiver_id  INTEGER NOT NULL REFERENCES users(id),
  status       TEXT NOT NULL DEFAULT 'pending',   -- pending veya accepted
  UNIQUE (requester_id, receiver_id)
);

-- 2. aşama: kullanıcının tamamladığı sosyal görevler.
-- Görevlerin kendisi (başlık, kaynak) socialTasks.js'te durur, burada sadece kim neyi tamamladı tutulur.
CREATE TABLE IF NOT EXISTS social_completions (
  id           INTEGER PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users(id),
  type         TEXT NOT NULL,      -- weekly (sonra: awareness, extra)
  task_key     TEXT NOT NULL,      -- socialTasks.js içindeki görevin key'i
  period       TEXT NOT NULL,      -- weekly: o haftanın pazartesisi
  answer       TEXT,               -- weekly: "What did you learn?" cevabı
  completed_at TEXT NOT NULL,      -- getToday() tarihi
  UNIQUE (user_id, type, task_key, period)
);
