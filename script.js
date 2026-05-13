let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const slider = document.querySelector('.slider');
const indicatorsContainer = document.createElement('div');

indicatorsContainer.className = 'indicators';
slider.appendChild(indicatorsContainer);

function createIndicators() {
  indicatorsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const indicator = document.createElement('span');
    indicator.className = `indicator ${i === currentSlide ? 'active' : ''}`;
    indicator.addEventListener('click', () => showSlide(i));
    indicatorsContainer.appendChild(indicator);
  }
}

function showSlide(n) {
  if (n >= totalSlides) {
    currentSlide = 0;
  } else if (n < 0) {
    currentSlide = totalSlides - 1;
  } else {
    currentSlide = n;
  }

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  slides[currentSlide].classList.add('active');

  updateIndicators();
}

function updateIndicators() {
  const indicators = document.querySelectorAll('.indicator');
  indicators.forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentSlide);
  });
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    changeSlide(1);
  }, 5000); 
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

document.addEventListener('DOMContentLoaded', () => {
  createIndicators();
  startAutoSlide();

  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    changeSlide(-1);
  } else if (e.key === 'ArrowRight') {
    changeSlide(1);
  }
});
