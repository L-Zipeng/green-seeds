(() => {
  const carousel = document.querySelector('[data-home-news]');
  if (!carousel) return;

  const track = carousel.querySelector('[data-home-news-slides]');
  const controls = carousel.querySelector('.home-news-controls');
  const previous = carousel.querySelector('[data-home-news-previous]');
  const toggle = carousel.querySelector('[data-home-news-toggle]');
  const next = carousel.querySelector('[data-home-news-next]');
  if (!track || track.children.length < 2 || !controls || !previous || !toggle || !next) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slides = track.children.length;
  const autoplayDelay = 6500;
  let playing = !reducedMotion.matches;
  let hovered = false;
  let exploring = false;
  let visible = !('IntersectionObserver' in window);
  let timer;

  function showSlide(direction) {
    const width = track.clientWidth;
    if (!width) return;

    const current = Math.max(0, Math.min(slides - 1, Math.round(track.scrollLeft / width)));
    const target = (current + direction + slides) % slides;
    const wraps = Math.abs(target - current) > 1;
    track.scrollTo({ left: target * width, behavior: wraps || reducedMotion.matches ? 'instant' : 'smooth' });
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || hovered || exploring || document.hidden || !visible) return;
    timer = setTimeout(() => {
      showSlide(1);
      schedule();
    }, autoplayDelay);
  }

  function updateToggle() {
    const label = playing ? toggle.dataset.pauseLabel : toggle.dataset.playLabel;
    toggle.textContent = label;
    toggle.setAttribute('aria-label', label);
  }

  previous.addEventListener('click', () => {
    showSlide(-1);
    schedule();
  });
  next.addEventListener('click', () => {
    showSlide(1);
    schedule();
  });
  toggle.addEventListener('click', () => {
    playing = !playing;
    updateToggle();
    schedule();
  });

  track.addEventListener('focusin', () => {
    exploring = true;
    schedule();
  });
  track.addEventListener('focusout', (event) => {
    exploring = track.contains(event.relatedTarget);
    schedule();
  });
  track.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    schedule();
  });
  track.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    schedule();
  });
  track.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      playing = false;
      updateToggle();
    }
    schedule();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      schedule();
    }, { threshold: 0.25 }).observe(track);
  }

  updateToggle();
  controls.hidden = false;
  schedule();
})();
