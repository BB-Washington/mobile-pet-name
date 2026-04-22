"use strict";

require("dotenv").config();

const path = require("path");
const express = require("express");
const helmet = require("helmet");
const session = require("express-session");
const PgSession = require("connect-pg-simple")(session);

const pool = require("./db/pool");
const initDb = require("./db/init");
const authRouter = require("./routes/auth");
const savesRouter = require("./routes/saves");

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

if (!process.env.SESSION_SECRET) {
  console.warn("WARNING: SESSION_SECRET is not set. Using an insecure default for local dev only.");
}

app.set("trust proxy", 1);

app.use(
  helmet({
    // Game is self-contained; tighten defaults but allow inline event handlers present in existing HTML.
    contentSecurityPolicy: false
  })
);

app.use(express.json({ limit: "128kb" }));

app.use(
  session({
    store: new PgSession({
      pool,
      tableName: "session",
      createTableIfMissing: true
    }),
    secret: process.env.SESSION_SECRET || "dev-insecure-secret-change-me",
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PROD,
      maxAge: 1000 * 60 * 60 * 24 * 30 // 30 days
    }
  })
);

app.use("/api/auth", authRouter);
app.use("/api/save", savesRouter);

app.use(express.static(path.join(__dirname, "public")));

app.use((err, _req, res, _next) => {
  console.error("Unhandled error", err);
  if (res.headersSent) return;
  res.status(500).json({ error: "Unexpected server error." });
});

async function start() {
  try {
    await initDb();
  } catch (e) {
    console.error("Failed to initialize database:", e);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Mobile Pet server listening on :${PORT}`);
  });
}

start();
