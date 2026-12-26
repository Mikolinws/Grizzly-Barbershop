const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

// MOBILE MENU

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navigation.classList.toggle('open');

    const isOpen = navigation.classList.contains('open');

    menuToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.navigation a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navigation.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// CURRENT YEAR

document.getElementById('year').textContent =
    new Date().getFullYear();


// REVIEWS CAROUSEL

const track = document.getElementById('reviewsTrack');
const slides = document.querySelectorAll('.review-card');
const dotsContainer = document.getElementById('reviewDots');

const prevButton = document.getElementById('prevReview');
const nextButton = document.getElementById('nextReview');

let currentReview = 0;

slides.forEach((slide, index) => {
    const dot = document.createElement('button');

    dot.className = 'review-dot';
    dot.setAttribute('aria-label', `Отзыв ${index + 1}`);

    dot.addEventListener('click', () => {
        currentReview = index;
        updateReviews();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.review-dot');

function updateReviews() {
    track.style.transform =
        `translateX(-${currentReview * 100}%)`;

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            'active',
            index === currentReview
        );
    });
}

nextButton.addEventListener('click', () => {
    currentReview = (currentReview + 1) % slides.length;
    updateReviews();
});

prevButton.addEventListener('click', () => {
    currentReview =
        (currentReview - 1 + slides.length) % slides.length;

    updateReviews();
});


// MOBILE SWIPE

let touchStartX = 0;
let touchEndX = 0;

const reviewsWindow = document.querySelector('.reviews-window');

reviewsWindow.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

reviewsWindow.addEventListener('touchend', event => {
    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 45) return;

    if (difference > 0) {
        currentReview = (currentReview + 1) % slides.length;
    } else {
        currentReview =
            (currentReview - 1 + slides.length) % slides.length;
    }

    updateReviews();
}, { passive: true });

updateReviews();
