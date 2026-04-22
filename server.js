"use strict";

require("dotenv").config();

const path = require("path");
const fs = require("fs");
const express = require("express");
const helmet = require("helmet");
const session = require("express-session");
const FileStore = require("session-file-store")(session);

const authRouter = require("./routes/auth");
const savesRouter = require("./routes/saves");
const chatRouter = require("./routes/chat");
const { getDbPath } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

if (!process.env.SESSION_SECRET) {
  console.warn("WARNING: SESSION_SECRET is not set. Using an insecure default for local dev only.");
}

const sessionsDir = path.join(path.dirname(getDbPath()), "sessions");
if (!fs.existsSync(sessionsDir)) {
  fs.mkdirSync(sessionsDir, { recursive: true });
}

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "128kb" }));

app.use(
  session({
    store: new FileStore({
      path: sessionsDir,
      ttl: 60 * 60 * 24 * 30,
      retries: 2,
      logFn: () => {}
    }),
    secret: process.env.SESSION_SECRET || "dev-insecure-secret-change-me",
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PROD,
      maxAge: 1000 * 60 * 60 * 24 * 30
    }
  })
);

app.use("/api/auth", authRouter);
app.use("/api/save", savesRouter);
app.use("/api/chat", chatRouter);
app.use(express.static(path.join(__dirname, "public")));

app.use((err, _req, res, _next) => {
  console.error("Unhandled error", err);
  if (res.headersSent) return;
  res.status(500).json({ error: "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`Mobile Pet server listening on :${PORT}`);
  console.log(`Data file: ${getDbPath()}`);
});