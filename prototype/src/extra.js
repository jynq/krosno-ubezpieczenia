const EVENTS = {
  pl: {
    hero: 'A co, jeśli…?', lead: 'Ubezpieczenia w Krośnie na różne scenariusze. Wybierz jeden i zobacz, jaka polisa może wtedy pomóc.', helps: 'Pomocne ubezpieczenia:', more: 'Zobacz, co obejmuje', depends: 'Zakres zależy od wybranej polisy.',
    items: {
      auto: ['Ktoś we mnie wjedzie', 'Za szkodę odpowiada OC sprawcy. Jeśli to Ty zawinisz, swoje auto naprawisz z autocasco.'],
      agricultural: ['Grad zniszczy plony', 'Ubezpieczenie upraw może wyrównać część strat, zanim odbiją się na całym sezonie.'],
      property: ['Drzewo spadnie na dach', 'Polisa domu może pokryć naprawę po wichurze, a często też rzeczy w środku.'],
      travel: ['Walizka poleci beze mnie', 'Polisa turystyczna może objąć bagaż, a przede wszystkim leczenie za granicą.'],
      business: ['Ktoś wybije witrynę', 'Ubezpieczenie mienia firmy może objąć szyby, sprzęt i towar.'],
      life: ['Przyjdą gorsze dni', 'Polisa na życie daje bliskim pieniądze wtedy, gdy najtrudniej o nich myśleć.'],
    },
    routeHero: 'Ubezpieczenia w Krośnie. Przejedźmy się.', routeLead: 'Przewijaj, a biały Fiat zawiezie Cię przez wszystko, co możesz u nas ubezpieczyć.', routeEnd: 'Jesteś na miejscu: Pużaka 6',
    cardHero: 'Ubezpieczenia w Krośnie', cardLead: 'Wybierz znaczek, a my dopiszemy resztę.', greeting: 'Dzień dobry!', stampHint: 'Wybierz, co chcesz ubezpieczyć', cardTo: 'Do Ciebie', signed: 'Łukasz z Pużaka 6',
  },
  en: {
    hero: 'What if…?', lead: 'Insurance in Krosno for all kinds of scenarios. Pick one and see which policy may help.', helps: 'Helpful insurance:', more: 'See what it covers', depends: 'The cover depends on the policy you choose.',
    items: {
      auto: ['Someone drives into me', 'The other driver’s third-party policy pays for the damage. If it is your fault, own-damage cover repairs your car.'],
      agricultural: ['Hail destroys my crops', 'Crop insurance may make up for part of the loss before it spoils the whole season.'],
      property: ['A tree falls on my roof', 'Home insurance may pay for repairs after a gale, and often for the things inside.'],
      travel: ['My suitcase flies without me', 'Travel insurance may cover luggage and, above all, treatment abroad.'],
      business: ['Someone breaks my shop window', 'Business property insurance may cover glass, equipment and stock.'],
      life: ['Harder days come', 'Life insurance gives your family money when it is hardest to think about it.'],
    },
    routeHero: 'Insurance in Krosno. Let’s go for a ride.', routeLead: 'Scroll, and the white Fiat takes you past everything you can insure with us.', routeEnd: 'You have arrived: Pużaka 6',
    cardHero: 'Insurance in Krosno', cardLead: 'Pick a stamp and we will write the rest.', greeting: 'Good morning!', stampHint: 'Pick what you want to insure', cardTo: 'To you', signed: 'Łukasz from Pużaka 6',
  },
};
const extra = (key) => EVENTS[state.language][key];

const hail = Array.from({ length: 34 }, (_, index) => `<circle cx="${40 + (index * 83) % 410}" cy="330" r="${4 + index % 3}" style="animation-delay:-${(index * 0.137) % 1.1}s"/>`).join('');
const burst = (x, y) => `<path class="pop" style="transform-origin:${x}px ${y}px" transform="translate(${x} ${y})" d="M0-44 10-16 36-28 20-4 46 8 16 12 20 42 0 20-20 42-16 12-46 8-20-4-36-28-10-16z" fill="#f6c832" stroke="#c11f2d" stroke-width="5"/>`;

const OVERLAYS = {
  auto: `<g class="bump"><g transform="translate(1290 614)"><ellipse cy="40" rx="130" ry="10" fill="var(--shade)"/><path d="M-118-18q4-16 24-18l34-4 30-34q4-6 14-6h54q12 0 18 8l24 34 30 6q10 2 10 14v34h-238z" fill="#c11f2d"/><path d="M-48-40-24-66h26v26zM12-66h26l20 26H12z" fill="#2c4a54"/><path d="M-118 0h238v16h-238z" fill="#8d1420"/><circle cx="-70" cy="18" r="23" fill="#262626"/><circle cx="76" cy="18" r="23" fill="#262626"/><circle cx="-70" cy="18" r="10" fill="#d5dcdc"/><circle cx="76" cy="18" r="10" fill="#d5dcdc"/></g></g>${burst(1158, 586)}`,
  agricultural: `<path d="M50 330q-14-48 40-52 20-54 82-34 48-32 84 10 62-10 66 36 50 2 42 40z" fill="#4c5b66"/><g class="hail" fill="#fff" stroke="#8fb3c4" stroke-width="1.5">${hail}</g>`,
  property: `<g class="wind" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M440 300h120q26 0 24-20t-24-14"/><path d="M400 342h90"/><path d="M420 262h60"/></g><g class="tree"><path d="M470 548 640 332l16 14L490 556z" fill="#6b4630"/><path d="M588 344q-16-44 30-54 8-42 54-32 42-20 60 22 38 14 14 50-10 36-52 28-32 26-60 2-36 12-46-16z" fill="#3f7d3b"/><path d="M640 360q40 20 92-6-8 30-38 24-30 22-54-18z" fill="var(--shade)"/></g>`,
  travel: `<g class="drop"><path d="M490 190q56-76 112 0-14-10-28 0-14-10-28 0-14-10-28 0-14-10-28 0z" fill="#c11f2d"/><path d="M490 190l46 60m66-60-46 60" stroke="#fff" stroke-width="3"/><path d="M534 250v-10h24v10" fill="none" stroke="#3b2a1a" stroke-width="6"/><rect x="510" y="250" width="72" height="54" rx="8" fill="#d98a2b"/><path d="M526 250v54m40-54v54" stroke="#8c5316" stroke-width="6"/></g>`,
  business: `<g stroke="#fff" stroke-width="3" fill="none"><path d="M1176 494l-32-40m32 40 38-34m-38 34 36 34m-36-34-28 40m28-40-36 6"/><path d="M1158 472l34 0 8 24-22 20-20-12z"/></g><circle cx="1176" cy="494" r="10" fill="#203d46"/>`,
  life: `<g class="rain" stroke="#bfe3f0" stroke-width="5" stroke-linecap="round">${Array.from({ length: 18 }, (_, index) => `<path d="M${760 + index * 12} 372l-8 24" style="animation-delay:-${(index * 0.17) % 0.9}s"/>`).join('')}</g><path d="M770 372q-10-34 30-38 22-36 62-14 46-12 50 28 32 4 24 24z" fill="#4c5b66"/><path d="M760 436q86-74 172 0-14-10-28 0-14-10-29 0-14-10-29 0-14-10-29 0-14-10-29 0-14-10-28 0z" fill="#f6c832"/><path d="M846 400v100" stroke="#3b2a1a" stroke-width="5"/>`,
};

const EVENT_FOCUS = { auto: [770, 350, 640, 350], agricultural: [0, 240, 560, 350], property: [330, 230, 560, 350], travel: [180, 40, 560, 350], business: [920, 230, 520, 330], life: [610, 290, 480, 310] };
const EVENT_ORDER = ['auto', 'property', 'agricultural', 'travel', 'business', 'life'];

const eventPanel = () => {
  const service = localized(SERVICES.find((item) => item.key === state.service));
  return `<p>${extra('items')[state.service][1]}</p><p class="helps"><span>${extra('helps')}</span><strong>${service.name}</strong></p><ul>${service.covers.slice(0, 4).map((cover) => `<li>${cover}</li>`).join('')}</ul><p class="small">${extra('depends')}</p><a class="button" href="#contact" data-pick="${state.service}">${t('askAbout')}</a>`;
};

const sharedEnd = (id) => `
  <section class="band" id="news"><h2>${t('newsTitle')}</h2>${newsNote()}<ul class="rows">${visiblePosts().map((post) => `<li><time datetime="${post[0]}">${formatDate(post[0])}</time>${postLink(post)}</li>`).join('')}</ul>${olderButton()}</section>
  ${id === 'about' ? `<section class="about-b" id="about"><img src="${OFFICE}" alt="${t('photoAlt')}"><div><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p>${hoursTable()}${status()}</div></section>` : ''}
  <section class="band contact-b" id="contact"><div><h2>${t('contactTitle')}</h2>${contactDetails()}</div>${contactForm()}</section>`;

function VariantD() {
  return `
  ${header()}
  <main>
    <section class="hero-d" id="services">
      <div class="questions">
        <h1>${extra('hero')}</h1>
        <p>${extra('lead')}</p>
        <div class="asks">${EVENT_ORDER.map((key) => `<button data-service="${key}" aria-pressed="${key === state.service}">${extra('items')[key][0]}</button>`).join('')}</div>
      </div>
      <div class="theatre">${sceneMarkup(state.language, state.service).replace('xMidYMax', 'xMidYMid').replace('</svg>', '<g id="overlay"></g></svg>')}<div class="answer" aria-live="polite">${eventPanel()}</div></div>
    </section>
    ${sharedEnd('about')}
  </main>${footer()}${callBar()}`;
}

const stopPicture = (key) => {
  const [x, y, width, height] = SERVICES.find((item) => item.key === key).focus;
  return sceneMarkup(state.language, '').replace('id="scene"', `class="crop" aria-hidden="true"`).replace('viewBox="0 60 1440 640"', `viewBox="${x} ${y} ${width} ${height}"`).replace('xMidYMax slice', 'xMidYMid slice').replaceAll('id="sky"', `id="sky-${key}"`).replaceAll('url(#sky)', `url(#sky-${key})`).replaceAll('role="button" tabindex="0"', '').replaceAll(/data-service="\w+"/g, '');
};

const TOP_CAR = `<g id="route-car"><path d="M-46-24h92q10 0 10 10v28q0 10-10 10h-92q-10 0-10-10v-28q0-10 10-10z" transform="translate(5 7)" fill="rgb(0 0 0 / .28)"/><path d="M-38-28h18v56h-18zM22-28h18v56H22z" fill="#222"/><rect x="-56" y="-24" width="112" height="48" rx="9" fill="#fbfbf8"/><path d="M-30-19q-7 19 0 38h12v-38zM20-19h-8v38h8q12-19 0-38z" fill="#2c4a54"/><path d="M-14-22h22v4h-22zM-14 18h22v4h-22z" fill="#2c4a54"/><path d="M26-20h26M26 20h26" stroke="#cfd6d6" stroke-width="2"/><path d="M52-19h5v10h-5zM52 9h5v10h-5z" fill="#f7d774"/><path d="M-57-19h5v10h-5zM-57 9h5v10h-5z" fill="#c11f2d"/><path d="M55-7h6V7h-6z" fill="#f2c230"/></g>`;

function VariantE() {
  return `
  ${header()}
  <main>
    <div class="route" id="services">
      <svg id="road" aria-hidden="true"><g id="fields"></g><path class="verge"/><path class="asphalt"/><path class="dashes"/>${TOP_CAR}</svg>
      <section class="start"><h1>${extra('routeHero')}</h1><p>${extra('routeLead')}</p></section>
      ${['auto', 'property', 'agricultural', 'life', 'business', 'travel'].map((key) => {
        const service = localized(SERVICES.find((item) => item.key === key));
        return `<section class="stop"><div class="post">${stopPicture(key)}<div><h2>${service.name}</h2><p>${service.text}</p><details><summary>${t('covers')}</summary><ul>${service.covers.map((cover) => `<li>${cover}</li>`).join('')}</ul></details><a class="button" href="#contact" data-pick="${key}">${t('askAbout')}</a></div></div></section>`;
      }).join('')}
      <section class="finish" id="about"><img src="${OFFICE}" alt="${t('photoAlt')}"><div><h2>${extra('routeEnd')}</h2><p>${t('aboutText')}</p>${status()}<a class="button" href="${MAP_LINK}" target="_blank" rel="noopener">${t('directions')}</a></div></section>
    </div>
    ${sharedEnd('')}
  </main>${footer()}${callBar()}`;
}

const postcardBack = () => {
  const service = localized(SERVICES.find((item) => item.key === state.service));
  return `<div class="letter"><h2>${service.name}</h2><p class="hand">${extra('greeting')} ${service.text}</p><p class="hand signature">${extra('signed')}</p></div>
    <div class="address"><div class="stamp big">${stopPicture(state.service)}<b>${service.object}</b></div><svg class="postmark" viewBox="0 0 200 90" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="45" cy="45" r="40"/><circle cx="45" cy="45" r="27"/><path d="M92 22q14-9 27 0t27 0 27 0 27 0M92 38q14-9 27 0t27 0 27 0 27 0M92 54q14-9 27 0t27 0 27 0 27 0"/></g><text x="45" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">KROSNO</text></svg>
    <p class="to">${extra('cardTo')}</p><ul>${service.covers.slice(0, 4).map((cover) => `<li>${cover}</li>`).join('')}</ul><a class="button" href="#contact" data-pick="${state.service}">${t('askAbout')}</a></div>`;
};

function VariantF() {
  return `
  ${header()}
  <main>
    <section class="hero-f" id="services">
      <div class="desk">
        <figure class="front"><img src="${OFFICE}" alt="${t('photoAlt')}"><h1>${extra('cardHero')}</h1></figure>
        <div class="back" aria-live="polite">${postcardBack()}</div>
      </div>
      <div class="album"><p>${extra('stampHint')}</p><div>${SERVICES.map((service) => `<button class="stamp" data-service="${service.key}" aria-pressed="${service.key === state.service}">${stopPicture(service.key)}<b>${localized(service).object}</b></button>`).join('')}</div></div>
    </section>
    <section class="band about-f" id="about"><div><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p></div><div>${hoursTable()}${status()}</div></section>
    ${sharedEnd('')}
  </main>${footer()}${callBar()}`;
}

let route = null;
function drawRoute() {
  const svg = document.getElementById('road');
  route = null;
  if (!svg) return;
  const host = svg.parentElement;
  const width = host.clientWidth;
  const height = host.clientHeight;
  const narrow = width < 860;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const top = host.getBoundingClientRect().top;
  const points = [[narrow ? 32 : width * 0.5, document.querySelector('.start').offsetHeight - (narrow ? 20 : 70)]];
  document.querySelectorAll('.stop').forEach((stop, index) => {
    const box = stop.getBoundingClientRect();
    points.push([narrow ? (index % 2 ? 26 : 38) : width * (index % 2 ? 0.29 : 0.71), box.top - top + box.height / 2]);
  });
  points.push([narrow ? 32 : width * 0.5, document.querySelector('.finish').offsetTop + 10]);
  const path = points.reduce((line, [x, y], index) => {
    if (!index) return `M${x} ${y}`;
    const [previousX, previousY] = points[index - 1];
    const middle = (previousY + y) / 2;
    return `${line}C${previousX} ${middle} ${x} ${middle} ${x} ${y}`;
  }, '');
  svg.querySelectorAll(':scope > path').forEach((element) => element.setAttribute('d', path));
  const tones = ['--wheat', '--hill-mid', '--field-a', '--field-b'];
  document.getElementById('fields').innerHTML = points.slice(1, -1).map(([, y], index) => {
    const left = index % 2 ? 0 : width;
    const reach = width * (index % 2 ? 0.44 : -0.42);
    return `<path d="M${left} ${y - 330}L${left + reach} ${y - 250}L${left + reach * 0.86} ${y + 190}L${left} ${y + 270}z" fill="var(${tones[index % 4]})"/><g stroke="rgb(0 0 0 / .09)" stroke-width="7">${[0.2, 0.4, 0.6, 0.8].map((part) => `<path d="M${left + reach * part} ${y - 330 + 80 * part}L${left + reach * part * 0.9} ${y + 270 - 80 * part}"/>`).join('')}</g>`;
  }).join('');
  route = { line: svg.querySelector('.asphalt'), from: points[0][1], to: points.at(-1)[1], scale: narrow ? 0.46 : 1, host };
  moveCar();
}

function moveCar() {
  if (!route) return;
  const length = route.line.getTotalLength();
  const wanted = Math.min(route.to - 40, Math.max(route.from, innerHeight * 0.55 - route.host.getBoundingClientRect().top));
  let low = 0;
  let high = length;
  for (let round = 0; round < 18; round += 1) {
    const middle = (low + high) / 2;
    if (route.line.getPointAtLength(middle).y < wanted) low = middle; else high = middle;
  }
  const here = route.line.getPointAtLength(low);
  const ahead = route.line.getPointAtLength(Math.min(length, low + 6));
  const behind = route.line.getPointAtLength(Math.max(0, low - 6));
  const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
  document.getElementById('route-car').setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle}) scale(${route.scale})`);
}

function refreshExtras() {
  const overlay = document.getElementById('overlay');
  if (overlay) { overlay.innerHTML = OVERLAYS[state.service]; document.querySelector('.answer').innerHTML = eventPanel(); }
  const back = document.querySelector('.back');
  if (back) back.innerHTML = postcardBack();
}
addEventListener('scroll', moveCar, { passive: true });
document.addEventListener('toggle', () => requestAnimationFrame(drawRoute), true);
document.fonts?.ready.then(() => drawRoute());
