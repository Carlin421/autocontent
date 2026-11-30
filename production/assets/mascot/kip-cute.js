// Mascot v3 ("cute"): kawaii proportions in the LinkEdu Game style.
// Big wide head, big low-set eyes with double highlights, tiny bean snout,
// ω mouth, blush, chubby small body, stubby limbs. Kangaroo cues come from the
// leaf ears, big feet, thick tail and pouch, not from a long snout.
// Usage: kip({look, pose, expression}) -> SVG string (viewBox 0 0 400 480)

const INK = '#1D1B3A';
const SW = 6;
const LOOKS = {
  orange: {body: '#FF8A2B', light: '#FFF1E2', ear: '#FFB8A0', blush: '#FF6F7D'},
  blue: {body: '#4B74FF', light: '#EEF2FF', ear: '#B9C8FF', blush: '#FF7D9A'},
  cream: {body: '#F4B76A', light: '#FFF6E8', ear: '#FFC4A8', blush: '#FF7D7D'},
};
const st = (w = SW) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

function ear(side, c) {
  const m = (x) => 200 + side * (x - 200);
  // leaf-shaped, rounded tip, angled outward
  const outer = `M${m(140)} 128 C ${m(104)} 108, ${m(78)} 60, ${m(92)} 30 C ${m(106)} 6, ${m(150)} 26, ${m(170)} 66 C ${m(180)} 88, ${m(182)} 108, ${m(178)} 120 Z`;
  const inner = `M${m(146)} 112 C ${m(118)} 96, ${m(102)} 64, ${m(110)} 46 C ${m(120)} 32, ${m(146)} 48, ${m(160)} 76 C ${m(166)} 90, ${m(166)} 102, ${m(162)} 110 Z`;
  // tilt outward so the ears splay like a kangaroo's, not stand up like a bunny's
  return `<g transform="rotate(${-side * 26} ${m(160)} 122)"><path d="${outer}" fill="${c.body}" ${st()}/><path d="${inner}" fill="${c.ear}"/></g>`;
}

function eye(cx, cy, expr) {
  if (expr === 'happy-closed') return `<path d="M${cx - 16} ${cy + 4} Q${cx} ${cy - 16} ${cx + 16} ${cy + 4}" fill="none" ${st(7)}/>`;
  return `<ellipse cx="${cx}" cy="${cy}" rx="19" ry="24" fill="${INK}"/>` +
    `<circle cx="${cx + 6}" cy="${cy - 9}" r="8" fill="#fff"/><circle cx="${cx - 7}" cy="${cy + 9}" r="3.5" fill="#fff"/>`;
}

function face(c, expr) {
  let mouth = `<path d="M186 262 Q193 272 200 263 Q207 272 214 262" fill="none" ${st(5)}/>`; // ω
  if (expr === 'talk' || expr === 'happy-closed') {
    mouth = `<path d="M184 260 Q200 286 216 260 Z" fill="#5A2333" ${st(5)}/><path d="M192 272 Q200 279 208 272" fill="none" stroke="#FF8FA3" stroke-width="5" stroke-linecap="round"/>`;
  }
  if (expr === 'wow') mouth = `<ellipse cx="200" cy="268" rx="9" ry="11" fill="#5A2333" ${st(4)}/>`;
  return `<ellipse cx="200" cy="252" rx="44" ry="30" fill="${c.light}"/>` +
    `<ellipse cx="130" cy="252" rx="20" ry="12" fill="${c.blush}" opacity="0.45"/><ellipse cx="270" cy="252" rx="20" ry="12" fill="${c.blush}" opacity="0.45"/>` +
    eye(148, 220, expr) + eye(252, 220, expr) +
    `<path d="M190 241 Q200 236 210 241 Q209 250 200 253 Q191 250 190 241 Z" fill="${INK}"/>` + mouth;
}

function glasses() {
  return `<g fill="rgba(255,255,255,0.18)"><circle cx="148" cy="220" r="34" ${st(5)}/><circle cx="252" cy="220" r="34" ${st(5)}/></g>` +
    `<path d="M182 214 Q200 206 218 214" fill="none" ${st(5)}/>`;
}

function body(c, pose, item) {
  const tail = `<path d="M246 368 C 316 370, 350 350, 364 314 C 372 292, 404 294, 402 326 C 400 398, 334 452, 246 446 Z" fill="${c.body}" ${st()}/>`;
  const feet = `<ellipse cx="156" cy="452" rx="52" ry="20" fill="${c.body}" ${st()}/><ellipse cx="244" cy="452" rx="52" ry="20" fill="${c.body}" ${st()}/>` +
    `<path d="M128 452 v-6 M142 455 v-7 M258 455 v-7 M272 452 v-6" ${st(4)}/>`;
  const torso = `<path d="M200 318 C 260 318, 286 360, 282 400 C 278 438, 244 452, 200 452 C 156 452, 122 438, 118 400 C 114 360, 140 318, 200 318 Z" fill="${c.body}" ${st()}/>` +
    `<ellipse cx="200" cy="398" rx="50" ry="48" fill="${c.light}"/>`;
  let itemSvg = '';
  if (item === 'star') itemSvg = `<path d="M200 368 l8 16 18 2 -13 12 4 18 -17 -9 -17 9 4 -18 -13 -12 18 -2 z" fill="#FFD84D" ${st(5)}/>`;
  if (item === 'card') itemSvg = `<rect x="182" y="368" width="36" height="44" rx="8" transform="rotate(-8 200 390)" fill="#4B74FF" ${st(5)}/>`;
  const pouch = `<path d="M164 400 Q200 396 236 400 Q232 440 200 440 Q168 440 164 400 Z" fill="${c.light}" ${st(5)}/>`;
  let arms = `<ellipse cx="150" cy="372" rx="17" ry="24" transform="rotate(30 150 372)" fill="${c.body}" ${st()}/>` +
    `<ellipse cx="250" cy="372" rx="17" ry="24" transform="rotate(-30 250 372)" fill="${c.body}" ${st()}/>`;
  let prop = '';
  if (pose === 'wave') {
    arms = `<ellipse cx="150" cy="372" rx="17" ry="24" transform="rotate(30 150 372)" fill="${c.body}" ${st()}/>` +
      `<ellipse cx="286" cy="350" rx="17" ry="27" transform="rotate(-128 286 350)" fill="${c.body}" ${st()}/>` +
      `<path d="M312 312 q10 -8 16 2 M322 334 q12 -2 12 10" fill="none" ${st(4)}/>`;
  }
  if (pose === 'pencil') {
    prop = `<g transform="rotate(28 262 356)"><rect x="254" y="306" width="18" height="76" rx="3" fill="#FFD84D" ${st(5)}/><path d="M254 382 L263 402 L272 382 Z" fill="#FFF1E2" ${st(4)}/><rect x="254" y="296" width="18" height="14" rx="3" fill="#FF8FA3" ${st(4)}/></g>`;
  }
  return tail + feet + torso + itemSvg + pouch + arms + prop;
}

function kip({look = 'orange', pose = 'stand', expression = 'smile', item = 'star', withGlasses = false} = {}) {
  const c = LOOKS[look];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
  ${body(c, pose, item)}
  ${ear(-1, c)}${ear(1, c)}
  <path d="M200 112 C 286 112, 336 160, 334 226 C 332 286, 278 320, 200 320 C 122 320, 68 286, 66 226 C 64 160, 114 112, 200 112 Z" fill="${c.body}" ${st()}/>
  ${face(c, expression)}
  ${withGlasses ? glasses() : ''}
</svg>`;
}

if (typeof module !== 'undefined') module.exports = {kip, LOOKS};
