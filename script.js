document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slideshow .slide');
  let index = 0;

  function mudarSlide() {
    slides[index].classList.remove('ativo');
    index = (index + 1) % slides.length;
    slides[index].classList.add('ativo');
  }

  setInterval(mudarSlide, 4000); // Troca a cada 4s
});
