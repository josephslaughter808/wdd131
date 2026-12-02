const games = [
  { date: "2026-12-05", time: "19:00", rink: "Rink 1", home: "Bison", away: "Wolves" },
  { date: "2026-12-05", time: "20:30", rink: "Rink 2", home: "Bears", away: "Falcons" },
  { date: "2026-12-12", time: "19:00", rink: "Rink 2", home: "Bears", away: "Bison" },
  { date: "2026-12-12", time: "20:30", rink: "Rink 1", home: "Wolves", away: "Falcons" },
  { date: "2026-12-19", time: "19:00", rink: "Rink 1", home: "Falcons", away: "Bison" },
  { date: "2026-12-19", time: "20:30", rink: "Rink 2", home: "Wolves", away: "Bears" }
];
const teams = ["Bison", "Wolves", "Bears", "Falcons", "Otters"];
const selector = document.querySelector("#team");
const results = document.querySelector("#games");
const status = document.querySelector("#game-count");
const storageKey = "pucklytics-team";

function filterGames(team) {
  return games.filter(game => game.home === team || game.away === team);
}

function renderGames(team) {
  const matches = filterGames(team);
  status.textContent = `${matches.length} upcoming game(s) for ${team}.`;
  if (matches.length === 0) {
    results.innerHTML = `<p class="panel">No upcoming games for ${team}. Check back later.</p>`;
    return;
  }
  results.innerHTML = matches.map(game => {
    const date = new Date(`${game.date}T${game.time}:00`);
    const day = date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    return `<article class="game">
      <time datetime="${game.date}T${game.time}">${day} · ${time}</time>
      <h3>${game.away} at ${game.home}</h3>
      <p>${game.rink}</p>
    </article>`;
  }).join("");
}

selector.innerHTML = teams.map(team => `<option value="${team}">${team}</option>`).join("");
let selected = teams.includes("Bison") ? "Bison" : teams[0];
try {
  const saved = localStorage.getItem(storageKey);
  if (teams.includes(saved)) selected = saved;
} catch (error) {
  // The schedule still works when browser storage is unavailable.
}
selector.value = selected;
renderGames(selected);
selector.addEventListener("change", () => {
  renderGames(selector.value);
  try {
    localStorage.setItem(storageKey, selector.value);
  } catch (error) {
    // Storage is optional; filtering still works.
  }
});
