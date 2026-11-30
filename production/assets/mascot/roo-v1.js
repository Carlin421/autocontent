// Roo the kangaroo: parametric SVG mascot in the LinkEdu Game style
// (thick ink outlines, flat bright fills, rounded shapes).
// Usage: roo({palette, variant, expression}) -> SVG string (viewBox 0 0 400 480)

const INK = '#1D1B3A';
const SW = 7; // outline width

const PALETTES = {
  orange: {body: '#FF7A1A', belly: '#FFE9D6', ear: '#FFC9A3', pouch: '#FFD9BD', cheek: '#FF9E6B'},
  blue: {body: '#2B5CFF', belly: '#E8EEFF', ear: '#BFD0FF', pouch: '#D6E0FF', cheek: '#8FA8FF'},
  yellow: {body: '#FFD84D', belly: '#FFF6CC', ear: '#FFE9A8', pouch: '#FFEDB0', cheek: '#FFB25E'},
};

const s = (extra = '') => `stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;

function eyes(expr) {
  const pupil = (cx, cy, dx = 0, dy = 0, rx = 13, ry = 17) =>
    `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="${rx}" ry="${ry}" fill="${INK}"/>` +
    `<circle cx="${cx + dx + 4}" cy="${cy + dy - 7}" r="5" fill="#fff"/>`;
  if (expr === 'celebrate') {
    return `<path d="M146 186 Q160 168 174 186" fill="none" ${s()}/><path d="M226 186 Q240 168 254 186" fill="none" ${s()}/>`;
  }
  if (expr === 'surprised') {
    return `<circle cx="160" cy="178" r="20" fill="#fff" ${s()}/><circle cx="240" cy="178" r="20" fill="#fff" ${s()}/>` +
      pupil(160, 180, 0, 0, 9, 11) + pupil(240, 180, 0, 0, 9, 11);
  }
  if (expr === 'thinking') return pupil(160, 180, 5, -6) + pupil(240, 180, 5, -6);
  return pupil(160, 180) + pupil(240, 180);
}

function mouth(expr) {
  if (expr === 'celebrate' || expr === 'explaining') {
    return `<path d="M178 234 Q200 268 222 234 Z" fill="${INK}" ${s()}/><path d="M190 250 Q200 258 210 250" fill="none" stroke="#FF6F7D" stroke-width="7" stroke-linecap="round"/>`;
  }
  if (expr === 'surprised') return `<ellipse cx="200" cy="244" rx="11" ry="14" fill="${INK}"/>`;
  if (expr === 'thinking') return `<path d="M188 244 Q202 238 214 246" fill="none" ${s()}/>`;
  return `<path d="M180 236 Q200 256 220 236" fill="none" ${s()}/>`;
}

function arms(expr, p) {
  const arm = (cx, cy, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="19" ry="36" transform="rotate(${rot} ${cx} ${cy})" fill="${p.body}" ${s()}/>`;
  if (expr === 'celebrate') return arm(118, 262, 35) + arm(282, 262, -35);
  if (expr === 'thinking') return arm(140, 335, 25) + arm(236, 262, -40);
  if (expr === 'explaining') {
    return arm(140, 335, 25) +
      `<g transform="rotate(-8 330 300)"><rect x="300" y="262" width="66" height="84" rx="12" fill="#FFFFFF" ${s()}/>` +
      `<path d="M316 290 H350 M316 308 H340" ${s()}/></g>` + arm(286, 316, -70);
  }
  return arm(140, 335, 25) + arm(260, 335, -25);
}

function pouchItems(variant) {
  if (variant === 'teacher') {
    return `<g transform="rotate(-6 200 360)"><rect x="168" y="332" width="64" height="56" rx="8" fill="#FFD84D" ${s()}/><path d="M200 332 V388" ${s()}/></g>`;
  }
  if (variant === 'joey') {
    return `<path d="M200 318 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3 z" fill="#FFFFFF" ${s()}/>`;
  }
  return `<rect x="160" y="336" width="40" height="52" rx="8" transform="rotate(-14 180 362)" fill="#2B5CFF" ${s()}/>` +
    `<rect x="198" y="330" width="40" height="52" rx="8" transform="rotate(10 218 356)" fill="#FFD84D" ${s()}/>`;
}

function extras(variant, expr) {
  let out = '';
  if (variant === 'teacher') {
    out += `<g fill="rgba(255,255,255,0.35)"><circle cx="160" cy="180" r="27" ${s()}/><circle cx="240" cy="180" r="27" ${s()}/></g>` +
      `<path d="M187 178 Q200 170 213 178" fill="none" ${s()}/>` +
      // pencil tucked behind the right ear
      `<g transform="rotate(28 290 90)"><rect x="280" y="40" width="18" height="90" fill="#FFD84D" ${s()}/>` +
      `<path d="M280 130 L289 152 L298 130 Z" fill="#FFE9D6" ${s()}/></g>`;
  }
  if (expr === 'celebrate') {
    const bits = [[60, 120, '#2B5CFF', 20], [340, 110, '#FFD84D', -25], [80, 210, '#FF7A1A', 40], [330, 200, '#2B5CFF', 15], [110, 70, '#FFD84D', -10], [300, 60, '#FF7A1A', 30]];
    out += bits.map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="16" height="26" rx="4" transform="rotate(${r} ${x} ${y})" fill="${c}" stroke="${INK}" stroke-width="4"/>`).join('');
  }
  if (expr === 'surprised') out += `<text x="330" y="110" font-family="Fredoka" font-weight="700" font-size="84" fill="#FF7A1A" stroke="${INK}" stroke-width="5" paint-order="stroke">!</text>`;
  if (expr === 'thinking') out += `<circle cx="320" cy="90" r="40" fill="#FFFFFF" ${s()}/><circle cx="282" cy="140" r="10" fill="#FFFFFF" ${s('stroke-width="5"')}/><text x="320" y="110" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${INK}">?</text>`;
  return out;
}

function roo({palette = 'orange', variant = 'classic', expression = 'happy'} = {}) {
  const p = PALETTES[palette];
  const joey = variant === 'joey';
  // Joey: bigger head, smaller body
  const headT = joey ? 'translate(200 222) scale(1.14) translate(-200 -190)' : '';
  const bodyT = joey ? 'translate(200 470) scale(0.82) translate(-200 -470)' : '';
  const earsUp = expression === 'surprised' ? -10 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
  <g transform="${bodyT}">
    <path d="M262 380 C 340 392, 392 430, 380 458 C 368 476, 320 458, 262 420 Z" fill="${p.body}" ${s()}/>
    <ellipse cx="150" cy="456" rx="58" ry="18" transform="rotate(-8 150 456)" fill="${p.body}" ${s()}/>
    <ellipse cx="250" cy="456" rx="58" ry="18" transform="rotate(8 250 456)" fill="${p.body}" ${s()}/>
    <ellipse cx="200" cy="368" rx="96" ry="100" fill="${p.body}" ${s()}/>
    <ellipse cx="200" cy="378" rx="62" ry="72" fill="${p.belly}"/>
    ${pouchItems(variant)}
    <path d="M146 378 L254 378 Q250 448 200 448 Q150 448 146 378 Z" fill="${p.pouch}" ${s()}/>
    <path d="M160 392 L240 392" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    ${arms(expression, p)}
  </g>
  <g transform="${headT}">
    <g transform="rotate(${earsUp} 140 110)"><ellipse cx="140" cy="78" rx="30" ry="72" transform="rotate(-18 140 78)" fill="${p.body}" ${s()}/>
      <ellipse cx="141" cy="84" rx="14" ry="46" transform="rotate(-18 141 84)" fill="${p.ear}"/></g>
    <g transform="rotate(${-earsUp} 260 110)"><ellipse cx="260" cy="78" rx="30" ry="72" transform="rotate(18 260 78)" fill="${p.body}" ${s()}/>
      <ellipse cx="259" cy="84" rx="14" ry="46" transform="rotate(18 259 84)" fill="${p.ear}"/></g>
    <ellipse cx="200" cy="192" rx="108" ry="96" fill="${p.body}" ${s()}/>
    <ellipse cx="200" cy="232" rx="54" ry="40" fill="${p.belly}"/>
    <circle cx="132" cy="218" r="15" fill="${p.cheek}" opacity="0.7"/><circle cx="268" cy="218" r="15" fill="${p.cheek}" opacity="0.7"/>
    ${eyes(expression)}
    <ellipse cx="200" cy="214" rx="15" ry="10" fill="${INK}"/>
    ${mouth(expression)}
  </g>
  ${extras(variant, expression)}
</svg>`;
}

if (typeof module !== 'undefined') module.exports = {roo, PALETTES};
