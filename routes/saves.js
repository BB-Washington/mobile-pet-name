"use strict";

const express = require("express");
const { loadDb, updateDb } = require("../db");
const requireAuth = require("../middleware/requireAuth");
const validateSave = require("../middleware/validateSave");

const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const db = await loadDb();
    const entry = db.saves[String(req.session.userId)];
    if (!entry) {
      return res.json({ save_data: null, updated_at: null });
    }
    res.json(entry);
  } catch (e) {
    console.error("get save error", e);
    res.status(500).json({ error: "Could not load save." });
  }
});

router.put("/", requireAuth, validateSave, async (req, res) => {
  try {
    const updatedAt = new Date().toISOString();
    await updateDb(async (db) => {
      db.saves[String(req.session.userId)] = {
        save_data: req.body.save_data,
        updated_at: updatedAt
      };
    });
    res.json({ ok: true, updated_at: updatedAt });
  } catch (e) {
    console.error("put save error", e);
    res.status(500).json({ error: "Could not save." });
  }
});

router.delete("/", requireAuth, async (req, res) => {
  try {
    await updateDb(async (db) => {
      delete db.saves[String(req.session.userId)];
    });
    res.json({ ok: true });
  } catch (e) {
    console.error("delete save error", e);
    res.status(500).json({ error: "Could not clear cloud save." });
  }
});

module.exports = router;