import db from "./db.js";

// Giriş gerektiren her route'un önüne konur:
//   router.get("/api/today", requireLogin, (req, res) => { ... req.user ... })
// Oturum geçerliyse kullanıcıyı req.user'a koyar, değilse 401 döner.
export function requireLogin(req, res, next) {
  // Girişte token "token" adlı cookie'ye yazılır.
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "Bu sayfa için giriş yapmalısın" });
  }

  // expires_at ISO biçiminde (toISOString) saklanır, bu yüzden metin olarak karşılaştırılabilir.
  // Süre gerçek saate göre kontrol edilir, demo modundaki tarihe göre değil.
  const now = new Date().toISOString();
  const session = db
    .prepare("SELECT user_id FROM sessions WHERE token = ? AND expires_at > ?")
    .get(token, now);
  if (!session) {
    return res.status(401).json({ error: "Oturumun sona erdi, tekrar giriş yap" });
  }

  // password_hash bilerek seçilmiyor, hiçbir cevaba karışmasın.
  req.user = db
    .prepare(
      "SELECT id, username, level, period_start, period_result, tutorial_done, created_at FROM users WHERE id = ?"
    )
    .get(session.user_id);

  next();
}
