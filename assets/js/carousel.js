(function() {
  const wrapper = document.querySelector('.testimonials-wrapper');
  const track = document.querySelector('.testimonials-track');
  if (!track || !wrapper) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.carousel-dots');
  if (!cards.length) return;

  let currentSlide = 0;
  let autoplayTimer;
  let cardsPerView = 3;

  function updateCardsPerView() {
    if (window.innerWidth < 768) cardsPerView = 1;
    else if (window.innerWidth < 1024) cardsPerView = 2;
    else cardsPerView = 3;
  }

  function getTotalSlides() {
    return Math.max(1, cards.length - cardsPerView + 1);
  }

  function goToSlide(index) {
    updateCardsPerView();
    const total = getTotalSlides();
    currentSlide = Math.max(0, Math.min(index, total - 1));

    const gap = 24;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const offset = currentSlide * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  }

  function updateDots() {
    if (!dotsContainer) return;
    const total = getTotalSlides();
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === currentSlide ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
      dotsContainer.appendChild(dot);
    }
  }

  function nextSlide() {
    const total = getTotalSlides();
    goToSlide((currentSlide + 1) % total);
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 4000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  wrapper.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  wrapper.addEventListener('mouseleave', startAutoplay);

  let touchStartX = 0;
  wrapper.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  wrapper.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
      resetAutoplay();
    }
  });

  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });

  window.addEventListener('resize', Utils.debounce(() => {
    updateCardsPerView();
    goToSlide(currentSlide);
  }, 200));

  updateCardsPerView();
  updateDots();
  startAutoplay();
})();
