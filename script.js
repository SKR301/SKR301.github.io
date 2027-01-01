document.documentElement.classList.add('js');

const themeToggle = document.querySelector('.theme-toggle');
const themeToggleLabel = themeToggle?.querySelector('span');
const themeColor = document.querySelector('meta[name="theme-color"]');

if (themeToggle) {
  const setTheme = (dark, persist = true) => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
    if (themeToggleLabel) themeToggleLabel.textContent = dark ? 'Light mode' : 'Dark mode';
    if (themeColor) themeColor.content = dark ? '#211b16' : '#f4ede1';
    if (persist) {
      try {
        localStorage.setItem('site-theme', dark ? 'dark' : 'light');
      } catch {}
    }
  };

  setTheme(document.documentElement.dataset.theme === 'dark', false);
  themeToggle.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme !== 'dark');
  });
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();

function tenureInMonths(start, end) {
  const [startYear, startMonth] = start.split('-').map(Number);
  const endDate = end === 'present' ? new Date() : new Date(`${end}-01T00:00:00`);
  return Math.max(0, (endDate.getFullYear() - startYear) * 12 + endDate.getMonth() + 1 - startMonth);
}

function formatTenure(months) {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  if (remainingMonths) parts.push(`${remainingMonths} mo${remainingMonths === 1 ? '' : 's'}`);
  return parts.join(' ') || 'Less than 1 mo';
}

document.querySelectorAll('.tenure[data-start][data-end]').forEach((element) => {
  element.textContent = formatTenure(tenureInMonths(element.dataset.start, element.dataset.end));
});

const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
}
