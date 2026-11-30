// Roarpal #2: "Teachers who use AI weekly get ~6 weeks a year back."
// Source: Gallup & Walton Family Foundation (2025), Teaching for Tomorrow (verified against the article and report).
// Built from the #1 template (TestingEffect.tsx): same captions, headline, mascot, wipe and sound system.
import React from 'react';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import PUCK from './ai-puck.json';
import ZH from './ai-zh.json';

export type Voice = 'puck' | 'zh';
const VOICES: Record<Voice, {id: string; caption: string; dur: number; mouth: number[]}[]> = {puck: PUCK, zh: ZH};

// Chinese version (Taiwan): Chinese captions and on-screen text; CJK glyphs fall back to jf open 粉圓 (Huninn, OFL).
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
  {bg: C.blue, capPos: 'top', capColor: C.white, capHl: C.yellow, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400}, wipeFrom: [250, 1250]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'talk-b', x: 40, y: 1050, h: 370}, wipeFrom: [200, 1300]},
  {bg: C.lyellow, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/cheer', x: 640, y: 1110, h: 320}, wipeFrom: [760, 1350]},
  {bg: C.white, capPos: 'top', capColor: C.ink, capHl: C.blue, wipeFrom: [330, 900]},
  {bg: C.lorange, capPos: 'top', capColor: C.ink, capHl: C.orange, mascot: {pose: 'talk-b', x: 40, y: 1130, h: 390}, wipeFrom: [200, 1330]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/wonder', x: 620, y: 1060, h: 360}, wipeFrom: [760, 1330]},
  {bg: C.yellow, capPos: 'none', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/teacher', x: 300, y: 1030, h: 480, halo: true}, wipeFrom: [540, 1250]},
  {bg: C.blue, capPos: 'top', capColor: C.white, capHl: C.yellow, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520}, wipeFrom: [540, 1250]},
];

const buildScenes = (voice: Voice) => {
  const lines = VOICES[voice];
  let t = 0;
  return lines.map((l, i) => {
    const len = Math.ceil((l.dur + GAP + (i === lines.length - 1 ? 0.8 : 0)) * FPS);
    const s = {...l, from: t, len, cfg: CFG[i]};
    t += len;
    return s;
  });
};
export const aiDuration = (voice: Voice) => {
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
  const chipAt = dur * FPS * 0.55;
  const chip = spring({frame: frame - chipAt, fps: FPS, config: {damping: 10, mass: 0.6}});
  return (
    <div style={{position: 'absolute', top: 150, left: 60, right: 150, fontFamily: F, fontWeight: 700, color: C.ink}}>
      <div style={{transform: `rotate(-2deg) scale(${squash})`, transformOrigin: 'top left', background: C.white, border: ink(7),
        borderRadius: 40, boxShadow: `0 14px 0 ${C.ink}`, padding: '30px 34px 40px'}}>
        <div style={{fontSize: 60, color: C.sub}}>{t('What would you do with', '每個學年')}</div>
        <div style={{fontSize: 140, lineHeight: 1.12, marginTop: 8}}>
          <span style={{display: 'inline-block', background: C.orange, border: ink(6), borderRadius: 28, padding: '0 26px',
            boxShadow: `0 8px 0 ${C.ink}`, transform: 'rotate(-3deg)'}}>{t('6 EXTRA', '多出 6 週')}</span></div>
        <div style={{fontSize: LANG === 'zh' ? 112 : 140, lineHeight: 1.12}}>{t('WEEKS?', '你會做什麼？')}</div>
        <div style={{fontSize: 60, color: C.sub, marginTop: 6}}>{t('every school year', '')}</div>
      </div>
      <div style={{position: 'absolute', right: -20, bottom: -54, opacity: chip, transform: `rotate(4deg) scale(${0.8 + 0.2 * chip})`}}>
        <div style={{background: C.yellow, border: ink(5), borderRadius: 999, padding: '10px 30px', fontSize: 50, boxShadow: `0 7px 0 ${C.ink}`}}>{t("Weekly AI users' own estimate 👀", '每週用 AI 的老師自己估的 👀')}</div>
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
const Foot: React.FC<{text?: string}> = ({text = t("Teachers' own estimates, not weeks off · Gallup & Walton Family Foundation, 2025", '老師自己估的時間，不是放假・蓋洛普與沃爾頓家族基金會，2025')}) => (
  <div style={{position: 'absolute', left: 70, right: 170, top: 1440, fontFamily: F, fontWeight: 600, fontSize: 34, lineHeight: 1.25, color: C.sub}}>{text}</div>
);
const Person: React.FC<{color: string; size?: number}> = ({color, size = 120}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130">
    <circle cx="50" cy="32" r="24" fill={color} stroke={C.ink} strokeWidth="6" />
    <path d="M12 124 C12 84 30 66 50 66 C70 66 88 84 88 124 Z" fill={color} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
  </svg>
);
const Visual: React.FC<{i: number; len: number; lead: number}> = ({i, len, lead}) => {
  const frame = useCurrentFrame() - lead;
  const at = (top: number, child: React.ReactNode, left = 70, right = 170) =>
    <div style={{position: 'absolute', top, left, right}}>{child}</div>;
  switch (i) {
    case 0: { // a calendar page with a +6 WEEKS sticker
      return at(810, <div style={{display: 'flex', justifyContent: 'center'}}>
        <Pop delay={lead - 6 + 6} style={{position: 'relative'}}>
          <div style={{...card({padding: 0, width: 440, overflow: 'hidden'})}}>
            <div style={{background: '#E5484D', height: 70, borderBottom: ink(5)}} />
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, padding: 24}}>
              {Array.from({length: 28}).map((_, k) => <div key={k} style={{height: 40, borderRadius: 8, background: k > 20 ? C.yellow : C.lblue, border: ink(3)}} />)}
            </div>
          </div>
        </Pop>
      </div>);
    }
    case 1: { // the survey, then the weekly-user share
      const beat = Math.round(len * 0.5);
      return at(560, <Pop delay={lead - 6 + 2} style={card({padding: '36px 40px', marginLeft: 260})}>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14}}>
          <Chip bg={C.lblue} delay={lead - 6 + 6}>{t('Gallup 2025', '蓋洛普 2025')}</Chip><Chip bg={C.lyellow} delay={lead - 6 + 12} rot={2}>{t('Walton Family Foundation', '沃爾頓家族基金會')}</Chip></div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 140, color: C.blue, lineHeight: 1}}>2,232</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: C.sub, marginTop: 8}}>{t('U.S. public school teachers', '位美國公立學校老師')}</div>
        <div style={{display: 'flex', gap: 6, marginTop: 20}}>
          {Array.from({length: 9}).map((_, k) => <Pop key={k} delay={lead - 6 + 16 + Math.round(k * 2.2 + (k % 3) * 1.5)}>
            <Person color={k < 3 && frame > beat ? C.blue : (k < 3 ? C.yellow : C.grey)} size={52} /></Pop>)}
        </div>
        <Pop delay={lead + beat}><div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 18}}>
          <span style={{fontFamily: F, fontWeight: 700, fontSize: 100, color: C.blue, lineHeight: 1}}>32%</span>
          <span style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.ink}}>{t('use AI every week', '每週都用 AI')}</span></div></Pop>
      </Pop>);
    }
    case 2: { // clock filling to 5.9 hours
      const p = interpolate(frame, [10, 50], [0, 5.9 / 12], {...clamp, easing: EASE_OUT});
      const ang = p * 2 * Math.PI;
      const x = 200 + 160 * Math.sin(ang), y = 200 - 160 * Math.cos(ang);
      const large = p > 0.5 ? 1 : 0;
      return <>
        {at(560, <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginLeft: 240}}>
          <svg width="420" height="420" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="180" fill={C.white} stroke={C.ink} strokeWidth="12" />
            {p > 0.001 && <path d={`M200 200 L200 40 A160 160 0 ${large} 1 ${x} ${y} Z`} fill={C.yellow} />}
            {Array.from({length: 12}).map((_, k) => { const a = k / 12 * 2 * Math.PI; return <line key={k} x1={200 + 150 * Math.sin(a)} y1={200 - 150 * Math.cos(a)} x2={200 + 170 * Math.sin(a)} y2={200 - 170 * Math.cos(a)} stroke={C.ink} strokeWidth="8" strokeLinecap="round" />; })}
            <line x1="200" y1="200" x2={200 + 120 * Math.sin(ang)} y2={200 - 120 * Math.cos(ang)} stroke={C.ink} strokeWidth="14" strokeLinecap="round" />
            <circle cx="200" cy="200" r="14" fill={C.ink} />
          </svg>
          <Pop delay={lead - 6 + 50}><div style={{fontFamily: F, fontWeight: 700, fontSize: 110, color: C.ink, lineHeight: 1}}>≈ 5.9 {t('h', '小時')}</div></Pop>
          <Pop delay={lead - 6 + 56}><div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: C.sub}}>{t('saved every week', '每週省下')}</div></Pop>
        </div>)}
        <Foot />
      </>;
    }
    case 3: { // 37 school weeks; 6 of them light up
      return <>
        {at(520, <div>
          <Chip bg={C.white}>{t('one school year ≈ 37 weeks', '一個學年 ≈ 37 週')}</Chip>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 12, marginTop: 26, width: 760}}>
            {Array.from({length: 37}).map((_, k) => {
              const app = interpolate(frame + 4 - 16 * Math.pow(k / 36, 0.7), [0, 6], [0, 1], clamp);
              const won = k >= 31;
              const lit = won ? spring({frame: frame - 26 - Math.round((k - 31) * 3.4 + ((k - 31) % 2) * 1.2), fps: FPS, config: {damping: 10}}) : 0;
              return <div key={k} style={{height: 70, borderRadius: 14, border: ink(4), opacity: app,
                background: lit > 0.5 ? C.yellow : C.white, transform: `scale(${0.9 + 0.1 * app + 0.15 * lit * (1 - lit)})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{lit > 0.5 ? '⭐' : ''}</div>;
            })}
          </div>
          <Pop delay={lead - 6 + 52}><div style={{fontFamily: F, fontWeight: 700, fontSize: 74, color: C.ink, marginTop: 26, lineHeight: 1.1}}>≈ <span style={{color: C.orange}}>{t("6 weeks' worth", '6 週份的')}</span><br />{t('of hours', '工作時間')}<br /><span style={{fontSize: 46, color: C.sub}}>{t('(~220 hours a year)', '（一年約 220 小時）')}</span></div></Pop>
        </div>)}
        <Foot />
      </>;
    }
    case 4: { // weekly vs monthly users
      const row = (label: string, hrs: number, color: string, d: number) => {
        const w = interpolate(frame, [d, d + 24], [0, hrs / 8], {...clamp, easing: EASE_OUT});
        return <div style={{marginBottom: 50}}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 56, color: C.ink, marginBottom: 14}}>{label}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{height: 110, width: `${w * 100}%`, background: color, border: ink(6), borderRadius: 24, boxShadow: `0 8px 0 ${C.ink}`}} />
            <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: C.ink, whiteSpace: 'nowrap', opacity: interpolate(frame, [d + 18, d + 26], [0, 1], clamp)}}>{hrs.toFixed(1)} {t('h', '小時')}</div>
          </div>
        </div>;
      };
      return <>
        {at(560, <div style={{width: 820}}>
          {row(t('Use AI every week', '每週都用 AI'), 5.9, C.blue, 8)}
          {row(t('Once a month', '一個月用一次'), 2.9, C.orange, 30)}
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub}}>{t('hours saved per week', '每週省下的小時數')}</div>
        </div>)}
        <Foot />
      </>;
    }
    case 5: { // where the time goes
      const items: [string, string][] = [['📝', t('Better feedback', '更仔細的回饋')], ['🧩', t('Lessons for each kid', '每個孩子的教材')], ['🏡', t('Home to family', '早點回家陪家人')]];
      return at(560, <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginLeft: 300}}>
        {items.map(([e, t], k) => <Pop key={t} delay={lead - 6 + 10 + k * 18} style={card({padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 24})}>
          <span style={{fontSize: 80}}>{e}</span><span style={{fontFamily: F, fontWeight: 700, fontSize: LANG === 'zh' ? 50 : 54, whiteSpace: 'nowrap'}}>{t}</span></Pop>)}
      </div>);
    }
    case 6: { // 1 in 5
      const lit = spring({frame: frame - 40, fps: FPS, config: {damping: 9}});
      return at(560, <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
        <div style={{display: 'flex', gap: 22}}>
          {Array.from({length: 5}).map((_, k) => <Pop key={k} delay={lead - 6 + 8 + k * 6}>
            <div style={{transform: k === 0 ? `scale(${1 + 0.12 * lit})` : undefined}}><Person color={k === 0 && lit > 0.5 ? C.yellow : C.grey} size={140} /></div></Pop>)}
        </div>
        <Pop delay={lead - 6 + 46}><div style={{fontFamily: F, fontWeight: 700, fontSize: 130, color: C.blue, marginTop: 20, lineHeight: 1}}>19%</div></Pop>
        <Pop delay={lead - 6 + 52}><div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: C.sub, width: 520}}>{t('work at a school with an AI policy', '的老師，學校有 AI 使用規範')}</div></Pop>
        <Pop delay={lead + Math.round(len * 0.55)} style={card({padding: '22px 28px', marginTop: 30, width: 500})}>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 36, color: C.sub, marginBottom: 8}}>{t('hours saved per week', '每位老師每週省下')}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 50, color: C.blue}}>{t('With a policy: 2.3 h', '有規範：2.3 小時')}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 50, color: C.sub}}>{t('Without: 1.7 h', '沒有規範：1.7 小時')}</div>
        </Pop>
      </div>);
    }
    case 7:
      return at(250, <div>
        {[['1.', t('Pick one weekly task.', '挑一件每週的事。'), C.ink], ['2.', t('Let AI draft it.', '讓 AI 打草稿。'), C.ink], ['3.', t('You stay the teacher.', '老師，還是你。'), C.blue]].map(([n, txt, c], k) =>
          <Pop key={txt} delay={lead - 6 + 4 + k * 30}><div style={{fontFamily: F, fontWeight: 700, fontSize: 92, color: c, lineHeight: 1.15, marginBottom: 14}}>
            <span style={{color: C.orange}}>{n}</span> {txt}</div></Pop>)}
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
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 34, color: C.lblue, marginTop: 14, textAlign: 'center'}}>{t('Source: Gallup & Walton Family Foundation (2025),', '資料來源：蓋洛普與沃爾頓家族基金會（2025），')}<br />Teaching for Tomorrow</div>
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

export const AiSixWeeks: React.FC<{voice: Voice}> = ({voice}) => {
  LANG = voice === 'zh' ? 'zh' : 'en';
  const SCENES = buildScenes(voice);
  const TE_DURATION = aiDuration(voice);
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
            {i === 0 && <div style={{position: 'absolute', left: -20, right: -20, top: 1500, bottom: -20, background: '#F6C58B',
              borderTop: ink(7), boxShadow: `0 -6px 0 ${C.lblue}`}} />}
          </Wipe>
        </Sequence>
      );
    })}
    {SCENES.map((s) => <Sequence key={`vo-${s.id}`} from={s.from} durationInFrames={s.len}><Audio src={staticFile(`vo/ai-${voice}/${s.id}.wav`)} /></Sequence>)}
    <Audio src={staticFile('sfx/beat.wav')} loop volume={(f) => interpolate(f, [0, 10, TE_DURATION - 20, TE_DURATION], [0, 0.09, 0.09, 0], clamp)} />
    {SCENES.slice(1).map((s) => sfx('whoosh', s.from - WIPE, 0.35))}
    {sfx('ding', SCENES[3].from + 30, 0.5)}
    {sfx('ding', SCENES[6].from + 40, 0.4)}
    <Progress total={TE_DURATION} />
  </AbsoluteFill>
  );
};
