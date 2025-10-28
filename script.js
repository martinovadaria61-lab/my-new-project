  const stickers = ["🍎","🍋","🍐","🍒","🍑","🍉"];
const slots = document.querySelectorAll(".slot");
const generateButton = document.getElementById("generate");
const triesLabel = document.getElementById("tries");
const result = document.getElementById("result");
const userName = prompt("Введіть ваше ім’я:") || "Гравець";
document.getElementById("userName").textContent = `Гравець: ${userName}`;
let tries = 1;

function generateRandomStickers() {
  for (let i = 0; i < slots.length; i++) {
    const randomIndex = Math.floor(Math.random() * stickers.length);
    slots[i].textContent = stickers[randomIndex];
  }
}

function checkWin() {
  for (let row = 0; row < 3; row++) {
    const a = slots[row * 3].textContent;
    const b = slots[row * 3 + 1].textContent;
    const c = slots[row * 3 + 2].textContent;
    if (a === b && b === c) {
      return true;
    }
  }
  return false;
}

generateButton.addEventListener("click", () => {
  generateRandomStickers();
  if (checkWin()) {
    result.textContent = `Вітаємо, ${userName}! Ви виграли!`;
    generateButton.disabled = true;
    return;
  }
  tries++;
  if (tries > 3) {
    result.textContent = ` ${userName}, спроби закінчились. Ви не виграли.`;
    generateButton.disabled = true;
  } else {
    triesLabel.textContent = `Спроба ${tries} з 3`;
  }
});
