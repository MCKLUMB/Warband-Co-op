const worldState = {
  hostId: null,
  worldTimeHours: 0,
  players: {}, // { [playerId]: { id, name, factionId, x, y, status, targetPartyId, troops, updatedAt } }
  activeBattles: {}, // { [battleId]: { id, attackerId, defenderPartyId, startedAt, participants: [] } }
};

function upsertPlayer(playerId, payload) {
  const existing = worldState.players[playerId] || {
    id: playerId,
    name: payload.name || playerId,
    factionId: payload.factionId || 'fac_player_faction',
    status: 'EXPLORING',
    x: 0,
    y: 0,
    targetPartyId: null,
    troops: [],
  };

  worldState.players[playerId] = {
    ...existing,
    ...payload,
    id: playerId,
    updatedAt: Date.now(),
  };

  return worldState.players[playerId];
}

module.exports = {
  worldState,
  upsertPlayer,
};
