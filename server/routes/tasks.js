import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";

// Fırat: bugün, görevler, tikler.
// GET /api/today, POST /api/tasks, PUT /api/tasks/:id,
// POST /api/tasks/:id/complete, DELETE /api/tasks/:id/complete
const router = Router();

export default router;
