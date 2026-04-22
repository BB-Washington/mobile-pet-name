"use strict";

const express = require("express");
const rateLimit = require("express-rate-limit");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 1000;

const SYSTEM_PROMPT =
  "You are the in-game help assistant for Mobile Pet, a virtual pet web game. " +
  "Players raise pets (dogs, cats, bunnies, dragons), manage coins, feed and play with them, " +
  "and can sign in to sync saves to the cloud. Answer briefly (1-3 sentences usually), " +
  "stay on topic about the game, pet care concepts, or basic site help. " +
  "If asked about things unrelated to the game, politely redirect.";

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "You're chatting too fast. Try again in a few minutes." }
});

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-MAX_MESSAGES)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_CHARS)
    }));
}

router.post("/", requireAuth, chatLimiter, async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "Chat is not configured on the server." });
  }

  const { message, history } = req.body || {};
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required." });
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    return res.status(400).json({ error: `Message too long (max ${MAX_MESSAGE_CHARS} chars).` });
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...sanitizeHistory(history),
    { role: "user", content: message.trim() }
  ];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: 300,
        temperature: 0.7
      }),
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      console.error("OpenAI error", resp.status, text.slice(0, 300));
      return res.status(502).json({ error: "Chat service error. Try again later." });
    }

    const data = await resp.json();
    const reply =
      data &&
      data.choices &&
      data.choices[0] &&
      data.choices[0].message &&
      data.choices[0].message.content;

    if (!reply) {
      return res.status(502).json({ error: "Empty response from chat service." });
    }
    res.json({ reply: reply.trim() });
  } catch (err) {
    if (err && err.name === "AbortError") {
      return res.status(504).json({ error: "Chat timed out." });
    }
    console.error("chat route error", err);
    res.status(500).json({ error: "Chat failed." });
  }
});

module.exports = router;
