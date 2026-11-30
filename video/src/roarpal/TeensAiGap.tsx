// Roarpal #3: "Parents think about half of teens use AI chatbots. Teens say 64%."
// Source: Pew Research Center (2026), How Teens Use and View AI (verified against the report PDF).
// Built from the #2 template (AiSixWeeks.tsx).
import React from 'react';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import PUCK from './tg-puck.json';
import ZH from './tg-zh.json';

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
  {bg: C.bg, capPos: 'headline', capColor: C.ink, capHl: C.blue, mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360}, wipeFrom: [540, 1400]},
  {bg: C.blue, capPos: 'top', capColor: C.white, capHl: C.yellow, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400}, wipeFrom: [250, 1250]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'talk-b', x: 620, y: 1060, h: 370}, wipeFrom: [760, 1300]},
  {bg: C.bg, capPos: 'top', capColor: C.ink, capHl: C.orange, mascot: {pose: 'b/aha', x: 660, y: 1100, h: 330}, wipeFrom: [540, 900]},
  {bg: C.lyellow, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/wonder', x: 650, y: 1100, h: 330}, wipeFrom: [300, 1200]},
  {bg: C.white, capPos: 'top', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/read', x: 40, y: 1080, h: 360}, wipeFrom: [760, 1300]},
  {bg: C.lorange, capPos: 'top', capColor: C.ink, capHl: C.orange, mascot: {pose: 'b/search', x: 640, y: 1100, h: 330}, wipeFrom: [250, 1300]},
  {bg: C.yellow, capPos: 'none', capColor: C.ink, capHl: C.blue, mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true}, wipeFrom: [540, 1250]},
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
export const tgDuration = (voice: Voice) => {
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
  const row = (who: string, n: string, bg: string, rot: number) => (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20}}>
      <span style={{fontSize: 92}}>{who}</span>
      <span style={{display: 'inline-block', background: bg, border: ink(6), borderRadius: 28, padding: '0 24px',
        boxShadow: `0 8px 0 ${C.ink}`, transform: `rotate(${rot}deg)`, fontSize: 128, lineHeight: 1.1}}>{n}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', top: 150, left: 60, right: 150, fontFamily: F, fontWeight: 700, color: C.ink}}>
      <div style={{transform: `rotate(-2deg) scale(${squash})`, transformOrigin: 'top left', background: C.white, border: ink(7),
        borderRadius: 40, boxShadow: `0 14px 0 ${C.ink}`, padding: '30px 34px 40px'}}>
        <div style={{fontSize: 54, color: C.sub, marginBottom: 14}}>{t('Does your teen use AI chatbots?', '你家青少年有在用 AI 聊天機器人嗎？')}</div>
        {row(t('Parents say', '家長說'), '51%', C.lblue, -2)}
        <div style={{height: 18}} />
        {row(t('Teens say', '孩子說'), '??', C.orange, 3)}
      </div>
      <div style={{position: 'absolute', right: -20, bottom: -54, opacity: chip, transform: `rotate(4deg) scale(${0.8 + 0.2 * chip})`}}>
        <div style={{background: C.yellow, border: ink(5), borderRadius: 999, padding: '10px 30px', fontSize: 50, boxShadow: `0 7px 0 ${C.ink}`}}>{t('Same survey. Different answers 👀', '同一份調查，答案不一樣 👀')}</div>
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
const Foot: React.FC<{text?: string}> = ({text = t('Pew Research Center (report 2026, survey fall 2025) · U.S. teens 13–17 and their parents', 'Pew 研究中心（2026 報告，2025 秋季調查）・美國 13–17 歲青少年與家長')}) => (
  <div style={{position: 'absolute', left: 70, right: 170, top: 1440, fontFamily: F, fontWeight: 600, fontSize: 34, lineHeight: 1.25, color: C.sub}}>{text}</div>
);
const Person: React.FC<{color: string; size?: number}> = ({color, size = 120}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130">
    <circle cx="50" cy="32" r="24" fill={color} stroke={C.ink} strokeWidth="6" />
    <path d="M12 124 C12 84 30 66 50 66 C70 66 88 84 88 124 Z" fill={color} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
  </svg>
);
const Phone: React.FC<{frame: number}> = ({frame}) => (
  <div style={{width: 300, height: 470, background: C.ink, borderRadius: 48, padding: 16, boxShadow: `0 12px 0 ${C.dblue}`}}>
    <div style={{width: '100%', height: '100%', background: C.white, borderRadius: 34, padding: 22, display: 'flex', flexDirection: 'column', gap: 16}}>
      {[[8, 'right', C.lblue, 170], [20, 'left', C.lyellow, 210], [32, 'right', C.lblue, 130], [44, 'left', C.lyellow, 190]].map(([d, side, bg, w], k) =>
        <div key={k} style={{alignSelf: side === 'right' ? 'flex-end' : 'flex-start', width: w as number, height: 54, borderRadius: 22, background: bg as string,
          border: ink(4), opacity: interpolate(frame - (d as number), [0, 6], [0, 1], clamp), transform: `translateY(${interpolate(frame - (d as number), [0, 8], [14, 0], {...clamp, easing: EASE_OUT})}px)`}} />)}
    </div>
  </div>
);
const HBar: React.FC<{label: string; pct: number; color: string; d: number; frame: number; fixed?: boolean}> = ({label, pct, color, d, frame, fixed}) => {
  const w = fixed ? pct : interpolate(frame, [d, d + 22], [0, pct], {...clamp, easing: EASE_OUT});
  return <div style={{marginBottom: 40}}>
    <div style={{fontFamily: F, fontWeight: 700, fontSize: 54, color: C.ink, marginBottom: 12}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 640, height: 110, background: C.white, border: ink(6), borderRadius: 24, boxShadow: `0 8px 0 ${C.ink}`, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${w}%`, background: color, borderRight: w > 0.5 ? ink(6) : undefined}} />
      </div>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 84, color: C.ink, whiteSpace: 'nowrap', opacity: fixed ? 1 : interpolate(frame, [d + 16, d + 24], [0, 1], clamp)}}>{pct}%</div>
    </div>
  </div>;
};
const Visual: React.FC<{i: number; len: number; lead: number}> = ({i, len, lead}) => {
  const frame = useCurrentFrame() - lead;
  const at = (top: number, child: React.ReactNode, left = 70, right = 170) =>
    <div style={{position: 'absolute', top, left, right}}>{child}</div>;
  switch (i) {
    case 0: // a phone full of chat bubbles
      return at(800, <div style={{display: 'flex', justifyContent: 'flex-start', paddingLeft: 60}}><Pop delay={4}><Phone frame={frame} /></Pop></div>);
    case 1: // the survey
      return at(540, <Pop delay={lead - 6 + 2} style={card({padding: '36px 40px', marginLeft: 270})}>
        <Chip bg={C.lblue} delay={lead - 6 + 6}>{t('Pew Research Center', 'Pew 研究中心')}</Chip>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 140, color: C.blue, lineHeight: 1, marginTop: 16}}>1,458</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub, marginTop: 8}}>{t('U.S. teens (13–17)', '位美國青少年（13–17 歲）')}<br />{t('+ one parent each', '＋每人一位家長')}</div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 4, marginTop: 20}}>
          {Array.from({length: 4}).map((_, k) => <Pop key={k} delay={lead - 6 + 14 + Math.round(k * 4 + (k % 2) * 2)}>
            <div style={{display: 'flex', alignItems: 'flex-end'}}><Person color={C.lblue} size={56} /><Person color={C.orange} size={40} /></div></Pop>)}
        </div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 32, color: C.sub, marginTop: 10}}>{t('Surveyed Sept–Oct 2025 · report Feb 2026', '調查：2025 年 9–10 月・報告：2026 年 2 月')}</div>
      </Pop>);
    case 2:
      return <>{at(600, <div style={{width: 840}}><HBar label={t('Parents say', '家長說')} pct={51} color={C.blue} d={8} frame={frame} /></div>)}<Foot /></>;
    case 3: {
      const chip = spring({frame: frame - 34, fps: FPS, config: {damping: 9}});
      return <>{at(600, <div style={{width: 840, position: 'relative'}}>
        <HBar label={t('Parents say', '家長說')} pct={51} color={C.blue} d={0} frame={frame} fixed />
        <HBar label={t('Teens say', '孩子說')} pct={64} color={C.orange} d={6} frame={frame} />
        <div style={{position: 'absolute', right: 30, top: -40, opacity: chip, transform: `rotate(6deg) scale(${0.7 + 0.3 * chip})`,
          background: C.yellow, border: ink(6), borderRadius: 999, padding: '10px 28px', fontFamily: F, fontWeight: 700, fontSize: 56, boxShadow: `0 8px 0 ${C.ink}`}}>{t('+13 points', '+13 個百分點')}</div>
      </div>)}<Foot /></>;
    }
    case 4: { // parents not sure
      return <>{at(560, <div>
        <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', marginTop: 60}}>
          {Array.from({length: 10}).map((_, k) => <Pop key={k} delay={lead - 6 + 4 + Math.round(k * 2.4 + (k % 3) * 1.2)}>
            <div style={{position: 'relative'}}><Person color={k < 3 ? C.yellow : C.grey} size={66} />
              {k < 3 && <div style={{position: 'absolute', top: -62, left: 16, fontFamily: F, fontWeight: 700, fontSize: 64, color: C.orange,
                transform: `rotate(${Math.sin((frame + k * 11) / 7) * 10}deg)`}}>?</div>}</div></Pop>)}
        </div>
        <Pop delay={lead - 6 + 26}><div style={{fontFamily: F, fontWeight: 700, fontSize: 140, color: C.orange, lineHeight: 1, marginTop: 30}}>28%</div></Pop>
        <Pop delay={lead - 6 + 32}><div style={{fontFamily: F, fontWeight: 600, fontSize: 48, color: C.sub, width: 560}}>{t('of parents: "not sure"', '的家長：「不確定」')}</div></Pop>
        <Pop delay={lead + Math.round(len * 0.55)} style={card({padding: '18px 28px', marginTop: 26, width: 440})}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 54, color: C.ink}}>{t('18% said "no"', '18% 說「沒有」')}</div></Pop>
      </div>)}<Foot /></>;
    }
    case 5: {
      const items: [string, string, string][] = [['🔎', '57%', t('search for information', '查資料')], ['📚', '54%', t('help with schoolwork', '寫作業')]];
      return <>{at(560, <div style={{display: 'flex', flexDirection: 'column', gap: 34, marginLeft: 290}}>
        {items.map(([e, n, t], k) => <Pop key={t} delay={lead - 6 + 8 + k * 16} style={card({padding: '26px 32px', display: 'flex', alignItems: 'center', gap: 22})}>
          <span style={{fontSize: 80}}>{e}</span>
          <div><div style={{fontFamily: F, fontWeight: 700, fontSize: 84, color: C.blue, lineHeight: 1}}>{n}</div>
            <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: C.sub}}>{t}</div></div></Pop>)}
        <Pop delay={lead - 6 + 40}><div style={{fontFamily: F, fontWeight: 600, fontSize: 38, color: C.sub}}>{t('% of all U.S. teens 13–17 who have ever used chatbots to…', '美國 13–17 歲青少年中，曾用聊天機器人做這件事的比例')}</div></Pop>
      </div>)}<Foot /></>;
    }
    case 6: { // 42% never talked
      return <>{at(560, <div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 20}}>
          <Pop delay={lead - 6 + 4}><Person color={C.lblue} size={150} /></Pop>
          <Pop delay={lead - 6 + 12}><div style={{background: C.white, border: ink(6), borderRadius: 40, padding: '18px 34px', fontFamily: F, fontWeight: 700,
            fontSize: 80, color: C.grey, marginBottom: 120, boxShadow: `0 8px 0 ${C.ink}`}}>…</div></Pop>
          <Pop delay={lead - 6 + 8}><Person color={C.orange} size={110} /></Pop>
        </div>
        <Pop delay={lead - 6 + 24}><div style={{fontFamily: F, fontWeight: 700, fontSize: 140, color: C.orange, lineHeight: 1, marginTop: 30}}>42%</div></Pop>
        <Pop delay={lead - 6 + 30}><div style={{fontFamily: F, fontWeight: 600, fontSize: 48, color: C.sub, width: 520}}>{t("of parents don't talk with their teen about chatbots", '的家長不跟孩子聊聊天機器人')}</div></Pop>
      </div>)}<Foot /></>;
    }
    case 7:
      return at(250, <div>
        {[['1.', t('Ask: "Show me how', '問孩子：「示範'), C.ink], ['', t('you use AI?"', '給我看好嗎？」'), C.ink], ['2.', t('Be curious,', '保持好奇，'), C.blue], ['', t('not judgy.', '不要批判。'), C.blue]].map(([n, txt, c], k) =>
          <Pop key={txt} delay={lead - 6 + 4 + Math.floor(k / 2) * 36 + (k % 2) * 6}><div style={{fontFamily: F, fontWeight: 700, fontSize: 88, color: c, lineHeight: 1.12, marginBottom: k % 2 ? 26 : 0}}>
            <span style={{color: C.orange, display: 'inline-block', width: 80}}>{n}</span>{txt}</div></Pop>)}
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
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 34, color: C.lblue, marginTop: 14, textAlign: 'center'}}>{t('Source: Pew Research Center (2026),', '資料來源：Pew 研究中心（2026），')}<br />How Teens Use and View AI</div>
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

export const TeensAiGap: React.FC<{voice: Voice}> = ({voice}) => {
  LANG = voice === 'zh' ? 'zh' : 'en';
  const SCENES = buildScenes(voice);
  const TE_DURATION = tgDuration(voice);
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
    {SCENES.map((s) => <Sequence key={`vo-${s.id}`} from={s.from} durationInFrames={s.len}><Audio src={staticFile(`vo/tg-${voice}/${s.id}.wav`)} /></Sequence>)}
    <Audio src={staticFile('sfx/beat.wav')} loop volume={(f) => interpolate(f, [0, 10, TE_DURATION - 20, TE_DURATION], [0, 0.09, 0.09, 0], clamp)} />
    {SCENES.slice(1).map((s) => sfx('whoosh', s.from - WIPE, 0.35))}
    {sfx('ding', SCENES[3].from + 34, 0.5)}
    {sfx('ding', SCENES[4].from + 26, 0.4)}
    <Progress total={TE_DURATION} />
  </AbsoluteFill>
  );
};
