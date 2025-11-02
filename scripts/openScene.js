window.onload = () => {
  const startBtn = document.getElementById("startBtn");
  const IntroTheme = document.getElementById("IntroTheme");
  IntroTheme.volume = 0.4;
  IntroTheme.play().catch(err => console.log('Playback blocked:', err));
  startBtn.addEventListener("click", () => {
    startBtn.disabled = true;
    startBtn.textContent = "INITIALIZING...";
    startBtn.style.opacity = "0.7";



    document.body.style.transition = "opacity 2s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
      window.location.href = "/scenes/scene1.html"

    }, 2500);
  });
};
