const VARIANTS = { D: 'Co jeśli', E: 'Trasa', F: 'Pocztówka', A: 'Szyld', B: 'Okolica', C: 'Wycena' };
const LOGO = '{{img:logo.png}}';
const OFFICE = '{{img:office.webp}}';

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} },
};

const requested = (new URLSearchParams(location.search).get('variant') ?? 'D').toUpperCase();
const state = {
  variant: VARIANTS[requested] ? requested : 'D',
  language: store.get('language') === 'en' ? 'en' : 'pl',
  service: 'auto', older: false, step: 1, when: null, sent: false, menu: false,
};

const app = document.getElementById('app');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const t = (key) => TEXT[state.language][key];
const localized = (service) => service[state.language];
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);

const ICONS = {
  phone: '<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/>',
  sun: '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4.2 5.6l1.4-1.4 2.8 2.8L7 8.4zM15.6 17l1.4-1.4 2.8 2.8-1.4 1.4zM15.6 7l2.8-2.8 1.4 1.4L17 8.4zM4.2 18.4 7 15.6 8.4 17l-2.8 2.8z"/>',
  moon: '<path d="M20.7 14.6A9 9 0 0 1 9.4 3.3 9 9 0 1 0 20.7 14.6"/>',
  menu: '<path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const WEEK_HOURS = { 1: [510, 990], 2: [510, 990], 3: [510, 990], 4: [510, 990], 5: [510, 990], 6: [540, 660] };
const FIXED_HOLIDAYS = ['1-1', '1-6', '5-1', '5-3', '8-15', '11-1', '11-11', '12-24', '12-25', '12-26'];
const formatTime = (minutes) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

function openingStatus() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Warsaw' }));
  const minutes = now.getHours() * 60 + now.getMinutes();
  for (let offset = 0; offset < 10; offset += 1) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const hours = WEEK_HOURS[day.getDay()];
    if (!hours || FIXED_HOLIDAYS.includes(`${day.getMonth() + 1}-${day.getDate()}`)) continue;
    if (offset === 0 && minutes >= hours[1]) continue;
    if (offset === 0 && minutes >= hours[0]) return { open: true, text: fill(t('openNow'), { time: formatTime(hours[1]) }) };
    return { open: false, text: fill(t('closedNow'), { day: t('days')[day.getDay()], time: formatTime(hours[0]) }) };
  }
  return { open: false, text: '' };
}

const status = () => {
  const current = openingStatus();
  return `<p class="status ${current.open ? 'open' : ''}"><i></i>${current.text}</p>`;
};

const brand = () => `<a class="brand" href="#top"><img src="${LOGO}" alt="" width="44" height="48"><span>Krosno-Ubezpieczenia</span></a>`;
const tools = () => `
  <button class="tool" data-action="language" aria-label="${t('languageLabel')}">${t('languageShort')}</button>
  <button class="tool" data-action="theme" aria-label="${t('themeLabel')}"><span class="to-dark">${icon('moon')}</span><span class="to-light">${icon('sun')}</span></button>`;
const navigation = () => ['services', 'news', 'about', 'contact'].map((id) => `<a href="#${id}">${t(id)}</a>`).join('');

const header = () => `
  <header class="top ${state.menu ? 'menu-open' : ''}" id="top">
    ${brand()}
    <nav>${navigation()}</nav>
    <div class="tools">${tools()}<button class="tool menu" data-action="menu" aria-expanded="${state.menu}" aria-label="${t('menu')}">${icon('menu')}</button></div>
    <a class="button head-call" href="${PHONE_LINK}">${icon('phone')}${PHONE}</a>
  </header>`;

const hoursTable = () => `
  <dl class="hours">
    <div><dt>${t('weekdays')}</dt><dd>8:30 – 16:30</dd></div>
    <div><dt>${t('saturday')}</dt><dd>9:00 – 11:00</dd></div>
    <div><dt>${t('sunday')}</dt><dd>${t('closed')}</dd></div>
  </dl>`;

const formatDate = (date) => new Intl.DateTimeFormat(state.language, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
const visiblePosts = () => POSTS.slice(0, state.older ? POSTS.length : 4);
const olderButton = () => (state.older ? '' : `<button class="button quiet" data-action="older">${t('older')}</button>`);
const newsNote = () => (t('newsNote') ? `<p class="note">${t('newsNote')}</p>` : '');
const postLink = ([, title, path]) => `<a href="${SITE}${path}" target="_blank" rel="noopener" lang="pl">${title}</a>`;

const sentNote = () => `<p class="sent" role="status">${t('sent')}</p>`;
const field = (id, label, type, autocomplete) => `<label for="${id}">${label}<input id="${id}" type="${type}" autocomplete="${autocomplete}"></label>`;
const consent = () => `<label class="check" for="consent"><input id="consent" type="checkbox" required><span>${t('consent')}</span></label>`;

const contactForm = () => state.sent ? sentNote() : `
  <form class="form">
    ${field('name', t('name'), 'text', 'given-name')}
    ${field('phone', t('phoneField'), 'tel', 'tel')}
    <label for="kind">${t('kind')}<select id="kind">${SERVICES.map((service) => `<option value="${service.key}" ${service.key === state.service ? 'selected' : ''}>${localized(service).name}</option>`).join('')}</select></label>
    <label for="message" class="wide">${t('message')}<textarea id="message" rows="4"></textarea></label>
    ${consent()}
    <button class="button">${t('send')}</button>
  </form>`;

const footer = () => `
  <footer>
    <span>© ${new Date().getFullYear()} Multi-Polisa, Krosno-Ubezpieczenia. ${t('rights')}</span>
    <a href="https://www.facebook.com/share/15wiXumaZG/" target="_blank" rel="noopener">${t('facebook')}</a>
  </footer>`;

const callBar = () => `<a class="call-bar" href="${PHONE_LINK}">${icon('phone')}<span>${t('call')}</span><b>${PHONE}</b></a>`;
const contactDetails = () => `
  <p class="big-phone"><a href="${PHONE_LINK}">${PHONE}</a></p>
  <p><a href="mailto:${EMAIL}">${EMAIL}</a><br>${t('address')}</p>
  <p><a href="${MAP_LINK}" target="_blank" rel="noopener">${t('directions')}</a></p>`;

function VariantA() {
  return `
  ${header()}
  <main>
    <section class="hero-a">
      <img src="${OFFICE}" alt="${t('photoAlt')}">
      <div class="road band">
        <h1>${t('heroA')}</h1>
        <div>
          <p>${t('leadA')}</p>
          <div class="actions"><a class="button sign" href="#contact">${t('quote')}</a><a class="button line" href="${MAP_LINK}" target="_blank" rel="noopener">${t('directions')}</a></div>
          ${status()}
        </div>
      </div>
    </section>
    <section class="band" id="services">
      <h2>${t('listTitle')}</h2>
      <div class="board">${SERVICES.map((service, index) => `
        <details name="services" ${index === 0 ? 'open' : ''}>
          <summary><strong>${localized(service).name}</strong><span>${localized(service).line}</span></summary>
          <div class="inside"><p>${localized(service).text}</p><ul>${localized(service).covers.map((cover) => `<li>${cover}</li>`).join('')}</ul><a class="button" href="#contact" data-pick="${service.key}">${t('askAbout')}</a></div>
        </details>`).join('')}</div>
    </section>
    <section class="band steps"><h2>${t('stepsTitle')}</h2><ol>${t('steps').map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></section>
    <section class="band about-a" id="about">
      <div><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p></div>
      <dl><div><dt>2015</dt><dd>${t('factYear')}</dd></div><div><dt>19+</dt><dd>${t('factCompanies')}</dd></div><div><dt>Pużaka 6</dt><dd>${t('factPlace')}</dd></div></dl>
    </section>
    <section class="band" id="news"><h2>${t('newsTitle')}</h2>${newsNote()}<ul class="rows">${visiblePosts().map((post) => `<li><time datetime="${post[0]}">${formatDate(post[0])}</time>${postLink(post)}</li>`).join('')}</ul>${olderButton()}</section>
    <section class="band contact-a" id="contact"><div><h2>${t('contactTitle')}</h2>${contactDetails()}<h3>${t('hours')}</h3>${hoursTable()}</div>${contactForm()}</section>
  </main>${footer()}${callBar()}`;
}

const scenePanel = () => {
  const service = localized(SERVICES.find((item) => item.key === state.service));
  return `<div><h2>${service.name}</h2><p>${service.text}</p></div>
    <div><h3>${t('covers')}</h3><ul>${service.covers.map((cover) => `<li>${cover}</li>`).join('')}</ul></div>
    <div class="actions"><a class="button" href="#contact" data-pick="${state.service}">${t('askAbout')}</a><a class="button quiet" href="${PHONE_LINK}">${icon('phone')}${PHONE}</a></div>`;
};

function VariantB() {
  return `
  ${header()}
  <main>
    <section class="hero-b" id="services">
      <div class="intro"><h1>${t('heroB')}</h1><p>${t('leadB')}</p></div>
      <div class="stage">${sceneMarkup(state.language, state.service)}</div>
      <div class="chips">${SERVICES.map((service) => `<button data-service="${service.key}" aria-pressed="${service.key === state.service}">${localized(service).object}</button>`).join('')}</div>
      <div class="panel" aria-live="polite">${scenePanel()}</div>
    </section>
    <section class="band help"><h2>${t('helpTitle')}</h2><div>${t('help').map(([title, text, path]) => `<article><h3>${title}</h3><p>${text}</p>${path ? `<a href="${SITE}${path}" target="_blank" rel="noopener">${t('helpRead')}</a>` : `<a href="${PHONE_LINK}">${PHONE}</a>`}</article>`).join('')}</div></section>
    <section class="band" id="news"><h2>${t('newsTitle')}</h2>${newsNote()}<div class="mosaic">${visiblePosts().map((post) => `<article class="${post[3] ? 'pictured' : ''}">${post[3] ? `<img src="${post[3]}" alt="">` : ''}<div><time datetime="${post[0]}">${formatDate(post[0])}</time><h3>${postLink(post)}</h3></div></article>`).join('')}</div>${olderButton()}</section>
    <section class="about-b" id="about"><img src="${OFFICE}" alt="${t('photoAlt')}"><div><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p>${hoursTable()}${status()}</div></section>
    <section class="band contact-b" id="contact"><div><h2>${t('contactTitle')}</h2>${contactDetails()}</div>${contactForm()}</section>
  </main>${footer()}${callBar()}`;
}

function quoteStep() {
  if (state.sent) return sentNote();
  const heading = [t('stepWhat'), t('stepWhen'), t('stepWho')][state.step - 1];
  const bodies = [
    () => `<div class="choices">${SERVICES.map((service) => `<button type="button" data-service="${service.key}" aria-pressed="${service.key === state.service}"><strong>${localized(service).object}</strong><span>${localized(service).line}</span></button>`).join('')}</div>`,
    () => `<div class="choices">${t('when').map((label, index) => `<button type="button" data-when="${index}" aria-pressed="${index === state.when}"><strong>${label}</strong></button>`).join('')}</div>`,
    () => `<div class="fields">${field('name', t('name'), 'text', 'given-name')}${field('phone', t('phoneField'), 'tel', 'tel')}${field('email', t('emailField'), 'email', 'email')}${consent()}</div>`,
  ];
  return `<form class="quote"><p class="progress">${fill(t('step'), { n: state.step })}<progress max="3" value="${state.step}"></progress></p><h2>${heading}</h2>${bodies[state.step - 1]()}
    <div class="actions">${state.step > 1 ? `<button type="button" class="button quiet" data-action="back">${t('back')}</button>` : ''}${state.step < 3 ? `<button type="button" class="button" data-action="next">${t('next')}</button>` : `<button class="button">${t('send')}</button>`}</div></form>`;
}

function VariantC() {
  return `
  <div class="split" id="top">
    <aside>
      <div class="aside-head">${brand()}<div class="tools">${tools()}</div></div>
      <nav>${navigation()}</nav>
      <div class="aside-contact">
        <a class="plate" href="${PHONE_LINK}"><small>PL</small><b>${PHONE}</b></a>
        ${status()}
        ${hoursTable()}
        <p>${t('address')}<br><a href="${MAP_LINK}" target="_blank" rel="noopener">${t('directions')}</a></p>
      </div>
    </aside>
    <main>
      <section class="hero-c"><h1>${t('heroC')}</h1><p>${t('leadC')}</p><div id="quote">${quoteStep()}</div></section>
      <section id="services"><h2>${t('offerTitle')}</h2><div class="offer">${SERVICES.map((service) => `<article><h3>${localized(service).name}</h3><p>${localized(service).text}</p><p class="covers">${localized(service).covers.join(' · ')}</p></article>`).join('')}</div></section>
      <section id="news"><h2>${t('newsTitle')}</h2>${newsNote()}<ul class="rows">${visiblePosts().map((post) => `<li><time datetime="${post[0]}">${formatDate(post[0])}</time>${postLink(post)}</li>`).join('')}</ul>${olderButton()}</section>
      <section id="about"><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p><img src="${OFFICE}" alt="${t('photoAlt')}"></section>
      <section id="contact"><h2>${t('contact')}</h2>${contactDetails()}</section>
      ${footer()}
    </main>
  </div>${callBar()}`;
}

const views = { A: VariantA, B: VariantB, C: VariantC, D: VariantD, E: VariantE, F: VariantF };
const FULL_SCENE = [0, 60, 1440, 640];
let camera = null;
let cameraRun = 0;

function moveCamera(animate) {
  const scene = document.getElementById('scene');
  if (!scene) return;
  const target = state.variant === 'D' ? EVENT_FOCUS[state.service] : matchMedia('(max-width: 760px)').matches ? SERVICES.find((item) => item.key === state.service).focus : FULL_SCENE;
  const start = camera ?? target;
  const run = (cameraRun += 1);
  const show = (box) => { camera = box; scene.setAttribute('viewBox', box.join(' ')); };
  if (!animate || reducedMotion.matches) { show(target); return; }
  const began = performance.now();
  const frame = (now) => {
    if (run !== cameraRun) return;
    const progress = Math.min(1, (now - began) / 650);
    const eased = 1 - (1 - progress) ** 3;
    show(target.map((value, index) => start[index] + (value - start[index]) * eased));
    if (progress < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function render() {
  document.documentElement.lang = state.language;
  document.body.dataset.variant = state.variant;
  app.innerHTML = views[state.variant]();
  camera = null;
  moveCamera(false);
  refreshExtras();
  drawRoute();
  document.getElementById('switcher').innerHTML = `<button data-turn="-1" aria-label="Previous variant">←</button><span>${state.variant} (${VARIANTS[state.variant]})</span><button data-turn="1" aria-label="Next variant">→</button>`;
}

function turnVariant(direction) {
  const keys = Object.keys(VARIANTS);
  state.variant = keys[(keys.indexOf(state.variant) + direction + keys.length) % keys.length];
  state.sent = false;
  const url = new URL(location.href);
  url.searchParams.set('variant', state.variant);
  url.hash = '';
  try { history.replaceState(null, '', url); } catch {}
  render();
  scrollTo(0, 0);
}

function toggleTheme(button) {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => { root.dataset.theme = next; };
  store.set('theme', next);
  if (!document.startViewTransition || reducedMotion.matches) { apply(); return; }
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 520, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => {});
}

function pickService(key) {
  state.service = key;
  document.querySelectorAll('[data-service]').forEach((element) => element.setAttribute('aria-pressed', element.dataset.service === key));
  const panel = document.querySelector('.panel');
  if (panel) panel.innerHTML = scenePanel();
  const select = document.getElementById('kind');
  if (select) select.value = key;
  refreshExtras();
  moveCamera(true);
}

const showStep = (step) => { state.step = step; document.getElementById('quote').innerHTML = quoteStep(); };

const actions = {
  theme: toggleTheme,
  language() { state.language = state.language === 'pl' ? 'en' : 'pl'; store.set('language', state.language); render(); },
  menu() { state.menu = !state.menu; render(); },
  older() { state.older = true; const position = scrollY; render(); scrollTo(0, position); },
  next() { showStep(state.step + 1); },
  back() { showStep(state.step - 1); },
};

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action], [data-service], [data-pick], [data-when], [data-turn], .top nav a');
  if (!target) return;
  const { action, service, pick, when, turn } = target.dataset;
  if (action) actions[action](target);
  else if (service) pickService(service);
  else if (pick) pickService(pick);
  else if (when) { state.when = Number(when); showStep(2); }
  else if (turn) turnVariant(Number(turn));
  else if (state.menu) { state.menu = false; document.querySelector('.top').classList.remove('menu-open'); }
});

document.addEventListener('keydown', (event) => {
  const spot = event.target.closest?.('.spot');
  if (spot && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); pickService(spot.dataset.service); return; }
  if (event.target.matches?.('input, textarea, select, [contenteditable]')) return;
  if (event.key === 'ArrowLeft') turnVariant(-1);
  if (event.key === 'ArrowRight') turnVariant(1);
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  state.sent = true;
  event.target.outerHTML = sentNote();
});

addEventListener('resize', () => { moveCamera(false); drawRoute(); });
render();
