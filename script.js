// Corrected file paths (removed leading "/")
const imageSources = [
    'assets/images/bg/Story-1.JPG',
    'assets/images/bg/Story-2.JPG',
    'assets/images/bg/Story-3.JPG',
    'assets/images/bg/Story-4.png',
    'assets/images/bg/Story-5.JPG',
    'assets/images/bg/Story-6.JPG'
];

let currentImageIndex = 0;

// Get elements
const imageElement = document.getElementById('gallery-image');
const nextButton = document.getElementById('next-button');
const introTheme = document.getElementById('IntroTheme');
const startSlide = document.getElementById('start-slide');
const startButton = document.getElementById('start-button');
const storyContainer = document.querySelector('.container');
// All orientation-related variables are GONE

// All orientation-checking functions are GONE

document.addEventListener('DOMContentLoaded', () => {
    
    // Start Button Logic
    if (startButton && startSlide) {
        startButton.addEventListener('click', () => {
            startSlide.style.opacity = '0';
            if (storyContainer) storyContainer.style.display = 'block';
            if (nextButton) nextButton.style.display = 'block';
            
            // Play audio when user clicks
            if (introTheme) introTheme.play().catch(e => console.log("Audio play blocked"));
            
            setTimeout(() => {
                startSlide.style.display = 'none';
            }, 500);
        });
    }

    // Next Button Logic
    if (imageElement && nextButton) {
        nextButton.addEventListener('click', () => {
            currentImageIndex++;

            if (currentImageIndex >= imageSources.length) {
                // When images end, redirect to the next scene
                window.location.href = 'scenes/openScene.html';
            } else {
                imageElement.src = imageSources[currentImageIndex];
            }
        });
    }
});

// All orientation event listeners are GONE