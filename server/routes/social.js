import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";

// Fırat: sosyal görevler (2. aşama).
// GET /api/social, POST /api/social/weekly
const router = Router();

export default router;
