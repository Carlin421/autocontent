// Roo the kangaroo, v2: parametric SVG mascot in the LinkEdu Game style
// (thick ink outlines, flat bright fills, rounded shapes).
// v2 pushes the kangaroo read: longer snout, pointed ears angled outward,
// pear-shaped body with big hind haunches, short forearms, long feet, thick tail.
// Usage: roo({palette, variant, expression}) -> SVG string (viewBox 0 0 400 480)

const INK = '#1D1B3A';
const SW = 7; // outline width
const EX = [156, 244]; // eye x
const EY = 168; // eye y

const PALETTES = {
  orange: {body: '#FF7A1A', belly: '#FFE9D6', ear: '#FFC9A3', pouch: '#FFD9BD', cheek: '#FF9E6B'},
  blue: {body: '#2B5CFF', belly: '#E8EEFF', ear: '#BFD0FF', pouch: '#D6E0FF', cheek: '#8FA8FF'},
  yellow: {body: '#FFD84D', belly: '#FFF6CC', ear: '#FFE9A8', pouch: '#FFEDB0', cheek: '#FFB25E'},
};

const s = (extra = '') => `stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;

function eyes(expr) {
  const pupil = (cx, cy, dx = 0, dy = 0, rx = 12, ry = 16) =>
    `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="${rx}" ry="${ry}" fill="${INK}"/>` +
    `<circle cx="${cx + dx + 4}" cy="${cy + dy - 6}" r="4.5" fill="#fff"/>`;
  const [l, r] = EX;
  if (expr === 'celebrate') {
    return `<path d="M${l - 14} ${EY + 4} Q${l} ${EY - 14} ${l + 14} ${EY + 4}" fill="none" ${s()}/>` +
      `<path d="M${r - 14} ${EY + 4} Q${r} ${EY - 14} ${r + 14} ${EY + 4}" fill="none" ${s()}/>`;
  }
  if (expr === 'surprised') {
    return `<circle cx="${l}" cy="${EY}" r="19" fill="#fff" ${s()}/><circle cx="${r}" cy="${EY}" r="19" fill="#fff" ${s()}/>` +
      pupil(l, EY + 2, 0, 0, 8, 10) + pupil(r, EY + 2, 0, 0, 8, 10);
  }
  if (expr === 'thinking') return pupil(l, EY, 5, -6) + pupil(r, EY, 5, -6);
  return pupil(l, EY) + pupil(r, EY);
}

// Snout: a long muzzle that pushes past the jaw line, so the face reads long, not round.
const SNOUT_Y = 236;
function snout(p) {
  return `<path d="M152 214 C 152 186, 248 186, 248 214 L 244 262 C 240 292, 160 292, 156 262 Z" fill="${p.belly}" ${s()}/>` +
    // wide kangaroo nose
    `<path d="M184 222 Q200 214 216 222 Q214 236 200 240 Q186 236 184 222 Z" fill="${INK}" ${s('stroke-width="4"')}/>`;
}

function mouth(expr) {
  const y = SNOUT_Y + 18;
  if (expr === 'celebrate' || expr === 'explaining') {
    return `<path d="M182 ${y} Q200 ${y + 30} 218 ${y} Z" fill="${INK}" ${s()}/><path d="M191 ${y + 14} Q200 ${y + 21} 209 ${y + 14}" fill="none" stroke="#FF6F7D" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (expr === 'surprised') return `<ellipse cx="200" cy="${y + 8}" rx="9" ry="12" fill="${INK}"/>`;
  if (expr === 'thinking') return `<path d="M190 ${y + 6} Q202 ${y + 1} 212 ${y + 8}" fill="none" ${s()}/>`;
  return `<path d="M200 240 L200 ${y - 2}" ${s('stroke-width="5"')}/><path d="M184 ${y} Q192 ${y + 10} 200 ${y - 2} Q208 ${y + 10} 216 ${y}" fill="none" ${s()}/>`;
}

function arms(expr, p) {
  // short kangaroo forearms
  const arm = (cx, cy, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="28" transform="rotate(${rot} ${cx} ${cy})" fill="${p.body}" ${s()}/>`;
  if (expr === 'celebrate') return arm(130, 286, 40) + arm(270, 286, -40);
  if (expr === 'thinking') return arm(152, 344, 30) + arm(232, 300, -45);
  if (expr === 'explaining') {
    return arm(152, 344, 30) +
      `<g transform="rotate(-8 330 300)"><rect x="300" y="266" width="66" height="84" rx="12" fill="#FFFFFF" ${s()}/>` +
      `<path d="M316 294 H350 M316 312 H340" ${s()}/></g>` + arm(280, 326, -70);
  }
  return arm(152, 344, 30) + arm(248, 344, -30);
}

function pouchItems(variant) {
  if (variant === 'teacher') {
    return `<g transform="rotate(-6 200 372)"><rect x="170" y="346" width="60" height="52" rx="8" fill="#FFD84D" ${s()}/><path d="M200 346 V398" ${s()}/></g>`;
  }
  if (variant === 'joey') {
    return `<path d="M200 332 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3 z" fill="#FFFFFF" ${s()}/>`;
  }
  return `<rect x="162" y="350" width="38" height="50" rx="8" transform="rotate(-14 181 375)" fill="#2B5CFF" ${s()}/>` +
    `<rect x="198" y="344" width="38" height="50" rx="8" transform="rotate(10 217 369)" fill="#FFD84D" ${s()}/>`;
}

function extras(variant, expr) {
  let out = '';
  const [l, r] = EX;
  if (variant === 'teacher') {
    out += `<g fill="rgba(255,255,255,0.35)"><circle cx="${l}" cy="${EY}" r="26" ${s()}/><circle cx="${r}" cy="${EY}" r="26" ${s()}/></g>` +
      `<path d="M182 ${EY - 2} Q200 ${EY - 10} 218 ${EY - 2}" fill="none" ${s()}/>` +
      `<g transform="rotate(40 300 92)"><rect x="290" y="44" width="18" height="90" fill="#FFD84D" ${s()}/>` +
      `<path d="M290 134 L299 156 L308 134 Z" fill="#FFE9D6" ${s()}/></g>`;
  }
  if (expr === 'celebrate') {
    const bits = [[50, 130, '#2B5CFF', 20], [345, 120, '#FFD84D', -25], [70, 220, '#FF7A1A', 40], [335, 215, '#2B5CFF', 15], [175, 18, '#FFD84D', -10], [225, 24, '#FF7A1A', 30]];
    out += bits.map(([x, y, c, rot]) => `<rect x="${x}" y="${y}" width="16" height="26" rx="4" transform="rotate(${rot} ${x} ${y})" fill="${c}" stroke="${INK}" stroke-width="4"/>`).join('');
  }
  if (expr === 'surprised') out += `<path d="M352 50 L346 112" ${s('stroke="#FF7A1A" stroke-width="16"')}/><circle cx="344" cy="134" r="8" fill="#FF7A1A"/>`;
  if (expr === 'thinking') {
    out += `<circle cx="332" cy="92" r="40" fill="#FFFFFF" ${s()}/><circle cx="292" cy="140" r="10" fill="#FFFFFF" ${s('stroke-width="5"')}/>` +
      `<path d="M318 80 Q318 64 334 64 Q350 64 350 79 Q350 90 336 96 L334 106" fill="none" ${s('stroke-width="8"')}/><circle cx="334" cy="120" r="5" fill="${INK}"/>`;
  }
  return out;
}

function ear(side, p) {
  // pointed ear angled outward; side = -1 (left) or 1 (right)
  const m = (x) => 200 + side * (x - 200);
  const outer = `M${m(150)} 118 C ${m(120)} 80, ${m(96)} 40, ${m(84)} 12 C ${m(122)} 26, ${m(170)} 62, ${m(186)} 104 Z`;
  const inner = `M${m(152)} 104 C ${m(132)} 80, ${m(112)} 52, ${m(104)} 34 C ${m(130)} 46, ${m(160)} 72, ${m(172)} 98 Z`;
  return `<path d="${outer}" fill="${p.body}" ${s()}/><path d="${inner}" fill="${p.ear}"/>`;
}

function roo({palette = 'orange', variant = 'classic', expression = 'happy'} = {}) {
  const p = PALETTES[palette];
  const joey = variant === 'joey';
  const headT = joey ? 'translate(200 222) scale(1.12) translate(-200 -190)' : '';
  const bodyT = joey ? 'translate(200 470) scale(0.82) translate(-200 -470)' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
  <g transform="${bodyT}">
    <path d="M250 390 C 330 400, 392 430, 392 462 C 390 476, 360 474, 330 462 C 300 450, 270 438, 246 432 Z" fill="${p.body}" ${s()}/>
    <ellipse cx="130" cy="460" rx="76" ry="16" transform="rotate(-6 130 460)" fill="${p.body}" ${s()}/>
    <ellipse cx="270" cy="460" rx="76" ry="16" transform="rotate(6 270 460)" fill="${p.body}" ${s()}/>
    <path d="M200 266 C 156 266, 120 322, 114 384 C 108 440, 144 462, 200 462 C 256 462, 292 440, 286 384 C 280 322, 244 266, 200 266 Z" fill="${p.body}" ${s()}/>
    <path d="M118 420 C 104 372, 150 354, 170 392 C 182 420, 170 452, 140 452 C 128 448, 120 436, 118 420 Z" fill="${p.body}" ${s()}/>
    <path d="M282 420 C 296 372, 250 354, 230 392 C 218 420, 230 452, 260 452 C 272 448, 280 436, 282 420 Z" fill="${p.body}" ${s()}/>
    <ellipse cx="200" cy="384" rx="52" ry="66" fill="${p.belly}"/>
    ${pouchItems(variant)}
    <path d="M152 392 L248 392 Q244 452 200 452 Q156 452 152 392 Z" fill="${p.pouch}" ${s()}/>
    <path d="M164 405 L236 405" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    ${arms(expression, p)}
  </g>
  <g transform="${headT}">
    ${ear(-1, p)}${ear(1, p)}
    <path d="M200 92 C 262 92, 294 136, 290 184 C 286 226, 252 250, 200 250 C 148 250, 114 226, 110 184 C 106 136, 138 92, 200 92 Z" fill="${p.body}" ${s()}/>
    <circle cx="128" cy="206" r="13" fill="${p.cheek}" opacity="0.7"/><circle cx="272" cy="206" r="13" fill="${p.cheek}" opacity="0.7"/>
    ${snout(p)}
    ${eyes(expression)}
    ${mouth(expression)}
  </g>
  ${extras(variant, expression)}
</svg>`;
}

if (typeof module !== 'undefined') module.exports = {roo, PALETTES};
