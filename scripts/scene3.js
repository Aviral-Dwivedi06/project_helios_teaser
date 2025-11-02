const symbols = document.querySelectorAll(".symbol");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const clue = document.getElementById("clue");
const Scene3 = document.getElementById("Scene3");
const Incorrect = document.getElementById("incorrect");

let selected = [];
let inputLocked = false;

window.onload = () => {
  Scene3.volume = 0.4;
  Scene3.play();

  clue.style.opacity = 0;
  clue.style.transition = "opacity 2s ease-in";
  setTimeout(() => (clue.style.opacity = 1), 500);
};

symbols.forEach(sym => {
  sym.addEventListener("click", () => {
    if (inputLocked) return;

    const key = sym.dataset.symbol;
    if (selected.includes(key)) return;

    const correctPair = ["P", "E"];

    if (correctPair.includes(key)) {
      selected.push(key);
      sym.classList.add("selected-correct");
    } else {
      inputLocked = true;
      symbols.forEach(s => (s.disabled = true));

      sym.classList.add("wrong");
      result.textContent = "Incorrect. Try again.";
      result.style.color = "#ff005e";

      Incorrect.currentTime = 0;
      Incorrect.volume = 0.5;
      Incorrect.play();

      Incorrect.onended = () => {
        sym.classList.remove("wrong");
        result.textContent = "";
        inputLocked = false;
        symbols.forEach(s => (s.disabled = false));
      };
    }

    if (selected.length === correctPair.length) {
      result.textContent = "Correct! Keycard unlocked.";
      result.style.color = "#00ff00";
      nextBtn.style.display = "inline-block";

      const success = new Audio("../assets/sounds/successJ.mp3");
      success.play();
    }
  });
});

nextBtn.addEventListener("click", () => {
  window.location.href = "scene4.html";
});
