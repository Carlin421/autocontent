// Roarpal #1: "Reading it 14 times lost to reading it 3 times."
// Source: Roediger & Karpicke (2006), Psychological Science, Experiment 2 (verified against the PDF).
// v2: varied layout per scene, circle-wipe transitions, talking + blinking mascot.
import React from 'react';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import PUCK from './te-puck.json';
import HEART from './te-heart.json';
import MICHAEL from './te-michael.json';
import ZH from './te-zh.json';

export type Voice = 'puck' | 'heart' | 'michael' | 'zh';
const VOICES: Record<Voice, {id: string; caption: string; dur: number; mouth: number[]}[]> = {puck: PUCK, heart: HEART, michael: MICHAEL, zh: ZH};

// Chinese version (Taiwan): same visuals, Chinese captions and on-screen text in jf open 粉圓 (Huninn, OFL).
// Fredoka has no CJK glyphs, so Chinese characters fall back to Huninn while digits stay in Fredoka.
// The composition sets LANG before its children render; t(en, zh) picks the string.
let LANG: 'en' | 'zh' = 'en';
const t = (en: string, zh: string) => (LANG === 'zh' ? zh : en);
// 吼伴 always carries its zhuyin (ㄏㄡˇ ㄅㄢˋ) so viewers know how to read the name.
const ZHUYIN: Record<string, string> = {'吼': 'ㄏㄡˇ', '伴': 'ㄅㄢˋ'};
const withZhuyin = (text: string, rtSize = '0.32em'): React.ReactNode => {
  const i = text.indexOf('吼伴');
  if (i < 0) return text;
  return <>{text.slice(0, i)}{['吼', '伴'].map((ch) => <ruby key={ch} style={{rubyPosition: 'over'}}>{ch}<rt style={{fontSize: rtSize, letterSpacing: 0}}>{ZHUYIN[ch]}</rt></ruby>)}{text.slice(i + 2)}</>;
};
if (typeof document !== 'undefined') {
  const handle = delayRender('Huninn font');
  const face = new FontFace('Huninn', `url(${staticFile('fonts/huninn.ttf')})`);
  face.load().then((f) => { document.fonts.add(f); continueRender(handle); }).catch(() => continueRender(handle));
}

const C = {
  ink: '#1D1B3A', sub: '#3D3A5C', blue: '#2B5CFF', dblue: '#1F47CC', orange: '#FF7A1A', face: '#FF8101',
  yellow: '#FFD84D', lyellow: '#FFE9A8', lblue: '#E8EEFF', lorange: '#FFE9D6', bg: '#F1F5FF', white: '#FFFFFF', grey: '#B9BCCB',
};
const F = 'Fredoka, Huninn, sans-serif';
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FPS = 30;
const GAP = 0.15;
const WIPE = 10; // frames of circle wipe overlapping the previous scene

type Pose = string; // file under public/mascot/ without .png (model B lives in b/ plus our own B poses)
type Cfg = {
  bg: string; capPos: 'top' | 'mid' | 'none' | 'headline'; capColor: string; capHl: string;
  mascot?: {pose: Pose; x: number; y: number; h: number; flip?: boolean; halo?: boolean; sign?: string};
  wipeFrom: [number, number];
};
// Mascot box: x,y = top-left, h = height (width auto). Safe area: x < 918 for key content, y < 1536.
const CFG: Cfg[] = [
  {bg: C.bg, capPos: 'headline', capColor: C.ink, capHl: C.blue, mascot: {pose: 'peek-b', x: 270, y: 1146, h: 360}, wipeFrom: [540, 1400]},
  {bg: C.blue, capPos: 'top', capColor: C.white, capHl: C.yellow, mascot: {pose: 'b/scientist', x: 60, y: 1050, h: 470}, wipeFrom: [250, 1250]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/search', x: 520, y: 1110, h: 410}, wipeFrom: [760, 1300]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.orange, mascot: {pose: 'b/write', x: 40, y: 1130, h: 400}, wipeFrom: [200, 1350]},
  {bg: C.white, capPos: 'top', capColor: C.ink, capHl: C.blue, wipeFrom: [330, 900]},
  {bg: C.lyellow, capPos: 'top', capColor: C.ink, capHl: C.blue, wipeFrom: [700, 900]},
  {bg: C.lorange, capPos: 'mid', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/aha', x: 560, y: 1190, h: 330}, wipeFrom: [720, 1350]},
  {bg: C.yellow, capPos: 'none', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/grad', x: 290, y: 1020, h: 500, halo: true}, wipeFrom: [540, 1250]},
  {bg: C.blue, capPos: 'top', capColor: C.white, capHl: C.yellow, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520}, wipeFrom: [540, 1250]},
];

const buildScenes = (voice: Voice) => {
  const lines = VOICES[voice];
  let t = 0;
  return lines.map((l, i) => {
    const len = Math.ceil((l.dur + GAP + (i === lines.length - 1 ? 1.4 : 0)) * FPS);
    const s = {...l, from: t, len, cfg: CFG[i]};
    t += len;
    return s;
  });
};
export const teDuration = (voice: Voice) => {
  const sc = buildScenes(voice);
  return sc[sc.length - 1].from + sc[sc.length - 1].len;
};

const ink = (w = 4) => `${w}px solid ${C.ink}`;
const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  background: C.white, border: ink(5), borderRadius: 36, boxShadow: `0 10px 0 ${C.ink}`, boxSizing: 'border-box', ...extra,
});

// ---------- captions ----------
const Caption: React.FC<{text: string; dur: number; lead: number; cfg: Cfg}> = ({text, dur, lead, cfg}) => {
  const frame = useCurrentFrame() - lead;
  if (cfg.capPos === 'none') return null;
  if (cfg.capPos === 'headline') return <Headline dur={dur} lead={lead} />;
  const words = text.split(' ');
  const weights = words.map((w) => w.replace(/\*/g, '').length + 2);
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  return (
    <div style={{position: 'absolute', top: cfg.capPos === 'top' ? 185 : 830, left: 70, right: 170, fontFamily: F, fontWeight: 700,
      fontSize: 66, lineHeight: 1.18, color: cfg.capColor}}>
      {words.map((raw, i) => {
        const hl = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        const start = (acc / total) * dur * FPS * 0.92;
        acc += weights[i];
        const o = interpolate(frame - start, [0, 6], [0, 1], {...clamp, easing: EASE_OUT});
        return <span key={i} style={{display: 'inline-block', marginRight: LANG === 'zh' ? 0 : '0.26em', opacity: 0.2 + 0.8 * o,
          transform: `translateY(${(1 - o) * 10}px)`, color: hl ? cfg.capHl : undefined}}>{withZhuyin(w, '0.38em')}</span>;
      })}
    </div>
  );
};

// ---------- hook headline: visible from frame 0 so the first frame works as a thumbnail ----------
const Headline: React.FC<{dur: number; lead: number}> = ({dur, lead}) => {
  const frame = useCurrentFrame() - lead;
  const squash = spring({frame, fps: FPS, config: {damping: 9, mass: 0.5}, from: 1.08, to: 1});
  const pill = (txt: string, bg: string, color: string, rot: number) => (
    <span style={{display: 'inline-block', background: bg, color, border: ink(6), borderRadius: 28, padding: '0 26px',
      boxShadow: `0 8px 0 ${C.ink}`, transform: `rotate(${rot}deg)`, margin: '0 10px'}}>{txt}</span>
  );
  const whyAt = dur * FPS * 0.74;
  const why = spring({frame: frame - whyAt, fps: FPS, config: {damping: 10, mass: 0.6}});
  return (
    <div style={{position: 'absolute', top: 150, left: 60, right: 150, fontFamily: F, fontWeight: 700, color: C.ink}}>
      <div style={{transform: `rotate(-2deg) scale(${squash})`, transformOrigin: 'top left', background: C.white, border: ink(7),
        borderRadius: 40, boxShadow: `0 14px 0 ${C.ink}`, padding: '30px 34px 40px'}}>
        {LANG === 'zh' ? <>
          <div style={{fontSize: 64, color: C.sub}}>同一篇文章</div>
          <div style={{fontSize: 130, lineHeight: 1.2, display: 'flex', alignItems: 'center'}}>讀{pill('14次', C.blue, C.white, -3)}</div>
          <div style={{fontSize: 130, lineHeight: 1.2, display: 'flex', alignItems: 'center'}}>輸給{pill('3次', C.orange, C.ink, 3)}</div>
        </> : <>
        <div style={{fontSize: 60, color: C.sub}}>Reading it</div>
        <div style={{fontSize: 150, lineHeight: 1.15, display: 'flex', alignItems: 'center'}}>{pill('14×', C.blue, C.white, -3)}<span style={{marginLeft: 16}}>LOST</span></div>
        <div style={{fontSize: 60, color: C.sub, marginTop: 10, display: 'flex', alignItems: 'center'}}>to reading it
          <span style={{fontSize: 150, color: C.ink, lineHeight: 1.15}}>{pill('3×', C.orange, C.ink, 3)}</span></div>
        </>}
      </div>
      <div style={{position: 'absolute', right: -20, bottom: -54, opacity: why, transform: `rotate(4deg) scale(${0.8 + 0.2 * why})`}}>
        <div style={{background: C.yellow, border: ink(5), borderRadius: 999, padding: '10px 30px', fontSize: 52, boxShadow: `0 7px 0 ${C.ink}`}}>{t('Do you know why?', '你知道為什麼嗎？')}</div>
      </div>
    </div>
  );
};

// ---------- mascot ----------
// Talking: fixed base image; mouth and eyelids are drawn on top so the body never jitters.
// Base images are normalised to 900 x 1120. Each base records where its eyes and mouth are.
type TalkBase = {img: string; eyes: [number, number][]; eyeR: number; mx: number; my: number;
  cover: {cy: number; rx: number; ry: number}; face: string};
const TALK_BASES: Record<string, TalkBase> = {
  talk: {img: 'talk-base', eyes: [[355, 405], [535, 405]], eyeR: 98, mx: 445, my: 545, cover: {cy: 585, rx: 150, ry: 66}, face: C.face},
  'talk-b': {img: 'talk-base-b', eyes: [[345, 398], [565, 398]], eyeR: 100, mx: 455, my: 538, cover: {cy: 568, rx: 178, ry: 82}, face: '#FD7903'},
};
const TalkOverlay: React.FC<{open: number; blink: boolean; b: TalkBase}> = ({open, blink, b}) => {
  const h = 34 + 120 * open;
  const w = 80 + 30 * open;
  const {mx, my} = b;
  return (
    <svg viewBox="0 0 900 1120" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
      {open > 0.08 && <>
        <ellipse cx={mx} cy={b.cover.cy} rx={b.cover.rx} ry={b.cover.ry} fill={b.face} />
        <path d={`M${mx - w} ${my} Q${mx} ${my - 13} ${mx + w} ${my} Q${mx + w - 6} ${my + h} ${mx} ${my + 3 + h} Q${mx - w + 6} ${my + h} ${mx - w} ${my} Z`}
          fill="#6B1D24" stroke={C.ink} strokeWidth="13" strokeLinejoin="round" />
        <ellipse cx={mx} cy={my + h * 0.78} rx={w * 0.62} ry={h * 0.3} fill="#FF7B7F" />
        {h > 70 && <>
          <rect x={mx - w * 0.55} y={my + 4} width="26" height="26" rx="6" fill={C.white} stroke={C.ink} strokeWidth="6" />
          <rect x={mx + w * 0.55 - 26} y={my + 4} width="26" height="26" rx="6" fill={C.white} stroke={C.ink} strokeWidth="6" />
        </>}
      </>}
      {blink && b.eyes.map(([x, y]) => <g key={x}>
        <circle cx={x} cy={y} r={b.eyeR} fill={b.face} />
        <path d={`M${x - 58} ${y + 8} Q${x} ${y - 42} ${x + 58} ${y + 8}`} fill="none" stroke={C.ink} strokeWidth="15" strokeLinecap="round" />
      </g>)}
    </svg>
  );
};

const Mascot: React.FC<{m: NonNullable<Cfg['mascot']>; lead: number; env: number[]; seed: number}> = ({m, lead, env, seed}) => {
  const frame = useCurrentFrame();
  const enter = spring({frame: frame - lead + 8, fps: FPS, config: {damping: 13, mass: 0.7}});
  const k = frame - lead;
  const tb = TALK_BASES[m.pose];
  const raw = tb && k >= 0 && k < env.length ? env[k] : 0;
  // shaped envelope: gamma lift plus per-frame variation so loud stretches don't freeze in one open shape
  const shaped = raw < 0.08 ? 0 : Math.pow((raw - 0.08) / 0.92, 0.7);
  const open = Math.min(1, shaped * (0.72 + 0.28 * Math.abs(Math.sin(k * 1.3))) * 1.2);
  const blink = !!tb && (frame + seed * 37) % 96 < 4;
  const bob = Math.sin((frame + seed * 11) / 9) * 6 - open * 8;
  const isTalk = !!tb;
  const w = isTalk ? m.h * (900 / 1120) : undefined;
  return (
    <div style={{position: 'absolute', left: m.x, top: m.y, height: m.h, width: w, opacity: enter,
      transform: `translateY(${(1 - enter) * 60 + bob}px) scale(${0.92 + 0.08 * enter}) scaleX(${m.flip ? -1 : 1})`,
      transformOrigin: 'bottom center'}}>
      {m.halo && <div style={{position: 'absolute', left: '50%', top: '52%', width: m.h * 1.05, height: m.h * 1.05, borderRadius: '50%',
        background: C.white, border: ink(6), transform: 'translate(-50%, -50%)'}} />}
      {isTalk
        ? <div style={{position: 'relative', width: '100%', height: '100%'}}>
            <Img src={staticFile(`mascot/${tb.img}.png`)} style={{width: '100%', height: '100%', filter: 'drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff)'}} />
            <TalkOverlay open={open} blink={blink} b={tb} />
          </div>
        : <div style={{position: 'relative', height: '100%'}}>
            <Img src={staticFile(`mascot/${m.pose}.png`)} style={{height: '100%', position: 'relative', filter: 'drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff)'}} />
            {m.sign && <div style={{position: 'absolute', left: '12%', top: '58%', width: '72%', height: '20%', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 700, fontSize: m.h * 0.1, color: C.blue,
              transform: 'rotate(-2deg)'}}>{m.sign}</div>}
          </div>}
    </div>
  );
};

// ---------- building blocks ----------
const Pop: React.FC<{delay?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({delay = 0, children, style}) => {
  const frame = useCurrentFrame();
  const p = spring({frame: frame - delay, fps: FPS, config: {damping: 15, mass: 0.6}});
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.94 + 0.06 * p})`, ...style}}>{children}</div>;
};
const Book: React.FC<{color: string; w?: number}> = ({color, w = 120}) => (
  <svg width={w} height={w * 0.3} viewBox="0 0 120 36" style={{display: 'block'}}>
    <rect x="3" y="3" width="114" height="30" rx="6" fill={color} stroke={C.ink} strokeWidth="5" />
    <rect x="14" y="3" width="10" height="30" fill={C.white} stroke={C.ink} strokeWidth="4" />
  </svg>
);
const Stack: React.FC<{n: number; color: string; label: string; delay: number}> = ({n, color, label, delay}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <div style={{display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', height: 500}}>
        {Array.from({length: n}).map((_, i) => {
          const p = spring({frame: frame - delay - i * (n > 5 ? 2 : 6), fps: FPS, config: {damping: 16}});
          return <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * -70}px) rotate(${(i % 3 - 1) * 3}deg)`, marginTop: -3}}>
            <Book color={color} w={150} /></div>;
        })}
      </div>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 110, color: C.ink, lineHeight: 1}}>{label}</div>
    </div>
  );
};
const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; delay?: number; rot?: number}> = ({children, bg = C.yellow, color = C.ink, delay = 0, rot = -3}) => (
  <Pop delay={delay} style={{display: 'inline-block'}}>
    <div style={{background: bg, color, border: ink(4), borderRadius: 999, padding: '10px 30px', fontFamily: F, fontWeight: 700,
      fontSize: 44, transform: `rotate(${rot}deg)`, boxShadow: `0 6px 0 ${C.ink}`}}>{children}</div>
  </Pop>
);
const StarSvg: React.FC<{size?: number}> = ({size = 100}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30-23-20 30-3z" fill={C.yellow} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" /></svg>
);

// Bar with an optional rider (mascot standing on top of it)
const Bar: React.FC<{label: string; from: number; to: number; color: string; start: number; dim?: boolean; win?: boolean;
  rider?: {pose: Pose; h: number; delay: number}}> = ({label, from, to, color, start, dim, win, rider}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + 22], [from, to], {...clamp, easing: EASE_IN_OUT});
  const H = 520;
  const ride = rider ? spring({frame: frame - rider.delay, fps: FPS, config: {damping: 12}}) : 0;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: 300}}>
      <div style={{height: H + 300, width: 200, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', position: 'relative'}}>
        {rider && <div style={{position: 'absolute', bottom: (v / 100) * H + 96, opacity: ride,
          transform: `translateY(${(1 - ride) * -80}px)`}}>
          <Img src={staticFile(`mascot/${rider.pose}.png`)} style={{height: rider.h, filter: 'drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff)'}} /></div>}
        {win && <Pop delay={start + 24} style={{position: 'absolute', bottom: (v / 100) * H + 110, right: -60}}><StarSvg size={110} /></Pop>}
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 84, color: dim ? C.grey : C.ink, marginBottom: 8}}>{Math.round(v)}%</div>
        <div style={{width: '100%', height: (v / 100) * H, background: dim ? C.grey : color, border: ink(6), borderRadius: 26,
          boxShadow: `0 10px 0 ${C.ink}`}} />
      </div>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 56, color: C.ink, textAlign: 'center', lineHeight: 1.1}}>{label}</div>
    </div>
  );
};

// ---------- scene visuals ----------
const Visual: React.FC<{i: number; len: number; lead: number}> = ({i, len, lead}) => {
  const frame = useCurrentFrame() - lead;
  const at = (top: number, child: React.ReactNode, left = 70, right = 170) =>
    <div style={{position: 'absolute', top, left, right}}>{child}</div>;
  switch (i) {
    case 0:
      return at(700, <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', transform: 'scale(0.78)', transformOrigin: 'top center'}}>
        <Stack n={14} color={C.blue} label="×14" delay={lead - 6 + 4} />
        <Pop delay={lead - 6 + 30} style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: C.orange, marginBottom: 260}}>VS</Pop>
        <Stack n={3} color={C.orange} label="×3" delay={lead - 6 + 36} />
      </div>);
    case 1: { // 180 students as dots
      return at(560, <Pop delay={lead - 6 + 2} style={card({padding: '36px 40px'})}>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 18}}>
          <Chip bg={C.lblue} delay={lead - 6 + 4}>2006</Chip><Chip bg={C.lyellow} delay={lead - 6 + 10} rot={2}>{t('Psychological Science', '《心理科學》期刊')}</Chip></div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 120, color: C.blue, lineHeight: 1}}>180</div>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub}}>{t('college students', '位大學生')}</div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: 7, marginTop: 20, width: 700}}>
          {Array.from({length: 180}).map((_, k) => {
            const p = interpolate(frame - 4 - (k % 20) * 0.4 - Math.floor(k / 20) * 1.2, [0, 6], [0, 1], clamp);
            // students split into the two groups: left half A (blue), right half B (orange)
            const split = interpolate(frame - 50 - (k % 20) * 0.8, [0, 8], [0, 1], clamp);
            const isA = k % 20 < 10;
            const col = split > 0.5 ? (isA ? C.blue : C.orange) : C.yellow;
            return <div key={k} style={{width: 26, height: 26, borderRadius: 13, background: col, marginLeft: k % 20 === 10 ? 24 * split : 0,
              border: ink(3), transform: `scale(${p})`}} />;
          })}
        </div>
      </Pop>);
    }
    case 2: // Group A: full-width blue band
      return at(560, <Pop delay={lead - 6 + 2} style={card({padding: '34px 40px', background: C.lblue, width: 520})}>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: C.dblue}}>{t('Group A', 'A 組')}</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub, marginBottom: 20}}>{t('reread, reread…', '重讀、重讀……')}</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12}}>
          {Array.from({length: 14}).map((_, k) => <Pop key={k} delay={lead - 6 + 8 + k * 4}><Book color={C.blue} w={200} /></Pop>)}
        </div>
      </Pop>);
    case 3: // Group A shrinks up, Group B slides in
      return <>
        {at(560, <div style={{...card({padding: '18px 30px', background: C.lblue}), display: 'flex', alignItems: 'center', gap: 20, opacity: 0.75}}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 50, color: C.dblue}}>A</div>
          <div style={{display: 'flex', gap: 6}}>{Array.from({length: 14}).map((_, k) => <div key={k} style={{width: 34, height: 52, background: C.blue, border: ink(3), borderRadius: 6}} />)}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 44, color: C.ink}}>×14</div>
        </div>)}
        {at(720, <Pop delay={lead - 6 + 4} style={card({padding: '30px 36px', background: C.lorange})}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: C.ink}}>B</div>
            <div style={{display: 'flex', gap: 10}}>{Array.from({length: 3}).map((_, k) => <Pop key={k} delay={lead - 6 + 10 + k * 6}><Book color={C.orange} w={130} /></Pop>)}</div>
            <div style={{fontFamily: F, fontWeight: 700, fontSize: 50}}>×3</div>
          </div>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub, margin: '18px 0'}}>{t('then write down everything you remember', '然後把記得的全部寫下來')}</div>
          <svg width="760" height="150" viewBox="0 0 760 150">
            <rect x="4" y="4" width="752" height="142" rx="20" fill={C.white} stroke={C.ink} strokeWidth="5" />
            {[40, 75, 110].map((y, k) => {
              const d = interpolate(frame, [40 + k * 10, 64 + k * 10], [0, 1], clamp);
              return <path key={y} d={`M40 ${y} q45 -14 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0`} fill="none" stroke={C.blue}
                strokeWidth="7" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - d} />;
            })}
          </svg>
        </Pop>)}
      </>;
    case 4:
      return at(420, <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Chip bg={C.lblue}>{t('⏱ 5 minutes later', '⏱ 5 分鐘後')}</Chip>
        <div style={{display: 'flex', gap: 80, marginTop: 10}}>
          <Bar label={t('A · reread', 'A · 重讀')} from={0} to={83} color={C.blue} start={lead - 6 + 8} rider={{pose: 'b/sit', h: 230, delay: lead - 6 + 32}} />
          <Bar label={t('B · recalled', 'B · 回想')} from={0} to={71} color={C.orange} start={lead - 6 + 12} />
        </div>
      </div>, 70, 70);
    case 5: {
      const swap = lead - 6 + 30;
      return at(420, <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Chip bg={C.white}>{t('📅 1 week later', '📅 一週後')}</Chip>
        <div style={{display: 'flex', gap: 80, marginTop: 10}}>
          <Bar label={t('A · reread', 'A · 重讀')} from={83} to={40} color={C.blue} start={swap} dim rider={{pose: 'b/pencil-drop', h: 210, delay: swap + 18}} />
          <Bar label={t('B · recalled', 'B · 回想')} from={71} to={61} color={C.orange} start={swap} win />
        </div>
      </div>, 70, 70);
    }
    case 6: { // brain: memory pulled out
      const out = interpolate(frame, [16, 46], [0, 1], {...clamp, easing: EASE_OUT});
      return at(170, <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <svg width="820" height="560" viewBox="0 0 760 520">
          <path d="M150 260c-40-10-60-60-30-95 10-45 70-60 100-40 25-40 95-40 115 0 40-15 95 10 95 55 35 20 35 75 0 95 5 45-50 70-90 55-25 35-95 35-115 0-45 15-95-10-75-70z"
            fill="#FFB8C8" stroke={C.ink} strokeWidth="8" strokeLinejoin="round" />
          <path d="M230 200q30 20 0 50M330 170q-20 40 20 60M300 300q40-20 70 10" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
          <path d={`M455 255 L${455 + out * 170} ${255 - out * 60}`} stroke={C.blue} strokeWidth="14" strokeLinecap="round" />
          <g transform={`translate(${470 + out * 200} ${250 - out * 70}) scale(${0.5 + 0.5 * out}) rotate(${out * 25})`} opacity={out}>
            <path d="M0 -50l14 30 32 3-24 22 7 32-29-17-29 17 7-32-24-22 32-3z" fill={C.yellow} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
          </g>
          <text x={LANG === 'zh' ? 470 : 560} y="350" fontFamily={F} fontWeight="700" fontSize="64" fill={C.blue} opacity={out}>{t('OUT!', '拉出來！')}</text>
        </svg>
        <Chip bg={C.blue} color={C.white} delay={lead + Math.max(40, len - 80)}>{t('retrieval practice', '提取練習')}</Chip>
      </div>);
    }
    case 7:
      return at(330, <div>
        <Pop delay={lead - 6 + 4}><div style={{fontFamily: F, fontWeight: 700, fontSize: 120, color: C.ink, lineHeight: 1.05}}>{t('Close the book.', '把書闔上。')}</div></Pop>
        <Pop delay={lead - 6 + 40}><div style={{fontFamily: F, fontWeight: 700, fontSize: 120, color: C.blue, marginTop: 20, lineHeight: 1.05}}>{t('Try to remember.', '試著回想。')}</div></Pop>
      </div>);
    case 8:
      return at(LANG === 'zh' ? 400 : 520, <Pop delay={lead - 6 + 2} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: LANG === 'zh' ? 14 : 22}}>
        {LANG === 'zh'
          ? <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
              <div style={{fontFamily: F, fontWeight: 700, fontSize: 170, color: C.white, lineHeight: 1.3}}>
                <ruby style={{rubyPosition: 'over'}}>吼<rt style={{fontSize: 46, color: C.lblue}}>ㄏㄡˇ</rt></ruby>
                <ruby style={{rubyPosition: 'over', color: C.yellow}}>伴<rt style={{fontSize: 46, color: C.lblue}}>ㄅㄢˋ</rt></ruby></div>
              <div style={{fontFamily: F, fontWeight: 700, fontSize: 76, color: C.white, lineHeight: 1}}>Roar<span style={{color: C.yellow}}>pal</span></div>
            </div>
          : <div style={{fontFamily: F, fontWeight: 700, fontSize: 150, color: C.white, lineHeight: 1}}>Roar<span style={{color: C.yellow}}>pal</span></div>}
        <Chip bg={C.yellow}>{t('your learning pal', '你的學習夥伴')}</Chip>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 36, color: C.lblue, marginTop: 14, textAlign: 'center'}}>{t('Source: Roediger & Karpicke (2006),', '資料來源：Roediger & Karpicke（2006），')}<br />{t('Psychological Science', '《心理科學》期刊')}</div>
      </Pop>);
    default:
      return null;
  }
};

const SceneBg: React.FC<{color: string}> = ({color}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background: color}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(29,27,58,0.07) 3px, transparent 3px)', backgroundSize: '46px 46px',
      backgroundPosition: `${frame * 0.3}px ${frame * 0.6}px`}} />
  </AbsoluteFill>;
};

const Wipe: React.FC<{from: [number, number]; enabled: boolean; children: React.ReactNode}> = ({from, enabled, children}) => {
  const frame = useCurrentFrame();
  const r = enabled ? interpolate(frame, [0, WIPE], [0, 2300], {...clamp, easing: EASE_IN_OUT}) : 4000;
  return <AbsoluteFill style={{clipPath: `circle(${r}px at ${from[0]}px ${from[1]}px)`}}>{children}</AbsoluteFill>;
};

const Progress: React.FC<{total: number}> = ({total}) => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${(frame / total) * 100}%`, background: C.orange}} />;
};

const sfx = (name: string, at: number, volume = 0.5) => (
  <Sequence key={`${name}-${at}`} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);

export const TestingEffect: React.FC<{voice: Voice}> = ({voice}) => {
  LANG = voice === 'zh' ? 'zh' : 'en';
  const SCENES = buildScenes(voice);
  const TE_DURATION = teDuration(voice);
  return (
  <AbsoluteFill style={{background: C.bg}}>
    {SCENES.map((s, i) => {
      const lead = i === 0 ? 0 : WIPE;
      return (
        <Sequence key={s.id} from={s.from - lead} durationInFrames={s.len + lead}>
          <Wipe from={s.cfg.wipeFrom} enabled={i > 0}>
            <SceneBg color={s.cfg.bg} />
            <Visual i={i} len={s.len} lead={lead} />
            <Caption text={s.caption} dur={s.dur} lead={lead} cfg={s.cfg} />
            {s.cfg.mascot && <Mascot m={s.cfg.mascot} lead={lead} env={s.mouth} seed={i} />}
            {i === 0 && <div style={{position: 'absolute', left: -20, right: -20, top: 1500, bottom: -20, background: C.white,
              borderTop: ink(7), boxShadow: `0 -6px 0 ${C.lblue}`}} />}
          </Wipe>
        </Sequence>
      );
    })}
    {SCENES.map((s) => <Sequence key={`vo-${s.id}`} from={s.from} durationInFrames={s.len}><Audio src={staticFile(`vo/${voice}/${s.id}.wav`)} /></Sequence>)}
    <Audio src={staticFile('sfx/beat.wav')} loop volume={(f) => interpolate(f, [0, 10, TE_DURATION - 20, TE_DURATION], [0, 0.09, 0.09, 0], clamp)} />
    {SCENES.slice(1).map((s) => sfx('whoosh', s.from - WIPE, 0.35))}
    {sfx('ding', SCENES[5].from + 24 + 24, 0.6)}
    {sfx('thud', SCENES[5].from + 24 + 18, 0.5)}
    <Progress total={TE_DURATION} />
  </AbsoluteFill>
  );
};
