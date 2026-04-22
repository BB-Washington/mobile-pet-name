"use strict";

const { Pool } = require("pg");

// Pool is created lazily so the module can be loaded before DATABASE_URL is
// injected by the Railway runtime (e.g. when reference variables resolve after
// process start). DATABASE_URL is still validated before any DB operation runs.
let _pool = null;

function getPool() {
  if (_pool) return _pool;

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is required.");
  }

  _pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:
      process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : false
  });

  _pool.on("error", (err) => {
    console.error("Unexpected Postgres pool error", err);
  });

  return _pool;
}

// Export a Proxy so callers can use the pool object directly (pool.query, etc.)
// without any changes — method calls and property accesses are forwarded to the
// lazily-initialised Pool instance.
const pool = new Proxy(
  {},
  {
    get(_target, prop) {
      return getPool()[prop];
    }
  }
);

module.exports = pool;
