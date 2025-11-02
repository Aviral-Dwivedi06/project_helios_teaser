document.addEventListener('DOMContentLoaded', () => {

    // Get all elements
    const intermissionScreen = document.getElementById('intermission-screen');
    const videoContainer = document.getElementById('video-container');
    const videoElement = document.getElementById('my-video');
    const audioPlayer = document.getElementById('eerie-sound');
    const continueButton = document.getElementById('continue-button');

    // Show continue button after delay
    const showButtonDelay = 1000;
    setTimeout(() => {
        if (continueButton) {
            continueButton.style.opacity = '1';
            continueButton.style.pointerEvents = 'auto';
        }
    }, showButtonDelay);

    // When "Continue" is clicked, hide intro text and play video
    if (continueButton) {
        continueButton.addEventListener('click', () => {
            
            // Stop eerie sound
            if (audioPlayer) audioPlayer.volume = 0;

            // Show video
            if (videoContainer) videoContainer.style.display = 'block';

            // Play video and unmute
            if (videoElement) {
                videoElement.muted = false;
                videoElement.play().catch(err => console.error("Video play failed:", err));
            }

            // Fade out intermission screen
            if (intermissionScreen) {
                intermissionScreen.style.opacity = '0';
                setTimeout(() => {
                    intermissionScreen.style.display = 'none';
                }, 1500);
            }
        });
    }

    // When the video finishes → redirect to poster.html
    if (videoElement) {
        videoElement.addEventListener('ended', () => {
            window.location.href = 'poster.html';
        });
    }

});
