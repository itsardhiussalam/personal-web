export function initModal() {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');

  if (!modal || !modalBody) {
    return {
      openProjectModal: () => {},
      closeModal: () => {},
    };
  }

  let lastTrigger = null;

  function buildModalContent(project) {
    const fragment = document.createDocumentFragment();

    const meta = document.createElement('div');
    meta.className = 'modal__meta';

    const num = document.createElement('span');
    num.className = 'modal__num';
    num.textContent = project.num;

    const status = document.createElement('span');
    status.className = 'modal__status';
    status.textContent = project.status;

    meta.append(num, status);

    const title = document.createElement('h3');
    title.className = 'modal__title';
    title.textContent = project.title;

    const summary = document.createElement('p');
    summary.className = 'modal__summary';
    summary.textContent = project.summary;

    fragment.append(meta, title, summary);

    if (Array.isArray(project.features) && project.features.length > 0) {
      const featuresLabel = document.createElement('p');
      featuresLabel.className = 'modal__label';
      featuresLabel.textContent = 'Sorotan Utama';

      const featuresList = document.createElement('ul');
      featuresList.className = 'modal__features';
      project.features.forEach((feature) => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.append(li);
      });

      fragment.append(featuresLabel, featuresList);
    }

    if (Array.isArray(project.stack) && project.stack.length > 0) {
      const stackLabel = document.createElement('p');
      stackLabel.className = 'modal__label';
      stackLabel.textContent = 'Teknologi';

      const tagList = document.createElement('div');
      tagList.className = 'tag-list modal__stack';
      project.stack.forEach((tech) => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = tech;
        tagList.append(tag);
      });

      fragment.append(stackLabel, tagList);
    }

    if (project.repo) {
      const actions = document.createElement('div');
      actions.className = 'modal__actions';

      const link = document.createElement('a');
      link.className = 'modal__link';
      link.href = project.repo;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Lihat Repositori →';

      actions.append(link);
      fragment.append(actions);
    }

    return fragment;
  }

  function openProjectModal(project, triggerEl = null) {
    lastTrigger = triggerEl || document.activeElement;
    modalBody.replaceChildren(buildModalContent(project));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-modal-open');

    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn instanceof HTMLElement) {
      closeBtn.focus();
    }
  }

  function closeModal() {
    if (!modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-modal-open');

    if (lastTrigger instanceof HTMLElement && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  return { openProjectModal, closeModal };
}
