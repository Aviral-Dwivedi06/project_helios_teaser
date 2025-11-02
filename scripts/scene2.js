const nodes = document.querySelectorAll(".node");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const Scene2 = document.getElementById("Scene2");

window.onload = () => {
  Scene2.volume = 0.4;
  Scene2.play().catch(() => {});
};

let playerSequence = [];
const correctSequence = ["C", "A", "D", "B"];
let inputLocked = false; // prevents clicks during incorrect audio

nodes.forEach(node => {
  node.addEventListener("click", () => {
    if (inputLocked) return; // block clicks while locked

    const audio = new Audio("../assets/sounds/click.mp3");
    audio.play();

    playerSequence.push(node.dataset.node);
    node.classList.add("selected");

    if (playerSequence.length === 4) {
      if (arraysEqual(playerSequence, correctSequence)) {
        result.textContent = "Power rerouted successfully. Exit door unlocked.";
        result.style.color = "#00ff00";
        const unlockAudio = new Audio("../assets/sounds/successJ.mp3");
        Scene2.pause();
        unlockAudio.play();
        nextBtn.style.display = "inline-block";
      } else {
        inputLocked = true; // block interaction
        result.textContent = "System overload detected. Resetting grid...";
        result.style.color = "#ff005e";

        const incorrectAudio = new Audio("../assets/sounds/Incorrect.mp3");
        incorrectAudio.play();

        incorrectAudio.onended = () => {
          // Reset after audio ends
          playerSequence = [];
          nodes.forEach(n => n.classList.remove("selected"));
          result.textContent = "";
          inputLocked = false; // re-enable interaction
        };
      }
    }
  });
});

function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

nextBtn.addEventListener("click", () => {
  window.location.href = "scene3.html";
});
