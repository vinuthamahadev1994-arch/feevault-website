// FeeVault – Bootstrap Carousel Initialization & Handlers
document.addEventListener('DOMContentLoaded', function () {
  // Hero Carousel
  var heroEl = document.getElementById('heroCarousel');
  if (heroEl) {
    new bootstrap.Carousel(heroEl, {
      interval: 5500,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
      wrap: true
    });
  }

  // Parent & School Testimonials Carousel
  var reviewsEl = document.getElementById('reviewsCarousel');
  if (reviewsEl) {
    new bootstrap.Carousel(reviewsEl, {
      interval: 6500,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
      wrap: true
    });
  }

  // "Why FeeVault" Carousel
  var whyEl = document.getElementById('whyCarousel');
  if (whyEl) {
    new bootstrap.Carousel(whyEl, {
      interval: 6000,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
      wrap: true
    });
  }
});
