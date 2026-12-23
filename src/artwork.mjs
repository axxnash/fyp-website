// Native vector artwork: crisp at any display density. These are system concepts.
const escapeXml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);

function definitions(id, accent) {
  return `<defs>
    <linearGradient id="${id}-steel" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#edf1e8"/><stop offset=".22" stop-color="#a4b2a7"/><stop offset=".48" stop-color="#e0e7dd"/><stop offset=".73" stop-color="#7d9387"/><stop offset="1" stop-color="#c2cec2"/></linearGradient>
    <linearGradient id="${id}-darksteel" x1="0" x2="1"><stop stop-color="#52675e"/><stop offset=".45" stop-color="#81958a"/><stop offset="1" stop-color="#354f45"/></linearGradient>
    <linearGradient id="${id}-bag" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c3b99c"/><stop offset=".38" stop-color="#a79b7a"/><stop offset="1" stop-color="#756c53"/></linearGradient>
    <linearGradient id="${id}-cap" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fffdf0"/><stop offset=".5" stop-color="#e7e3ce"/><stop offset="1" stop-color="#b7bca4"/></linearGradient>
    <linearGradient id="${id}-gill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#faf8e9"/><stop offset="1" stop-color="#d0d2bb"/></linearGradient>
    <radialGradient id="${id}-halo"><stop stop-color="${accent}" stop-opacity=".13"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <pattern id="${id}-grain" width="17" height="15" patternUnits="userSpaceOnUse"><path d="m2 3 3 1m5 7 4-2M1 13l2-1m10-9 2 1" stroke="#e9e3cb" stroke-opacity=".2" stroke-width="1.2"/><circle cx="7" cy="7" r="1" fill="#3c4430" opacity=".28"/></pattern>
    <filter id="${id}-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#071a11" flood-opacity=".25"/></filter>
    <g id="${id}-fan">
      <path d="M-4 12C-3 23 2 30 7 36L14 33C7 25 5 18 7 9Z" fill="#e4e5cc" stroke="#879780" stroke-width="1"/>
      <path d="M5 14C-10 17-33 9-44-5C-54-18-43-31-24-32C-4-33 12-17 14-4C16 5 13 11 5 14Z" fill="url(#${id}-cap)" stroke="#a8b39d" stroke-width="1"/>
      <path d="M5 12C-9 11-31 4-43-7C-30-4-15-5-3-10C6-14 11-11 14-4C15 3 12 9 5 12Z" fill="url(#${id}-gill)"/>
      <g fill="none" stroke="#aeb49d" stroke-width=".85" opacity=".8"><path d="M5 12Q-22 3-40-7M5 12Q-17-1-34-10M5 12Q-10-5-26-12M5 12Q-4-6-18-13M5 12Q2-5-10-13M5 12Q8-3-2-12M5 12Q12 0 5-10"/></g>
      <path d="M-43-10C-36-27-18-31-5-23" fill="none" stroke="#fffef5" stroke-opacity=".7" stroke-width="1.8"/>
    </g>
    <g id="${id}-oysters"><path d="M-10 35Q1 19 5 2M-1 36Q15 14 24 4M5 36Q-6 13-17 7" fill="none" stroke="#d5dac1" stroke-width="8" stroke-linecap="round"/><use href="#${id}-fan" transform="translate(-17 5) rotate(-21) scale(.82)"/><use href="#${id}-fan" transform="translate(22 0) rotate(83) scale(.73)"/><use href="#${id}-fan" transform="translate(0 -12) rotate(16) scale(.94)"/><use href="#${id}-fan" transform="translate(27 17) rotate(104) scale(.59)"/><use href="#${id}-fan" transform="translate(-14 21) rotate(-24) scale(.65)"/></g>
    <g id="${id}-block"><path d="M0 9Q0 0 10 0H62Q77 2 77 30Q77 59 62 60H10Q0 59 0 50Z" fill="url(#${id}-bag)" stroke="#d0cbb4" stroke-opacity=".5" stroke-width="1.3"/><path d="M0 9Q0 0 10 0H62Q77 2 77 30Q77 59 62 60H10Q0 59 0 50Z" fill="url(#${id}-grain)"/><ellipse cx="60" cy="30" rx="18" ry="29" fill="#969477" stroke="#c6cbb2" stroke-opacity=".55"/><ellipse cx="62" cy="30" rx="11" ry="18" fill="#465444"/><ellipse cx="63" cy="30" rx="6" ry="11" fill="#172e22"/><path d="M8 8Q26 3 45 6M7 53Q27 58 46 53M9 4V56" stroke="#e6e6d2" stroke-opacity=".35" fill="none"/></g>
  </defs>`;
}

function atmosphere(id) {
  return `<ellipse cx="312" cy="263" rx="292" ry="239" fill="url(#${id}-halo)"/><g stroke="#e1edda" stroke-opacity=".055" stroke-width="1"><path d="M55 105H590M55 185H590M55 265H590M55 345H590M55 425H590"/><path d="M100 65V455M210 65V455M320 65V455M430 65V455M540 65V455"/></g><ellipse cx="309" cy="437" rx="244" ry="21" fill="#061c13" opacity=".27"/>`;
}

function fasteners(x, y, w, h) {
  return [[x+5,y+7],[x+w-5,y+7],[x+5,y+h-7],[x+w-5,y+h-7]].map(([cx,cy]) => `<circle cx="${cx}" cy="${cy}" r="2.1" fill="#243e31" stroke="#ced6c6" stroke-width=".7"/>`).join('');
}

function rack(id, wide = false) {
  const right = wide ? 443 : 420;
  return `<g filter="url(#${id}-shadow)">
    <path d="M96 114 123 94H${right+27}L${right} 114Z" fill="#72887b" stroke="#b1c0b0" stroke-width="1"/>
    <path d="M${right} 114 ${right+27} 94V401L${right} 423Z" fill="#405d4d" stroke="#8da391" stroke-width="1"/>
    <path d="M123 99V400M${right+20} 100V400" stroke="#9bad9e" stroke-opacity=".42" stroke-width="7"/>
    <path d="M105 250 132 229H${right+19}L${right-8} 250ZM105 386 132 365H${right+19}L${right-8} 386Z" fill="#5f7b68" stroke="#a1b19e" stroke-width="1"/>
    <path d="M105 250H${right-8}V260H105ZM105 386H${right-8}V396H105Z" fill="url(#${id}-steel)" stroke="#597463" stroke-width="1"/>
    <path d="M98 114H110V429H98ZM${right-11} 114H${right+1}V429H${right-11}ZM95 112H${right+4}V124H95Z" fill="url(#${id}-steel)" stroke="#b8c5b5" stroke-width=".7"/>
    <path d="M94 428H116V435H94ZM${right-16} 428H${right+7}V435H${right-16}Z" fill="#82988a" stroke="#b4c3b1" stroke-width=".8"/>
    ${[124,251,388,414].map(y => `<circle cx="104" cy="${y}" r="2.2" fill="#2b4938"/><circle cx="${right-5}" cy="${y}" r="2.2" fill="#2b4938"/>`).join('')}
  </g>`;
}

function projectBlocks(id, mushrooms = false) {
  return [161,297].map((y,row) => [124,219,314].map((x,column) => `<g transform="translate(${x} ${y})"><use href="#${id}-block"/>${mushrooms ? `<use href="#${id}-oysters" transform="translate(63 22) scale(${row===0&&column===1?'.68':'.56'})"/>` : ''}</g>`).join('')).join('');
}

function oysterCast(id) {
  return `${atmosphere(id)}${rack(id)}${projectBlocks(id,true)}
    <g transform="translate(322 134)"><rect width="64" height="62" rx="8" fill="#1a3526" stroke="#92aa8f" stroke-width="1.5"/><circle cx="32" cy="31" r="24" fill="#122b1c" stroke="#5f7e60"/><g fill="#91a68a"><path d="M31 29C10 25 12 8 22 9C31 10 36 18 31 29ZM35 31C39 10 56 13 55 23C54 32 45 37 35 31ZM32 35C53 39 50 56 40 54C31 53 26 45 32 35ZM28 32C24 53 7 50 9 40C10 31 18 26 28 32Z"/></g><circle cx="32" cy="31" r="5" fill="#d7e3cd"/>${fasteners(0,0,64,62)}</g>
    <path d="M378 111V82H489V155" stroke="#a0bd8d" stroke-opacity=".6" stroke-width="2" fill="none"/>
    <g transform="translate(349 76)"><rect width="58" height="34" rx="7" fill="#d4dec8" stroke="#e1e8d8"/><path d="M11 10V25M17 10V25M23 10V25M29 10V25" stroke="#728a69" stroke-width="2"/><circle cx="45" cy="17" r="4" fill="#6b895d"/></g>
    <g transform="translate(460 165)" filter="url(#${id}-shadow)"><path d="M0 9 11 0H111L101 9Z" fill="#d3ddc8"/><path d="M101 9 111 0V144L101 155Z" fill="#758e71"/><rect y="9" width="101" height="146" rx="9" fill="#e0e7d3" stroke="#f2f4e8"/><rect x="11" y="24" width="79" height="67" rx="5" fill="#173829" stroke="#69896b"/><text x="50.5" y="42" text-anchor="middle" fill="#b7cf9f" font-size="8" letter-spacing="1.1">ENVIRONMENT</text><g fill="none" stroke="#c3dfab" stroke-width="1.7" stroke-linecap="round"><path d="M24 54v15m0-15a3 3 0 0 0-6 0v15a5 5 0 1 0 6 0M48 54C43 61 40 64 40 68a8 8 0 0 0 16 0c0-4-3-7-8-14ZM65 62h13m-13 7h13m-11 7h9"/></g><text x="50.5" y="111" text-anchor="middle" fill="#355739" font-size="9" font-weight="600">IoT CONTROLLER</text><path d="M23 128H78M23 134H78" stroke="#839a79" stroke-width="2"/>${fasteners(0,9,101,146)}</g>
    <g fill="none" stroke="#bfd49d" stroke-width="2" stroke-linecap="round"><path d="M505 132q12-12 24 0M499 125q18-19 36 0M493 118q24-25 48 0"/><circle cx="517" cy="139" r="2" fill="#bfd49d" stroke="none"/></g>
    <path d="M460 278H443V350H416" fill="none" stroke="#b4cb92" stroke-opacity=".75" stroke-width="2" stroke-dasharray="4 5"/>
    <g transform="translate(458 350)"><rect width="116" height="46" rx="8" fill="#132d20" stroke="#66855a"/><text x="58" y="19" text-anchor="middle" fill="#d5e4c4" font-size="10" font-weight="600">SENSOR NETWORK</text><text x="58" y="34" text-anchor="middle" fill="#b0c59f" font-size="9">Temperature · RH · CO₂</text></g>`;
}

function miteScan(id) {
  return `${atmosphere(id)}${rack(id,true)}${projectBlocks(id)}
    <g fill="none" stroke="#a7c8ba" stroke-opacity=".7"><path d="M80 114V424M456 114V424" stroke-width="8"/><path d="M79 126V410M455 126V410" stroke="#213f3b" stroke-width="2"/><path d="M73 132V403M462 132V403" stroke="#d6e5d8" stroke-width="1"/></g>
    <g transform="translate(62 83)"><rect width="37" height="37" rx="5" fill="#708b80" stroke="#c6d8ca"/><rect x="6" y="6" width="25" height="25" rx="4" fill="#234842" stroke="#9abbb0"/><circle cx="18.5" cy="18.5" r="8" fill="#132d29" stroke="#b9d4c6"/><circle cx="18.5" cy="18.5" r="3" fill="#d1ded0"/></g>
    <path d="M81 96H458" fill="none" stroke="#193a33" stroke-width="7"/><path d="M83 94H455" fill="none" stroke="#a6c1b3" stroke-width="1"/>
    <g filter="url(#${id}-shadow)"><rect x="68" y="241" width="399" height="17" rx="4" fill="url(#${id}-steel)" stroke="#d4e3d6"/><rect x="75" y="245" width="385" height="4" rx="2" fill="#537c6d"/><rect x="71" y="233" width="20" height="34" rx="4" fill="#99b6a6" stroke="#d4e3d6"/><rect x="445" y="233" width="20" height="34" rx="4" fill="#99b6a6" stroke="#d4e3d6"/><rect x="267" y="233" width="51" height="34" rx="5" fill="#9cb7a7" stroke="#d6e5d7"/><path d="M272 243H313M272 256H313" stroke="#507969" stroke-width="2"/><rect x="276" y="260" width="34" height="49" rx="6" fill="#d6e2d2" stroke="#f2f5e9"/><rect x="270" y="278" width="47" height="32" rx="7" fill="#21443b" stroke="#a2c3ad"/><circle cx="293.5" cy="294" r="11" fill="#0c2420" stroke="#94bbaa" stroke-width="2"/><circle cx="293.5" cy="294" r="6" fill="#487f76" stroke="#c9e9d1" stroke-width="1"/><circle cx="291" cy="291" r="2" fill="#f1fff1"/></g>
    <path d="M285 309 250 350H323L301 309Z" fill="#9ed9bf" fill-opacity=".11" stroke="#abdfc0" stroke-opacity=".47" stroke-width="1"/><g fill="none" stroke="#b4e0bf" stroke-width="2" stroke-linecap="round"><path d="M251 322v-6h8M307 316h8v6M315 351v6h-8M259 357h-8v-6"/></g>
    <path d="M319 251H482V190" stroke="#87bfa8" stroke-width="2" stroke-dasharray="4 5" fill="none" opacity=".75"/>
    <g transform="translate(486 132)" filter="url(#${id}-shadow)"><rect width="106" height="125" rx="10" fill="#d5e1d1" stroke="#ecf2e6"/><rect x="10" y="11" width="86" height="83" rx="5" fill="#183b34"/><path d="M23 30v-7h12M71 23h12v7M83 75v7H71M35 82H23v-7" stroke="#94cdb1" stroke-width="1.5" fill="none"/><ellipse cx="53" cy="53" rx="17" ry="21" fill="#698f72" opacity=".6"/><ellipse cx="53" cy="53" rx="9" ry="12" fill="#162c23"/><path d="M39 47h28M40 59h26M46 34l14 37" stroke="#aec9a1" stroke-width=".9" opacity=".7"/><text x="53" y="112" text-anchor="middle" fill="#345d4b" font-size="10" font-weight="700">COMPUTER VISION</text></g>
    <g transform="translate(478 344)"><path d="M0 10H13V0M13 10V23H0M22 0H35V13M22 23H35V10" fill="none" stroke="#9fd2b6" stroke-width="2"/><text x="0" y="48" fill="#e0ebdc" font-size="12" font-weight="600">XY camera gantry</text><text x="0" y="65" fill="#b1ccbf" font-size="10">Block-by-block inspection</text></g>`;
}

function harvesting(id) {
  const irisBlades = Array.from({length:6},(_,i) => `<path transform="rotate(${i*60} 350 278)" d="M350 207A71 71 0 0 1 411.5 242.5L378 278Q364 255 341 254L320 229Z" fill="${i%2?'#879d8b':'#c2cdb8'}" stroke="#405b48" stroke-width="1.4"/>`).join('');
  return `${atmosphere(id)}
    <g filter="url(#${id}-shadow)"><path d="M96 385H451L477 370H121Z" fill="#69816c" stroke="#b6c4a9"/><path d="M96 385H451V398H96Z" fill="url(#${id}-steel)" stroke="#8b9e80"/><path d="M111 398V437M434 398V437" stroke="url(#${id}-steel)" stroke-width="13"/><path d="M107 437H125M425 437H444" stroke="#9db28f" stroke-width="5"/><path d="M115 235H302V330H115Z" fill="url(#${id}-bag)" stroke="#c0baa0"/><path d="M115 235H302V330H115Z" fill="url(#${id}-grain)"/><ellipse cx="115" cy="282.5" rx="29" ry="47.5" fill="#998f73" stroke="#d0c8ac"/><ellipse cx="120" cy="282.5" rx="18" ry="36" fill="#ad9d79" stroke="#c2b994"/><path d="M136 241Q203 230 290 241M135 324Q209 332 292 323" fill="none" stroke="#e1d8b8" stroke-opacity=".4" stroke-width="2"/><path d="M282 235H332V331H282Z" fill="url(#${id}-darksteel)" stroke="#b7c7ac"/><ellipse cx="329" cy="283" rx="27" ry="49" fill="#2b4433" stroke="#b5c6aa" stroke-width="3"/><path d="M296 240V327M304 237V330" stroke="#d7dfc8" stroke-opacity=".52"/><path d="M159 344V382M286 344V382" stroke="url(#${id}-steel)" stroke-width="12"/><path d="M143 344H307" stroke="#aebca1" stroke-width="8"/></g>
    <path d="M209 157 331 210 383 226 246 159Z" fill="#e2bc8b" fill-opacity=".065" stroke="#d1ae7c" stroke-opacity=".28" stroke-dasharray="4 5"/>
    <g transform="translate(183 111)"><path d="M24 56V102" stroke="#81967c" stroke-width="7"/><path d="M11 102H39" stroke="#c1ccaf" stroke-width="5"/><rect width="65" height="45" rx="7" fill="#d1dbc1" stroke="#f1f1dc"/><rect x="42" y="10" width="30" height="25" rx="5" fill="#385541" stroke="#aebfa0"/><circle cx="59" cy="22.5" r="10" fill="#142b1e" stroke="#b6c9a7"/><circle cx="59" cy="22.5" r="5" fill="#6a8c75"/><circle cx="57" cy="20" r="1.5" fill="#eff6dc"/><path d="M10 12H26M10 18H26M10 24H26" stroke="#849778" stroke-width="2"/></g>
    <path d="M350 278Q342 248 339 228M351 278Q370 247 383 226M350 278Q324 258 312 242" fill="none" stroke="#d9dec2" stroke-width="14" stroke-linecap="round"/>
    <g filter="url(#${id}-shadow)"><circle cx="350" cy="278" r="91" fill="url(#${id}-steel)" stroke="#e0e5ce" stroke-width="2"/><circle cx="350" cy="278" r="77" fill="#284331" stroke="#6f896e" stroke-width="2"/>${irisBlades}<circle cx="350" cy="278" r="28" fill="#1c3524" stroke="#d6dfc4" stroke-width="1.2"/><path d="M350 306V281Q348 264 340 253" fill="none" stroke="#d9dec2" stroke-width="10"/>${[0,60,120,180,240,300].map(a => `<g transform="rotate(${a} 350 278)"><circle cx="350" cy="195" r="3.5" fill="#4b634a" stroke="#dbe3c9"/><path d="M348 195H352" stroke="#dce6cc"/></g>`).join('')}<path d="M270 322 263 366H282L292 347M415 338 425 366H442L433 320" fill="url(#${id}-darksteel)" stroke="#adbea0"/></g>
    <use href="#${id}-oysters" transform="translate(345 209) scale(1.22)"/>
    <g transform="translate(449 137)"><rect width="88" height="55" rx="7" fill="#d0d9bf" stroke="#e9ebd5"/><path d="M8 10H30V45H8Z" fill="#627a59"/><path d="M14 15H24M14 21H24M14 27H24M14 33H24M14 39H24" stroke="#b8c9a3" stroke-width="2"/><rect x="34" y="9" width="45" height="37" rx="5" fill="#879b72" stroke="#d6dec2"/><circle cx="56.5" cy="27.5" r="11" fill="#3b5639" stroke="#c3d2ac"/><path d="M56 39V66L20 105" stroke="#bbc8a3" stroke-width="8" fill="none"/><path d="M56 39V66L20 105" stroke="#eff0d7" stroke-opacity=".55" stroke-width="2" fill="none"/><circle cx="20" cy="105" r="6" fill="#d4ddbe" stroke="#627c51" stroke-width="2"/>${fasteners(0,0,88,55)}</g>
    <path d="M513 193V323H528V354" fill="none" stroke="#c39a69" stroke-width="2.5" stroke-linejoin="round"/>
    <g transform="translate(477 356)"><rect width="100" height="60" rx="8" fill="#253e2b" stroke="#b4b58b"/><rect x="9" y="10" width="25" height="25" rx="3" fill="#b5b891"/><path d="M14 15H29M14 20H29M14 25H24" stroke="#3d5a3e" stroke-width="2"/><text x="65" y="28" text-anchor="middle" fill="#e7e6cc" font-size="11" font-weight="600">ESP32</text><path d="M10 46H88" stroke="#80946a" stroke-width="2"/><path d="M17 0V-5M27 0V-5M37 0V-5M47 0V-5M57 0V-5M17 60V65M27 60V65M37 60V65M47 60V65M57 60V65" stroke="#c7caa6" stroke-width="2"/></g>
    <g fill="#e4e6cc"><text x="451" y="103" font-size="12" font-weight="600">Actuated iris cutter</text><path d="M450 112H527" stroke="#d0b17f" stroke-opacity=".5"/><text x="89" y="195" font-size="10" letter-spacing="1">MATURITY CAMERA</text></g>`;
}

export function art(project) {
  const type = String(project.id);
  const id = `concept-${type.replace(/[^a-zA-Z0-9_-]/g,'-')}`;
  const isOyster = type === 'oystercast';
  const isMite = type === 'mitescan';
  const accent = isOyster ? '#c9dc9a' : isMite ? '#acd8bd' : '#dfc394';
  const title = isOyster ? 'OysterCast system concept: cultivation rack, environmental sensors and IoT controller' : isMite ? 'MiteScan system concept: substrate blocks and rack-mounted XY camera gantry' : 'Automated harvesting system concept: maturity camera, pipe-mounted iris cutter, actuator and ESP32';
  const drawing = isOyster ? oysterCast(id) : isMite ? miteScan(id) : harvesting(id);
  return `<svg class="concept-art" viewBox="25 55 590 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${id}-title" focusable="false"><title id="${id}-title">${escapeXml(title)}</title>${definitions(id,accent)}<g font-family="Segoe UI,Arial,sans-serif">${drawing}</g></svg>`;
}
