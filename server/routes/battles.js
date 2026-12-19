const express = require("express");
const { state, saveSnapshot } = require("../state");

const router = express.Router();
const battleModes = new Set(["solo", "coop"]);

router.get("/", (_req, res) => {
  res.json(Object.values(state.battles));
});

router.post("/", (req, res) => {
  const battle = req.body;
  if (!battle || typeof battle !== "object" || Array.isArray(battle)) {
    return res.status(400).json({ error: "A JSON object is required" });
  }
  if (typeof battle.id !== "string" || !battle.id.trim() || !battleModes.has(battle.mode)) {
    return res.status(400).json({ error: "id and mode (solo or coop) are required" });
  }
  const id = battle.id.trim();
  if (state.battles[id]) {
    return res.status(409).json({ error: "Battle already exists" });
  }

  const record = {
    ...battle,
    id,
    participants: Array.isArray(battle.participants) ? battle.participants : [],
    status: "IN_PROGRESS",
    createdAt: new Date().toISOString(),
  };
  state.battles[record.id] = record;
  saveSnapshot();
  return res.status(201).json(record);
});

router.patch("/:id/result", (req, res) => {
  const battle = state.battles[req.params.id];
  if (!battle) return res.status(404).json({ error: "Battle not found" });
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body) || req.body.result === undefined) {
    return res.status(400).json({ error: "A result field is required" });
  }

  battle.result = req.body.result;
  battle.status = "COMPLETED";
  battle.completedAt = new Date().toISOString();
  saveSnapshot();
  return res.json(battle);
});

module.exports = router;
