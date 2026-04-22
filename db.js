"use strict";

const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");

const DB_PATH = process.env.DB_PATH || path.join(__dirname, "data", "db.json");
const DATA_DIR = path.dirname(DB_PATH);

const EMPTY_DB = {
  nextUserId: 1,
  users: [],
  saves: {}
};

let writeQueue = Promise.resolve();

function ensureDirSync() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function ensureFileSync() {
  ensureDirSync();
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(EMPTY_DB, null, 2), "utf8");
  }
}

async function loadDb() {
  ensureFileSync();
  const raw = await fsp.readFile(DB_PATH, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return {
      nextUserId: parsed.nextUserId || 1,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      saves: parsed.saves && typeof parsed.saves === "object" ? parsed.saves : {}
    };
  } catch (_err) {
    return { ...EMPTY_DB };
  }
}

async function saveDbNow(db) {
  ensureDirSync();
  const tmp = DB_PATH + ".tmp";
  await fsp.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fsp.rename(tmp, DB_PATH);
}

function updateDb(mutator) {
  const next = writeQueue.then(async () => {
    const db = await loadDb();
    const result = await mutator(db);
    await saveDbNow(db);
    return result;
  });
  writeQueue = next.catch(() => {});
  return next;
}

function getDbPath() {
  return DB_PATH;
}

module.exports = {
  loadDb,
  updateDb,
  getDbPath
};
