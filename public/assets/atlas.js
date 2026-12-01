const atlas = document.querySelector(".atlas");
const stages = [...atlas.querySelectorAll("[data-screen]")];
const cards = [...atlas.querySelectorAll(".atlas-card")];

function showStage(key) {
  stages.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.screen === key)));
  cards.forEach(card => { card.hidden = card.id !== "screen-" + key; });
}

stages.forEach(button => button.addEventListener("click", () => showStage(button.dataset.screen)));
cards.forEach(card => {
  const buttons = [...card.querySelectorAll("[data-detail]")];
  const readings = [...card.querySelectorAll(".atlas-reading")];
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    buttons.forEach((item, i) => item.setAttribute("aria-pressed", String(i === index)));
    readings.forEach((item, i) => { item.hidden = i !== index; });
  }));
});
showStage("tag");