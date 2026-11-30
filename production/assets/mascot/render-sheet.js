// Renders the Roo sketch sheet to PNG with Playwright.
const {chromium} = require('playwright');
const {roo} = require(process.argv[2] || './roo.js');
const OUT = process.argv[3] || 'roo-sketches-v1.png';
const LABEL = process.argv[4] || 'draft 1';
const path = require('path');
const FONT = '/home/user/autocontent/video/node_modules/@fontsource/fredoka/files';
const card = (inner, w) => `<div class="card" style="width:${w}px">${inner}</div>`;
const dirs = [
  ['A · Classic Roo', 'Brand orange. Lesson cards in the pouch. Friendly, works for kids and adults.', roo({palette: 'orange', variant: 'classic'})],
  ['B · Teacher Roo', 'Brand blue, glasses and a pencil. Speaks to teachers; feels like a co-teacher.', roo({palette: 'blue', variant: 'teacher'})],
  ['C · Joey Roo', 'Yellow, big head, small body, holds a star. Cutest; skews younger.', roo({palette: 'yellow', variant: 'joey'})],
];
const exprs = ['happy', 'explaining', 'thinking', 'surprised', 'celebrate'];
const exprLabel = {happy: 'Default', explaining: 'Explaining', thinking: 'Thinking', surprised: 'Surprised', celebrate: 'Hooray!'};
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Fredoka;font-weight:500;src:url(file://${FONT}/fredoka-latin-500-normal.woff2)}
@font-face{font-family:Fredoka;font-weight:600;src:url(file://${FONT}/fredoka-latin-600-normal.woff2)}
@font-face{font-family:Fredoka;font-weight:700;src:url(file://${FONT}/fredoka-latin-700-normal.woff2)}
body{margin:0;background:#F1F5FF;color:#1D1B3A;font-family:Fredoka,sans-serif}
.wrap{width:1600px;box-sizing:border-box;padding:56px 64px 64px}
h1{margin:0;font-size:56px;font-weight:700} .sub{font-size:24px;color:#3D3A5C;margin:8px 0 36px}
.row{display:flex;gap:32px;align-items:stretch}
.card{box-sizing:border-box;background:#fff;border:3px solid #1D1B3A;border-radius:28px;box-shadow:0 8px 0 #1D1B3A;padding:24px 28px}
.card h2{margin:6px 0 4px;font-size:30px;font-weight:700} .card p{margin:0;font-size:19px;line-height:1.4;color:#3D3A5C}
.tag{display:inline-block;transform:rotate(-5deg);background:#2B5CFF;color:#fff;border:3px solid #1D1B3A;border-radius:12px;box-shadow:0 4px 0 #1D1B3A;padding:2px 14px;font-size:22px;font-weight:700;margin-left:14px;vertical-align:middle}
.ex{display:flex;gap:10px;justify-content:space-between} .ex div{text-align:center;font-size:20px;font-weight:600}
</style></head><body><div class="wrap">
<h1>Roo <span class="tag">Lessonaroo</span></h1>
<div class="sub">Mascot sketches (${LABEL}). Three directions, plus expressions for direction A. Styled after LinkEdu Game: ink outlines, flat brand colours.</div>
<div class="row">${dirs.map(([t, d, svg]) => card(`<div style="height:420px;display:flex;justify-content:center">${svg.replace('<svg ', '<svg height="420" ')}</div><h2>${t}</h2><p>${d}</p>`, 469)).join('')}</div>
<div style="height:40px"></div>
${card(`<h2 style="margin-bottom:12px">Expressions (A): Roo as a video host</h2><div class="ex">${exprs.map(e => `<div>${roo({palette: 'orange', variant: 'classic', expression: e}).replace('<svg ', '<svg height="270" ')}<br>${exprLabel[e]}</div>`).join('')}</div>`, 1472)}
</div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({viewport: {width: 1600, height: 900}, deviceScaleFactor: 2});
  await pg.setContent(html, {waitUntil: 'load'});
  await pg.evaluate(() => document.fonts.ready);
  await pg.locator('.wrap').screenshot({path: path.join(__dirname, OUT)});
  await b.close();
  console.log('ok');
})();
