const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menu.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
  menu.classList.toggle('is-open', expanded);
});
menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header-inner')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 681px)').addEventListener('change', closeMenu);

const projectLinks = [...document.querySelectorAll('.project-nav a')];
const sections = [...document.querySelectorAll('.project-card')];
// Reserve the same space for corresponding content in all three projects.
// This preserves equal section lengths even when the wording wraps differently.
function equalizeProjectSections() {
  const regions = ['h3', '.project-subtitle', '.project-overview', '.project-details', '.capabilities', '.project-tags', '.project-bottom', '.project-visual figcaption'];
  for (const selector of regions) {
    const elements = sections.map(section => section.querySelector(selector));
    elements.forEach(element => { element.style.minHeight = ''; });
    const height = Math.ceil(Math.max(...elements.map(element => element.getBoundingClientRect().height)));
    elements.forEach(element => { element.style.minHeight = `${height}px`; });
  }
}
equalizeProjectSections();
let resizeFrame;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(equalizeProjectSections);
});

function updateActiveProject() {
  const navBottom = document.querySelector('.project-nav').getBoundingClientRect().bottom;
  const active = sections.find(section => {
    const rect = section.getBoundingClientRect();
    return rect.top <= navBottom + 100 && rect.bottom > navBottom + 100;
  });
  const selected = active || sections[0];
  projectLinks.forEach(link => {
    const isActive = link.hash === `#${selected.id}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let scrollPending = false;
window.addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(() => { updateActiveProject(); scrollPending = false; });
  }
}, { passive: true });
updateActiveProject();

const dialog = document.querySelector('#brief-dialog');
const closeButton = dialog.querySelector('.dialog-close');
let lastBriefButton;
document.querySelectorAll('[data-brief]').forEach(button => {
  button.addEventListener('click', () => {
    lastBriefButton = button;
    document.querySelector('#brief-title').textContent = button.dataset.title;
    const preview = document.querySelector('#brief-image');
    preview.src = button.dataset.preview;
    preview.alt = `${button.dataset.title} — original project material`;
    const sourceLink = document.querySelector('#brief-source');
    sourceLink.href = button.dataset.source;
    sourceLink.textContent = button.dataset.sourceLabel;
    dialog.showModal();
    dialog.scrollTop = 0;
    closeButton.focus();
  });
});
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => lastBriefButton?.focus({ preventScroll: true }));
