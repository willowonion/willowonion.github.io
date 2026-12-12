const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const darkNow = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
const theme = document.querySelector('.theme');
function updateThemeButton() {
  theme.setAttribute('aria-pressed', String(darkNow()));
}
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = darkNow() ? 'light' : 'dark';
  try { localStorage.setItem('appearance', root.dataset.theme); } catch {}
  updateThemeButton();
});
systemTheme.addEventListener('change', updateThemeButton);
updateThemeButton();

const menus = document.querySelectorAll('header details, .toc details');
function dismiss(target) {
  for (const menu of menus) if (!menu.contains(target)) menu.open = false;
}
document.addEventListener('click', event => dismiss(event.target.closest('a') ? null : event.target));
document.addEventListener('focusin', event => dismiss(event.target));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  for (const menu of menus) if (menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const links = [...document.querySelectorAll('.toc > nav a')];
if (links.length) {
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let frame;
  function updateSection() {
    frame = null;
    let active = 0;
    sections.forEach((section,i) => {
      if (section.getBoundingClientRect().top <= innerHeight * .27) active = i;
    });
    if (scrollY + innerHeight >= document.body.scrollHeight - 3) active = links.length - 1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(updateSection); }, {passive:true});
  updateSection();
}
