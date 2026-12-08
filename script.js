// Mobile navigation, menu filters and a simple coffee mood matcher.
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navToggle.textContent = open ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
      navToggle.textContent = '☰';
    });
  });
}

const menuCards = Array.from(document.querySelectorAll('.drink-card'));
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const menuCount = document.getElementById('menuCount');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    let visible = 0;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    menuCards.forEach((card) => {
      const show = selected === 'all' || card.dataset.category === selected;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (menuCount) menuCount.textContent = `${String(visible).padStart(2, '0')} / MENU PICKS`;
  });
});

const moodMatches = {
  focus: { name: 'ICED LATTE', note: 'Smooth, cool and easy to settle into.' },
  sweet: { name: 'BROWNIE SHRAPPE', note: 'A little dessert energy for your coffee break.' },
  cool: { name: 'ICED AMERICANO', note: 'Crisp, chilled and refreshingly direct.' },
  bold: { name: 'ESPRESSO', note: 'Small cup. Big coffee energy.' }
};
const moodSelect = document.getElementById('moodSelect');
const moodButton = document.getElementById('moodButton');
const moodResult = document.getElementById('moodResult');

if (moodButton && moodSelect && moodResult) {
  moodButton.addEventListener('click', () => {
    const match = moodMatches[moodSelect.value] || moodMatches.focus;
    moodResult.innerHTML = `<span>YOUR COFFEE MATCH</span><strong>${match.name}</strong><p>${match.note}</p>`;
  });
}
