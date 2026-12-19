const express = require('express');
const { worldState, upsertPlayer } = require('../state');

const router = express.Router();

// Jogador entrou em batalha (solo no PC dele ou preparando co-op)
router.post('/start', (req, res) => {
  const { battleId, playerId, enemyPartyId } = req.body;

  if (!battleId || !playerId || !enemyPartyId) {
    return res.status(400).json({ error: 'battleId, playerId e enemyPartyId são obrigatórios' });
  }

  worldState.activeBattles[battleId] = {
    id: battleId,
    attackerId: playerId,
    defenderPartyId: enemyPartyId,
    participants: [playerId],
    startedAt: Date.now(),
  };

  upsertPlayer(playerId, {
    status: 'IN_BATTLE',
    targetPartyId: enemyPartyId,
  });

  res.json({ ok: true, battle: worldState.activeBattles[battleId] });
});

// Jogador finalizou a batalha e devolveu o resultado para o mapa
router.post('/end', (req, res) => {
  const { battleId, playerId, winner, casualties, remainingTroops } = req.body;

  if (!battleId || !playerId) {
    return res.status(400).json({ error: 'battleId e playerId são obrigatórios' });
  }

  const battle = worldState.activeBattles[battleId];
  delete worldState.activeBattles[battleId];

  upsertPlayer(playerId, {
    status: 'EXPLORING',
    targetPartyId: null,
    ...(remainingTroops ? { troops: remainingTroops } : {}),
  });

  res.json({
    ok: true,
    finishedBattle: battle || null,
    result: { winner: winner || null, casualties: casualties || [] },
  });
});

module.exports = router;
