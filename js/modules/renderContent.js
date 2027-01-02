import { siteData } from '../data/content.js';

function createGateCard(card) {
  const link = document.createElement('a');
  link.className = 'gate-card';
  link.href = card.href;

  const num = document.createElement('span');
  num.className = 'gate-card__num';
  num.textContent = card.num;

  const title = document.createElement('h2');
  title.className = 'gate-card__title';
  title.textContent = card.title;

  const descWrap = document.createElement('div');
  descWrap.className = 'gate-card__desc';

  const inner = document.createElement('div');
  const desc = document.createElement('p');
  desc.textContent = card.desc;

  const cta = document.createElement('span');
  cta.className = 'gate-card__cta';
  cta.textContent = 'TELUSURI →';

  inner.append(desc, cta);
  descWrap.append(inner);
  link.append(num, title, descWrap);
  return link;
}

function renderGateCards() {
  const leftContainer = document.getElementById('gateLeft');
  const rightContainer = document.getElementById('gateRight');

  if (leftContainer) {
    leftContainer.replaceChildren(...siteData.gateCardsLeft.map(createGateCard));
  }

  if (rightContainer) {
    rightContainer.replaceChildren(...siteData.gateCardsRight.map(createGateCard));
  }
}

function renderAbout() {
  const aboutContainer = document.getElementById('aboutContent');
  if (!aboutContainer) return;

  const paragraphs = siteData.aboutParagraphs.map((htmlText) => {
    const p = document.createElement('p');
    // aboutParagraphs contains <em> markup for book titles
    p.innerHTML = htmlText;
    return p;
  });

  aboutContainer.replaceChildren(...paragraphs);
}

function renderSkills() {
  const skillsGrid = document.getElementById('skillsGrid');
  if (!skillsGrid) return;

  const cards = siteData.skills.map((skill) => {
    const article = document.createElement('article');
    article.className = 'pillar-card';

    const index = document.createElement('p');
    index.className = 'pillar-card__index';
    index.textContent = skill.index;

    const title = document.createElement('h3');
    title.className = 'pillar-card__title';
    title.textContent = skill.title;

    const list = document.createElement('ul');
    list.className = 'pillar-card__list';
    skill.items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    });

    article.append(index, title, list);
    return article;
  });

  skillsGrid.replaceChildren(...cards);
}

function renderProjects(onProjectSelect) {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;

  const cards = siteData.projects.map((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Lihat detail proyek ${project.title}`);

    const top = document.createElement('div');

    const num = document.createElement('p');
    num.className = 'project-card__num';
    num.textContent = project.num;

    const status = document.createElement('span');
    status.className = 'project-card__status';
    status.textContent = project.status;

    const title = document.createElement('h3');
    title.className = 'project-card__title';
    title.textContent = project.title;

    const summary = document.createElement('p');
    summary.className = 'project-card__summary';
    summary.textContent = project.summary;

    top.append(num, status, title, summary);

    const tagList = document.createElement('div');
    tagList.className = 'tag-list';
    project.stack.forEach((tech) => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = tech;
      tagList.append(tag);
    });

    card.append(top, tagList);

    if (typeof onProjectSelect === 'function') {
      card.addEventListener('click', () => onProjectSelect(project, card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onProjectSelect(project, card);
        }
      });
    }

    return card;
  });

  projectsGrid.replaceChildren(...cards);
}

function renderJourney() {
  const timeline = document.getElementById('journeyTimeline');
  if (!timeline) return;

  const items = siteData.journey.map((entry) => {
    const item = document.createElement('article');
    item.className = 'timeline__item';

    const period = document.createElement('p');
    period.className = 'timeline__period';
    period.textContent = entry.period;

    const role = document.createElement('h3');
    role.className = 'timeline__role';
    role.textContent = entry.role;

    const org = document.createElement('p');
    org.className = 'timeline__org';
    org.textContent = entry.org;

    const note = document.createElement('p');
    note.className = 'timeline__note';
    note.textContent = entry.note;

    item.append(period, role, org, note);
    return item;
  });

  timeline.replaceChildren(...items);
}

function renderSocials() {
  const socialContainer = document.getElementById('socialLinks');
  if (!socialContainer) return;

  const links = siteData.socials.map((social) => {
    const a = document.createElement('a');
    a.className = 'social-link';
    a.href = social.href;

    const label = document.createElement('span');
    label.className = 'social-link__label';
    label.textContent = social.label;

    const arrow = document.createElement('span');
    arrow.className = 'social-link__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';

    a.append(label, arrow);

    if (social.href.startsWith('http://') || social.href.startsWith('https://')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }

    return a;
  });

  socialContainer.replaceChildren(...links);
}

export function renderContent({ onProjectSelect } = {}) {
  renderGateCards();
  renderAbout();
  renderSkills();
  renderProjects(onProjectSelect);
  renderJourney();
  renderSocials();
}
