'use strict';
/* ON EVERY PAGE: the menu bar, bright/dark mode, and the before/after sliders */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const root = document.documentElement;

/* the menu bar gets a background once you scroll */
const head = $('.top');
const solid = () => head.classList.toggle('solid', scrollY > ($('.open') ? $('.open').offsetHeight - 90 : 40));
addEventListener('scroll', solid, { passive: true });
solid();

/* bright and dark. The colours themselves are at the top of css/site.css */
const modeButton = $('#mode');
const nameMode = () => {
  const bright = root.dataset.theme === 'light';
  modeButton.setAttribute('aria-label', bright ? 'Switch to dark mode' : 'Switch to bright mode');
  modeButton.title = bright ? 'Dark mode' : 'Bright mode';
  $('meta[name=theme-color]')?.setAttribute('content', bright ? '#f6f9fa' : '#0b1013');
};
nameMode();
modeButton.onclick = () => {
  const change = () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.theme = root.dataset.theme; } catch {}
    nameMode();
  };
  if (calm || !document.startViewTransition) return change();
  const r = modeButton.getBoundingClientRect();
  root.style.setProperty('--fx', r.left + r.width / 2 + 'px');
  root.style.setProperty('--fy', r.top + r.height / 2 + 'px');
  root.classList.add('flip');
  document.startViewTransition(change).finished.finally(() => root.classList.remove('flip'));
};

/* before/after sliders on the case study pages */
$$('.cmp input').forEach(i => { i.oninput = () => i.parentElement.style.setProperty('--c', i.value + '%'); });
