import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";

// Arda: arkadaşlar ve leaderboard.
// GET /api/friends, POST /api/friends, PATCH /api/friends/:id,
// DELETE /api/friends/:id, GET /api/leaderboard
const router = Router();

export default router;
