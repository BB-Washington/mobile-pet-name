"use strict";

const express = require("express");
const pool = require("../db/pool");
const requireAuth = require("../middleware/requireAuth");
const validateSave = require("../middleware/validateSave");

const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT save_data, updated_at FROM saves WHERE user_id = $1",
      [req.session.userId]
    );
    if (rows.length === 0) {
      return res.json({ save_data: null, updated_at: null });
    }
    res.json(rows[0]);
  } catch (e) {
    console.error("get save error", e);
    res.status(500).json({ error: "Could not load save." });
  }
});

router.put("/", requireAuth, validateSave, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `INSERT INTO saves (user_id, save_data, updated_at)
       VALUES ($1, $2, now())
       ON CONFLICT (user_id) DO UPDATE
       SET save_data = EXCLUDED.save_data, updated_at = now()
       RETURNING updated_at`,
      [req.session.userId, req.body.save_data]
    );
    res.json({ ok: true, updated_at: rows[0].updated_at });
  } catch (e) {
    console.error("put save error", e);
    res.status(500).json({ error: "Could not save." });
  }
});

router.delete("/", requireAuth, async (req, res) => {
  try {
    await pool.query("DELETE FROM saves WHERE user_id = $1", [req.session.userId]);
    res.json({ ok: true });
  } catch (e) {
    console.error("delete save error", e);
    res.status(500).json({ error: "Could not clear cloud save." });
  }
});

module.exports = router;
