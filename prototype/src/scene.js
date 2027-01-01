const PEOPLE = [
  [800, 1, '--coat-a'], [846, 0.94, '--coat-b'], [884, 0.62, '--coat-c'],
];

const person = ([x, scale, coat]) => `
  <g transform="translate(${x} 560) scale(${scale})">
    <ellipse cx="8" cy="2" rx="30" ry="6" fill="var(--shade)"/>
    <path d="M-11-46V0h9v-40h4V0h9v-46z" fill="var(--trouser)"/>
    <path d="M-17-84q17-14 34 0l3 42h-40z" fill="var(${coat})"/>
    <path d="M6-90q9 2 11 6l3 42H7z" fill="var(--shade)"/>
    <circle cy="-104" r="14" fill="#e9b894"/>
    <path d="M-15-104a15 15 0 0 1 30-2q-9-7-16-7t-14 9z" fill="#4a2f23"/>
  </g>`;

const DRAWINGS = {
  travel: `
    <path d="M60 196q130-34 260-50" stroke="#fff" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" fill="none" opacity=".8"/>
    <g transform="translate(400 130) rotate(-9)">
      <path d="M-20 4 22 66h22L32 4z" fill="var(--plane-shade)"/>
      <path d="M-86 0q4-20 40-20H62q34 2 44 20-12 16-44 16h-108q-30 0-40-16z" fill="#fff"/>
      <path d="M-86 0q4 16 40 16H62q32 0 44-16-60 8-192 0z" fill="var(--plane-shade)"/>
      <path d="M-82-6-106-46h24l30 28z" fill="var(--brand)"/>
      <path d="M-12-16 20-58h18L26-18z" fill="#fff"/>
      <path d="M80-10h14q7 4 10 8H80z" fill="#22404a"/>
      <path d="M-34-6H66" stroke="#22404a" stroke-width="6" stroke-dasharray="7 9"/>
    </g>`,
  agricultural: `
    <g>
      <path d="M52 432 122 384l70 48v66H52z" fill="var(--barn)"/>
      <path d="M192 432l52-14v66l-52 14z" fill="var(--barn-shade)"/>
      <path d="M40 436 122 376l52-12 82 52-62 20-72-48z" fill="var(--roof)"/>
      <path d="M98 498v-46h48v46z" fill="#3b2019"/>
      <path d="M98 452l48 46m0-46-48 46" stroke="#d8b08a" stroke-width="4"/>
    </g>
    <g transform="translate(330 548)">
      <ellipse cx="4" cy="28" rx="92" ry="9" fill="var(--shade)"/>
      <path d="M-46-62h56l8 42h-64z" fill="#cfe6ea"/>
      <path d="M-54-70h72v9h-72z" fill="var(--tractor)"/>
      <path d="M-50-64v46M8-62l8 42" stroke="var(--tractor)" stroke-width="6"/>
      <path d="M-62-24h130q12 0 12 12v24h-142z" fill="var(--tractor)"/>
      <path d="M-62 0H80v12H-62z" fill="var(--shade)"/>
      <path d="M52-58h8v36h-8z" fill="#333"/>
      <circle cx="-34" cy="-2" r="31" fill="#2b2b2b"/><circle cx="-34" cy="-2" r="14" fill="#f2c230"/>
      <circle cx="58" cy="10" r="19" fill="#2b2b2b"/><circle cx="58" cy="10" r="8" fill="#f2c230"/>
    </g>`,
  property: `
    <path d="M520 530h260l26 14H548z" fill="var(--shade)"/>
    <path d="M530 404h210v130H530z" fill="var(--wall)"/>
    <path d="M740 404l44 20v110h-44z" fill="var(--wall-shade)"/>
    <path d="M690 318h26v50h-26z" fill="#a4523c"/><path d="M686 312h34v9h-34z" fill="#7d3b2a"/>
    <path d="M512 410 596 330h112l90 88-12 12-60-20z" fill="var(--roof)"/>
    <path d="M708 330l90 88-12 12-60-20z" fill="var(--roof-shade)"/>
    <g fill="var(--window)" stroke="#fff" stroke-width="6"><path d="M552 430h44v44h-44zM674 430h44v44h-44z"/></g>
    <path d="M574 430v44m122-44v44" stroke="#fff" stroke-width="4"/>
    <path d="M618 448h36v86h-36z" fill="var(--brand)"/><circle cx="647" cy="494" r="3.5" fill="#f2c230"/>
    <path d="M608 534h56v7h-56z" fill="#cfc7b8"/>
    <g fill="var(--bush)"><circle cx="546" cy="524" r="18"/><circle cx="570" cy="528" r="14"/><circle cx="706" cy="526" r="17"/></g>`,
  life: PEOPLE.map(person).join(''),
  business: `
    <path d="M1040 536h340l26 12H1060z" fill="var(--shade)"/>
    <path d="M1288 262h34v130h-34z" fill="#a4523c"/><path d="M1310 262h12v130h-12z" fill="var(--shade)"/>
    <path d="M1284 262h42v12h-42z" fill="#7d3b2a"/>
    <path d="M1040 404h300v134h-300z" fill="var(--brick)"/>
    <path d="M1340 404l44 18v116h-44z" fill="var(--brick-shade)"/>
    <path d="M1030 404v-46l100-36v36l100-36v36l110-36v82z" fill="var(--roof)"/>
    <path d="M1340 322l48 88-4 14-44-20z" fill="var(--roof-shade)"/>
    <path d="M1076 372h204v36h-204z" fill="#fff"/>
    <text x="1178" y="399" text-anchor="middle" font-size="27" font-weight="800" letter-spacing="5" fill="#c11f2d">SZKŁO</text>
    <path d="M1064 448h152v90h-152z" fill="var(--window)" stroke="#fff" stroke-width="6"/>
    <path d="M1140 448v90" stroke="#fff" stroke-width="5"/>
    <path d="M1054 428h172l10 24h-192z" fill="var(--brand)"/>
    <path d="M1088 428h34l-2 24h-38zM1158 428h34l8 24h-38z" fill="#fff"/>
    <path d="M1090 532v-22q0-12 9-14v-16h8v16q9 2 9 14v22zM1164 532q-12-24 0-44h26q12 20 0 44z" fill="#7fc9d6"/>
    <path d="M1250 458h56v80h-56z" fill="#3a2b28"/><path d="M1258 466h40v34h-40z" fill="var(--window)"/>`,
  auto: `
    <g transform="translate(976 612)">
      <ellipse cx="4" cy="42" rx="176" ry="11" fill="var(--shade)"/>
      <path d="M-84-32-56-76q4-7 14-7H34q9 0 14 7l34 44z" fill="#e9eceb"/>
      <path d="M-72-34-48-72h40v38zM0-72h32q6 0 9 4l24 34H0z" fill="#2c4a54"/>
      <path d="M-48-72h12l-20 38h-16zM8-72h12L2-38v-20z" fill="#fff" opacity=".22"/>
      <path d="M-164-26q0-9 10-10l74-3H88l66 5q10 1 10 10v44h-328z" fill="#fbfbf8"/>
      <path d="M-164-2h328v22h-328z" fill="#cfd6d6"/>
      <path d="M-164-8h328" stroke="#98a5a6" stroke-width="3"/>
      <path d="M-4-36v54M-82-36v54M74-36v54" stroke="#b4bfc0" stroke-width="2"/>
      <path d="M-66-22h16M12-22h16" stroke="#7b8889" stroke-width="5" stroke-linecap="round"/>
      <path d="M-172 10h20v11h-20zM152 10h20v11h-20z" fill="#8d9a9b"/>
      <path d="M-166-24h9v16h-9z" fill="#f7d774"/><path d="M157-24h8v18h-8z" fill="#c11f2d"/>
      <path d="M-178 20h34v13h-34z" fill="#f2c230" stroke="#222" stroke-width="2"/>
      <g fill="#262626"><circle cx="-104" cy="20" r="25"/><circle cx="104" cy="20" r="25"/></g>
      <g fill="#d5dcdc"><circle cx="-104" cy="20" r="12"/><circle cx="104" cy="20" r="12"/></g>
      <g fill="#7b8889"><circle cx="-104" cy="20" r="4"/><circle cx="104" cy="20" r="4"/></g>
    </g>`,
};

const LABELS = { travel: [420, 236], agricultural: [200, 350], property: [650, 292], life: [846, 428], business: [1160, 290], auto: [976, 506] };

const furrows = Array.from({ length: 9 }, (_, index) => `<path d="M${index * 62 - 40} 720Q${index * 48 + 30} 560 ${index * 40 + 60} 470" />`).join('');

function sceneMarkup(language, active) {
  const spots = ['travel', 'agricultural', 'property', 'life', 'business', 'auto'].map((key) => {
    const service = SERVICES.find((item) => item.key === key)[language];
    const [x, y] = LABELS[key];
    const width = service.object.length * 11.5 + 40;
    return `<g class="spot" role="button" tabindex="0" data-service="${key}" aria-pressed="${key === active}" aria-label="${service.object}: ${service.name}">
      ${DRAWINGS[key]}
      <g class="tag" transform="translate(${x} ${y})"><path d="M-9 15h18L0 27z"/><rect x="${-width / 2}" y="-20" width="${width}" height="38" rx="19"/><text text-anchor="middle" y="6.5">${service.object}</text></g>
    </g>`;
  }).join('');
  return `<svg id="scene" viewBox="0 60 1440 640" preserveAspectRatio="xMidYMax slice">
    <defs><linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="440"><stop offset="0" stop-color="var(--sky-top)"/><stop offset="1" stop-color="var(--sky-low)"/></linearGradient></defs>
    <path d="M-400-400h2240v1000H-400z" fill="url(#sky)"/>
    <circle cx="1010" cy="130" r="50" fill="var(--sun)"/>
    <g class="stars" fill="#fff"><circle cx="120" cy="80" r="2.5"/><circle cx="640" cy="60" r="2"/><circle cx="820" cy="150" r="2.5"/><circle cx="1240" cy="90" r="2"/><circle cx="1360" cy="190" r="2.5"/><circle cx="560" cy="190" r="2"/><circle cx="1130" cy="200" r="2"/></g>
    <g class="clouds" fill="#fff"><path d="M1130 190q4-26 32-24 14-28 44-16 24-8 32 16 26 0 26 24z"/><path d="M640 120q4-20 26-18 14-20 36-10 20 0 22 28z"/></g>
    <path d="M-400 420Q-100 300 140 330T560 290 980 330t420-50 440 90v400H-400z" fill="var(--hill-far)"/>
    <path d="M912 352v-54h8v-22l12-26 12 26v22h8v54zM952 352v-26h60v26z" fill="var(--town)"/>
    <path d="M-400 440Q0 350 300 392t520-36 480 20 540-20v420H-400z" fill="var(--hill-mid)"/>
    <path d="M-400 480q600-80 1100-44t1140-10v340H-400z" fill="var(--grass)"/>
    <path d="M-400 486q420-44 800-22 96 100 130 160v140H-400z" fill="var(--wheat)"/>
    <g stroke="var(--wheat-line)" stroke-width="5" fill="none">${furrows}</g>
    <path d="M-400 592h2240v200H-400z" fill="var(--road)"/>
    <path d="M-400 586h2240v9H-400z" fill="var(--kerb)"/>
    <path d="M-400 690h2240" stroke="#fff" stroke-width="6" stroke-dasharray="60 44" opacity=".75"/>
    ${spots}
  </svg>`;
}
