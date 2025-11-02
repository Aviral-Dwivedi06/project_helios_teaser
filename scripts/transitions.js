window.onload = () => {
  const ambient = document.getElementById("ambient");
  ambient.volume = 0.3;
  ambient.play().catch(() => { /* autoplay blocked, will play after interaction */ });

  const restartBtn = document.getElementById("restartBtn");

  restartBtn.addEventListener("click", () => {
    // Play click sound
    const clickSound = new Audio("../assets/sounds/click.mp3");
    clickSound.play().catch(() => {});

    // Add fade-out class
    document.body.classList.add("fade-out");

    // Redirect to index.html after fade
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1200);
  });
};

