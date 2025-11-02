document.addEventListener('DOMContentLoaded', () => {
  const continueBtn = document.getElementById('continueBtn');

  // Only proceed if the button actually exists
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      // ✅ Adjust this path if scene5.html is in a subfolder
      window.location.href = '/scenes/scene5.html';
    });
  } else {
    console.error("poster.js: #continueBtn not found.");
  }
});
