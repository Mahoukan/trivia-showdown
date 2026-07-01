export function renderHome() {
  return `
    <section class="screen">
      <div class="card">
        <span class="badge">New rebuild starter</span>
        <h2>Welcome to Trivia Showdown</h2>
        <p class="muted">
          A lightweight multiplayer trivia game with Warm Up, Power Round,
          Risk Tiles, and Face-a-Face.
        </p>

        <div class="actions">
          <button class="button button-primary" disabled>Host Game</button>
          <button class="button" disabled>Join Game</button>
          <button class="button" disabled>My Stats</button>
        </div>

        <p class="muted">
          Firebase login, rooms, buzzer, and match history will be added next.
        </p>
      </div>

      <div class="card">
        <h3>Sample Grid Preview</h3>
        <div class="trivia-grid">
          <button class="tile">200</button>
          <button class="tile">400</button>
          <button class="tile">600</button>
          <button class="tile">800</button>
          <button class="tile">1000</button>
        </div>
      </div>
    </section>
  `;
}