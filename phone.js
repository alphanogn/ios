const $ = (s) => document.querySelector(s);
const store = 'https://apps.apple.com/app/id6809591959',
  email = 'alphanogun@gmail.com';

$('.folder').innerHTML = Object.values(projectIcons)
  .map((src) => '<img alt="" width="22" height="22" src="' + src + '">')
  .join('');
const screenOnly = matchMedia('(max-width: 600px), (pointer: coarse) and (max-height: 600px)');
function fit() {
  const mobile = screenOnly.matches;
  const landscape = mobile && innerWidth > innerHeight;
  document.body.classList.toggle('screen-only', mobile);
  document.body.classList.toggle('landscape', landscape);
  let scale = Math.min((innerWidth - 46) / 390, (innerHeight - 48) / 844, 1.22);
  if (mobile) scale = landscape ? Math.min(innerWidth / 880, innerHeight / 360) : innerWidth / 390;
  $('main').style.setProperty('--scale', scale);
}
fit();
addEventListener('resize', fit);
const layout = $('.layout');
const fitHome = () => {
  const scale = Math.min(1, $('#home').clientHeight / layout.offsetHeight);
  layout.style.setProperty('--layout-scale', scale);
};
const layoutObserver = new ResizeObserver(fitHome);
layoutObserver.observe($('#home'));
layoutObserver.observe(layout);
fitHome();
const dial = $('#dial');
let marks = '';
for (let i = 0; i < 60; i++)
  marks +=
    '<path transform="rotate(' +
    i * 6 +
    ')" d="M0 -75v' +
    (i % 5 ? 4 : 8) +
    '" stroke="' +
    (i % 5 ? '#767581' : 'white') +
    '" stroke-width="' +
    (i % 5 ? 1 : 2) +
    '"/>';
for (let i = 1; i <= 12; i++)
  marks +=
    '<text text-anchor="middle" x="' +
    54 * Math.sin((i * Math.PI) / 6) +
    '" y="' +
    (6 - 54 * Math.cos((i * Math.PI) / 6)) +
    '" fill="white" font-size="18">' +
    i +
    '</text>';
marks +=
  '<g stroke="white" stroke-linecap="round"><path id="hours" d="M0 0v-38" stroke-width="5"/><path id="mins" d="M0 0v-62" stroke-width="4"/></g><path id="secs" d="M0 14V-69" stroke="#ffa329" stroke-width="1.6"/><circle r="4" fill="#ffa329"/>';
dial.innerHTML = marks;
function tick() {
  let d = new Date(),
    z = { timeZone: 'Europe/Istanbul' };
  $('#time').textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  $('#lockTime').textContent = $('#time').textContent;
  let [h, m, s] = d.toLocaleTimeString('en-GB', z).split(':').map(Number);
  for (let [id, a] of [
    ['hours', h * 30 + m / 2],
    ['mins', 6 * m + s / 10],
    ['secs', 6 * s],
  ])
    $('#' + id).setAttribute('transform', 'rotate(' + a + ')');
  $('#calendar').innerHTML =
    '<span>' +
    d.toLocaleDateString('en-US', { ...z, weekday: 'short', month: 'short' }) +
    '</span>' +
    d.toLocaleDateString('en-US', { ...z, day: 'numeric' });
}
tick();
setInterval(tick, 1000);
$('#clock').onclick = () => {
  let cal = $('#calendar');
  cal.hidden = !cal.hidden;
  dial.style.display = cal.hidden ? 'block' : 'none';
  $('#clocklabel').textContent = cal.hidden ? 'İzmir' : 'Calendar';
  $('#clock').ariaLabel = cal.hidden ? 'Show the date in Izmir' : 'Show the time in Izmir';
};
const hero = (app, title, description) => `<div class="hero">
 <img class="logo" alt="" src="${appIconPath(app)}">
 <h1>${title}</h1>
 <p>${description}</p>`;
const group = (html) => '<div class="group">' + html + '</div>';
const link = (app, label) => '<button data-app="' + app + '">' + label + '</button>';
const scenes = [
  ['blossom', 'me-mood-sideEye', 'pa-mood-happy'],
  ['aegean', 'me-tea', 'pa-tea'],
  ['alpine', 'me-music', 'pa-music'],
]
  .map(
    ([scene, left, right]) => `
  <div class="pair" data-scene="${scene}">
    <img src="assets/${left}.png" alt="">
    <img src="assets/${right}.png" alt="">
  </div>`,
  )
  .join('');
const pages = {
  get supur() {
    return (
      hero(
        'supur',
        'Supur',
        'Swipe through your <strong class="gallery"><img src="assets/photos.png" width="20" height="20" alt="">gallery</strong> and decide what stays. Everything happens on your device.',
      ) +
      '<a class="primary" target="_blank" rel="noopener" href="' +
      store +
      '">View on the App Store ↗</a></div><div class="group features"><div><b>Keep your favorite shot</b>Compare similar photos side by side.</div><div><b>Free up space</b>Find large videos and make smaller copies.</div><div><b>Take a second look</b>Review your picks before deleting.</div></div><p class="fine">iPhone & iPad · Free to try · No subscription</p>'
    );
  },
  get boopa() {
    return `
  ${hero('boopa', 'Boopa', 'Share <strong class="moments">little moments</strong> and stay close with your partner.')}
    <div class="status">Coming soon</div>
  </div>
  <div class="boopaWidget" role="img" aria-label="Two Boopas sharing a sunset, tea and music">${scenes}</div>
  <div class="craft">Boopas are drawn and animated in <strong>SwiftUI</strong>.</div>`;
  },
  projects:
    '<h1>Projects</h1><p>Four iOS apps I built in Swift.</p><div class="projectCards">' +
    projectCards +
    '</div>',
  notes: '<h1>Hi, I’m Alphan.</h1><p>I build interesting things.</p>' + experience,
  numbers: '<h1>GitHub stats</h1>' + stats,
  about:
    '<div class="hero"><img class="logo" style="border-radius:50%" src="assets/avatar.jpeg" alt=""><h1>Alphan Ogün</h1><p>iOS developer in İzmir, Türkiye.<br>Previously at Getir.</p></div>' +
    group(
      link('notes', 'Experience') +
        link('numbers', 'GitHub stats') +
        link('projects', 'Open source') +
        link('mail', 'Send me an email') +
        '<a href="https://www.linkedin.com/in/alphanogun/" target="_blank" rel="noopener">LinkedIn</a>',
    ),
  mail:
    '<h1>New Message</h1><div class="group compose"><label>To <span>' +
    email +
    '</span></label><label>Subject <input id="subject" placeholder="Hello Alphan" maxlength="125"></label><textarea id="body" rows="9" aria-label="Message" maxlength="1200" placeholder="Write a message…"></textarea></div><a class="primary" id="compose">Open in your email app ↗</a><p class="fine">Review and send from your email app.</p><button id="copy" class="primary" style="background:white;color:#0966ca">Copy email address</button>',
  search:
    '<h1>Search</h1><input type="search" id="query" placeholder="Search this iPhone" aria-label="Search apps"><div id="results"></div>',
};
const searchApps = {
  supur: 'Supur',
  boopa: 'Boopa',
  about: 'About Alphan',
  projects: 'Projects',
  numbers: 'Numbers · GitHub stats',
  notes: 'Notes · Getir · ECODROP',
  mail: 'Mail',
};
const sheet = $('#sheet'),
  home = $('#home'),
  inside = $('#inside'),
  reduce = matchMedia('(prefers-reduced-motion: reduce)');
let active = '',
  origin = 'center',
  last = null,
  subject = '',
  body = '';
function setup(id) {
  if (id === 'numbers') bindStats(inside);
  if (id === 'mail') {
    const to = $('#compose');
    function change() {
      subject = $('#subject').value;
      body = $('#body').value;
      to.href =
        'mailto:' +
        email +
        '?subject=' +
        encodeURIComponent(subject || 'Hello Alphan') +
        '&body=' +
        encodeURIComponent(body);
    }
    $('#subject').value = subject;
    $('#body').value = body;
    change();
    $('#subject').oninput = $('#body').oninput = change;
    $('#copy').onclick = async (e) => {
      let btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'Copied';
      } catch {
        window.getSelection().selectAllChildren($('.compose span'));
        btn.textContent = 'Select and copy the address';
      }
    };
  }
  if (id === 'search') {
    let q = $('#query');
    q.oninput = () => {
      $('#results').innerHTML = group(
        Object.entries(searchApps)
          .filter(([k, v]) => (v + ' ' + k).toLowerCase().includes(q.value.toLowerCase()))
          .map(([k, v]) => link(k, v))
          .join('') || '<div>No matches</div>',
      );
    };
    q.oninput();
    q.focus();
  }
}
let revision = 0;
function render(id) {
  if (!Object.hasOwn(pages, id)) id = '';
  if (active === id) return;
  const token = ++revision;
  sheet.getAnimations().forEach((a) => {
    a.onfinish = null;
    a.cancel();
  });
  const wasHome = !active;
  active = id;
  $('.display').classList.toggle('open', !!id);
  $('#bar').disabled = !id;
  home.inert = !!id;
  const from = { transform: 'scale(.11)', opacity: 0, borderRadius: '120px' },
    to = {
      transform: 'scale(1)',
      opacity: 1,
      borderRadius: getComputedStyle($('.display')).borderRadius,
    };
  if (id) {
    sheet.hidden = false;
    sheet.inert = false;
    sheet.className = id;
    sheet.style.transformOrigin = origin;
    inside.scrollTop = 0;
    updateBrowserEdge();
    inside.innerHTML = pages[id];
    sheet.focus({ preventScroll: true });
    setup(id);
    if (!reduce.matches)
      sheet.animate(wasHome ? [from, to] : [{ opacity: 0.4, transform: 'translateX(20px)' }, to], {
        duration: wasHome ? 390 : 180,
        easing: 'cubic-bezier(.18,.84,.25,1)',
      });
  } else {
    sheet.inert = true;
    updateBrowserEdge();
    const close = () => {
      if (token !== revision || active) return;
      sheet.hidden = true;
      last?.focus({ preventScroll: true });
    };
    if (reduce.matches) close();
    else
      sheet.animate([to, from], { duration: 245, easing: 'cubic-bezier(.48,.1,.54,1)' }).onfinish =
        close;
  }
}

function route(id) {
  if (active === id) return;
  const url = id ? '#' + id : location.href.split('#')[0];
  const appEntry = history.state?.phone === true;
  const push = !!id && !active && !appEntry;
  try {
    history[push ? 'pushState' : 'replaceState'](
      push || appEntry ? { phone: true } : null,
      '',
      url,
    );
  } catch {
    if (location.hash.slice(1) !== id) location.hash = id;
  }
  render(id);
}
function goHome() {
  route('');
}
function openApp(app) {
  if (!active) {
    last = app.matches(':focus-visible') ? app : null;
    const rect = (app.querySelector('.icon') || app).getBoundingClientRect();
    const base = home.getBoundingClientRect();
    const x = (rect.left + rect.width / 2 - base.left) / base.width;
    const y = (rect.top + rect.height / 2 - base.top) / base.height;
    origin = x * 100 + '% ' + y * 100 + '%';
  }
  route(app.dataset.app);
}
let homeTouch;
home.addEventListener(
  'touchstart',
  (event) => {
    homeTouch = event.touches.length === 1 ? event.touches[0] : null;
  },
  { passive: true },
);
home.addEventListener(
  'touchend',
  (event) => {
    const app = event.target.closest('[data-app]');
    if (!app || !homeTouch || !event.cancelable) return;
    const end = event.changedTouches[0];
    const distance = Math.hypot(end.clientX - homeTouch.clientX, end.clientY - homeTouch.clientY);
    homeTouch = null;
    event.preventDefault();
    if (distance < 10) openApp(app);
  },
  { passive: false },
);
document.addEventListener('click', (event) => {
  const app = event.target.closest('[data-app]');
  if (app) openApp(app);
});
$('#back').onclick = goHome;
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') goHome();
});
const lock = $('#lock');
function unlock(animate) {
  if (lock.hidden) return;
  lock.hidden = true;
  $('.display').classList.remove('locked');
  home.inert = false;
  if (animate && !reduce.matches) {
    document.body.classList.add('unlocking');
    setTimeout(() => document.body.classList.remove('unlocking'), 680);
  }
}
function bindSwipeUp(button, action) {
  let start;
  let moved = false;
  button.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    moved = false;
    start = event;
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointermove', (event) => {
    if (start?.pointerId !== event.pointerId) return;
    const rise = start.clientY - event.clientY;
    moved ||= Math.hypot(event.clientX - start.clientX, rise) > 10;
    if (moved && !reduce.matches) {
      button.style.translate = '0 ' + -Math.min(26, Math.max(0, rise) * 0.25) + 'px';
    }
  });
  function reset() {
    start = null;
    button.style.removeProperty('translate');
  }
  button.addEventListener('pointerup', (event) => {
    if (start?.pointerId !== event.pointerId) return;
    const rise = start.clientY - event.clientY;
    const sideways = Math.abs(event.clientX - start.clientX);
    const threshold = event.timeStamp - start.timeStamp < 300 ? 30 : 48;
    moved ||= Math.hypot(sideways, rise) > 10;
    reset();
    if (rise >= threshold && rise > sideways * 1.2) action();
  });
  button.addEventListener('lostpointercapture', reset);
  button.addEventListener('click', (event) => {
    if (!moved || event.detail === 0) action();
  });
}
bindSwipeUp(lock, () => unlock(true));
bindSwipeUp($('#bar'), goHome);
function readRoute() {
  const id = location.hash.slice(1);
  if (Object.hasOwn(pages, id)) unlock(false);
  render(id);
}
addEventListener('popstate', readRoute);
addEventListener('hashchange', readRoute);
addEventListener('pageshow', readRoute);
readRoute();

if (!lock.hidden && !reduce.matches) {
  document.body.classList.add('start');
  setTimeout(() => document.body.classList.remove('start'), 850);
}
