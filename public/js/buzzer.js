// Realtime Database buzzer logic will go here.
// Planned features:
// - estimate Firebase server time
// - submit buzz attempt
// - select earliest buzz
// - display millisecond gaps

let serverTimeOffset = 0;

export function setServerTimeOffset(offset) {
  serverTimeOffset = Number(offset) || 0;
}

export function getEstimatedServerTime() {
  return Date.now() + serverTimeOffset;
}