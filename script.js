document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('myVideo');
    const playButton = document.getElementById('playButton');

    if (!video) { console.error('Video element not found: #myVideo'); return; }
    if (!playButton) { console.error('Play button not found: #playButton'); return; }

    // Helper to show/hide overlay
    const updateOverlay = () => {
        if (video.paused || video.ended) playButton.classList.remove('hidden');
        else playButton.classList.add('hidden');
    };

    function attemptPlay() {
        const p = video.play();
        if (p !== undefined) {
            p.then(() => {
                updateOverlay();
            }).catch(err => {
                console.warn('play() rejected — trying to mute then play. Reason:', err);

                video.muted = true;
                video.play().then(updateOverlay).catch(e => {
                    console.error('Retry after mute failed:', e);
                });
            });
        } else {
            updateOverlay();
        }
    }

    // Click overlay to toggle play/pause
    playButton.addEventListener('click', () => {
        if (video.paused || video.ended) attemptPlay();
        else { video.pause(); updateOverlay(); }
    });

    // Also toggle when user clicks on the video itself
    video.addEventListener('click', () => {
        if (video.paused) attemptPlay();
        else { video.pause(); updateOverlay(); }
    });

    // Update overlay on native events
    video.addEventListener('play', updateOverlay);
    video.addEventListener('pause', updateOverlay);
    video.addEventListener('ended', () => {
        updateOverlay();
        video.currentTime = 0;
    });

    // Accessibility: allow Enter / Space to toggle when playButton focused
    playButton.tabIndex = 0;
    playButton.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            playButton.click();
        }
    });

    // initial overlay state
    updateOverlay();
});


document.addEventListener("DOMContentLoaded", () => {
    const testimonials = document.querySelectorAll(".testimonial");
    const dots = document.querySelectorAll(".testimonial-dots .dot");

    let currentIndex = 0;
    let interval;

    function showTestimonial(index) {
        testimonials.forEach((t, i) => {
            t.classList.toggle("active", i === index);
            dots[i].classList.toggle("active", i === index);
        });
        currentIndex = index;
    }

    function nextTestimonial() {
        let newIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(newIndex);
    }

    // Auto slide every 5s
    function startAutoSlide() {
        interval = setInterval(nextTestimonial, 5000);
    }

    function stopAutoSlide() {
        clearInterval(interval);
    }

    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            stopAutoSlide();
            showTestimonial(parseInt(dot.dataset.index));
            startAutoSlide();
        });
    });

    // Start
    showTestimonial(0);
    startAutoSlide();
});


// Contact Form Modal
const contactForm = document.getElementById("contactForm");
const modal = document.getElementById("successModal");
const closeBtn = document.querySelector(".close-btn");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Show modal
    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // disable scrolling
});

// Close modal on click
closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
});

window.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});
