// Match summary logic will go here.
// This will create a permanent match record after the game ends.

export function createBasicMatchSummary({ gridName, players }) {
  const sortedPlayers = [...players].sort((a, b) => b.finalScore - a.finalScore);

  return {
    gridName,
    winnerName: sortedPlayers[0]?.displayName || null,
    players: sortedPlayers.map((player, index) => ({
      ...player,
      placement: index + 1,
      result: index === 0 ? "win" : "loss"
    }))
  };
}