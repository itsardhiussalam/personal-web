export function initScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll Progress Bar (1px gold)
  let progressTicking = false;

  function updateProgress() {
    progressTicking = false;
    if (!progressBar) return;

    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.setProperty('--scroll-progress', ratio.toFixed(4));
  }

  function onScrollOrResize() {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(updateProgress);
  }

  updateProgress();
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });

  // Active Navbar Section Indicator
  const navLinks = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
  if (navLinks.length > 0 && 'IntersectionObserver' in window) {
    const linkById = new Map();
    const observedSections = [];

    navLinks.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      if (section) {
        linkById.set(id, link);
        observedSections.push(section);
      }
    });

    const heroSection = document.getElementById('hero');
    if (heroSection) {
      observedSections.unshift(heroSection);
    }

    const setActiveLink = (activeId) => {
      navLinks.forEach((link) => {
        const isActive = linkById.get(activeId) === link;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActiveLink(id === 'hero' ? '' : id);
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0,
      }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // Reveal on Scroll
  if (revealItems.length === 0) return;

  if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealItems.forEach((el) => observer.observe(el));
}
