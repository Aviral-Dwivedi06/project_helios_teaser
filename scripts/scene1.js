const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");
const codeInput = document.getElementById("codeInput");
const noteDisplay = document.getElementById("noteDisplay");
const Scene1 = document.getElementById("Scene1");


// Notes
const notes = {
  note1: "In the spectrum of chaos, red burns brightest — but it’s the third wavelength that stabilizes.",
  note2: "The fifth experiment failed because we lost containment near Sector alpha.",
  note3: "The blanket of world and time is woven from threads you cannot see — three for space, one for the time. How many threads make the loom complete?"
};

// Play background sounds
window.onload = () => {
  Scene1.volume = 0.4;
  Scene1.play().catch(() => {});
};

// Note click reveal
document.querySelectorAll(".note").forEach(btn => {
  btn.addEventListener("click", () => {
    const noteKey = btn.dataset.note;
    noteDisplay.textContent = notes[noteKey];
    noteDisplay.classList.add("note-flash");
    setTimeout(() => noteDisplay.classList.remove("note-flash"), 1000);
  });
});

// Helper: disable inputs
function setInputsDisabled(disabled) {
  submitBtn.disabled = disabled;
  codeInput.disabled = disabled;
  document.querySelectorAll(".note").forEach(b => b.disabled = disabled);
  if (disabled) {
    submitBtn.classList.add("disabled");
  } else {
    submitBtn.classList.remove("disabled");
  }
}

// Code submission
submitBtn.addEventListener("click", () => {
  const code = codeInput.value.trim();

  if (code === "354") {
    result.textContent = "ACCESS GRANTED — POWER RESTORED";
    result.style.color = "#00ff00";
    result.style.textShadow = "0 0 25px #00ff00";
    const successSound = new Audio("../assets/sounds/successJ.mp3");
    // Prevent further input briefly during success sound
    setInputsDisabled(true);
    Scene1.pause();
    successSound.play().catch(() => {});
    successSound.addEventListener("ended", () => {
      
      window.location.href = "scene2.html";
    });
    // Fallback timer if ended event doesn't fire
    setTimeout(() => {
      if (!document.hidden) {
        ambient.pause();
        alarm.pause();
        window.location.href = "scene2.html";
      }
    }, 4000);
    return;
  }

  // Incorrect path: disable resubmit until audio finishes
  result.textContent = "INCORRECT CODE — SYSTEM LOCKDOWN INITIATED";
  result.style.color = "#ff005e";
  result.style.textShadow = "0 0 25px #ff005e";
  const errorSound = new Audio("../assets/sounds/Incorrect.mp3");

  // Disable inputs immediately
  setInputsDisabled(true);

  // Play and re-enable after audio ends or on error
  errorSound.play().catch(() => {
    // If playback blocked or fails, re-enable after short delay
    setTimeout(() => setInputsDisabled(false), 1500);
  });

  errorSound.addEventListener("ended", () => {
    setInputsDisabled(false);
    // brief visual reset
    setTimeout(() => {
      result.textContent = "";
      codeInput.value = "";
      codeInput.focus();
    }, 300);
  });

  // Safety fallback in case 'ended' doesn't fire
  setTimeout(() => {
    if (submitBtn.disabled) {
      setInputsDisabled(false);
      result.textContent = "";
      codeInput.value = "";
      codeInput.focus();
    }
  }, 5000);
});
