const names = ["Steffen", "Emilie"];
let state = { legs: [0, 0], sets: [0, 0] };
let history = [];

const storageKey = "dartkamp";

function save() {
  localStorage.setItem(storageKey, JSON.stringify({ state, history }));
}

function load() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return;

  const data = JSON.parse(saved);
  state = data.state;
  history = data.history;
}

function render() {
  const { legs, sets, message } = state;
  const starter = (sets[0] + sets[1] + legs[0] + legs[1]) % 2;

  names.forEach((name, i) => {
    const card = document.getElementById("player-" + i);
    card.querySelector(".legs").textContent = legs[i];
    card.querySelector(".sets strong").textContent = sets[i];
    card.classList.toggle("starter", i === starter);

    card.querySelectorAll(".bars span").forEach((bar, n) => {
      bar.classList.toggle("won", n < legs[i]);
    });
  });

  document.getElementById("message").textContent = message;
  document.getElementById("message").textContent = message;
  save();
}

function winLeg(player) {
  history.push(structuredClone(state));
  state.legs[player] += 1;

  if (state.legs[player] === 3) {
    state.sets[player] += 1;
    state.legs = [0, 0];
    state.message = names[player] + " won the set!";
  } else {
    state.message = names[player] + " won the leg.";
  }
  render();
}

document.querySelectorAll(".win").forEach((button) => {
  button.addEventListener("click", () => winLeg(Number(button.dataset.player)));
});

document.getElementById("undo").addEventListener("click", () => {
  if (history.length > 0) state = history.pop();
  render();
});

document.getElementById("reset").addEventListener("click", () => {
  state = { legs: [0, 0], sets: [0, 0] };
  history = [];
  render();
});

load();
render();

const savedNames = JSON.parse(localStorage.getItem("dartkamp-navn"));
if (savedNames) names.splice(0, 2, ...savedNames);

document.querySelectorAll(".name").forEach((input) => {
  const i = Number(input.dataset.player);
  input.value = names[i];

  input.addEventListener("input", () => {
    names[i] = input.value.trim() || "Spiller " + (i + 1);
    localStorage.setItem("dartkamp-navn", JSON.stringify(names));
  });
});
