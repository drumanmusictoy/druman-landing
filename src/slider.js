document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.slider-track');
    const slides = Array.from(track.children);
    let currentIndex = 0;
    let slideWidth;

    // Function to update slideWidth and reposition the slider
    function updateSliderDimensions() {
        slideWidth = slides[0].getBoundingClientRect().width;
        goToSlide(currentIndex); // Reposition the slider based on the current index and new width
    }

    // Duplicate the first slide and append it to the end for seamless looping
    const firstSlideClone = slides[0].cloneNode(true);
    track.appendChild(firstSlideClone);

    function goToSlide(index) {
        track.style.transform = 'translateX(-' + slideWidth * index + 'px)';
        currentIndex = index;
    }

    function nextSlide() {
        currentIndex++;
        track.style.transform = 'translateX(-' + slideWidth * currentIndex + 'px)';

        // If we've reached the cloned slide, reset to the beginning without transition
        if (currentIndex === slides.length) {
            setTimeout(() => {
                track.style.transition = 'none'; // Disable transition
                currentIndex = 0;
                track.style.transform = 'translateX(0px)';
                // Re-enable transition after a very short delay
                setTimeout(() => {
                    track.style.transition = 'transform 0.5s ease-in-out';
                }, 50); // Small delay to allow reflow
            }, 500); // This timeout should match the CSS transition duration
        }
    }

    // Initial calculation of slide dimensions
    updateSliderDimensions();

    // Recalculate dimensions on window resize
    window.addEventListener('resize', updateSliderDimensions);

    setInterval(nextSlide, 3000); // Change slide every 3 seconds
});