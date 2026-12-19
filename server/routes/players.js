const express = require('express');
const { worldState, upsertPlayer } = require('../state');

const router = express.Router();

// Atualiza posição, status (EXPLORING / IN_BATTLE) e tropas de um jogador
router.post('/sync', (req, res) => {
  const { playerId, name, x, y, status, factionId, troops, isHost, worldTimeHours } = req.body;

  if (!playerId) {
    return res.status(400).json({ error: 'playerId é obrigatório' });
  }

  if (isHost) {
    worldState.hostId = playerId;
    if (typeof worldTimeHours === 'number') {
      worldState.worldTimeHours = worldTimeHours;
    }
  }

  const updated = upsertPlayer(playerId, {
    name,
    x,
    y,
    status: status || 'EXPLORING',
    factionId,
    troops,
  });

  // Retorna o snapshot do mundo para o WSE2 atualizar as outras parties
  res.json({
    ok: true,
    worldTimeHours: worldState.worldTimeHours,
    self: updated,
    otherPlayers: Object.values(worldState.players).filter((p) => p.id !== playerId),
    activeBattles: Object.values(worldState.activeBattles),
  });
});

// Consulta rápida do estado de todos os jogadores
router.get('/', (req, res) => {
  res.json({
    hostId: worldState.hostId,
    worldTimeHours: worldState.worldTimeHours,
    players: Object.values(worldState.players),
  });
});

module.exports = router;
