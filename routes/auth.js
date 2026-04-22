"use strict";

const express = require("express");
const bcrypt = require("bcrypt");
const rateLimit = require("express-rate-limit");
const { loadDb, updateDb } = require("../db");

const router = express.Router();

const USERNAME_RE = /^[A-Za-z0-9_]{3,20}$/;
const BCRYPT_COST = 12;

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts. Try again in 15 minutes." }
});

function validateCredentials(username, password) {
  if (typeof username !== "string" || !USERNAME_RE.test(username)) {
    return "Username must be 3-20 letters, numbers, or underscores.";
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 100) {
    return "Password must be 8-100 characters.";
  }
  return null;
}

router.post("/register", authLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  const err = validateCredentials(username, password);
  if (err) return res.status(400).json({ error: err });

  const lower = username.toLowerCase();
  try {
    const hash = await bcrypt.hash(password, BCRYPT_COST);
    const user = await updateDb(async (db) => {
      if (db.users.some((u) => u.username === lower)) {
        const dup = new Error("DUP");
        dup.code = "DUP";
        throw dup;
      }
      const newUser = {
        id: db.nextUserId,
        username: lower,
        password_hash: hash,
        created_at: new Date().toISOString()
      };
      db.users.push(newUser);
      db.nextUserId += 1;
      return newUser;
    });
    req.session.regenerate((regenErr) => {
      if (regenErr) return res.status(500).json({ error: "Session error." });
      req.session.userId = user.id;
      req.session.username = user.username;
      res.status(201).json({ username: user.username });
    });
  } catch (e) {
    if (e && e.code === "DUP") {
      return res.status(409).json({ error: "Username is already taken." });
    }
    console.error("register error", e);
    return res.status(500).json({ error: "Could not create account." });
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  const err = validateCredentials(username, password);
  if (err) return res.status(400).json({ error: err });

  const lower = username.toLowerCase();
  try {
    const db = await loadDb();
    const user = db.users.find((u) => u.username === lower);
    const hash = user ? user.password_hash : "$2b$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv";
    const ok = await bcrypt.compare(password, hash);
    if (!user || !ok) {
      return res.status(401).json({ error: "Invalid username or password." });
    }
    req.session.regenerate((regenErr) => {
      if (regenErr) return res.status(500).json({ error: "Session error." });
      req.session.userId = user.id;
      req.session.username = user.username;
      res.json({ username: user.username });
    });
  } catch (e) {
    console.error("login error", e);
    return res.status(500).json({ error: "Could not sign in." });
  }
});

router.post("/logout", (req, res) => {
  if (!req.session) return res.json({ ok: true });
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: "Could not sign out." });
    res.clearCookie("connect.sid");
    res.json({ ok: true });
  });
});

router.get("/me", (req, res) => {
  if (req.session && req.session.userId) {
    return res.json({ username: req.session.username });
  }
  res.json({ username: null });
});

module.exports = router;