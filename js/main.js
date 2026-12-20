const theme = document.querySelector('#themeToggle');
function updateTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Use light mode' : 'Use dark mode';
}
updateTheme();
theme.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('ibot-theme', next); } catch {}
  updateTheme();
};

const menuButton = document.querySelector('#navToggle');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); }
menuButton.onclick = () => menuButton.setAttribute('aria-expanded', String(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => { if (!menuButton.contains(e.target)) closeMenu(); });
document.addEventListener('focusin', e => { if (!e.target.closest('.topbar')) closeMenu(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
matchMedia('(max-width:900px)').addEventListener('change', closeMenu);

const gallery = document.querySelector('.gallery');
if (gallery) {
  const pictures = [...gallery.querySelectorAll('img')];
  let active = 0;
  const show = step => {
    active = (active + step + pictures.length) % pictures.length;
    pictures.forEach((pic, i) => pic.hidden = i !== active);
    gallery.querySelector('b').textContent = 'Fig. ' + String(active + 1).padStart(2, '0');
    gallery.querySelector('figcaption span span').textContent = pictures[active].dataset.caption;
  };
  let timer = setInterval(() => show(1), 2500);
  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => show(1), 2500);
  };
  for (const button of gallery.querySelectorAll('[data-step]')) {
    button.onclick = () => {
      show(Number(button.dataset.step));
      resetTimer();
    };
  }
  gallery.addEventListener('mouseenter', () => clearInterval(timer));
  gallery.addEventListener('mouseleave', resetTimer);
}

const reel = document.querySelector('#reel');
if (reel) {
  const video = reel.querySelector('video');
  document.querySelectorAll('[data-reel]').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      if (!reel.open) reel.showModal();
      video.currentTime = Number(link.dataset.reel);
      video.play().catch(() => video.focus());
    };
  });
  reel.onclose = () => video.pause();
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', e => {
    const rect = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
  });
}

document.querySelectorAll('[data-team]').forEach(button => {
  button.onclick = () => document.getElementById('team-' + button.dataset.team).showModal();
});

function openLinkedProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details.past')) target.open = true;
}
window.addEventListener('hashchange', openLinkedProject);
openLinkedProject();
