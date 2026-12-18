const months = [77, 91, 63, 71, 62, 63, 139, 236, 174, 392, 314, 1335];
const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const experience = `
<div class="role"><div class="roleTitle"><b>Getir · iOS Engineer II</b><small>Aug 2025 – Sep 2026</small></div>
<p>I worked on product listings and promotions across Getir’s marketplace and built inventory tools for merchants.</p></div>
<div class="role"><div class="roleTitle"><b>Getir · iOS Engineer I</b><small>Jun 2024 – Aug 2025</small></div>
<p>I built iOS features for ordering, checkout and payments, including recovery flows for failed transactions.</p></div>
<div class="role"><div class="roleTitle"><b>ECODROP</b><small>Electronics &amp; wireless communication</small></div>
<p>I built the Swift app for an irrigation system. The app sent control commands over Wi-Fi through an ESP8266 module that connected the iPhone to the embedded hardware.</p></div>
<div class="role"><div class="roleTitle"><b>Open source</b></div>
<p>I contribute to open-source developer tools.</p></div>`;
const stats = `<div class="stats">
<div class="chart">
<div class="statTitle"><strong>3,017</strong><span>contributions in 2026</span></div>
<div class="barValues" role="group" aria-label="Contributions by month">${months.map((m, i) => `<button type="button" data-month="${i}" style="--pct:${(m / Math.max(...months)) * 100}%" aria-label="${monthNames[i]} · ${m} contributions" aria-pressed="${i === 11}"><span></span>${monthNames[i][0]}</button>`).join('')}</div>
<output aria-live="polite">Dec 1–18 · 1,335 contributions</output></div>
<div class="counts"><div><b>228</b>Active days in 2026</div><div><b>14</b>Public repositories</div><div><b>81</b>Public PRs merged</div><div><b>11</b>Stars received</div></div>
<small>GitHub · Updated Dec 18, 2026</small></div>`;
const projectData = {
  GitInsider: 'Explore GitHub profiles and repositories.',
  VocabGem: 'Practice English vocabulary with quizzes.',
  RecipeRoamer: 'Browse recipes in a UIKit app built with VIPER.',
  FilmHubb: 'Find movies and save favorites with Core Data.',
};
const projectCards = Object.entries(projectData)
  .map(
    ([name, detail]) =>
      `<a href="https://github.com/alphanogn/${name}" target="_blank" rel="noopener"><img alt="" width="66" height="66" src="${projectIcons[name]}"><b>${name}</b><small>${detail}</small><span>GitHub ↗</span></a>`,
  )
  .join('');
function bindStats(root) {
  const controls = root.querySelector('.barValues');
  controls.onclick = (e) => {
    const item = e.target.closest('[data-month]');
    if (!item) return;
    const i = Number(item.dataset.month);
    for (const b of controls.children) b.setAttribute('aria-pressed', String(b === item));
    root.querySelector('output').textContent =
      (i === 11 ? 'Dec 1–18' : monthNames[i]) +
      ' · ' +
      months[i].toLocaleString('en-US') +
      ' contributions';
  };
}
