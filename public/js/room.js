// Room logic will go here.
// Planned features:
// - create room
// - join room
// - listen for Firestore room changes
// - reconnect to saved room state

export function createRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";

  for (let i = 0; i < 4; i += 1) {
    code += letters[Math.floor(Math.random() * letters.length)];
  }

  return code;
}