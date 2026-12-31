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

const puzzleElement = document.querySelector('.cpp-puzzle');

if (puzzleElement && Array.isArray(window.CPP_PUZZLES)) {
  const puzzleDescription = document.querySelector('#puzzle-description');
  const puzzleEditor = document.querySelector('#puzzle-editor');
  const puzzleHint = document.querySelector('#puzzle-hint');
  const puzzleFeedback = document.querySelector('#puzzle-feedback');
  const puzzleCount = document.querySelector('#puzzle-count');
  const puzzleNext = document.querySelector('#puzzle-next');
  const puzzles = window.CPP_PUZZLES;

  let remaining = [];
  let shownInBatch = 0;
  let currentPuzzle = null;

  function normalizeCode(code) {
    return code
      .replace(/\/\*[^]*?\*\//g, ' ')
      .replace(/\/\/[^\n]*$/gm, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isCorrect(code) {
    const normalized = normalizeCode(code);

    if (currentPuzzle.id === 'initialization') {
      return /int\s*limit\s*=\s*[^;]+;/.test(normalized)
        || /return\s+-?\d+(?:\.\d+)?\s*;/.test(normalized);
    }

    return currentPuzzle.solutions.some((solution) => normalizeCode(solution) === normalized);
  }

  function reshuffle() {
    remaining = [...puzzles];
    for (let i = remaining.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[randomIndex]] = [remaining[randomIndex], remaining[i]];
    }
  }

  function loadPuzzle() {
    if (!remaining.length) {
      reshuffle();
      shownInBatch = 0;
    }

    const index = Math.floor(Math.random() * remaining.length);
    currentPuzzle = remaining.splice(index, 1)[0];
    shownInBatch += 1;

    puzzleDescription.textContent = currentPuzzle.description;
    puzzleEditor.value = currentPuzzle.code;
    puzzleHint.textContent = currentPuzzle.hint;
    puzzleFeedback.textContent = '';
    puzzleFeedback.className = 'puzzle-feedback';
    puzzleCount.textContent = `${shownInBatch} / ${puzzles.length}`;
  }

  puzzleNext.addEventListener('click', () => {
    if (isCorrect(puzzleEditor.value)) {
      puzzleFeedback.textContent = 'Correct — well spotted.';
      puzzleFeedback.className = 'puzzle-feedback is-success';
      loadPuzzle();
      puzzleFeedback.textContent = 'Correct — next puzzle loaded.';
      puzzleFeedback.className = 'puzzle-feedback is-success';
    } else {
      puzzleFeedback.textContent = 'Puzzle not fixed yet.';
      puzzleFeedback.className = 'puzzle-feedback';
      puzzleEditor.focus();
    }
  });

  reshuffle();
  shownInBatch = 0;
  loadPuzzle();
}
