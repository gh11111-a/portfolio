
const filters = document.querySelector('.works-filter');
const sections = [...document.querySelectorAll('#works > .category')];
const designCategories = ['design', 'ip', 'brand', 'commerce'];
const returnKey = 'portfolio-return-position';
let group = 'all';
let category = 'all';

function applyFilter() {
  for (const section of sections) {
    const sectionCategory = section.id.replace('works-', '');
    const matchingCategory = designCategories.includes(category) ? 'design' : category;
    section.hidden = (group !== 'all' && section.dataset.type !== group) ||
      (category !== 'all' && sectionCategory !== matchingCategory);
    for (const card of section.querySelectorAll('[data-tags]')) {
      card.hidden = ['ip', 'brand', 'commerce'].includes(category) &&
        !card.dataset.tags.split(' ').includes(category);
    }
  }
  for (const button of filters.querySelectorAll('[data-group]')) {
    button.setAttribute('aria-pressed', String(button.dataset.group === group));
  }
  for (const button of filters.querySelectorAll('[data-category]')) {
    const value = button.dataset.category;
    const design = designCategories.includes(value);
    button.hidden = value !== 'all' && (group === 'app' ||
      (group === 'design' && !design) || (group === 'video' && design));
    button.setAttribute('aria-pressed', String(value === category));
  }
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.group) {
    group = button.dataset.group;
    category = 'all';
  } else {
    category = button.dataset.category;
  }
  applyFilter();
});

const detailLinks = [...document.querySelectorAll('#works a')];
document.getElementById('works').addEventListener('click', event => {
  const link = event.target.closest('a');
  const index = detailLinks.indexOf(link);
  if (index < 0) return;
  try {
    sessionStorage.setItem(returnKey, JSON.stringify({
      index, group, category, offset: link.getBoundingClientRect().top
    }));
  } catch {
    // Browsers may disable storage.
  }
});

if (location.hash === '#about') location.replace('about.html');
if (location.hash === '#return-project') {
  history.scrollRestoration = 'manual';
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem(returnKey));
  } catch {
    // Fall back to the works section when there is no saved route.
  }
  const link = saved && detailLinks[saved.index];
  if (link) {
    group = saved.group;
    category = saved.category;
    applyFilter();
    window.addEventListener('load', () => requestAnimationFrame(() => {
      window.scrollTo({ top: window.scrollY + link.getBoundingClientRect().top - saved.offset, behavior: 'instant' });
    }));
  } else {
    location.replace('#works');
  }
}
