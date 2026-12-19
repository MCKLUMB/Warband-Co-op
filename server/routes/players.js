const express = require("express");
const { state, saveSnapshot } = require("../state");

const router = express.Router();
const playerStatuses = new Set(["EXPLORING", "IN_BATTLE"]);

router.get("/", (_req, res) => {
  res.json(Object.values(state.players));
});

router.put("/:id", (req, res) => {
  const id = req.params.id.trim();
  const body = req.body;
  if (!id || !body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "A player ID and JSON object are required" });
  }
  if (!playerStatuses.has(body.status)) {
    return res.status(400).json({ error: "status must be EXPLORING or IN_BATTLE" });
  }

  const player = {
    ...state.players[id],
    ...body,
    id,
    updatedAt: new Date().toISOString(),
  };
  state.players[id] = player;
  saveSnapshot();
  return res.json(player);
});

module.exports = router;
