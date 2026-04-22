"use strict";

const MAX_BYTES = 100 * 1024; // 100 KB
const MAX_PETS = 12;
const ALLOWED_TYPES = new Set(["dog", "cat", "bunny", "dragon"]);
const REQUIRED_PET_FIELDS = [
  "id",
  "name",
  "type",
  "budget",
  "totalSpent",
  "stats",
  "spending",
  "history",
  "badges"
];

function validateSave(req, res, next) {
  const save = req.body && req.body.save_data;
  if (save === null || save === undefined) {
    return res.status(400).json({ error: "Missing save_data." });
  }

  let serialized;
  try {
    serialized = JSON.stringify(save);
  } catch (_err) {
    return res.status(400).json({ error: "save_data is not serializable." });
  }

  if (Buffer.byteLength(serialized, "utf8") > MAX_BYTES) {
    return res.status(413).json({ error: "Save payload is too large." });
  }

  if (typeof save !== "object" || Array.isArray(save)) {
    return res.status(400).json({ error: "save_data must be an object." });
  }

  if (!Array.isArray(save.pets) || save.pets.length === 0) {
    return res.status(400).json({ error: "save_data.pets must be a non-empty array." });
  }

  if (save.pets.length > MAX_PETS) {
    return res.status(400).json({ error: `Too many pets (max ${MAX_PETS}).` });
  }

  for (const pet of save.pets) {
    if (!pet || typeof pet !== "object") {
      return res.status(400).json({ error: "Invalid pet entry." });
    }
    for (const field of REQUIRED_PET_FIELDS) {
      if (!(field in pet)) {
        return res.status(400).json({ error: `Pet is missing "${field}".` });
      }
    }
    if (!ALLOWED_TYPES.has(pet.type)) {
      return res.status(400).json({ error: "Unknown pet type." });
    }
    if (typeof pet.name !== "string" || pet.name.length === 0 || pet.name.length > 40) {
      return res.status(400).json({ error: "Invalid pet name." });
    }
    if (!Number.isFinite(Number(pet.budget)) || Number(pet.budget) < 0) {
      return res.status(400).json({ error: "Invalid pet budget." });
    }
  }

  next();
}

module.exports = validateSave;
module.exports.MAX_BYTES = MAX_BYTES;
