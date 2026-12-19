import { Router } from "express";
import db from "../db.js";
import { requireLogin } from "../auth.js";

// Alper: kayıt, giriş, çıkış, profil.
// POST /api/register, POST /api/login, POST /api/logout, GET /api/me, PATCH /api/me
const router = Router();

export default router;
