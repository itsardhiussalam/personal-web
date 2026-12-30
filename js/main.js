import { initNav } from './modules/nav.js';
import { initModal } from './modules/modal.js';
import { renderContent } from './modules/renderContent.js';
import { initScrollEffects } from './modules/scrollEffects.js';
import { initParallax } from './modules/parallax.js';

function init() {
  initNav();
  const modal = initModal();
  renderContent({ onProjectSelect: modal.openProjectModal });
  initScrollEffects();
  initParallax();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
