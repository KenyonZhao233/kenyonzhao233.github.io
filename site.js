'use strict';

const root = document.documentElement;
const header = document.querySelector('.masthead');
const languageButtons = document.querySelectorAll('[data-language]');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const positions = document.querySelectorAll(
  '.biography, .topic, .heading, .updates li, .year h3, .paper, .patent, footer'
);

function updateNavigation() {
  const line = header.offsetHeight + 46;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 1) {
    current = sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function setLanguage(lang) {
  root.lang = lang;
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === lang));
  }
  const chinese = lang === 'zh-CN';
  document.title = chinese ? '赵铠阳 · Kaiyang Zhao' : 'Kaiyang Zhao · 赵铠阳';
  updateNavigation();
}

// Keep the same item in view even when translated text wraps differently.
function switchLanguage(lang) {
  if (root.lang === lang) return;
  const top = header.offsetHeight;
  const item = [...positions].find(el => el.getBoundingClientRect().bottom > top + 12);
  const before = item?.getBoundingClientRect().top;
  const atStart = window.scrollY < 4;
  setLanguage(lang);
  if (item && !atStart) window.scrollBy(0, item.getBoundingClientRect().top - before);

  // Shareable on GitHub Pages. Local file previews can restrict history changes.
  const url = new URL(location.href);
  if (lang === 'zh-CN') url.searchParams.set('lang', 'zh');
  else url.searchParams.delete('lang');
  try { history.replaceState(history.state, '', url); } catch { /* file: preview */ }
  updateNavigation();
}

for (const button of languageButtons) {
  button.addEventListener('click', () => switchLanguage(button.dataset.language));
}
function readLanguage() {
  setLanguage(new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh-CN' : 'en');
}
document.querySelector('.language').hidden = false;
readLanguage();
window.addEventListener('popstate', readLanguage);
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
