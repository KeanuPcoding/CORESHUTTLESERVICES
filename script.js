const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

// Activate first slide
slides[currentSlide].classList.add('active');

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

// 4 seconds per image
setInterval(showNextSlide, 4000);

console.log('CORESHUTTLESERVICES slideshow running');
