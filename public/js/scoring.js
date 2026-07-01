export function addPoints(score, amount) {
  return Number(score || 0) + Number(amount || 0);
}

export function subtractPoints(score, amount) {
  return Number(score || 0) - Number(amount || 0);
}

export function getPlacementPlayers(players) {
  return [...players].sort((a, b) => b.finalScore - a.finalScore);
}