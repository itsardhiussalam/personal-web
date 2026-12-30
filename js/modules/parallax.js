export function initParallax() {
  const elements = Array.from(document.querySelectorAll('[data-parallax]'));
  if (elements.length === 0) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;

  function resetOffsets() {
    elements.forEach((el) => {
      el.style.setProperty('--parallax-y', '0px');
    });
  }

  function updateParallax() {
    ticking = false;
    if (reducedMotionQuery.matches) {
      resetOffsets();
      return;
    }

    const scrollY = window.scrollY;
    elements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0');
      const offset = Math.max(-140, Math.min(140, scrollY * speed));
      // Use CSS custom property so existing transform: scaleX(-1) is never overwritten
      el.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
    });
  }

  function onScroll() {
    if (reducedMotionQuery.matches || ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateParallax);
  }

  if (!reducedMotionQuery.matches) {
    updateParallax();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  reducedMotionQuery.addEventListener?.('change', () => {
    if (reducedMotionQuery.matches) {
      resetOffsets();
    } else {
      updateParallax();
    }
  });
}
