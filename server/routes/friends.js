import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";

// Arda: arkadaşlar ve leaderboard.
// GET /api/friends, POST /api/friends, PATCH /api/friends/:id,
// DELETE /api/friends/:id, GET /api/leaderboard
const router = Router();

// URL'den gelen :id parametresinin geçerli bir pozitif tam sayı olup olmadığını kontrol eder.
function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// Kabul edilmiş arkadaşlar, gelen istekler ve gönderilen istekler.
router.get("/api/friends", requireLogin, (req, res) => {
  const userId = req.user.id;

  // Kabul edilmiş bir arkadaşlıkta isteği ben de göndermiş olabilirim, karşı taraf da.
  // Bu yüzden iki yönü de kontrol edip karşıdaki kullanıcının bilgilerini alıyoruz.
  const friends = db
    .prepare(
      `SELECT f.id, u.username, u.level
       FROM friendships f
       JOIN users u ON u.id = CASE
         WHEN f.requester_id = ? THEN f.receiver_id
         ELSE f.requester_id
       END
       WHERE f.status = 'accepted'
         AND (f.requester_id = ? OR f.receiver_id = ?)
       ORDER BY u.username COLLATE NOCASE ASC`
    )
    .all(userId, userId, userId);

  // Bana gelmiş ve onayımı bekleyen istekler (alıcı benim, göndereni göster).
  const incoming = db
    .prepare(
      `SELECT f.id, u.username, u.level
       FROM friendships f
       JOIN users u ON u.id = f.requester_id
       WHERE f.receiver_id = ? AND f.status = 'pending'
       ORDER BY f.id DESC`
    )
    .all(userId);

  // Benim gönderdiğim ve karşı tarafın onayını bekleyen istekler (gönderen benim, alıcıyı göster).
  const outgoing = db
    .prepare(
      `SELECT f.id, u.username, u.level
       FROM friendships f
       JOIN users u ON u.id = f.receiver_id
       WHERE f.requester_id = ? AND f.status = 'pending'
       ORDER BY f.id DESC`
    )
    .all(userId);

  res.json({ friends, incoming, outgoing });
});

// Kullanıcı adıyla arkadaşlık isteği gönderir.
router.post("/api/friends", requireLogin, (req, res) => {
  const rawUsername = req.body?.username;
  if (typeof rawUsername !== "string" || rawUsername.trim() === "") {
    return res.status(400).json({ error: "Username is required" });
  }

  const username = rawUsername.trim();
  const targetUser = db
    .prepare("SELECT id, username, level FROM users WHERE username = ?")
    .get(username);

  if (!targetUser) {
    return res.status(404).json({ error: "User not found" });
  }

  if (targetUser.id === req.user.id) {
    return res.status(400).json({ error: "You cannot send a friend request to yourself" });
  }

  // İki kişi arasında yönü ne olursa olsun sadece tek kayıt olabilir.
  const existing = db
    .prepare(
      `SELECT id, requester_id, receiver_id, status
       FROM friendships
       WHERE (requester_id = ? AND receiver_id = ?)
          OR (requester_id = ? AND receiver_id = ?)`
    )
    .get(req.user.id, targetUser.id, targetUser.id, req.user.id);

  if (existing) {
    if (existing.status === "accepted") {
      return res.status(409).json({ error: "You are already friends with this user" });
    }
    if (existing.requester_id === req.user.id) {
      return res.status(409).json({ error: "Friend request already sent" });
    }
    return res
      .status(409)
      .json({
        error: "This user already sent you a friend request; accept it from incoming requests",
      });
  }

  const result = db
    .prepare("INSERT INTO friendships (requester_id, receiver_id, status) VALUES (?, ?, 'pending')")
    .run(req.user.id, targetUser.id);

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    username: targetUser.username,
    level: targetUser.level,
    status: "pending",
  });
});

// Gelen arkadaşlık isteğini kabul eder (sadece isteği alan kişi yapabilir).
router.patch("/api/friends/:id", requireLogin, (req, res) => {
  const friendshipId = parseId(req.params.id);
  if (!friendshipId) {
    return res.status(400).json({ error: "Invalid friendship ID" });
  }

  const friendship = db
    .prepare("SELECT id, requester_id, receiver_id, status FROM friendships WHERE id = ?")
    .get(friendshipId);

  if (!friendship) {
    return res.status(404).json({ error: "Friend request not found" });
  }

  // Başkasının kaydına veya kendi gönderdiği isteğe onay veremez.
  if (friendship.receiver_id !== req.user.id) {
    return res.status(403).json({ error: "Only the recipient can accept this request" });
  }

  if (friendship.status !== "pending") {
    return res.status(400).json({ error: "This request has already been accepted" });
  }

  db.prepare("UPDATE friendships SET status = 'accepted' WHERE id = ?").run(friendshipId);

  res.json({ id: friendshipId, status: "accepted" });
});

// İsteği reddeder, geri çeker veya mevcut arkadaşlıktan çıkarır.
router.delete("/api/friends/:id", requireLogin, (req, res) => {
  const friendshipId = parseId(req.params.id);
  if (!friendshipId) {
    return res.status(400).json({ error: "Invalid friendship ID" });
  }

  const friendship = db
    .prepare("SELECT id, requester_id, receiver_id FROM friendships WHERE id = ?")
    .get(friendshipId);

  if (!friendship) {
    return res.status(404).json({ error: "Friendship not found" });
  }

  // Sadece bu arkadaşlığın iki tarafından biri silebilir.
  if (friendship.requester_id !== req.user.id && friendship.receiver_id !== req.user.id) {
    return res.status(403).json({ error: "You are not allowed to modify this friendship" });
  }

  db.prepare("DELETE FROM friendships WHERE id = ?").run(friendshipId);

  res.json({ ok: true });
});

// Ben ve kabul edilmiş arkadaşlarımın sıralaması.
// Toplam tik kaydedilmez, completions tablosundan hesaplanır.
router.get("/api/leaderboard", requireLogin, (req, res) => {
  const userId = req.user.id;

  // LEFT JOIN kullanıyoruz ki hiç görevi veya tiki olmayan kullanıcılar da 0 tikle gelsin.
  // COUNT(c.id) sadece eşleşen tik satırlarını sayar (boş satırları saymaz).
  const rows = db
    .prepare(
      `SELECT
         u.id,
         u.username,
         u.level,
         COUNT(c.id) AS total_ticks
       FROM users u
       LEFT JOIN tasks t ON t.user_id = u.id
       LEFT JOIN completions c ON c.task_id = t.id
       WHERE u.id = ?
          OR u.id IN (
            SELECT receiver_id FROM friendships WHERE requester_id = ? AND status = 'accepted'
            UNION
            SELECT requester_id FROM friendships WHERE receiver_id = ? AND status = 'accepted'
          )
       GROUP BY u.id
       ORDER BY u.level DESC, total_ticks DESC, u.username COLLATE NOCASE ASC`
    )
    .all(userId, userId, userId);

  const leaderboard = rows.map((row) => ({
    id: row.id,
    username: row.username,
    level: row.level,
    total_ticks: row.total_ticks,
    is_me: row.id === userId,
  }));

  res.json({ leaderboard });
});

export default router;
