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
    routeHero: 'Ubezpieczenia w Krośnie. Przejedźmy się.', routeLead: 'Przewijaj, a jasnoszary Fiat 125p zawiezie Cię przez wszystko, co możesz u nas ubezpieczyć.', routeEnd: 'Jesteś na miejscu: Pużaka 6',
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
    routeHero: 'Insurance in Krosno. Let’s go for a ride.', routeLead: 'Scroll, and a light grey Fiat 125p takes you past everything you can insure with us.', routeEnd: 'You have arrived: Pużaka 6',
  },
};
const extra = (key) => EVENTS[state.language][key];

const hail = Array.from({ length: 34 }, (_, index) => `<circle cx="${40 + (index * 83) % 410}" cy="330" r="${4 + index % 3}" style="animation-delay:-${(index * 0.137) % 1.1}s"/>`).join('');
const burst = (x, y) => `<path class="pop" style="transform-origin:${x}px ${y}px" transform="translate(${x} ${y})" d="M0-44 10-16 36-28 20-4 46 8 16 12 20 42 0 20-20 42-16 12-46 8-20-4-36-28-10-16z" fill="#f6c832" stroke="#c11f2d" stroke-width="5"/>`;

const OVERLAYS = {
  auto: `<g class="bump"><g transform="translate(1290 614)"><ellipse cy="41" rx="132" ry="10" fill="var(--shade)"/><path d="M-60-38-30-72q5-7 15-7h56q12 0 19 9l26 32z" fill="url(#redwork)"/><path d="M-46-40-22-68h26v28zM12-68h28q7 0 11 6l17 22H12z" fill="url(#pane)" stroke="#70111b" stroke-width="2"/><circle cx="-12" cy="-50" r="7.5" fill="#efc3a2"/><path d="M-21-50q0-11 9-11t9 9q-4 8-5 12l-9 0z" fill="#8a4b22"/><path d="M-118-18q4-16 24-18l34-3H86l28 5q10 2 10 14v34h-242z" fill="url(#redwork)"/><path d="M-118-16l14 6-8 8 12 8-10 10h-8z" fill="#6d0f19"/><path d="M-100-32q16-8 30 2l-12 5z" fill="#6d0f19"/><path d="M-112 2h234" stroke="#f0a3a9" stroke-width="2.5"/><path d="M8-38V15M-52-38q-5 26 3 53" stroke="#70111b" stroke-width="2" fill="none"/><path d="M-22-24h16M26-24h16" stroke="#f2d5d7" stroke-width="5" stroke-linecap="round"/><path d="M114-28h9v16h-9z" fill="#ff9a8a"/><path d="M112 6h18v9h-18z" fill="#cfd8d8"/>${wheel(-68, 18, 23)}${wheel(78, 18, 23)}</g></g><g class="pop" fill="#dfe6e6" stroke="#6d797a" stroke-width="1.5"><path d="M1142 640l12-8 6 10z"/><path d="M1182 650l14-4-2 9z"/><path d="M1126 656l9-3 2 7z"/><path d="M1206 636l8-6 4 8z"/></g><g class="smoke" fill="#fff" opacity=".7"><circle cx="1196" cy="560" r="9"/><circle cx="1208" cy="540" r="13"/><circle cx="1226" cy="516" r="17"/></g>${burst(1160, 590)}<path class="pop" d="M1160 566v20m0 9v4" stroke="#c11f2d" stroke-width="7" stroke-linecap="round"/>`,
  agricultural: `<g><path d="M40 330q-20-44 34-54 14-56 78-38 46-38 92 4 58-14 70 32 56 2 42 56z" fill="#566571"/><path d="M40 330q-8-20 2-36 26 20 60 6 34 20 76 2 40 20 84-2 40 14 88-8 14 16 6 38z" fill="#3b4852"/><path d="M96 262q20-24 46-12M214 246q24-18 48 2" stroke="#7d8d98" stroke-width="6" fill="none" stroke-linecap="round"/></g><path class="flash" d="M226 326l-22 46h18l-14 44 42-58h-20l18-32z" fill="#ffe26a"/><g class="hail" fill="#fff" stroke="#8fb3c4" stroke-width="1.5">${hail}</g><g fill="#fff" stroke="#8fb3c4">${repeat(26, (index) => `<circle cx="${20 + noise(index + 800) * 440}" cy="${522 + noise(index + 820) * 56}" r="${3 + noise(index) * 3}"/>`)}</g><g stroke="#a87a1a" stroke-width="3" fill="none" stroke-linecap="round">${repeat(16, (index) => `<path d="M${200 + noise(index + 850) * 240} ${560 + noise(index + 870) * 20}l12-7 8 4"/>`)}</g>`,
  property: `<g class="wind" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M430 300h130q26 0 24-20t-24-14q-12 2-12 12"/><path d="M390 338h96q18 2 16 16t-16 10"/><path d="M420 262h60M500 232h70"/></g><g class="wind" fill="var(--leaf)">${repeat(14, (index) => `<path transform="translate(${400 + noise(index + 900) * 400} ${240 + noise(index + 920) * 150}) rotate(${index * 41})" d="M0 0q8-8 16 0-8 8-16 0z"/>`)}</g><g class="tree"><path d="M452 560l10-20-8-8 18-4L624 338l20 14-150 206 6 10-20-2-6 12z" fill="#6b4630"/><path d="M482 556 636 348l8 4-150 206z" fill="rgb(0 0 0 / .25)"/><path d="M470 528l60-76M486 540l44-60" stroke="#4d3020" stroke-width="2"/><path d="M588 352q-26-40 22-58 2-44 54-36 40-26 66 14 42 8 24 50 2 42-44 38-30 28-64 4-44 16-58-12z" fill="var(--leaf)"/><path d="M754 322q2 42-44 38-30 28-64 4-34 12-50-4 40 2 60-20 64 12 98-18z" fill="var(--shade)"/><g fill="var(--leaf-hi)">${repeat(22, (index) => `<path d="M${604 + noise(index + 940) * 130} ${278 + noise(index + 960) * 70}q8-7 15 0-7 7-15 0z"/>`)}</g><g fill="#d9333f">${repeat(8, (index) => `<circle cx="${606 + noise(index + 980) * 128}" cy="${284 + noise(index + 990) * 64}" r="4.3"/>`)}</g></g><g class="pop" fill="var(--roof-shade)" stroke="#2c130b"><path d="M560 388l16-5 4 12-15 4zM700 392l14 5-6 11-13-6zM690 566l15-4 3 10-15 3zM556 560l13-5 5 9-14 5z"/></g>`,
  travel: `<g class="drop"><path d="M490 190q56-82 112 0-9-10-18.700 0-9-10-18.700 0-9-10-18.600 0-9-10-18.700 0-9-10-18.700 0-9-10-18.600 0z" fill="#c11f2d"/><path d="M508.700 190q10-52 37.300-61-9 20-18.600 61-9-10-18.700 0zM546 190V129q9 22 18.700 61-9-10-18.700 0z" fill="#fff"/><path d="M490 190l36 58m-17-58 24 58m13-58v50m19-50-7 58m26-58-18 58m36-58-36 58" stroke="#fff" stroke-width="1.8"/><path d="M532 250v-10q0-4 4-4h20q4 0 4 4v10" fill="none" stroke="#3b2a1a" stroke-width="5"/><rect x="506" y="250" width="80" height="58" rx="8" fill="#d98a2b"/><path d="M506 282h80v18q0 8-8 8h-64q-8 0-8-8z" fill="rgb(0 0 0 / .14)"/><path d="M524 250v58m44-58v58" stroke="#8c5316" stroke-width="6"/><path d="M519 268h10v8h-10zM563 268h10v8h-10z" fill="#f2c230" stroke="#6b4210"/><path d="M506 258v-2q0-6 8-6h4M586 300v2q0 6-8 6h-4" stroke="#6b4210" stroke-width="4" fill="none"/><circle cx="546" cy="268" r="9" fill="#fff"/><path d="M538 268h16M546 260v16" stroke="#245e9c" stroke-width="2"/><path d="M534 286h23v12h-23z" fill="#c11f2d" transform="rotate(-6 546 292)"/><path d="M586 262l14 8-4 16-10-5z" fill="#fff" stroke="#8c5316"/><path d="M590 271l6 3m-7 3 5 2" stroke="#333" stroke-width="1.4"/></g>`,
  business: `<g><path d="M1142 448h72v88h-72z" fill="#14262b" opacity=".35"/><path d="M1158 470l17-9 20 6 10 17-5 22-20 10-20-7-10-17z" fill="#14262b"/><g stroke="#fff" stroke-width="2.3" fill="none"><path d="M1158 470l-15-20m32 11-2-13m22 19 17-16m-7 33 9-2m-14 24 12 24m-32-14 1 20m-21-27-15 22m5-39-8-2m22-23-6-12m41 44 12 6m-31-46 8-13"/><path d="M1150 458l26-5 24 7 12 22-4 28-26 14-26-7-12-22z"/></g></g><g class="pop" fill="#d5f0f5" stroke="#6fa5b2" stroke-width="1.4"><path d="M1152 548l9-16 7 16zM1172 556l14-10 2 11zM1194 548l5-14 11 13zM1136 558l10-7 4 8zM1214 558l10-9 1 10z"/></g><g class="pop"><path d="M1176 540q2-13 15-12 14 0 13 11-4 9-15 8-12 0-13-7z" fill="#77706a"/><path d="M1181 536q6-7 14-4" stroke="#b0a8a0" stroke-width="2.5" fill="none"/></g>`,
  life: `<g class="rain" stroke="#bfe3f0" stroke-width="4" stroke-linecap="round">${Array.from({ length: 26 }, (_, index) => `<path d="M${724 + index * 9.500} 372l-7 22" style="animation-delay:-${(index * 0.17) % 0.9}s"/>`).join('')}</g><path d="M756 376q-22-36 24-46 14-44 66-26 40-26 72 8 42-2 42 34 18 20-4 30z" fill="#566571"/><path d="M756 376q-8-14 0-26 24 16 54 2 30 16 64 0 40 14 80-4 16 14 2 28z" fill="#3b4852"/><path d="M752 440q94-84 188 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0-11-10-23.500 0z" fill="#f6c832"/><path d="M799 440q14-36 47-42-22 16-23.500 42-11-10-23.500 0zM846 440v-42q22 16 23.500 42-11-10-23.500 0zM893 440q-14-36-47-42 50 4 94 42-11-10-23.500 0-11-10-23.500 0z" fill="#dba316"/><path d="M846 398v-9M846 434v76q0 8 8 8" stroke="#3b2a1a" stroke-width="4.500" fill="none" stroke-linecap="round"/><g fill="none" stroke="#bfe3f0" stroke-width="2.500">${repeat(9, (index) => `<ellipse cx="${730 + index * 29}" cy="${570 + (index % 3) * 5}" rx="10" ry="2.600"/>`)}</g>`,
};

const EVENT_FOCUS = { auto: [770, 350, 640, 350], agricultural: [0, 240, 560, 350], property: [330, 230, 560, 350], travel: [180, 40, 560, 350], business: [920, 230, 520, 330], life: [610, 290, 480, 310] };
const EVENT_ORDER = ['auto', 'property', 'agricultural', 'travel', 'business', 'life'];

const eventPanel = () => {
  const service = localized(SERVICES.find((item) => item.key === state.service));
  return `<p>${extra('items')[state.service][1]}</p><p class="helps"><span>${extra('helps')}</span><strong>${service.name}</strong></p><ul>${service.covers.slice(0, 4).map((cover) => `<li>${cover}</li>`).join('')}</ul><p class="small">${extra('depends')}</p><a class="button" href="#contact" data-pick="${state.service}">${t('askAbout')}</a>`;
};

const sharedEnd = (id) => `
  <section class="band" id="news"><h2>${t('newsTitle')}</h2>${newsNote()}<ul class="rows">${visiblePosts().map((post) => `<li><time datetime="${post[0]}">${formatDate(post[0])}</time>${postLink(post)}</li>`).join('')}</ul>${olderButton()}</section>
  ${id === 'about' ? `<section class="about-b" id="about"><img src="${OFFICE}" alt="${t('photoAlt')}"><div><h2>${t('aboutTitle')}</h2><p>${t('aboutText')}</p>${fiatCard()}${hoursTable()}${status()}</div></section>` : ''}
  <section class="band contact-b" id="contact"><div><h2>${t('contactTitle')}</h2>${contactDetails()}</div>${contactForm()}${mapFrame()}</section>`;

function VariantB() {
  return `
  ${header()}
  <main>
    <section class="hero-b" id="services">
      <div class="questions">
        <h1>${extra('hero')}</h1>
        <p>${extra('lead')}</p>
        <div class="asks">${EVENT_ORDER.map((key) => `<button data-service="${key}" aria-pressed="${key === state.service}">${extra('items')[key][0]}</button>`).join('')}</div>
      </div>
      <div class="theatre">${sceneMarkup(state.language, state.service)}<div class="answer" aria-live="polite">${eventPanel()}</div></div>
    </section>
    ${sharedEnd('about')}
  </main>${footer()}${callBar()}`;
}

const stopPicture = (key) => {
  const [x, y, width, height] = SERVICES.find((item) => item.key === key).focus;
  return sceneMarkup(state.language, '').replace('id="scene"', `class="crop" aria-hidden="true"`).replace('viewBox="0 60 1440 640"', `viewBox="${x} ${y} ${width} ${height}"`).replace('<g id="overlay"></g>', '').replaceAll('role="button" tabindex="0"', '').replaceAll(/data-service="\w+"/g, '');
};

const TOP_CAR = `<g id="route-car"><rect x="-52" y="-18" width="118" height="50" rx="12" fill="rgb(0 0 0 / .28)"/><path d="M-40-28h19v8h-19zM22-28h19v8H22zM-40 20h19v8h-19zM22 20h19v8H22z" fill="#1c1c1c"/><path d="M-50-24H40q16 2 18 12v24q-2 10-18 12h-90q-8-1-8-9v-30q0-8 8-9z" fill="#dde1de"/><path d="M-50 15h104q-3 8-14 9h-90q-8-1-8-9z" fill="#bac1be"/><path d="M56-19h6v38h-6zM-63-20h6v40h-6z" fill="#dfe6e6" stroke="#8d9a9b"/><path d="M-32-18q-7 18 0 36l11-3v-30zM21-19q9 19 0 38l-12-4v-30z" fill="url(#pane)"/><path d="M-20-21h27l-3 5h-22zM-20 21h27l-3-5h-22z" fill="url(#pane)"/><rect x="-20" y="-15" width="28" height="30" rx="4" fill="#e8ebe8" stroke="#b4bcb9" stroke-width="1.5"/><path d="M-12-12h12v24h-12z" fill="none" stroke="#c6d0d0" stroke-width="1.5"/><path d="M28-17q14-1 26 3M28 17q14 1 26-3M30 0h24M-36-16h-16M-36 16h-16" stroke="#bcc7c7" stroke-width="1.8" fill="none"/><path d="M14-25l3-7h6l-2 7zM14 25l3 7h6l-2-7z" fill="#dfe6e6" stroke="#8d9a9b"/><g fill="#fff1b8" stroke="#8d9a9b"><circle cx="56" cy="-15" r="3.500"/><circle cx="57" cy="-8" r="3"/><circle cx="57" cy="8" r="3"/><circle cx="56" cy="15" r="3.500"/></g><path d="M-59-20h4v10h-4zM-59 10h4v10h-4z" fill="#c11f2d"/><path d="M61-8h4V8h-4z" fill="#f2c230"/></g>`;

const topTree = (x, y, size, seed) => `<g transform="translate(${x} ${y}) rotate(${seed * 47})"><circle r="${size}" cx="${size * 0.2}" cy="${size * 0.24}" fill="rgb(0 0 0 / .2)"/>${repeat(7, (index) => `<circle r="${size * 0.48}" cx="${Math.cos(index * 0.9) * size * 0.55}" cy="${Math.sin(index * 0.9) * size * 0.55}" fill="var(--leaf)"/>`)}<circle r="${size * 0.6}" fill="var(--leaf)"/>${repeat(6, (index) => `<circle r="${size * 0.17}" cx="${(noise(seed + index) - 0.6) * size}" cy="${(noise(seed + index + 30) - 0.6) * size}" fill="var(--leaf-hi)"/>`)}</g>`;
const topBale = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-8" width="30" height="22" rx="4" fill="rgb(0 0 0 / .2)"/><rect x="-15" y="-11" width="30" height="22" rx="4" fill="var(--wheat)" stroke="var(--wheat-line)" stroke-width="2"/><path d="M-6-11v22M5-11v22" stroke="var(--wheat-line)" stroke-width="2"/></g>`;
const topHouse = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M-34-22h80v60h-80z" fill="rgb(0 0 0 / .2)"/><path d="M-40-28h80v28h-80z" fill="var(--roof)"/><path d="M-40 0h80v28h-80z" fill="var(--roof-shade)"/><path d="M-40-28h80v56h-80z" fill="url(#tiles)"/><path d="M-42 0h84" stroke="#c98a6c" stroke-width="4"/><path d="M16-18h11v11H16z" fill="#a4523c" stroke="#5f2a1c" stroke-width="2"/><path d="M-26-19h14v10h-14z" fill="url(#glass)" stroke="#fff" stroke-width="1.5"/></g>`;
const pond = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-84 4q-8-44 44-46 40-18 84 6 50 10 40 46-16 38-72 30-84 14-96-36z" fill="#c9b98a"/><path d="M-74 4q-6-36 40-38 36-16 74 6 42 8 34 38-14 30-62 24-76 12-86-30z" fill="#4f9fb8"/><path d="M-40-12h34M-14 6h44M14-18h26M-30 20h30" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><g fill="#5f9a46"><circle cx="-46" cy="6" r="8"/><circle cx="46" cy="14" r="7"/><circle cx="34" cy="22" r="6"/></g><circle cx="-46" cy="6" r="3" fill="#f4b6c8"/></g>`;

function VariantC() {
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
      <section class="finish" id="about"><img src="${OFFICE}" alt="${t('photoAlt')}"><div><h2>${extra('routeEnd')}</h2><p>${t('aboutText')}</p>${fiatCard()}${status()}<a class="button" href="${MAP_LINK}" target="_blank" rel="noopener">${t('directions')}</a></div></section>
    </div>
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
  const line = svg.querySelector('.asphalt');
  const length = line.getTotalLength();
  const samples = Array.from({ length: Math.ceil(length / 30) }, (_, index) => line.getPointAtLength(index * 30));
  const clear = (x, y, gap) => samples.every((point) => Math.hypot(point.x - x, point.y - y) > gap);
  const gap = narrow ? 44 : 100;
  const place = (count, seed, room, draw) => repeat(count, (index) => {
    const x = noise(index + seed) * width;
    const y = points[0][1] * 0.25 + noise(index + seed + 500) * (height - points[0][1] * 0.4);
    const underHeading = y < points[0][1] && Math.abs(x - width / 2) < Math.max(360, width * 0.3);
    return !underHeading && clear(x, y, gap + room) ? draw(x, y, index) : '';
  });
  const tufts = place(Math.round(height / 16), 300, -22, (x, y) => `<path d="M${x} ${y}l-4-8m4 8v-10m0 10 5-8" stroke="var(--tuft)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  const landmarkSpots = narrow ? [] : points.slice(1, -1).map(([x, y], index) => index % 2 ? [Math.max(70, x - 250), y + 40] : [Math.min(width - 70, x + 250), y - 30]);
  const landmarks = narrow ? '' : landmarkSpots.map(([x, y], index) => [pond, (left, top) => topHouse(left, top, 24), (left, top) => topBale(left, top) + topBale(left + 44, top + 26) + topBale(left - 8, top + 54)][index % 3](x, y)).join('');
  document.getElementById('fields').innerHTML += tufts + landmarks + place(Math.round(height / (narrow ? 90 : 46)), 20, 20, (x, y, index) => landmarkSpots.some(([left, top]) => Math.hypot(left - x, top - y) < 130) ? '' : topTree(x, y, (narrow ? 15 : 24) + noise(index) * (narrow ? 8 : 18), index));
  route = { line, from: points[0][1], to: points.at(-1)[1], scale: narrow ? 0.46 : 1, host };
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
  if (overlay) { overlay.innerHTML = OVERLAYS[state.service]; document.getElementById('scene').dataset.event = state.service; document.querySelector('.answer').innerHTML = eventPanel(); }
}
addEventListener('scroll', moveCar, { passive: true });
document.addEventListener('toggle', () => requestAnimationFrame(drawRoute), true);
document.fonts?.ready.then(() => drawRoute());
