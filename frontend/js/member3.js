(() => {
  const track = document.querySelector('[data-review-track]');
  if (track) {
    const cards = [...track.querySelectorAll('.review-card')];
    const pages = [...document.querySelectorAll('[data-review-page]')];
    const showPage = (index) => {
      const card = cards[index];
      if (!card) return;
      track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
    };
    const move = (direction) => {
      const card = track.querySelector('.review-card');
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };

    document.querySelector('[data-review-prev]')?.addEventListener('click', () => move(-1));
    document.querySelector('[data-review-next]')?.addEventListener('click', () => move(1));
    pages.forEach((page) => page.addEventListener('click', () => showPage(Number(page.dataset.reviewPage))));
    track.addEventListener('scroll', () => {
      if (!cards.length || !pages.length) return;
      const step = cards[0].getBoundingClientRect().width + (Number.parseFloat(getComputedStyle(track).columnGap) || 0);
      const active = Math.min(pages.length - 1, Math.round(track.scrollLeft / step));
      pages.forEach((page, index) => {
        if (index === active) page.setAttribute('aria-current', 'true');
        else page.removeAttribute('aria-current');
      });
    }, { passive: true });
  }

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
