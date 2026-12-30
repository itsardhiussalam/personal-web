export function initNav() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  // Header scroll state (.is-scrolled)
  let ticking = false;

  function updateHeaderState() {
    ticking = false;
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeaderState);
  }

  updateHeaderState();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu toggle
  if (!toggle || !links) return;

  function setMenuOpen(isOpen) {
    links.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  }

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });
}
