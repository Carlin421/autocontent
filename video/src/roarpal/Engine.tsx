// Roarpal episode engine: one composition, many episodes.
// An episode is a config (eps/*.ts): its voiceover JSON per language, and one scene config per line
// built from a small set of scene types (headline, stat, bars, icons, cards, steps, timeline, myth, end).
// The look and motion match the hand-built episodes #1–#3 (same captions, mascot, wipes and sounds).
import React from 'react';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';

// Chinese version (Taiwan): Chinese captions and on-screen text; CJK glyphs fall back to jf open 粉圓 (Huninn, OFL).
const LanguageContext = React.createContext<Lang>('en');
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

// ---------- episode config types ----------
export type Lang = 'en' | 'zh';
export type L = string | {en: string; zh: string};
const textFor = (lang: Lang) => (s: L | undefined): string => (s === undefined ? '' : typeof s === 'string' ? s : s[lang]);
export type Color = keyof typeof C;
export type MascotCfg = {pose: Pose; x: number; y: number; h: number; flip?: boolean; halo?: boolean; sign?: string};
type CapCfg = {capPos: 'top' | 'mid' | 'none' | 'headline'; capColor: string; capHl: string; capActive: string};
export type Visual =
  | {type: 'headline'; kicker: L; rows: {text?: L; pill?: L; pillColor?: Color; size?: number}[]; chip?: L; below?: 'phone' | 'calendar' | 'none'}
  | {type: 'stat'; chips?: L[]; big: L; sub: L; icons?: {n: number; hi: number; hiColor?: Color}; beat?: {big: L; sub: L}; left?: number; small?: L}
  | {type: 'bars'; bars: {label: L; value: number; unit?: L; color: Color; fixed?: boolean}[]; max: number; chip?: L; note?: L}
  | {type: 'icons'; n: number; hi: number; hiColor?: Color; big: L; sub: L; extra?: L}
  | {type: 'cards'; items: {emoji: string; big?: L; text: L}[]; note?: L; left?: number}
  | {type: 'steps'; items: {n?: string; text: L; color?: Color}[]; top?: number; size?: number}
  | {type: 'timeline'; days: number; rows: {label: L; color: Color; marks: number[]; cellText?: Record<number, string>}[]; note?: L; dayLabel?: L}
  | {type: 'myth'; claim: L; stamp: L; stampColor?: Color; note?: L}
  | {type: 'end'; source: L[]}
  // v2 scene types (retention pass): a hook card, a full-screen number, a stacked bar, a two-sided comparison, a grid of cells
  | {type: 'hook'; tag: L; big?: L; sub?: L; small?: L; rows?: {label: L; value: L; color: Color}[]; tiles?: {n: number; label: L}}
  | {type: 'bignum'; value: number; from?: number; decimals?: number; prefix?: string; suffix?: L; sub: L; color?: Color; chip?: L; top?: number}
  | {type: 'stack'; title?: L; segments: {label: L; value: number; color: Color}[]; note?: L; unit?: L}
  | {type: 'vs'; left: {label: L; value?: L; color: Color; emoji?: string}; right: {label: L; value?: L; color: Color; emoji?: string}; note?: L}
  | {type: 'grid'; n: number; hi: number; cols: number; hiColor?: Color; chip?: L; big?: L; sub?: L}
  // a pre-rendered clip (e.g. a HyperFrames block rendered by tools/hf-render.sh) shown in a rounded phone-style card
  | {type: 'clip'; src: string; w: number; aspect: number; top?: number; chip?: L}
  | {type: 'none'};
// v2/at2: a second visual that cuts in partway through the line (default halfway), so the screen changes every 2–3 s.
// mascot2: the mascot switches pose at the same cut. cut: transition into this scene.
export type SceneCfg = {bg: Color; cap?: 'top' | 'none' | 'headline'; dark?: boolean; hl?: Color; mascot?: MascotCfg; foot?: L; v: Visual;
  v2?: Visual; at2?: number; mascot2?: MascotCfg; cut?: 'circle' | 'slide' | 'zoom'};
export type VOLine = {id: string; caption: string; dur: number; mouth: number[]};
export type Episode = {id: string; vo: Partial<Record<Lang, VOLine[]>>; audio: Partial<Record<Lang, string>>; scenes: SceneCfg[]; foot?: L; dings?: number[]; barScaleUnit?: Partial<Record<Lang, string>>};

const ink = (w = 4) => `${w}px solid ${C.ink}`;
const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  background: C.white, border: ink(5), borderRadius: 36, boxShadow: `0 10px 0 ${C.ink}`, boxSizing: 'border-box', ...extra,
});

// ---------- captions ----------
const Caption: React.FC<{text: string; dur: number; lead: number; cfg: CapCfg; headline?: React.ReactNode}> = ({text, dur, lead, cfg, headline}) => {
  const frame = useCurrentFrame() - lead;
  const lang = React.useContext(LanguageContext);
  if (cfg.capPos === 'none') return null;
  if (cfg.capPos === 'headline') return <>{headline}</>;
  const words = text.split(' ');
  const weights = words.map((w) => w.replace(/\*/g, '').length + 2);
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  return (
    <div style={{position: 'absolute', top: cfg.capPos === 'top' ? 185 : 830, left: 70, right: 170, fontFamily: F, fontWeight: 700,
      fontSize: lang === 'en' && words.length > 13 ? 60 : 70, lineHeight: 1.16, color: cfg.capColor}}>
      {words.map((raw, i) => {
        const hl = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        const start = (acc / total) * dur * FPS * 0.8;
        acc += weights[i];
        const next = (acc / total) * dur * FPS * 0.8;
        const o = interpolate(frame - start, [0, 5], [0, 1], {...clamp, easing: EASE_OUT});
        // karaoke: the word being spoken pops and takes the accent colour; spoken words stay solid
        const active = frame >= start && frame < Math.max(next, start + 4);
        const pop = active ? interpolate(frame - start, [0, 3, 8], [1, 1.14, 1.06], clamp) : 1;
        return <span key={i} style={{display: 'inline-block', marginRight: lang === 'zh' ? 0 : '0.26em', opacity: 0.25 + 0.75 * o,
          transform: `translateY(${(1 - o) * 12}px) scale(${pop})`, transformOrigin: 'bottom center',
          color: active ? cfg.capActive : hl ? cfg.capHl : undefined}}>{withZhuyin(w, '0.38em')}</span>;
      })}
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

const Mascot: React.FC<{m: MascotCfg; lead: number; env: number[]; seed: number}> = ({m, lead, env, seed}) => {
  const frame = useCurrentFrame();
  const enter = lead === 0 ? 1 : spring({frame: frame - lead + 8, fps: FPS, config: {damping: 13, mass: 0.7}});
  const k = frame - lead;
  const tb = TALK_BASES[m.pose];
  const raw = tb && k >= 0 && k < env.length ? env[k] : 0;
  // shaped envelope: gamma lift plus per-frame variation so loud stretches don't freeze in one open shape
  const shaped = raw < 0.08 ? 0 : Math.pow((raw - 0.08) / 0.92, 0.7);
  const open = Math.min(1, shaped * (0.72 + 0.28 * Math.abs(Math.sin(k * 1.3))) * 1.2);
  const blink = !!tb && frame > 12 && (frame + seed * 37) % 96 < 4;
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
// ---------- scene renderers ----------
const Foot: React.FC<{text: string; left?: number; right?: number; dark?: boolean}> = ({text, left = 70, right = 170, dark}) => (
  <div style={{position: 'absolute', left, right, top: 1440, fontFamily: F, fontWeight: 600, fontSize: left > 70 || right > 170 ? 34 : 40, lineHeight: 1.25,
    color: dark ? C.lblue : C.sub}}>{text}</div>
);
const HBar: React.FC<{label: string; value: number; max: number; unit: string; scaleUnit?: string; color: string; d: number; frame: number; fixed?: boolean; dark?: boolean}> =
  ({label, value, max, unit, scaleUnit, color, d, frame, fixed, dark}) => {
  const w = fixed ? value / max : interpolate(frame, [d, d + 16], [0, value / max], {...clamp, easing: EASE_OUT});
  return <div style={{marginBottom: 40}}>
    <div style={{fontFamily: F, fontWeight: 700, fontSize: 54, color: dark ? C.white : C.ink, marginBottom: 12}}>{label}</div>
    {scaleUnit && <div style={{width: 600, display: 'flex', justifyContent: 'space-between', fontFamily: F,
      fontSize: 46, fontWeight: 600, color: dark ? C.white : C.sub}}><span>0</span><span>{max} {scaleUnit}</span></div>}
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 600, height: 110, background: C.white, border: ink(6), borderRadius: 24, boxShadow: `0 8px 0 ${C.ink}`, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${w * 100}%`, background: color, borderRight: w > 0.005 ? ink(6) : undefined}} />
      </div>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: dark ? C.white : C.ink, whiteSpace: 'nowrap',
        opacity: fixed ? 1 : interpolate(frame, [d + 10, d + 16], [0, 1], clamp)}}>{value >= 1000 ? value.toLocaleString('en-US') : value}{unit}</div>
    </div>
  </div>;
};
const Calendar: React.FC = () => (
  <div style={{...card({padding: 0, width: 440, overflow: 'hidden'})}}>
    <div style={{background: '#E5484D', height: 70, borderBottom: ink(5)}} />
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, padding: 24}}>
      {Array.from({length: 28}).map((_, k) => <div key={k} style={{height: 40, borderRadius: 8, background: k % 9 === 3 ? C.yellow : C.lblue, border: ink(3)}} />)}
    </div>
  </div>
);

const Headline: React.FC<{v: Extract<Visual, {type: 'headline'}>; dur: number; lead: number}> = ({v, dur, lead}) => {
  const frame = useCurrentFrame() - lead;
  const tx = textFor(React.useContext(LanguageContext));
  const squash = spring({frame, fps: FPS, config: {damping: 9, mass: 0.5}, from: 1.08, to: 1});
  const chip = spring({frame: frame - dur * FPS * 0.55, fps: FPS, config: {damping: 10, mass: 0.6}});
  return (
    <div style={{position: 'absolute', top: 150, left: 60, right: 150, fontFamily: F, fontWeight: 700, color: C.ink}}>
      <div style={{transform: `rotate(-2deg) scale(${squash})`, transformOrigin: 'top left', background: C.white, border: ink(7),
        borderRadius: 40, boxShadow: `0 14px 0 ${C.ink}`, padding: '30px 34px 40px'}}>
        <div style={{fontSize: 56, color: C.sub, marginBottom: 10}}>{tx(v.kicker)}</div>
        {v.rows.map((r, k) => (
          <div key={k} style={{fontSize: r.size ?? 120, lineHeight: 1.14, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginTop: k ? 8 : 0}}>
            {r.text && <span>{tx(r.text)}</span>}
            {r.pill && <span style={{display: 'inline-block', background: C[r.pillColor ?? 'orange'], color: r.pillColor === 'blue' ? C.white : C.ink,
              border: ink(6), borderRadius: 28, padding: '0 24px', boxShadow: `0 8px 0 ${C.ink}`, transform: `rotate(${k % 2 ? 3 : -3}deg)`}}>{tx(r.pill)}</span>}
          </div>))}
      </div>
      {v.chip && <div style={{position: 'absolute', right: -20, bottom: -54, opacity: chip, transform: `rotate(4deg) scale(${0.8 + 0.2 * chip})`}}>
        <div style={{background: C.yellow, border: ink(5), borderRadius: 999, padding: '10px 30px', fontSize: 50, boxShadow: `0 7px 0 ${C.ink}`}}>{tx(v.chip)}</div>
      </div>}
    </div>
  );
};

const Visual: React.FC<{s: SceneCfg; len: number; lead: number; scaleUnit?: string; vo?: Visual}> = ({s, len, lead, scaleUnit, vo}) => {
  const frame = useCurrentFrame() - lead;
  const lang = React.useContext(LanguageContext);
  const tx = textFor(lang);
  const v = vo ?? s.v;
  const dark = !!s.dark;
  const textC = dark ? C.white : C.ink;
  const subC = dark ? C.lblue : C.sub;
  const at = (top: number, child: React.ReactNode, left = 70, right = 170) =>
    <div style={{position: 'absolute', top, left, right}}>{child}</div>;
  const D = lead - 6; // scene-relative delay base (starts during the wipe)
  switch (v.type) {
    case 'headline':
      if (v.below === 'phone') return at(820, <div style={{paddingLeft: 60}}><Pop delay={4}><Phone frame={frame} /></Pop></div>);
      if (v.below === 'calendar') return at(820, <div style={{paddingLeft: 60}}><Pop delay={4}><Calendar /></Pop></div>);
      return null;
    case 'stat': {
      const beat = Math.round(len * 0.5);
      return at(560, <Pop delay={D + 2} style={card({padding: '36px 40px', marginLeft: v.left ?? 270})}>
        {v.chips && <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14}}>
          {v.chips.map((c, k) => <Chip key={k} bg={k % 2 ? C.lyellow : C.lblue} delay={D + 6 + k * 6} rot={k % 2 ? 2 : -3}>{tx(c)}</Chip>)}</div>}
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 130, color: C.blue, lineHeight: 1}}>{tx(v.big)}</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub, marginTop: 8}}>{tx(v.sub)}</div>
        {v.icons && <div style={{display: 'flex', alignItems: 'flex-end', gap: 4, marginTop: 18}}>
          {Array.from({length: v.icons.n}).map((_, k) => <Pop key={k} delay={D + 14 + Math.round(k * 2.2 + (k % 3) * 1.5)}>
            <Person color={k < v.icons!.hi && (!v.beat || frame > beat) ? C[v.icons!.hiColor ?? 'blue'] : C.grey} size={v.icons!.n > 8 ? 44 : 52} /></Pop>)}</div>}
        {v.beat && <Pop delay={lead + beat}><div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 18}}>
          <span style={{fontFamily: F, fontWeight: 700, fontSize: 96, color: C.blue, lineHeight: 1}}>{tx(v.beat.big)}</span>
          <span style={{fontFamily: F, fontWeight: 600, fontSize: 42, color: C.ink}}>{tx(v.beat.sub)}</span></div></Pop>}
        {v.small && <div style={{fontFamily: F, fontWeight: 600, fontSize: 32, color: C.sub, marginTop: 10}}>{tx(v.small)}</div>}
      </Pop>);
    }
    case 'bars': {
      const chip = spring({frame: frame - 34, fps: FPS, config: {damping: 9}});
      return at(610, <div style={{width: 860, position: 'relative'}}>
        {v.bars.map((b, k) => <HBar key={k} label={tx(b.label)} value={b.value} max={v.max} scaleUnit={k === 0 ? scaleUnit : undefined} unit={tx(b.unit ?? '%')} color={C[b.color]}
          d={b.fixed ? 0 : 4 + k * 9} frame={frame} fixed={b.fixed} dark={dark} />)}
        {tx(v.chip) && <div style={{position: 'absolute', right: lang === 'zh' ? 34 : -60, top: -96, opacity: chip, transform: `rotate(6deg) scale(${0.7 + 0.3 * chip})`,
          background: C.yellow, border: ink(6), borderRadius: 999, padding: '10px 28px', fontFamily: F, fontWeight: 700, fontSize: 54, boxShadow: `0 8px 0 ${C.ink}`}}>{tx(v.chip)}</div>}
        {tx(v.note) && <div style={{fontFamily: F, fontWeight: 700, fontSize: 44, color: subC, width: lang === 'zh' && !s.mascot ? 820 : 640}}>{tx(v.note)}</div>}
      </div>);
    }
    case 'icons': {
      const lit = spring({frame: frame - 30, fps: FPS, config: {damping: 9}});
      return at(620, <div>
        <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', flexWrap: 'wrap', width: 820}}>
          {Array.from({length: v.n}).map((_, k) => <Pop key={k} delay={D + 4 + Math.round(k * 2.4 + (k % 3) * 1.2)}>
            <div style={{transform: k < v.hi ? `scale(${1 + 0.1 * lit})` : undefined}}>
              <Person color={k < v.hi && lit > 0.5 ? C[v.hiColor ?? 'yellow'] : C.grey} size={v.n > 10 ? 52 : 72} /></div></Pop>)}
        </div>
        <Pop delay={D + 26}><div style={{fontFamily: F, fontWeight: 700, fontSize: 140, color: C.orange, lineHeight: 1, marginTop: 30}}>{tx(v.big)}</div></Pop>
        <Pop delay={D + 32}><div style={{fontFamily: F, fontWeight: 600, fontSize: 48, color: subC, width: 560}}>{tx(v.sub)}</div></Pop>
        {v.extra && <Pop delay={lead + Math.round(len * 0.55)} style={card({padding: '18px 28px', marginTop: 26, width: 520})}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 48, color: C.ink}}>{tx(v.extra)}</div></Pop>}
      </div>);
    }
    case 'cards':
      return at(560, <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginLeft: v.left ?? 290}}>
        {v.items.map((it, k) => <Pop key={k} delay={D + 8 + k * 16 + (k % 2) * 3} style={card({padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22})}>
          <span style={{fontSize: 76}}>{it.emoji}</span>
          <div>{it.big && <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: C.blue, lineHeight: 1}}>{tx(it.big)}</div>}
            <div style={{fontFamily: F, fontWeight: it.big ? 600 : 700, fontSize: it.big ? 44 : 52, color: it.big ? C.sub : C.ink, whiteSpace: lang === 'zh' ? 'pre-line' : undefined}}>{tx(it.text)}</div></div></Pop>)}
        {v.note && <Pop delay={D + 40}><div style={{fontFamily: F, fontWeight: 600, fontSize: 38, color: subC}}>{tx(v.note)}</div></Pop>}
      </div>);
    case 'steps': {
      const step = Math.max(8, Math.min(26, Math.floor((len - 24) / v.items.length)));
      return at(v.top ?? 250, <div>
        {v.items.map((it, k) => <Pop key={k} delay={D + 4 + k * step + (k % 2) * 3}><div style={{fontFamily: F, fontWeight: 700, fontSize: v.size ?? 90,
          color: C[it.color ?? 'ink'], lineHeight: 1.14, marginBottom: 16}}>
          {it.n && <span style={{color: C.orange, display: 'inline-block', minWidth: 80}}>{it.n}</span>}{tx(it.text)}</div></Pop>)}
      </div>);
    }
    case 'timeline': {
      const cell = Math.min(80, Math.floor(820 / v.days) - 8);
      return at(560, <div>
        <div style={{display: 'flex', gap: 8, marginLeft: 230, marginBottom: 10}}>
          {Array.from({length: v.days}).map((_, d) => <div key={d} style={{width: cell, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 38, color: subC}}>{d + 1}</div>)}
        </div>
        {v.rows.map((r, k) => <div key={k} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24}}>
          <div style={{width: 222, fontFamily: F, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: textC}}>{tx(r.label)}</div>
          {Array.from({length: v.days}).map((_, d) => {
            const on = r.marks.includes(d);
            const p = spring({frame: frame - (8 + k * 18 + d * 2.5), fps: FPS, config: {damping: 12}});
            return <div key={d} style={{width: cell, height: cell, borderRadius: 14, border: ink(4), background: on ? C[r.color] : C.white,
              transform: `scale(${on ? 0.6 + 0.4 * p : 1})`, opacity: on ? p : 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: F, fontWeight: 700, fontSize: cell * 0.42, color: C.ink}}>{r.cellText?.[d] ?? ''}</div>;
          })}
        </div>)}
        {v.dayLabel && <div style={{fontFamily: F, fontWeight: 700, fontSize: 42, color: subC, marginLeft: 230}}>{tx(v.dayLabel)}</div>}
        {v.note && <Pop delay={lead + Math.round(len * 0.5)}><div style={{...card({padding: '20px 28px', marginTop: 24, display: 'inline-block'}), fontFamily: F, fontWeight: 700, fontSize: 50}}>{tx(v.note)}</div></Pop>}
      </div>);
    }
    case 'myth': {
      const st = spring({frame: frame - Math.round(len * 0.45), fps: FPS, config: {damping: 8, mass: 0.7}});
      return at(580, <div style={{width: 820}}>
        <div style={{position: 'relative'}}>
        <Pop delay={D + 4} style={card({padding: '34px 38px'})}>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: C.sub, marginBottom: 8}}>{lang === 'zh' ? '流行說法' : 'The claim'}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 70, color: C.ink, lineHeight: 1.12}}>{tx(v.claim)}</div>
        </Pop>
        <div style={{...(lang === 'zh'
          ? {width: 'fit-content', margin: '36px 0 0 auto'}
          : {position: 'absolute' as const, right: -10, bottom: -92}),
          opacity: st, transform: `rotate(${lang === 'zh' ? -4 : -10}deg) scale(${1.6 - 0.6 * st})`,
          border: `10px solid ${C[v.stampColor ?? 'orange']}`, color: C[v.stampColor ?? 'orange'], borderRadius: 22, padding: '6px 26px',
          fontFamily: F, fontWeight: 700, fontSize: 76, background: 'rgba(255,255,255,0.85)'}}>{tx(v.stamp)}</div>
        </div>
        {v.note && <Pop delay={lead + Math.round(len * 0.6)}><div style={{fontFamily: F, fontWeight: 600, fontSize: 42, color: subC, marginTop: lang === 'zh' ? 44 : 110, width: 600}}>{tx(v.note)}</div></Pop>}
      </div>);
    }
    case 'hook': {
      // fit the claim on one line: CJK glyphs are ~1em wide, Latin ~0.6em
      const bigSize = (str: string) => /[\u3000-\u9fff]/.test(str) ? Math.min(220, Math.floor(960 / str.length)) : Math.min(190, Math.floor(1400 / Math.max(1, str.length)));
      const slam = spring({frame: frame + 3, fps: FPS, config: {damping: 8, mass: 0.6}, from: 1.22, to: 1});
      const tag = spring({frame: frame + 2, fps: FPS, config: {damping: 10}});
      const wig = Math.sin(frame / 3) * 6;
      const stroke = {WebkitTextStroke: `10px ${C.ink}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${C.ink}`} as React.CSSProperties;
      return <div style={{position: 'absolute', top: 200, left: 50, right: 50, fontFamily: F, fontWeight: 700, color: C.white, textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: C.yellow, color: C.ink, border: ink(6), borderRadius: 999, padding: '8px 40px', fontSize: 74,
          boxShadow: `0 8px 0 ${C.ink}`, transform: `rotate(-3deg) scale(${0.85 + 0.15 * tag})`}}>{tx(v.tag)}</div>
        {v.big && <div style={{...stroke, fontSize: bigSize(tx(v.big)), lineHeight: 1.05, marginTop: 44, color: C.yellow, transform: `scale(${slam * (1 + 0.025 * Math.sin(frame / 5))}) rotate(${Math.sin(frame / 9) * 1.2}deg)`, whiteSpace: 'nowrap'}}>{tx(v.big)}</div>}
        {v.sub && <div style={{...stroke, WebkitTextStroke: `8px ${C.ink}`, fontSize: /[\u3000-\u9fff]/.test(tx(v.sub)) ? 104 : Math.min(104, Math.floor(1500 / Math.max(1, tx(v.sub).length))), lineHeight: 1.1, marginTop: 6}}>{tx(v.sub)}</div>}
        {v.rows && v.rows.map((r, k) => <div key={k} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginTop: 34, textAlign: 'left'}}>
          <span style={{...stroke, WebkitTextStroke: `8px ${C.ink}`, fontSize: 96}}>{tx(r.label)}</span>
          <span style={{display: 'inline-block', background: C[r.color], color: C.ink, border: ink(7), borderRadius: 32, padding: '0 28px', boxShadow: `0 10px 0 ${C.ink}`,
            transform: `rotate(${(k % 2 ? 3 : -2) + (tx(r.value).includes('?') ? wig : 0)}deg) scale(${slam})`, fontSize: 160, lineHeight: 1.1}}>{tx(r.value)}</span></div>)}
        {v.small && <div style={{fontSize: 54, marginTop: 28, color: C.lblue, lineHeight: 1.2}}>{tx(v.small)}</div>}
        {v.tiles && <div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 70}}>
          {Array.from({length: v.tiles.n}).map((_, k) => <Pop key={k} delay={4 + k * 3 + (k % 2)}>
            <div style={{width: 112, height: 112, borderRadius: 22, background: C.yellow, border: ink(6), boxShadow: `0 7px 0 ${C.ink}`, display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: 34, color: C.ink}}>{tx(v.tiles!.label)}</div></Pop>)}</div>}
      </div>;
    }
    case 'bignum': {
      const p = interpolate(frame, [2, 22], [0, 1], {...clamp, easing: EASE_OUT});
      const val = (v.from ?? 0) + (v.value - (v.from ?? 0)) * p;
      const slam = frame < 22 ? 1 : spring({frame: frame - 22, fps: FPS, config: {damping: 7, mass: 0.5}, from: 1.16, to: 1});
      const sub = spring({frame: frame - 8, fps: FPS, config: {damping: 12}});
      const chip = spring({frame: frame - 30, fps: FPS, config: {damping: 9}});
      const col = C[v.color ?? (dark ? 'yellow' : 'blue')];
      const fmt = (x: number) => (v.decimals ? x.toFixed(v.decimals) : Math.round(x).toLocaleString('en-US'));
      const numStr = fmt(val);
      const fullLen = (v.prefix ?? '').length + fmt(v.value).length + tx(v.suffix).length / 2;
      const numSize = Math.min(300, Math.floor(1500 / Math.max(1, fullLen)));
      return <div style={{position: 'absolute', top: v.top ?? 560, left: 40, right: 40, textAlign: 'center', fontFamily: F, fontWeight: 700}}>
        <div style={{fontSize: numSize, lineHeight: 1, color: col, WebkitTextStroke: `12px ${C.ink}`, paintOrder: 'stroke fill', textShadow: `0 14px 0 ${C.ink}`,
          transform: `scale(${slam})`, whiteSpace: 'nowrap'}}>{v.prefix ?? ''}{numStr}<span style={{fontSize: numSize / 2}}>{tx(v.suffix)}</span></div>
        <div style={{fontSize: 66, color: textC, marginTop: 20, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)`}}>{tx(v.sub)}</div>
        {v.chip && <div style={{display: 'inline-block', marginTop: 30, opacity: chip, transform: `rotate(-3deg) scale(${0.7 + 0.3 * chip})`, background: C.yellow,
          border: ink(6), borderRadius: 999, padding: '10px 32px', fontSize: 56, color: C.ink, boxShadow: `0 8px 0 ${C.ink}`}}>{tx(v.chip)}</div>}
      </div>;
    }
    case 'stack': {
      let acc = 0;
      const total = v.segments.reduce((a, b) => a + b.value, 0);
      return at(560, <div style={{width: 880}}>
        {v.title && <div style={{fontFamily: F, fontWeight: 700, fontSize: 52, color: textC, marginBottom: 16}}>{tx(v.title)}</div>}
        <div style={{display: 'flex', height: 150, border: ink(7), borderRadius: 30, overflow: 'hidden', boxShadow: `0 10px 0 ${C.ink}`, background: C.white}}>
          {v.segments.map((sg, k) => {
            const g = interpolate(frame, [6 + k * 12, 18 + k * 12], [0, 1], {...clamp, easing: EASE_OUT});
            return <div key={k} style={{width: `${(sg.value / (v.unit !== undefined ? total : Math.max(100, total))) * 100 * g}%`, background: C[sg.color], borderRight: g > 0.02 && k < v.segments.length - 1 ? ink(6) : undefined}} />;
          })}
        </div>
        <div style={{marginTop: 34}}>
          {v.segments.map((sg, k) => { acc += sg.value; return <Pop key={k} delay={14 + k * 12}><div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14}}>
            <div style={{width: 54, height: 54, borderRadius: 14, background: C[sg.color], border: ink(5)}} />
            <span style={{fontFamily: F, fontWeight: 700, fontSize: 76, color: textC, minWidth: 190}}>{sg.value}{v.unit !== undefined ? tx(v.unit) : '%'}</span>
            <span style={{fontFamily: F, fontWeight: 600, fontSize: 50, color: subC}}>{tx(sg.label)}</span></div></Pop>; })}
        </div>
        {v.note && <div style={{fontFamily: F, fontWeight: 700, fontSize: 42, color: subC, marginTop: 10}}>{tx(v.note)}</div>}
      </div>);
    }
    case 'vs': {
      const vsSize = Math.min(110, Math.floor(640 / Math.max(tx(v.left.value).length, tx(v.right.value).length, 1)));
      const side = (d: typeof v.left, k: number) => {
        const sp = spring({frame: frame - 4 - k * 8, fps: FPS, config: {damping: 11}});
        return <div style={{flex: 1, transform: `translateX(${(1 - sp) * (k ? 300 : -300)}px)`, opacity: sp, ...card({padding: '30px 20px', textAlign: 'center', background: C[d.color]})}}>
          <div style={{fontSize: 130}}>{d.emoji ?? ''}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 58, color: C.ink}}>{tx(d.label)}</div>
          {d.value && <div style={{fontFamily: F, fontWeight: 700, fontSize: vsSize, color: C.ink, lineHeight: 1.05}}>{tx(d.value)}</div>}
        </div>;
      };
      const vsp = spring({frame: frame - 18, fps: FPS, config: {damping: 8}});
      return at(560, <div style={{width: 880}}>
        <div style={{display: 'flex', gap: 60, alignItems: 'stretch', position: 'relative'}}>
          {side(v.left, 0)}{side(v.right, 1)}
          <div style={{position: 'absolute', left: '50%', top: '42%', transform: `translate(-50%, -50%) scale(${vsp}) rotate(-8deg)`, width: 130, height: 130, borderRadius: '50%',
            background: C.yellow, border: ink(7), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 700, fontSize: 56, color: C.ink}}>VS</div>
        </div>
        {v.note && <Pop delay={lead + Math.round(len * 0.45)}><div style={{fontFamily: F, fontWeight: 700, fontSize: 54, color: textC, marginTop: 34, lineHeight: 1.15}}>{tx(v.note)}</div></Pop>}
      </div>);
    }
    case 'grid': {
      const cell = Math.floor((860 - (v.cols - 1) * 12) / v.cols);
      return at(560, <div>
        {v.chip && <Chip bg={C.white}>{tx(v.chip)}</Chip>}
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${v.cols}, ${cell}px)`, gap: 12, marginTop: 24}}>
          {Array.from({length: v.n}).map((_, k) => {
            const app = interpolate(frame + 4 - 14 * Math.pow(k / Math.max(1, v.n - 1), 0.7), [0, 6], [0, 1], clamp);
            const isHi = k >= v.n - v.hi;
            const lit = isHi ? spring({frame: frame - 22 - Math.round((k - (v.n - v.hi)) * 3.4 + (k % 2) * 1.2), fps: FPS, config: {damping: 10}}) : 0;
            return <div key={k} style={{height: Math.min(cell, 80), borderRadius: 14, border: ink(4), opacity: app, background: lit > 0.5 ? C[v.hiColor ?? 'yellow'] : C.white,
              transform: `scale(${0.9 + 0.1 * app + 0.18 * lit * (1 - lit)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{lit > 0.5 ? '⭐' : ''}</div>;
          })}
        </div>
        {v.big && <Pop delay={lead + Math.round(len * 0.55)}><div style={{fontFamily: F, fontWeight: 700, fontSize: 84, color: textC, marginTop: 26, lineHeight: 1.1}}>{tx(v.big)}</div></Pop>}
        {v.sub && <Pop delay={lead + Math.round(len * 0.6)}><div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: subC}}>{tx(v.sub)}</div></Pop>}
      </div>);
    }
    case 'clip': {
      const pop = spring({frame: frame + 2, fps: FPS, config: {damping: 12, mass: 0.6}});
      const h = Math.round(v.w / v.aspect);
      return <div style={{position: 'absolute', top: v.top ?? 520, left: (1080 - v.w) / 2, width: v.w}}>
        {v.chip && <div style={{position: 'absolute', top: -34, right: -10, zIndex: 2, transform: 'rotate(4deg)', background: C.yellow, border: ink(5), borderRadius: 999,
          padding: '6px 24px', fontFamily: F, fontWeight: 700, fontSize: 40, color: C.ink, boxShadow: `0 6px 0 ${C.ink}`}}>{tx(v.chip)}</div>}
        <div style={{width: v.w, height: h, borderRadius: 54, border: ink(8), overflow: 'hidden', boxShadow: `0 14px 0 ${C.ink}`, background: '#000',
          transform: `scale(${0.85 + 0.15 * pop})`, opacity: pop}}>
          <OffthreadVideo src={staticFile(v.src)} muted style={{width: '100%', height: '100%'}} />
        </div>
      </div>;
    }
    case 'end':
      return at(lang === 'zh' ? 400 : 520, <Pop delay={D + 2} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: lang === 'zh' ? 14 : 22}}>
        {lang === 'zh'
          ? <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
              <div style={{fontFamily: F, fontWeight: 700, fontSize: 170, color: C.white, lineHeight: 1.3}}>
                <ruby style={{rubyPosition: 'over'}}>吼<rt style={{fontSize: 46, color: C.lblue}}>ㄏㄡˇ</rt></ruby>
                <ruby style={{rubyPosition: 'over', color: C.yellow}}>伴<rt style={{fontSize: 46, color: C.lblue}}>ㄅㄢˋ</rt></ruby></div>
              <div style={{fontFamily: F, fontWeight: 700, fontSize: 76, color: C.white, lineHeight: 1}}>Roar<span style={{color: C.yellow}}>pal</span></div>
            </div>
          : <div style={{fontFamily: F, fontWeight: 700, fontSize: 150, color: C.white, lineHeight: 1}}>Roar<span style={{color: C.yellow}}>pal</span></div>}
        <Chip bg={C.yellow}>{lang === 'zh' ? '你的學習夥伴' : 'your learning pal'}</Chip>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 34, color: C.lblue, marginTop: 14, textAlign: 'center'}}>
          {v.source.map((l, k) => <div key={k}>{tx(l)}</div>)}</div>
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

const Wipe: React.FC<{from: [number, number]; enabled: boolean; kind?: 'circle' | 'slide' | 'zoom'; children: React.ReactNode}> = ({from, enabled, kind = 'circle', children}) => {
  const frame = useCurrentFrame();
  if (!enabled) return <AbsoluteFill>{children}</AbsoluteFill>;
  if (kind === 'slide') {
    const x = interpolate(frame, [0, WIPE], [1080, 0], {...clamp, easing: EASE_OUT});
    return <AbsoluteFill style={{transform: `translateX(${x}px)`, boxShadow: '-20px 0 0 rgba(29,27,58,0.25)'}}>{children}</AbsoluteFill>;
  }
  if (kind === 'zoom') {
    const p = interpolate(frame, [0, WIPE], [0, 1], {...clamp, easing: EASE_OUT});
    return <AbsoluteFill style={{transform: `scale(${1.35 - 0.35 * p})`, opacity: Math.min(1, p * 3)}}>{children}</AbsoluteFill>;
  }
  const r = interpolate(frame, [0, WIPE], [0, 2300], {...clamp, easing: EASE_IN_OUT});
  return <AbsoluteFill style={{clipPath: `circle(${r}px at ${from[0]}px ${from[1]}px)`}}>{children}</AbsoluteFill>;
};

// slow push-in on every scene, so the frame never sits still
const Camera: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const frame = useCurrentFrame();
  const z = 1 + 0.035 * Math.min(1, frame / Math.max(1, len));
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 40%'}}>{children}</AbsoluteFill>;
};
// the mid-line cut: a quick punch-in with a light flash
const Punch: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 7], [1.07, 1], {...clamp, easing: EASE_OUT});
  const flash = interpolate(frame, [0, 5], [0.35, 0], clamp);
  return <AbsoluteFill style={{transform: `scale(${z})`}}>{children}<AbsoluteFill style={{background: C.white, opacity: flash}} /></AbsoluteFill>;
};
const CUTS: ('circle' | 'slide' | 'zoom')[] = ['circle', 'slide', 'zoom'];

const Progress: React.FC<{total: number}> = ({total}) => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${(frame / total) * 100}%`, background: C.orange}} />;
};

const sfx = (name: string, at: number, volume = 0.5) => (
  <Sequence key={`${name}-${at}`} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);

const WIPES: [number, number][] = [[540, 1400], [250, 1250], [760, 1300], [540, 900], [300, 1200], [760, 1300], [250, 1300], [540, 1250], [540, 1250], [760, 1000]];

const buildScenes = (ep: Episode, lang: Lang) => {
  const lines = ep.vo[lang]!;
  let t0 = 0;
  return lines.map((l, i) => {
    const len = Math.ceil((l.dur + GAP + (i === lines.length - 1 ? 0.8 : 0)) * FPS);
    const s = {...l, from: t0, len, cfg: ep.scenes[i]};
    t0 += len;
    return s;
  });
};
export const episodeDuration = (ep: Episode, lang: Lang) => {
  const sc = buildScenes(ep, lang);
  return sc[sc.length - 1].from + sc[sc.length - 1].len;
};

export const EpisodeVideo: React.FC<{ep: Episode; lang: Lang}> = ({ep, lang}) => {
  const tx = textFor(lang);
  const SCENES = buildScenes(ep, lang);
  const TOTAL = episodeDuration(ep, lang);
  return (
  <LanguageContext.Provider value={lang}><AbsoluteFill style={{background: C.bg}}>
    {SCENES.map((s, i) => {
      const lead = i === 0 ? 0 : WIPE;
      const cfg = s.cfg;
      const dark = !!cfg.dark;
      const cap: CapCfg = {capPos: cfg.cap ?? (cfg.v.type === 'headline' ? 'headline' : ['steps', 'hook'].includes(cfg.v.type) ? 'none' : 'top'),
        capColor: dark ? C.white : C.ink, capHl: C[cfg.hl ?? (dark ? 'yellow' : 'blue')], capActive: dark ? C.yellow : C.orange};
      const cut = cfg.v2 ? Math.round(s.len * (cfg.at2 ?? 0.5)) : null;
      const foot = cfg.foot ?? (['stat', 'bars', 'icons', 'timeline', 'cards', 'myth'].includes(cfg.v.type) && i > 1 ? ep.foot : undefined);
      return (
        <Sequence key={s.id} from={s.from - lead} durationInFrames={s.len + lead}>
          <Wipe from={WIPES[i % WIPES.length]} enabled={i > 0} kind={cfg.cut ?? CUTS[i % CUTS.length]}>
            <SceneBg color={C[cfg.bg]} />
            <Camera len={s.len + lead}>
              {cut === null
                ? <Visual s={cfg} len={s.len} lead={lead} scaleUnit={ep.barScaleUnit?.[lang]} />
                : <>
                    <Sequence durationInFrames={lead + cut}><Visual s={cfg} len={cut} lead={lead} scaleUnit={ep.barScaleUnit?.[lang]} /></Sequence>
                    <Sequence from={lead + cut}><Punch><Visual s={cfg} vo={cfg.v2} len={s.len - cut} lead={6} scaleUnit={ep.barScaleUnit?.[lang]} /></Punch></Sequence>
                  </>}
            </Camera>
            <Caption text={s.caption} dur={s.dur} lead={lead} cfg={cap}
              headline={cfg.v.type === 'headline' ? <Headline v={cfg.v} dur={s.dur} lead={lead} /> : undefined} />
            {foot && <Foot text={tx(foot)} dark={dark}
              left={cfg.mascot && cfg.mascot.x < 300 && cfg.mascot.y + cfg.mascot.h > 1420 ? 380 : 70}
              right={cfg.mascot && cfg.mascot.x >= 500 && cfg.mascot.y + cfg.mascot.h > 1420 ? 1080 - cfg.mascot.x + 10 : 170} />}
            {cfg.mascot && (cut !== null && cfg.mascot2
              ? <>
                  <Sequence durationInFrames={lead + cut}><Mascot m={cfg.mascot} lead={lead} env={s.mouth} seed={i} /></Sequence>
                  <Sequence from={lead + cut}><Mascot m={cfg.mascot2} lead={8} env={s.mouth.slice(cut + 8)} seed={i + 3} /></Sequence>
                </>
              : <Mascot m={cfg.mascot} lead={lead} env={s.mouth} seed={i} />)}
            {i === 0 && cfg.v.type === 'headline' && <div style={{position: 'absolute', left: -20, right: -20, top: 1500, bottom: -20, background: '#F6C58B',
              borderTop: ink(7), boxShadow: `0 -6px 0 ${C.lblue}`}} />}
          </Wipe>
        </Sequence>
      );
    })}
    {SCENES.map((s) => <Sequence key={`vo-${s.id}`} from={s.from} durationInFrames={s.len}><Audio src={staticFile(`vo/${ep.audio[lang]}/${s.id}.wav`)} /></Sequence>)}
    <Audio src={staticFile('sfx/beat.wav')} loop volume={(f) => interpolate(f, [0, 10, TOTAL - 20, TOTAL], [0, 0.09, 0.09, 0], clamp)} />
    {SCENES.slice(1).map((s) => sfx('whoosh', s.from - WIPE, 0.35))}
    {(ep.dings ?? []).filter((d) => d < SCENES.length).map((d) => sfx('ding', SCENES[d].from + 30, 0.45))}
    {SCENES[0].cfg.v.type === 'hook' && sfx('thud', 0, 0.7)}
    {SCENES.map((s) => {
      const cut = s.cfg.v2 ? Math.round(s.len * (s.cfg.at2 ?? 0.5)) : null;
      const big = (v: Visual | undefined, at: number) => v && v.type === 'bignum' ? [sfx('tick', at + 2, 0.3), sfx('pop', at + 22, 0.45)] : [];
      return [...(cut !== null ? [sfx('pop', s.from + cut, 0.35)] : []), ...big(s.cfg.v, s.from), ...big(s.cfg.v2, s.from + (cut ?? 0))];
    })}
    <Progress total={TOTAL} />
  </AbsoluteFill></LanguageContext.Provider>
  );
};
