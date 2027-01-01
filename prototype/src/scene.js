const noise = (seed) => { const value = Math.sin(seed * 12.9898) * 43758.5453; return value - Math.floor(value); };
const repeat = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');

const SCENE_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="440"><stop offset="0" stop-color="var(--sky-top)"/><stop offset="1" stop-color="var(--sky-low)"/></linearGradient>
  <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hill-far)"/><stop offset=".5" stop-color="var(--sky-low)"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--window-hi)"/><stop offset="1" stop-color="var(--window)"/></linearGradient>
  <linearGradient id="pane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d8794"/><stop offset=".5" stop-color="#2c4a54"/><stop offset="1" stop-color="#1b323a"/></linearGradient>
  <linearGradient id="bodywork" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eef1ef"/><stop offset="1" stop-color="#b9c4c5"/></linearGradient>
  <linearGradient id="fiat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceeec"/><stop offset=".55" stop-color="#d8dcd9"/><stop offset="1" stop-color="#b4bbb8"/></linearGradient>
  <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb9be"/><stop offset=".65" stop-color="#eef3f5"/><stop offset="1" stop-color="#66737a"/></linearGradient>
  <linearGradient id="redwork" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2404c"/><stop offset="1" stop-color="#9a1724"/></linearGradient>
  <linearGradient id="fuselage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef3f5"/><stop offset="1" stop-color="var(--plane-shade)"/></linearGradient>
  <linearGradient id="crop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wheat)"/><stop offset="1" stop-color="var(--wheat-line)"/></linearGradient>
  <pattern id="bricks" width="28" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h28M0 8h28M7 0v8M21 8v8" stroke="rgb(60 20 10 / .3)" stroke-width="1.3" fill="none"/></pattern>
  <pattern id="tiles" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M0 1q4 9 8 0q4 9 8 0M-8 7q4 9 8 0q4 9 8 0q4 9 8 0" stroke="rgb(30 8 0 / .32)" stroke-width="1.5" fill="none"/></pattern>
  <pattern id="planks" width="13" height="40" patternUnits="userSpaceOnUse"><path d="M0 0v40" stroke="rgb(40 8 0 / .38)" stroke-width="1.6"/><path d="M6 6v9M9 24v7" stroke="rgb(40 8 0 / .2)"/></pattern>
  <pattern id="plaster" width="22" height="18" patternUnits="userSpaceOnUse"><path d="M3 4h5M14 12h4M10 16h2" stroke="rgb(90 70 40 / .16)" stroke-width="1.3"/></pattern>
  <pattern id="gravel" width="46" height="30" patternUnits="userSpaceOnUse"><path d="M5 6h3M22 14h2M38 5h3M14 24h3M33 23h2" stroke="rgb(255 255 255 / .17)" stroke-width="2"/><path d="M12 11h2M29 27h3M42 17h2" stroke="rgb(0 0 0 / .2)" stroke-width="2"/></pattern>
</defs></svg>`;

const windowFrame = (x, y, width, height, flowers = true) => `<g>
  <path d="M${x - 15} ${y - 2}h12v${height + 4}h-12zM${x + width + 3} ${y - 2}h12v${height + 4}h-12z" fill="var(--brand)"/>
  <path d="${repeat(6, (index) => `M${x - 13} ${y + 4 + index * 7.5}h8M${x + width + 5} ${y + 4 + index * 7.5}h8`)}" stroke="rgb(0 0 0 / .28)" stroke-width="1.5"/>
  <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#glass)"/>
  <path d="M${x} ${y}h13q-1 20-13 30zM${x + width} ${y}h-13q1 20 13 30z" fill="#fff" opacity=".75"/>
  <path d="M${x + 16} ${y + height}l16-${height - 4}h6l-16 ${height - 4}z" fill="#fff" opacity=".3"/>
  <path d="M${x} ${y}h${width}v${height}h-${width}zM${x + width / 2} ${y}v${height}M${x} ${y + height * 0.42}h${width}" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M${x - 5} ${y + height + 2}h${width + 10}v5h-${width + 10}z" fill="#d8d0c0"/>
  ${flowers ? `<path d="M${x - 1} ${y + height + 5}h${width + 2}l-4 11h-${width - 6}z" fill="#7a4a2c"/>${repeat(7, (index) => `<circle cx="${x + 2 + index * (width - 4) / 6}" cy="${y + height + 2 + (index % 2) * 3}" r="4.3" fill="${['#d9333f', '#f4f0e6', '#f2a72e'][index % 3]}"/><path d="M${x + 4 + index * (width - 6) / 6} ${y + height + 6}l-4 5 6-1z" fill="var(--bush)"/>`)}` : ''}</g>`;

const spruce = (x, y, size) => `<path d="M${x - 1.5} ${y}v5h3v-5z" fill="#3b2a1a"/><path d="M${x} ${y - size * 2}l${size * 0.42} ${size * 0.8}h-${size * 0.2}l${size * 0.35} ${size * 0.65}h-${size * 0.2}l${size * 0.35} ${size * 0.6}h-${size * 1.44}l${size * 0.35}-${size * 0.6}h-${size * 0.2}l${size * 0.35}-${size * 0.65}h-${size * 0.2}z" fill="var(--spruce)"/><path d="M${x} ${y - size * 2}l${size * 0.42} ${size * 0.8}h-${size * 0.2}l${size * 0.35} ${size * 0.65}h-${size * 0.2}l${size * 0.35} ${size * 0.6}h-${size * 0.72}z" fill="var(--shade)"/>`;

const leafyTree = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">
  <ellipse cx="12" cy="2" rx="58" ry="8" fill="var(--shade)"/>
  <path d="M-9 2q5-40 2-78l-20-26 5-3 20 20 2-34h7l1 34 20-26 5 4-20 32q-3 40 6 77z" fill="#6b4630"/><path d="M4 2q-2-50 3-76l3 0q-3 40 9 76z" fill="rgb(0 0 0 / .22)"/>
  <path d="M-66-92q-22-34 10-52-2-42 42-42 30-30 60-4 40-4 40 34 30 22 6 54-6 32-44 26-28 24-56 4-46 10-58-20z" fill="var(--leaf)"/>
  <path d="M90-154q24 20 2 52-6 32-44 26-28 24-56 4-30 8-46-8 50 8 76-18 50 2 68-56z" fill="var(--shade)"/>
  <g fill="var(--leaf-hi)">${repeat(20, (index) => `<path d="M${-50 + noise(index + 3) * 104} ${-170 + noise(index + 40) * 78}q8-7 15 0-7 7-15 0z"/>`)}</g>
  <g fill="#d9333f">${repeat(9, (index) => `<circle cx="${-46 + noise(index + 71) * 110}" cy="${-156 + noise(index + 90) * 70}" r="4.5"/>`)}</g></g>`;

const smoke = (x, y) => `<g class="smoke" fill="#fff" opacity=".55"><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x + 12}" cy="${y - 15}" r="10"/><circle cx="${x + 29}" cy="${y - 31}" r="13"/></g>`;

const eyes = (gap = 5) => `<circle cx="-${gap}" cy="-105" r="1.8" fill="#222"/><circle cx="${gap}" cy="-105" r="1.8" fill="#222"/><path d="M-4-98q4 4 8 0" stroke="#8c3f32" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-9-101h3m12 0h3" stroke="#e08f78" stroke-width="2.4" stroke-linecap="round"/>`;

const FAMILY = `
  <g transform="translate(800 560)"><ellipse cx="8" cy="2" rx="30" ry="6" fill="var(--shade)"/>
    <path d="M-12-46V-2h10v-38h5v38h10v-44z" fill="var(--trouser)"/><path d="M-16-3h15v6h-18q0-5 3-6zM2-3h13q6 1 6 6H2z" fill="#4a2c1a"/>
    <path d="M-15-84l-9 38 6 2 9-30zM15-84l15 34-6 3-14-28z" fill="var(--coat-a)"/><circle cx="-21" cy="-42" r="4.5" fill="#e9b894"/><circle cx="28" cy="-46" r="4.5" fill="#e9b894"/>
    <path d="M-17-82q17-14 34 0l2 40h-38z" fill="var(--coat-a)"/><path d="M6-88q9 2 11 6l2 40H8z" fill="var(--shade)"/><path d="M-6-88 0-78l6-10 3 4-9 14-9-14z" fill="#fff"/><path d="M0-72v30" stroke="rgb(0 0 0 / .35)" stroke-width="1.5"/><path d="M-13-58h9v9h-9zM5-58h9v9H5z" fill="none" stroke="rgb(0 0 0 / .3)" stroke-width="1.4"/>
    <path d="M-4-94h8v8h-8z" fill="#d79f7b"/><circle cy="-104" r="14" fill="#e9b894"/>${eyes()}<path d="M-15-103a15 15 0 0 1 30-3q-5-6-10-6-8 4-16 0-3 2-4 9z" fill="#4a2f23"/><path d="M-11-97q11 14 22 0-1 9-11 9t-11-9z" fill="#4a2f23" opacity=".55"/></g>
  <g transform="translate(846 560) scale(.95)"><ellipse cx="8" cy="2" rx="30" ry="6" fill="var(--shade)"/>
    <path d="M-14-106q-4 30-7 40l12 4h20l11-4q-6-16-7-42z" fill="#8a4b22"/><path d="M-10-40V-2h8v-36h4v36h8v-38z" fill="#33414d"/><path d="M-13-3h12v6h-15q0-5 3-6zM2-3h11q5 1 5 6H2z" fill="#a3182a"/>
    <path d="M-14-84l-14 34 6 3 13-27zM14-84l11 38-6 2-10-30z" fill="var(--coat-b)"/><circle cx="-25" cy="-46" r="4.3" fill="#efc3a2"/><circle cx="22" cy="-42" r="4.3" fill="#efc3a2"/>
    <path d="M-15-82q15-12 30 0l7 52h-44z" fill="var(--coat-b)"/><path d="M5-88q8 2 10 6l7 52H7z" fill="var(--shade)"/><path d="M-18-56h36v5h-36z" fill="#12283f"/><g fill="#fff" opacity=".7">${repeat(8, (index) => `<circle cx="${-13 + (index * 11) % 29}" cy="${-46 + (index % 3) * 6}" r="1.5"/>`)}</g><path d="M-7-88q7 7 14 0v6q-7 6-14 0z" fill="#f2c230"/>
    <circle cy="-104" r="13.5" fill="#efc3a2"/>${eyes()}<path d="M-15-98q-3-24 15-24t15 24q-2-12-10-16-12 6-17 6-2 4-3 10z" fill="#8a4b22"/></g>
  <g transform="translate(888 560) scale(.63)"><ellipse cx="8" cy="2" rx="30" ry="6" fill="var(--shade)"/>
    <path d="M-12-46V-2h10v-36h5v36h10v-44z" fill="#3c6ea5"/><path d="M-16-4h15v7h-18q0-6 3-7zM2-4h13q6 1 6 7H2z" fill="#fff"/><path d="M-15-82l-13 24 6 4 11-16zM15-82l12 34-6 2-10-26z" fill="var(--coat-c)"/><circle cx="-27" cy="-54" r="5" fill="#efc3a2"/><circle cx="24" cy="-44" r="5" fill="#efc3a2"/>
    <path d="M-17-82q17-14 34 0l2 42h-38z" fill="var(--coat-c)"/><path d="M6-88q9 2 11 6l2 42H8z" fill="var(--shade)"/><path d="M-17-68h35v6h-35zM-18-54h37v6h-37z" fill="#fff" opacity=".8"/><circle cy="-104" r="15" fill="#efc3a2"/>${eyes(6)}<path d="M-17-106q2-18 17-18t17 18z" fill="#c11f2d"/><path d="M8-108h17q0 4-5 4H8z" fill="#8d1420"/></g>
  <g transform="translate(766 560)"><ellipse cx="0" cy="1" rx="24" ry="4" fill="var(--shade)"/><path d="M-16-20q-10-4-10-14" stroke="#a8682f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-18-24h27l8-10h12l8 6-2 6-10 2-5 8v12h-6v-10h-20V0h-6v-10q-7-4-6-14z" fill="#b97636"/><path d="M15-34l-4-8 9 5z" fill="#7d4a1d"/><circle cx="23" cy="-29" r="1.7" fill="#222"/><circle cx="36" cy="-27" r="2.2" fill="#222"/><path d="M11-27l8 9" stroke="#c11f2d" stroke-width="3.5"/><path d="M-8-24h10q0 9-8 9z" fill="#fff" opacity=".75"/></g>`;

const wheel = (x, y, size) => `<g transform="translate(${x} ${y})"><circle r="${size}" fill="#1f2022"/><circle r="${size * 0.82}" fill="none" stroke="#3b3d40" stroke-width="2"/><circle r="${size * 0.6}" fill="#8c9899"/><circle r="${size * 0.54}" fill="#dfe6e6"/>${repeat(8, (index) => `<path d="M0-${size * 0.2}v-${size * 0.24}" stroke="#7b8889" stroke-width="2.5" stroke-linecap="round" transform="rotate(${index * 45})"/>`)}<circle r="${size * 0.19}" fill="#9aa6a7"/><circle r="${size * 0.09}" fill="#5f6b6c"/></g>`;

const tractorWheel = (x, y, size) => `<g transform="translate(${x} ${y})"><circle r="${size}" fill="none" stroke="#1c1c1c" stroke-width="7" stroke-dasharray="7 4.5"/><circle r="${size - 2}" fill="#2b2b2b"/><circle r="${size * 0.68}" fill="none" stroke="#454545" stroke-width="2"/><circle r="${size * 0.5}" fill="#f2c230"/><circle r="${size * 0.36}" fill="#cf9a14"/>${repeat(6, (index) => `<circle r="2" cy="-${size * 0.26}" fill="#5b4208" transform="rotate(${index * 60})"/>`)}<circle r="${size * 0.13}" fill="#f2c230"/></g>`;

const hayBale = (x, y, size) => `<g transform="translate(${x} ${y})"><ellipse cx="4" cy="${size}" rx="${size * 1.6}" ry="5" fill="var(--shade)"/><path d="M0-${size}h${size * 1.1}a${size} ${size} 0 0 1 0 ${size * 2}H0z" fill="var(--wheat-line)"/><path d="M${size * 0.4}-${size}v${size * 2}M${size * 0.9}-${size}v${size * 2}" stroke="rgb(90 55 0 / .35)" stroke-width="1.5"/><circle r="${size}" fill="var(--wheat)"/><path d="M0-${size * 0.7}a${size * 0.7} ${size * 0.7} 0 1 1-${size * 0.6} ${size * 0.35}M0-${size * 0.35}a${size * 0.35} ${size * 0.35} 0 1 0 ${size * 0.3} ${size * 0.2}" fill="none" stroke="rgb(110 70 0 / .5)" stroke-width="2"/></g>`;

const hubcap = (x, y, rx, ry) => `<g transform="translate(${x} ${y}) scale(${rx / 100} ${ry / 100})"><circle r="118" fill="#222427"/><circle r="104" fill="none" stroke="#3d4044" stroke-width="5"/><circle r="80" fill="#c3cbcc"/><circle r="72" fill="#eef1f1"/>${repeat(10, (index) => `<ellipse cy="-55" rx="8" ry="11" fill="#55606a" transform="rotate(${index * 36})"/>`)}<circle r="40" fill="#cfd6d7" stroke="#98a3a5" stroke-width="4"/><ellipse cx="-10" cy="-12" rx="17" ry="12" fill="#fff"/></g>`;

// Front three-quarter view of Łukasz's Fiat 125p, plate RK 21A.
const FIAT = `<g transform="translate(-193.5 -97.6) scale(.194)"><g transform="matrix(1 .083 0 1 0 -60)">
  <path d="M1700 544h60l2 80h-56z" fill="#26282b"/>
  <path d="M88 372q6-26 50-42l350-36 130-188q20-28 70-32l320-12q330-2 420 22 40 12 60 40l92 156 190 16q54 8 58 44l4 112-24 16-8 62-56 14-26 4L1726 562C1726 487 1665 431 1590 437C1515 443 1454 509 1454 584L905 630C905 555 844 499 769 505C694 511 633 577 633 652L510 606 436 576 118 524 92 476z" fill="url(#fiat)" stroke="#9aa3a2" stroke-width="5"/>
  <path d="M100 368q10-22 44-32l354-40 430 12-376 104-40 10z" fill="#c9cfcd"/><path d="M512 412l416-104M955 330l8 260q2 40-40 46" fill="none" stroke="#aab2b1" stroke-width="5"/>
  <path d="M520 272 622 124q16-22 52-24l306-2-42 196-26 10-366-22z" fill="url(#pane)"/>
  <path d="M1045 120h160l32 170-228 10-34-10zM1232 112h148q20 2 34 22l82 144-232 8z" fill="url(#pane)"/>
  <g fill="#a33b33"><path d="M1060 292q10-46 90-42l78 6 6 34z"/><path d="M1262 282q20-36 96-34l42 30z"/></g>
  <circle cx="1128" cy="186" r="36" fill="#e9b894"/><path d="M1090 182q4-50 44-48t40 42l-22-14-44 4z" fill="#6b625c"/><path d="M1070 290q6-62 60-62t68 62z" fill="#245e9c"/>
  <g fill="none" stroke="#5d6668" stroke-width="7"><ellipse cx="880" cy="258" rx="46" ry="40"/><path d="M500 272l80-12 22 8M610 272l86-14 66 30" /></g>
  <path d="M640 120h70L600 280h-46zM1260 122h40l-36 160h-30z" fill="#fff" opacity=".22"/>
  <path d="M520 272 622 124q16-22 52-24l306-2-42 196-26 10-366-22zM1045 120h160l32 170-228 10-34-10zM1232 112h148q20 2 34 22l82 144-232 8zM1400 128l24 152" fill="none" stroke="#e8eded" stroke-width="9"/>
  <path d="M1510 236h46v28h-46z" fill="#8d9698"/>
  <path d="M962 310v278h320V300M1282 300l6 256 148-12M1500 282q30 60 30 150" fill="none" stroke="#9ba4a3" stroke-width="5"/>
  <path d="M960 485L1826 413" stroke="#fff" stroke-width="14"/><path d="M960 498L1826 426" stroke="#7d888a" stroke-width="7"/>
  <path d="M905 607L1454 561" stroke="#eef2f2" stroke-width="22"/><path d="M905 621L1454 575" stroke="#7d888a" stroke-width="7"/>
  <g stroke="#6d797a" stroke-width="5" fill="#eef2f2"><rect x="1216" y="336" width="62" height="18" rx="9"/><rect x="1486" y="322" width="62" height="18" rx="9"/><path d="M1002 262l62-6v40l-56 6zM996 302l-8 24h20l4-24z"/></g>
  <circle cx="570" cy="420" r="13" fill="#f29a2e"/><circle cx="1782" cy="354" r="9" fill="#9aa3a2"/>
  <path d="M96 396l440 28v100l-424-44z" fill="#3a4043"/>
  <path d="${repeat(9, (index) => `M106 ${406 + index * 9}l420 ${24 + index}`)}" stroke="#cfd6d7" stroke-width="3.5" fill="none"/>
  <g fill="#eef6f7" stroke="#b9c2c3" stroke-width="9"><circle cx="150" cy="446" r="32"/><circle cx="212" cy="450" r="32"/><circle cx="424" cy="462" r="36"/><circle cx="486" cy="468" r="36"/></g>
  <g fill="#fff"><circle cx="140" cy="436" r="9"/><circle cx="202" cy="440" r="9"/><circle cx="413" cy="451" r="10"/><circle cx="475" cy="457" r="10"/></g>
  <path d="M86 398l18-2 8 50-16 4zM500 426l26 2 12 52-26 2z" fill="#f29a2e"/><path d="M280 428h18v38h-18z" fill="#a3182a"/>
  <g fill="#6a332e" stroke="#3d1c19" stroke-width="5"><rect x="168" y="444" width="52" height="74" rx="24"/><rect x="304" y="458" width="56" height="78" rx="26"/></g>
  <path d="M88 520L520 576 640 594 638 656 540 682 190 636Q104 624 94 574Z" fill="url(#fiat)" stroke="#5d686d" stroke-width="7" stroke-linejoin="round"/>
  <path d="M430 622l150 20M428 640l120 16" stroke="#5d686d" stroke-width="7" stroke-linecap="round"/>
  <path d="M66 486q4-26 40-22l422 52 84-16q32-2 28 30-2 26-30 34l-80 20q-12 3-26 1l-412-54q-30-6-26-45z" fill="url(#chrome)" stroke="#3c474c" stroke-width="9"/>
  <path d="M84 490l442 56 92-18" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
  <g fill="url(#chrome)" stroke="#3c474c" stroke-width="8"><rect x="140" y="454" width="36" height="112" rx="17"/><rect x="424" y="490" width="38" height="116" rx="18"/></g>
  <path d="M1776 446l74-6q22 12 6 30l-80 12z" fill="#e4e9e9" stroke="#79858a" stroke-width="6"/>
  <path d="M204 568l176 21v62l-176-21z" fill="#f7c72f" stroke="#17170f" stroke-width="6"/><path d="M207 571l21 3v56l-21-3z" fill="#245e9c"/><text x="300" y="625" transform="rotate(7 300 610)" text-anchor="middle" font-size="46" font-weight="800" fill="#17170f">RK 21A</text>
  </g>
  <path d="M633 645a136 136 0 0 1 272 0z" fill="#1d1f22"/><path d="M1454 645a136 136 0 0 1 272 0z" fill="#1d1f22"/>
  ${hubcap(769, 645, 100, 100)}${hubcap(1590, 645, 100, 100)}
</g>`;

const DRAWINGS = {
  travel: `
    <path d="M60 196q130-34 245-49M76 212q120-32 226-47" stroke="#fff" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" fill="none" opacity=".75"/>
    <g transform="translate(400 130) rotate(-9)">
      <path d="M-12-16 20-60h16L26-18z" fill="#dfe8eb"/><path d="M-82-4-108-10l-8-14h18l24 10z" fill="var(--plane-shade)"/>
      <path d="M-86 0q4-20 40-20H62q34 2 44 20-12 16-44 16h-108q-30 0-40-16z" fill="url(#fuselage)"/>
      <path d="M-83 3q40 5 90 5t96-4q-4 4-9 6-50 6-90 6-60 0-87-13z" fill="var(--brand)"/><path d="M-80 1q90 7 184 1" stroke="#c11f2d" stroke-width="2.4" fill="none"/>
      <path d="M-82-6-106-48h24l32 29z" fill="var(--brand)"/><path d="M-98-48h16l10 9h-21z" fill="#c11f2d"/><path d="M-90-28 -66-13" stroke="#fff" stroke-width="2" opacity=".6"/>
      <path d="M80-12h12q8 5 12 9H82z" fill="#22404a"/><path d="M90-12v9" stroke="#fff" stroke-width="1.6"/>
      ${repeat(13, (index) => `<rect x="${-44 + index * 8.4}" y="-10" width="4.8" height="7" rx="2.2" fill="#22404a"/>`)}
      <path d="M68-14h8V6h-8zM-58-13h8V6h-8z" fill="none" stroke="#9db0b8" stroke-width="1.5"/>
      <path d="M-20 4 22 68h20L32 4z" fill="var(--plane-shade)"/><path d="M-20 4 22 68h6L-6 4z" fill="#fff" opacity=".45"/><path d="M8 24h27M20 44h18" stroke="#8fa3ab" stroke-width="1.5"/><path d="M22 68h20l2 7H28z" fill="#c11f2d"/>
      <g transform="translate(30 34)"><path d="M-14-7h26q7 1 7 7t-7 7h-26z" fill="#eef3f5"/><path d="M12-7q7 1 7 7t-7 7q-4-7 0-14z" fill="#33464e"/><path d="M-14 1h26v6h-26z" fill="var(--shade)"/></g>
    </g>`,
  agricultural: `
    <g>
      <ellipse cx="150" cy="500" rx="130" ry="9" fill="var(--shade)"/>
      <path d="M252 378h38v118h-38z" fill="#b9c3c6"/><path d="M272 378h18v118h-18z" fill="var(--shade)"/><path d="M250 380q2-24 21-24t21 24z" fill="#8d9a9e"/><path d="M252 400h38M252 424h38M252 448h38M252 472h38" stroke="#7c898d" stroke-width="2"/><path d="M258 380v116m7-116v116" stroke="#64727a" stroke-width="1.5"/>
      <path d="M52 432 122 384l70 48v66H52z" fill="var(--barn)"/><path d="M52 432 122 384l70 48v66H52z" fill="url(#planks)"/>
      <path d="M192 432l52-14v66l-52 14z" fill="var(--barn-shade)"/><path d="M192 432l52-14v66l-52 14z" fill="url(#planks)"/>
      <path d="M52 489h140v10H52zM192 489l52-14v10l-52 14z" fill="#8a8378"/><path d="M66 489v10m20-10v10m22-10v10m20-10v10m22-10v10m20-10v10" stroke="#5f594f" stroke-width="1.5"/>
      <path d="M40 436 122 376l52-12 82 52-62 20-72-48z" fill="var(--roof)"/><path d="M122 376l52-12 82 52-62 20z" fill="url(#tiles)"/><path d="M40 436 122 376l72 60" fill="none" stroke="#f1e6d3" stroke-width="5"/>
      <path d="M108 410h28v22h-28z" fill="#2b1712" stroke="#f1e6d3" stroke-width="4"/><path d="M110 430q6-12 12-8t12-4v12z" fill="var(--wheat)"/>
      <path d="M94 498v-50h56v50z" fill="#5c2f21" stroke="#f1e6d3" stroke-width="4"/><path d="M96 450l52 46m0-46-52 46M122 448v50" stroke="#f1e6d3" stroke-width="3.5"/>
      <path d="M210 440l18-5v22l-18 5z" fill="url(#glass)" stroke="#f1e6d3" stroke-width="3"/>
      <path d="M122 376v-14m-9 4h18m-14-4 12-5" stroke="#333" stroke-width="2.2"/>
    </g>
    ${hayBale(40, 520, 15)}${hayBale(62, 530, 17)}
    <g transform="translate(152 548)"><ellipse cx="2" cy="25" rx="42" ry="5" fill="var(--shade)"/><path d="M-32-16h54l8-8h15l8 11-5 10h-12l-4 8v20h-7V10h-37v15h-7V10l-6-4z" fill="#f7f3ea"/><path d="M-22-16h20q2 14-10 15t-10-15zM8-16h12q0 14-8 16-9-4-4-16z" fill="#3a2a22"/><path d="M-32-14q-9 8-5 22" stroke="#3a2a22" stroke-width="2.5" fill="none"/><path d="M34-24l-4-7m11 7 5-6" stroke="#d8c9a5" stroke-width="3"/><path d="M45-7h8l-4 7h-8z" fill="#e6a79b"/><circle cx="41" cy="-15" r="1.9" fill="#222"/><path d="M-4 10h12v5H-4z" fill="#e6a79b"/></g>
    <g transform="translate(330 548)">
      <ellipse cx="4" cy="28" rx="92" ry="9" fill="var(--shade)"/>
      <path d="M-44-62h52l8 42h-60z" fill="url(#glass)"/><path d="M-30-20v-16h15v16z" fill="#33363a"/><path d="M-8-22l7-13" stroke="#333" stroke-width="3"/><path d="M-6-37 6-32" stroke="#222" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-20" cy="-48" r="7.5" fill="#e9b894"/><path d="M-29-50q1-8 9-8t9 7l7 1v2h-25z" fill="#245e9c"/><path d="M-29-38q9-6 17 0l12 2v5h-29z" fill="#c9573f"/>
      <path d="M-56-71h76q4 0 4 5v4h-82q-2-8 2-9z" fill="var(--tractor)"/><path d="M-56-71h76q3 0 4 3h-82z" fill="#fff" opacity=".25"/><path d="M-50-63v46M8-62l8 42M-20-62v42" stroke="var(--tractor)" stroke-width="5"/>
      <path d="M-62-24H62q16 1 18 14v22h-142z" fill="var(--tractor)"/><path d="M-62 0H80v12H-62z" fill="var(--shade)"/><path d="M18-21h44q12 1 15 9H18z" fill="#fff" opacity=".18"/>
      <path d="M26-14h34M26-9h34M26-4h34" stroke="rgb(0 0 0 / .35)" stroke-width="2.4"/><path d="M69-14h11V8H69z" fill="#253a2c"/><path d="M72-12v18m4-18v18" stroke="#8ba392" stroke-width="1.4"/><circle cx="77" cy="-15" r="4.5" fill="#fff1b8" stroke="#555" stroke-width="1.5"/>
      <path d="M50-56h7v36h-7z" fill="#3c3f42"/><path d="M48-44h11v16H48z" fill="#5a5f63"/><path d="M50-56l9-5v5z" fill="#3c3f42"/><path d="M-70-10q4-30 36-30t38 26l-7 2q-5-20-31-20T-62-8z" fill="var(--tractor)" stroke="rgb(0 0 0 / .25)" stroke-width="1.5"/>
      ${tractorWheel(-34, -2, 30)}${tractorWheel(58, 10, 18)}
    </g>`,
  property: `
    <path d="M520 530h260l26 14H548z" fill="var(--shade)"/>
    <path d="M530 404h210v130H530z" fill="var(--wall)"/><path d="M530 404h210v130H530z" fill="url(#plaster)"/><path d="M530 404h210v12H530z" fill="var(--shade)"/>
    <path d="M740 404l44 20v110h-44z" fill="var(--wall-shade)"/><path d="M530 520h210v14H530zM740 520h44v14h-44z" fill="#9b9182"/><path d="M548 520v14m26-14v14m26-14v14m66-14v14m24-14v14m26-14v14m40-14v14" stroke="#6f6658" stroke-width="1.5"/>
    <path d="M690 306h26v60h-26z" fill="#a4523c"/><path d="M690 306h26v60h-26z" fill="url(#bricks)"/><path d="M706 306h10v60h-10z" fill="var(--shade)"/><path d="M686 300h34v8h-34z" fill="#7d3b2a"/>${smoke(704, 288)}
    <path d="M512 410 596 330h112l90 88-12 12-60-20z" fill="var(--roof)"/><path d="M512 410 596 330h112l32 80z" fill="url(#tiles)"/>
    <path d="M708 330l90 88-12 12-60-20z" fill="var(--roof-shade)"/><path d="M596 330h112" stroke="#c98a6c" stroke-width="5" stroke-linecap="round"/><path d="M510 410h218" stroke="#e7e1d3" stroke-width="6" stroke-linecap="round"/><path d="M736 412v108" stroke="#d9d2c2" stroke-width="5"/>
    <path d="M612 392v-28l24-20 24 20v28z" fill="var(--wall)"/><path d="M604 368l32-28 32 28" fill="none" stroke="var(--roof-shade)" stroke-width="7" stroke-linejoin="round"/><rect x="624" y="364" width="24" height="24" fill="url(#glass)" stroke="#fff" stroke-width="3.5"/><path d="M636 364v24" stroke="#fff" stroke-width="2.5"/>
    ${windowFrame(556, 430, 40, 42)}${windowFrame(680, 430, 36, 42)}
    <path d="M754 440l18 7v34l-18-5z" fill="url(#glass)" stroke="#fff" stroke-width="3"/>
    <path d="M610 438h52v8h-52z" fill="var(--roof-shade)"/><path d="M616 446h40v88h-40z" fill="#fff"/><path d="M620 450h32v84h-32z" fill="var(--brand)"/><path d="M625 456h9v24h-9zM638 456h9v24h-9z" fill="url(#glass)"/><path d="M625 488h9v34h-9zM638 488h9v34h-9z" fill="rgb(0 0 0 / .2)"/><circle cx="648" cy="496" r="3" fill="#f2c230"/>
    <path d="M664 456h7v10h-7z" fill="#f7d774" stroke="#333" stroke-width="1.5"/><path d="M602 532h68v6h-68zM596 538h80v6h-80z" fill="#cfc7b8"/><path d="M596 543h80v2h-80z" fill="var(--shade)"/>
    <path d="M606 546h60l16 42h-92z" fill="#d9c9a5"/><path d="M604 556h26m12 4h22M598 572h30m16 5h28" stroke="#a8946a" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="var(--bush)"><circle cx="540" cy="528" r="14"/><circle cx="558" cy="525" r="17"/><circle cx="580" cy="530" r="13"/><circle cx="694" cy="528" r="15"/><circle cx="714" cy="526" r="17"/></g><g fill="#f4b6c8">${repeat(14, (index) => `<circle cx="${(index < 8 ? 532 : 682) + noise(index + 8) * (index < 8 ? 56 : 44)}" cy="${514 + noise(index + 20) * 22}" r="2.7"/>`)}</g>
    <g stroke="#f7f3ea" stroke-width="5" stroke-linecap="round">${repeat(8, (index) => `<path d="M${500 + index * 12} 582v-24"/>`)}${repeat(6, (index) => `<path d="M${690 + index * 12} 582v-24"/>`)}<path d="M496 566h92M496 576h92M686 566h68M686 576h68" stroke-width="3.5"/></g>
    <g transform="translate(600 584)"><path d="M-3-24h5v24h-5z" fill="#6b4630"/><path d="M-11-38h20v14h-20z" fill="#c11f2d"/><path d="M-11-34h20" stroke="#fff" stroke-width="1.5"/></g>`,
  life: FAMILY,
  business: `
    <path d="M1040 536h340l26 12H1060z" fill="var(--shade)"/>
    <path d="M1288 256h34v136h-34z" fill="#a4523c"/><path d="M1288 256h34v136h-34z" fill="url(#bricks)"/><path d="M1308 256h14v136h-14z" fill="var(--shade)"/><path d="M1284 254h42v12h-42zM1286 276h38v6h-38z" fill="#7d3b2a"/>${smoke(1306, 240)}
    <path d="M1040 404h300v134h-300z" fill="var(--brick)"/><path d="M1040 404h300v134h-300z" fill="url(#bricks)"/>
    <path d="M1340 404l44 18v116h-44z" fill="var(--brick-shade)"/><path d="M1340 404l44 18v116h-44z" fill="url(#bricks)"/><path d="M1352 444l20 8v36l-20-5z" fill="url(#glass)" stroke="#e9e1d2" stroke-width="3"/>
    <path d="M1030 404v-46l100-36v36l100-36v36l110-36v82z" fill="var(--roof)"/><path d="M1030 404v-46l100-36v36l100-36v36l110-36v82z" fill="url(#tiles)"/><path d="M1030 358l100-36v36l100-36v36l110-36" fill="none" stroke="#c98a6c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M1340 322l48 88-4 14-44-20z" fill="var(--roof-shade)"/>
    <path d="M1072 368h212v42h-212z" fill="#7d1420"/><path d="M1076 372h204v34h-204z" fill="#fffaf0"/><text x="1178" y="399" text-anchor="middle" font-size="27" font-weight="800" letter-spacing="5" fill="#c11f2d">SZKŁO</text>
    <g stroke="#333" stroke-width="2.5" fill="#f7d774"><path d="M1100 368v-9q0-5 8-5M1178 368v-9q0-5 8-5M1250 368v-9q0-5 8-5" fill="none"/><path d="M1104 354h12l3 7h-18zM1182 354h12l3 7h-18zM1254 354h12l3 7h-18z"/></g>
    <path d="M1064 446h152v92h-152z" fill="url(#glass)"/><path d="M1066 484h148v4h-148zM1066 528h148v8h-148z" fill="#8a5a35"/>
    <g stroke="#fff" stroke-opacity=".8" stroke-width="1.5"><path d="M1078 484v-12q0-5 3-6v-7h6v7q3 1 3 6v12z" fill="#3f9fb0"/><path d="M1100 484l-3-18h16l-3 18z" fill="#d9333f"/><path d="M1122 484q-9-9 0-20h11q9 11 0 20z" fill="#7b5bb0"/><path d="M1152 466h13q0 10-5 11v5h4v2h-11v-2h4v-5q-5-1-5-11z" fill="#8ed3df"/><path d="M1172 466h13q0 10-5 11v5h4v2h-11v-2h4v-5q-5-1-5-11z" fill="#8ed3df"/><path d="M1194 484v-20h13v20z" fill="#57a86b"/>
      <path d="M1080 528v-14q0-9 7-11v-10h8v10q7 2 7 11v14z" fill="#57a86b"/><path d="M1114 528q-12-18 0-32h14q12 14 0 32z" fill="#3f9fb0"/><path d="M1154 528q-13-20 1-34l-4-4h20l-4 4q14 14 1 34z" fill="#f2a72e"/><path d="M1184 528l-4-26h24l-4 26z" fill="#8ed3df"/></g>
    <g stroke="#57a86b" stroke-width="2"><path d="M1188 502q-2-14-8-16m12 16v-20m4 20q2-12 8-14"/></g><g fill="#d9333f"><circle cx="1180" cy="485" r="4"/><circle cx="1192" cy="481" r="4"/><circle cx="1204" cy="487" r="4"/></g>
    <path d="M1070 536l34-88h12l-34 88zM1150 536l34-88h6l-34 88z" fill="#fff" opacity=".22"/><path d="M1064 446h152v92h-152zM1140 446v92" fill="none" stroke="#f7f3ea" stroke-width="6"/>
    <path d="M1054 426h172l10 24h-192z" fill="var(--brand)"/><path d="M1088 426h34l-2 24h-38zM1158 426h34l8 24h-38z" fill="#fff"/><path d="M1044 450h38q0 9-19 9t-19-9zM1120 450h42q0 9-21 9t-21-9zM1200 450h36q0 9-18 9t-18-9z" fill="var(--brand)"/><path d="M1082 450h38q0 9-19 9t-19-9zM1162 450h38q0 9-19 9t-19-9z" fill="#fff"/><path d="M1054 426h172l2 5h-176z" fill="#fff" opacity=".25"/>
    <path d="M1246 452h64v86h-64z" fill="#f7f3ea"/><path d="M1252 458h52v80h-52z" fill="#4a2f25"/><path d="M1259 465h38v42h-38z" fill="url(#glass)"/><path d="M1264 478h28v13h-28z" fill="#fff"/><path d="M1268 485h20" stroke="#23803f" stroke-width="3"/><path d="M1278 465l-10 13m10-13 10 13" stroke="#333" stroke-width="1.2"/><path d="M1259 514h38v17h-38z" fill="rgb(0 0 0 / .25)"/><path d="M1300 496v14" stroke="#f2c230" stroke-width="3.5" stroke-linecap="round"/><path d="M1242 537h72v6h-72z" fill="#cfc7b8"/>
    <g><path d="M1318 522h18l-3 17h-12z" fill="#c9573f"/><path d="M1327 522q-16-8-12-26 8 4 12 16 1-18 8-24 6 16-4 34z" fill="var(--bush)"/></g>`,
  auto: `
    <g transform="translate(976 612)">
      <ellipse cx="2" cy="45" rx="180" ry="11" fill="var(--shade)"/>
      ${FIAT}
    </g>`,
};

const LABELS = { travel: [420, 236], agricultural: [200, 350], property: [650, 292], life: [846, 428], business: [1160, 290], auto: [976, 506] };

const forest = repeat(54, (index) => {
  const x = index * 27 - 10 + noise(index) * 16;
  const slope = 424 - 30 * Math.sin((x / 1440) * 5.6 + 0.4);
  return x > 640 && x < 1040 ? '' : spruce(x, slope + noise(index + 9) * 12, 13 + noise(index + 31) * 9);
});

const town = `<g>
  <path d="M912 352v-54h8v-22l12-30 12 30v22h8v54z" fill="var(--town)"/><path d="M932 246v-14m-5 5h10" stroke="var(--town)" stroke-width="2.5"/><path d="M932 276v76h20v-54h-8v-22l-12-30z" fill="var(--shade)"/><circle cx="932" cy="290" r="5" fill="#f4eccb"/><path d="M932 287v3h2" stroke="#333" stroke-width="1"/><path d="M926 308h4v12h-4zM936 308h4v12h-4z" fill="var(--window)"/>
  <path d="M952 356v-32l30-16 30 16v32z" fill="var(--town)"/>${repeat(4, (index) => `<path d="M${960 + index * 12} 334q3-6 6 0v10h-6z" fill="var(--window)"/>`)}
  ${[[700, 378, 1], [738, 372, 0], [772, 376, 2], [808, 366, 1], [846, 370, 0], [878, 362, 2], [1016, 366, 0]].map(([x, y, tone]) => `<path d="M${x} ${y}h30v18h-30z" fill="${['#f0e2c8', '#e5c9a5', '#dcd8d0'][tone]}"/><path d="M${x - 4} ${y}l19-15 19 15z" fill="var(--roof)"/><path d="M${x + 5} ${y + 5}h6v6h-6zM${x + 19} ${y + 5}h6v6h-6z" fill="var(--window)"/><path d="M${x + 20} ${y}h10v18h-10z" fill="var(--shade)"/>`).join('')}</g>`;

const furrows = repeat(13, (index) => `<path d="M${index * 46 - 60} 600Q${index * 40 + 6} 540 ${index * 34 + 40} 468"/>`);
const ears = repeat(90, (index) => { const x = noise(index + 200) * 510 - 10; const y = 476 + noise(index + 400) * 104; return x > 300 + (y - 460) * 1.7 ? '' : `<path d="M${x} ${y}v-9m0 2-3-4m3 1 3-4"/>`; });
const meadow = repeat(70, (index) => { const x = 560 + noise(index + 600) * 880; const y = 486 + noise(index + 700) * 92; return `<path d="M${x} ${y}l-3-7m3 7v-9m0 9 4-7" stroke="var(--tuft)" stroke-width="2" fill="none" stroke-linecap="round"/>${index % 4 ? '' : `<circle cx="${x + 9}" cy="${y - 4}" r="2.8" fill="${['#fff', '#f2c230', '#e06a8a'][index % 3]}"/>`}`; });

const streetLamp = `<g transform="translate(1016 588)"><path d="M-3 0v-150h6V0z" fill="#3a444a"/><path d="M-6 0v-22h12V0z" fill="#2b3338"/><path d="M0-140q-22-2-24-18m24 18q22-2 24-18" stroke="#3a444a" stroke-width="4" fill="none"/><path d="M-32-160h16l-3-14h-10zM16-160h16l-3-14H19z" fill="#fff3c4" stroke="#3a444a" stroke-width="2"/><path d="M-34-160h20l-4 5h-12zM14-160h20l-4 5H18zM-30-174h12l-6-6zM18-174h12l-6-6z" fill="#3a444a"/></g>`;
const townSign = `<g transform="translate(1408 588)"><path d="M-22 0v-60h4V0zM14 0v-60h4V0z" fill="#8a969b"/><rect x="-44" y="-86" width="84" height="30" rx="3" fill="#1d7a46" stroke="#fff" stroke-width="2.5"/><text x="-2" y="-65" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">Krosno</text></g>`;

const cloud = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 0q-26-2-24-22 2-16 22-16 6-26 36-24 14-22 44-12 22 6 24 26 28-2 30 20 2 26-24 28z" fill="#fff"/><path d="M-20-8q20 4 44-2 22 8 46 0 30 6 60-8-4 18-22 18H0q-16 0-20-8z" fill="var(--cloud-shade)"/></g>`;

function sceneMarkup(language, active) {
  const spots = ['travel', 'agricultural', 'property', 'life', 'business', 'auto'].map((key) => {
    const service = SERVICES.find((item) => item.key === key)[language];
    return `<g class="spot" role="button" tabindex="0" data-service="${key}" aria-pressed="${key === active}" aria-label="${service.object}: ${service.name}">${DRAWINGS[key]}</g>`;
  });
  return `<svg id="scene" viewBox="0 60 1440 640" preserveAspectRatio="xMidYMid slice">
    <path d="M-400-400h2240v1000H-400z" fill="url(#sky)"/>
    <circle cx="150" cy="112" r="68" fill="var(--sun)" opacity=".22"/><circle cx="150" cy="112" r="46" fill="var(--sun)"/>
    <g class="stars" fill="#fff">${repeat(38, (index) => `<circle cx="${noise(index + 50) * 1440}" cy="${66 + noise(index + 150) * 190}" r="${1 + noise(index + 250) * 1.8}"/>`)}</g>
    <g class="clouds">${cloud(1120, 176, 1)}${cloud(640, 122, 0.72)}${cloud(840, 210, 0.55)}${cloud(1330, 110, 0.5)}</g>
    <path d="M700 196q7-8 13 0 7-8 13 0M742 180q6-7 11 0 6-7 11 0M724 222q5-6 9 0 5-6 9 0" stroke="var(--town)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-400 400Q-60 250 200 316T620 262 1000 312t440-62 400 90v400H-400z" fill="url(#far)" opacity=".7"/>
    <path d="M-400 420Q-100 300 140 340T560 300 980 340t420-50 440 90v400H-400z" fill="var(--hill-far)"/>
    <path d="M-400 440Q0 350 300 392t520-36 480 20 540-20v420H-400z" fill="var(--hill-mid)"/>
    <path d="M560 372q120-22 240-16 60 30 40 60H560zM1080 356q140 6 260 18l60 50h-340z" fill="var(--field-a)" opacity=".55"/>
    ${town}${forest}
    <path d="M-400 480q600-80 1100-44t1140-10v340H-400z" fill="var(--grass)"/><path d="M560 462q380-40 880-20v24q-460-28-880 20z" fill="#fff" opacity=".09"/>
    <path d="M-400 486q420-44 800-22 96 100 130 160v140H-400z" fill="url(#crop)"/>
    <g stroke="var(--wheat-line)" stroke-width="5" fill="none" opacity=".7">${furrows}</g><g stroke="rgb(120 75 0 / .5)" stroke-width="1.8" fill="none">${ears}</g>
    ${meadow}<g class="standing-tree">${leafyTree(474, 560, 0.72)}</g>
    <path d="M-400 592h2240v200H-400z" fill="var(--road)"/><path d="M-400 592h2240v200H-400z" fill="url(#gravel)"/>
    <path d="M-400 584h2240v11H-400z" fill="var(--kerb)"/><path d="${repeat(56, (index) => `M${index * 40 - 400} 584v11`)}" stroke="rgb(0 0 0 / .25)" stroke-width="1.5"/><path d="M-400 595h2240v5H-400z" fill="rgb(0 0 0 / .2)"/>
    <path d="M-400 690h2240" stroke="#fff" stroke-width="6" stroke-dasharray="60 44" opacity=".78"/><ellipse cx="420" cy="648" rx="27" ry="8" fill="#3b4246" stroke="#20262a" stroke-width="2"/><path d="M402 648h36m-31-4h26m-26 8h26" stroke="#667177" stroke-width="1.6"/>
    ${spots.slice(0, 5).join('')}${streetLamp}${townSign}${spots[5]}<g id="overlay"></g>
  </svg>`;
}
