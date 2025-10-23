let currentIndex = 0;
const images = document.querySelectorAll('.carousel-images img');
const total = images.length;
const carousel = document.querySelector('.carousel-images');

document.querySelector('.next').addEventListener('click', nextImage);
document.querySelector('.prev').addEventListener('click', prevImage);

function nextImage() {
  currentIndex = (currentIndex + 1) % total;
  updateCarousel();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + total) % total;
  updateCarousel();
}

function updateCarousel() {
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Passagem automática
setInterval(nextImage, 4000);

// Popup
const popup = document.getElementById('popup');
const btn = document.getElementById('mensagemBtn');
const closeBtn = document.querySelector('.close');

btn.addEventListener('click', () => popup.style.display = 'flex');
closeBtn.addEventListener('click', () => popup.style.display = 'none');
window.addEventListener('click', (e) => {
  if (e.target === popup) popup.style.display = 'none';
});

// Música
const musica = document.getElementById('musica');
document.addEventListener('click', () => {
  musica.play().catch(() => {});
}, { once: true });
