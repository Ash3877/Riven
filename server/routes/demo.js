import { Router } from "express";
import { requireLogin } from "../auth.js";
import { advanceDay } from "../dates.js";

// Fırat: sadece demo modunda bağlanır (bkz. index.js).
// POST /api/demo/next-day
const router = Router();

router.post("/api/demo/next-day", requireLogin, (req, res) => {
  const today = advanceDay();
  res.json({ today });
});

export default router;
