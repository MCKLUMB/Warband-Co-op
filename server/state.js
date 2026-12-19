const fs = require("node:fs");
const path = require("node:path");

const snapshotPath = path.join(__dirname, "..", "data", "world_save.json");
const state = { players: {}, battles: {} };

function loadSnapshot() {
  try {
    const snapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
    if (!snapshot || typeof snapshot !== "object" || !snapshot.players || !snapshot.battles) {
      throw new Error("Invalid world snapshot format");
    }
    state.players = snapshot.players;
    state.battles = snapshot.battles;
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
}

function saveSnapshot() {
  fs.mkdirSync(path.dirname(snapshotPath), { recursive: true });
  fs.writeFileSync(snapshotPath, `${JSON.stringify(state, null, 2)}\n`);
}

module.exports = { state, loadSnapshot, saveSnapshot };
