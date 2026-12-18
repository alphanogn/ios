function appIconPath(app) {
  const dark = document.body.classList.contains('night');
  if (app === 'boopa') return dark ? boopaIcons.dark : boopaIcons.light;
  return 'assets/' + app + (dark ? '-dark' : '') + '.png';
}
function updateBrowserEdge() {
  const sheet = document.querySelector('.display.open #sheet');
  const color = sheet ? getComputedStyle(sheet).getPropertyValue('--edge').trim() : '#080e25';
  document.documentElement.style.setProperty('--browser-edge', color);
  document.documentElement.style.backgroundColor = color;
  document.body.style.backgroundColor = color;
  document.querySelector('meta[name="theme-color"]').content = color;
}
function setAppearance(night) {
  document.body.classList.toggle('night', night);
  for (const app of ['supur', 'boopa']) {
    const path = appIconPath(app);
    const icon = document.querySelector('[data-app="' + app + '"] img');
    if (icon.getAttribute('src') !== path) icon.src = path;
    const logo = document.querySelector('#sheet.' + app + ' .hero img.logo');
    if (logo) logo.src = path;
  }
  updateBrowserEdge();
  const toggle = document.querySelector('#appearance');
  toggle.setAttribute('aria-checked', String(night));
  document.querySelector('#modeLabel').textContent = night ? 'On' : 'Off';
}
function readTheme() {
  let pref;
  try {
    pref = localStorage.getItem('alphan-theme');
  } catch {}
  setAppearance(pref ? pref === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
}
document.querySelector('#appearance').onclick = () => {
  const next = !document.body.classList.contains('night');
  setAppearance(next);
  try {
    localStorage.setItem('alphan-theme', next ? 'dark' : 'light');
  } catch {}
};
readTheme();
addEventListener('pageshow', readTheme);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readTheme);
