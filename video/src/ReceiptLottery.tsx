import React from 'react';
import '@fontsource/anton';
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';
import {
  AbsoluteFill, Audio, Easing, Sequence, interpolate, random, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {FACTS, ToneScript} from './scripts';

const C = {
  bg: '#0f1115', paper: '#f6f1e4', ink: '#1b1b1b', accent: '#ffcc33',
  red: '#e5484d', green: '#3dd68c', muted: '#9aa0aa', white: '#ffffff', panel: '#1d2129',
};
const HEAD = 'Anton, Impact, sans-serif';
const BODY = 'Inter, Arial, sans-serif';
const EMOJI = '"Noto Color Emoji", sans-serif';

// Scene timing in frames (30fps)
const S = {
  hook: [0, 90], ticket: [90, 165], prize: [165, 285], rice: [285, 420],
  twist: [420, 480], mech: [480, 555], outro: [555, 660],
} as const;
export const DURATION = 660;

// Easing (video-motion-standards.md §3)
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

// Accents land on the lead's impact frame (§7)
const STAMP_START = 40; // relative to ticket scene
const STAMP_AT = S.ticket[0] + STAMP_START + 6; // stamp spring settles ~6 frames after it starts
const PRIZE_SETTLE = 75; // last slot digit settles (relative to prize scene)
const PRIZE_LAND = S.prize[0] + PRIZE_SETTLE;
const BAR_SHOOT = S.rice[0] + 80; // WON bar reaches full width
const IMPACTS = [STAMP_AT, PRIZE_LAND, BAR_SHOOT];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useIn = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, mass: 0.6}});
};

/* ---------- Text ---------- */
// Words wrapped in *stars* are highlighted. A "|" starts a second, delayed, larger line.
const Words: React.FC<{text: string; delay: number; size: number; color: string}> = ({text, delay, size, color}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.08, color, textTransform: 'uppercase'}}>
      {(() => {
        // Non-uniform stagger (§6): filler words flow 2 frames apart; a highlighted word waits one extra beat.
        let t = delay;
        return text.split(' ').map((raw, i) => {
          const hl = raw.startsWith('*');
          const w = raw.replace(/\*/g, '');
          if (hl && i > 0 && !text.split(' ')[i - 1].startsWith('*')) t += 5;
          const start = t;
          t += hl ? 3 : 2;
          const o = interpolate(frame - start, [0, 9], [0, 1], {...clamp, easing: EASE_OUT});
          const pop = hl ? spring({frame: frame - start, fps: 30, config: {damping: 14, mass: 0.6}}) : 1;
          return (
            <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: o,
              transform: `translateY(${(1 - o) * 20}px) scale(${hl ? 0.9 + 0.1 * pop : 1})`,
              color: hl ? C.accent : undefined}}>{w}</span>
          );
        });
      })()}
    </div>
  );
};

const Caption: React.FC<{text: string; top?: number; size?: number; color?: string}> = ({
  text, top = 250, size = 92, color = C.white,
}) => {
  const [a, b] = text.split('|');
  return (
    <div style={{position: 'absolute', top, left: 70, right: 180}}>
      <Words text={a} delay={0} size={size} color={color} />
      {b && <div style={{marginTop: 30}}><Words text={b} delay={42} size={size * 1.35} color={color} /></div>}
    </div>
  );
};

/* ---------- Background & camera ---------- */
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)',
        backgroundSize: '48px 48px', backgroundPosition: `${frame * 0.4}px ${frame * 0.8}px`,
      }} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)'}} />
    </AbsoluteFill>
  );
};

const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  let dx = 0, dy = 0;
  for (const at of IMPACTS) {
    const t = frame - at;
    if (t >= 0 && t < 18) {
      const a = 22 * Math.exp(-t / 4);
      dx += a * Math.sin(t * 2.7);
      dy += a * Math.cos(t * 3.1);
    }
  }
  // slow push-in within each scene
  const scene = Object.values(S).find(([s, e]) => frame >= s && frame < e) ?? [0, DURATION];
  const z = interpolate(frame, [scene[0], scene[1]], [1, 1.04], clamp);
  return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${z})`}}>{children}</AbsoluteFill>;
};

/* ---------- Props ---------- */
const PaperBits: React.FC<{count: number; seed: string; mode: 'rain' | 'burst'; originY?: number}> = ({count, seed, mode, originY = 1400}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: count}).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        let x: number, y: number, rot: number, op: number;
        if (mode === 'rain') {
          x = r('x') * 1000 + 40;
          y = -200 + ((frame * (4 + r('v') * 5) + r('o') * 2200) % 2300);
          rot = frame * (r('s') - 0.5) * 4;
          op = 0.12;
        } else {
          const ang = -Math.PI / 2 + (r('a') - 0.5) * 2.2;
          const v = 18 + r('v') * 22;
          const t = Math.max(0, frame - 8);
          x = 540 + Math.cos(ang) * v * t;
          y = originY + Math.sin(ang) * v * t + 0.6 * t * t;
          rot = t * (r('s') - 0.5) * 30;
          op = interpolate(t, [0, 2, 40], [0, 1, 0], clamp);
        }
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 90, height: 130, background: C.paper,
          opacity: op, transform: `rotate(${rot}deg)`, borderRadius: 4,
          backgroundImage: 'repeating-linear-gradient(#f6f1e4 0 14px, #d9d2c0 14px 17px)'}} />;
      })}
    </>
  );
};

const Receipt: React.FC<{stamp?: boolean; top?: number}> = ({stamp, top = 700}) => {
  const frame = useCurrentFrame();
  const p = useIn(0);
  const scan = stamp ? interpolate(frame, [8, 30], [0, 100], clamp) : 0;
  const stampP = stamp ? spring({frame: frame - STAMP_START, fps: 30, config: {damping: 13}}) : 0;
  return (
    <div style={{position: 'absolute', left: 190, width: 700, top: top + (1 - p) * 1000,
      transform: `rotate(${-4 + p * 2}deg) scale(1.08)`, background: C.paper, color: C.ink, fontFamily: BODY,
      padding: '52px 48px 190px', boxShadow: '0 30px 80px rgba(0,0,0,.5)',
      clipPath: 'polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)'}}>
      <div style={{textAlign: 'center', fontWeight: 700, fontSize: 34}}>CONVENIENCE STORE</div>
      <div style={{textAlign: 'center', fontSize: 24, color: '#666', marginBottom: 24}}>e-Invoice · Taiwan · sample</div>
      <div style={{position: 'relative', fontFamily: 'monospace', fontSize: 64, textAlign: 'center', letterSpacing: 4, padding: '10px 0'}}>
        <div style={{position: 'absolute', inset: 0, width: `${scan}%`, background: C.accent}} />
        <span style={{position: 'relative'}}>AB-1234 5678</span>
      </div>
      <div style={{borderTop: '3px dashed #aaa', margin: '24px 0'}} />
      {['Rice ball ......... NT$27', 'TOTAL ............. NT$27'].map((l) => (
        <div key={l} style={{fontFamily: 'monospace', fontSize: 30, margin: '8px 0'}}>{l}</div>
      ))}
      <div style={{position: 'absolute', right: 60, bottom: 60, transform: `rotate(-8deg) scale(${2.2 - stampP * 1.2})`,
        opacity: Math.min(1, stampP * 1.5), border: `6px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontSize: 64, padding: '6px 22px'}}>
        LOTTERY TICKET
      </div>
    </div>
  );
};

const Chip: React.FC<{text: string; delay: number; top: number}> = ({text, delay, top}) => {
  const p = useIn(delay, 10);
  return <div style={{position: 'absolute', top, left: 0, width: 960, textAlign: 'center'}}>
    <span style={{display: 'inline-block', opacity: p, background: C.panel, border: `3px solid ${C.accent}`,
      color: C.white, fontFamily: BODY, fontWeight: 700, fontSize: 44, padding: '14px 30px', borderRadius: 999}}>{text}</span>
  </div>;
};

/* Slot-machine style roll that lands on the prize */
const SlotNumber: React.FC = () => {
  const frame = useCurrentFrame();
  const text = `NT$${FACTS.prizeNtd.toLocaleString('en-US')}`;
  const H = 150;
  let digitIndex = 0;
  return (
    <div style={{display: 'flex', justifyContent: 'center', fontFamily: HEAD, fontSize: 132, color: C.accent, height: H, overflow: 'hidden', lineHeight: `${H}px`}}>
      {text.split('').map((ch, i) => {
        if (!/[0-9]/.test(ch)) return <span key={i}>{ch}</span>;
        const target = Number(ch);
        const land = 30 + digitIndex++ * 5;
        const spins = 3;
        const roll = (f: number) => interpolate(f, [8, land + 10], [0, spins * 10 + target], {...clamp, easing: EASE_OUT});
        const pos = roll(frame);
        const blur = Math.min(10, Math.abs(roll(frame + 1) - pos) * 6); // reads as a spin, not as glitchy digits
        return (
          <span key={i} style={{display: 'inline-block', width: '0.5em', textAlign: 'center', height: H, overflow: 'hidden'}}>
            <span style={{display: 'block', transform: `translateY(${-pos * H}px)`, filter: `blur(${blur}px)`}}>
              {Array.from({length: (spins + 1) * 10}).map((_, k) => <div key={k} style={{height: H}}>{k % 10}</div>)}
            </span>
          </span>
        );
      })}
    </div>
  );
};

const Confetti: React.FC<{at: number; count?: number}> = ({at, count = 80}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0) return null;
  const colors = [C.accent, C.red, C.green, C.white, '#5b8def'];
  return <>
    {Array.from({length: count}).map((_, i) => {
      const r = (k: string) => random(`c-${i}-${k}`);
      const ang = r('a') * Math.PI * 2;
      const v = 10 + r('v') * 26;
      const x = 540 + Math.cos(ang) * v * t;
      const y = 880 + Math.sin(ang) * v * t + 0.9 * t * t;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 30, background: colors[i % colors.length],
        transform: `rotate(${t * (r('s') - 0.5) * 40}deg)`, opacity: interpolate(t, [0, 45], [1, 0], clamp)}} />;
    })}
  </>;
};

const Prize: React.FC = () => {
  const usd = useIn(PRIZE_SETTLE + 3, 14);
  return (
    <>
      <div style={{position: 'absolute', top: 800, width: '100%'}}><SlotNumber /></div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700,
        fontSize: 76, color: C.white, opacity: usd, transform: `scale(${0.92 + 0.08 * usd})`}}>{FACTS.prizeUsd}</div>
      <Confetti at={PRIZE_SETTLE} />
    </>
  );
};

const RiceBall: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = spring({frame: frame - 4, fps: 30, config: {damping: 7, mass: 0.8}});
  const shrink = interpolate(frame, [55, 70], [1, 0.55], clamp);
  const riceTop = interpolate(frame, [55, 70], [640, 470], clamp);
  const bars = interpolate(frame, [60, 68], [0, 1], clamp);
  const priceOut = interpolate(frame, [48, 56], [1, 0], clamp);
  const won = interpolate(frame, [68, 80], [0, 1], {...clamp, easing: EASE_OUT});
  const mult = useIn(88, 14);
  return (
    <>
      <div style={{position: 'absolute', top: riceTop - (1 - drop) * 700, width: '100%', textAlign: 'center', transform: `scale(${shrink})`}}>
        <svg width={420} height={400} viewBox="0 0 420 400" style={{transform: `rotate(${(1 - drop) * -40}deg)`}}>
          <path d="M210 20 C 260 20, 400 300, 380 350 C 360 390, 60 390, 40 350 C 20 300, 160 20, 210 20 Z" fill="#fbfbf7" />
          <rect x="120" y="250" width="180" height="140" rx="10" fill="#1f3b2a" />
        </svg>
        <div style={{fontFamily: HEAD, fontSize: 120, color: C.accent, opacity: priceOut}}>{FACTS.riceBallNtd}</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 52, color: C.white, opacity: priceOut}}>({FACTS.riceBallUsd})</div>
      </div>
      <div style={{position: 'absolute', top: 850, left: 80, right: 180, opacity: bars, fontFamily: BODY, fontWeight: 700, color: C.white}}>
        <div style={{fontSize: 40, color: C.muted}}>SPENT</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, margin: '8px 0 40px'}}>
          <div style={{width: 10, height: 70, background: C.white}} /><span style={{fontSize: 48}}>NT$27</span>
        </div>
        <div style={{fontSize: 40, color: C.muted}}>WON</div>
        <div style={{width: `${won * 100}%`, height: 70, background: C.accent, margin: '8px 0 18px'}} />
        <div style={{fontSize: 48}}>NT$10,000,000</div>
      </div>
      <div style={{position: 'absolute', top: 1310, left: 70, right: 180, textAlign: 'center', fontFamily: HEAD, fontSize: 92, lineHeight: 1.05,
        color: C.green, opacity: mult, transform: `scale(${0.92 + 0.08 * mult})`}}>{FACTS.multiple.toUpperCase()}</div>
    </>
  );
};

const Glitch: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const g = frame < 12 ? (random(`g${frame}`) - 0.5) * 40 : 0;
  const flash = interpolate(frame, [0, 6], [0.35, 0], clamp);
  return <AbsoluteFill>
    <AbsoluteFill style={{background: C.accent, opacity: flash}} />
    {g !== 0 && <AbsoluteFill style={{transform: `translateX(${g}px)`, opacity: 0.5, filter: 'hue-rotate(120deg)'}}>{children}</AbsoluteFill>}
    <AbsoluteFill style={{transform: `translateX(${-g / 2}px)`}}>{children}</AbsoluteFill>
  </AbsoluteFill>;
};

const Year: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [12, 24], [0, 1], {...clamp, easing: EASE_OUT});
  return <div style={{position: 'absolute', top: 960, left: 70, right: 180, textAlign: 'center', fontFamily: HEAD,
    fontSize: 300, color: C.accent, opacity: 0.18 * o}}>1951</div>;
};

const FLOW = [
  {icon: '🛒', text: 'You want the prize'},
  {icon: '🧾', text: 'You ask for a receipt'},
  {icon: '📒', text: 'The sale is on record'},
  {icon: '🏛️', text: 'Taxes get paid'},
];
const BOX = 130, GAP = 60, FLOW_TOP = 560, STEP = 14;
const Flow: React.FC = () => {
  const frame = useCurrentFrame();
  const dotPos = interpolate(frame, [8, 8 + STEP * 3], [0, 3], clamp);
  const dotY = FLOW_TOP + BOX / 2 + dotPos * (BOX + GAP);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 145, top: FLOW_TOP + BOX / 2, width: 6, height: 3 * (BOX + GAP), background: '#2c313b'}} />
      <div style={{position: 'absolute', left: 145, top: FLOW_TOP + BOX / 2, width: 6, height: dotPos * (BOX + GAP), background: C.accent}} />
      {FLOW.map((f, i) => {
        const appear = interpolate(frame, [0, 8], [0, 1], {...clamp, easing: EASE_OUT});
        const lit = frame >= 8 + i * STEP;
        return (
          <div key={f.text} style={{position: 'absolute', left: 90, right: 180, top: FLOW_TOP + i * (BOX + GAP), height: BOX,
            opacity: appear, transform: `translateY(${(1 - appear) * 16}px) scale(${lit ? 1.03 : 1})`,
            display: 'flex', alignItems: 'center', gap: 34, background: i === 3 && lit ? C.accent : C.panel,
            border: `4px solid ${lit ? C.accent : '#2c313b'}`, borderRadius: 26, padding: '0 34px',
            color: i === 3 && lit ? C.ink : C.white, fontFamily: BODY, fontWeight: 700, fontSize: 50}}>
            <span style={{fontFamily: EMOJI, fontSize: 64}}>{f.icon}</span>{f.text}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 136, top: dotY - 12, width: 24, height: 24, borderRadius: 12, background: C.accent,
        boxShadow: `0 0 30px 10px ${C.accent}`, opacity: frame > 6 && dotPos < 3 ? 1 : 0}} />
    </div>
  );
};

const Outro: React.FC<{text: string; icon?: string}> = ({text, icon = '👛'}) => {
  const w = useIn(0, 14);
  return <>
    <Caption text={text} size={104} top={330} />
    <PaperBits count={14} seed="out" mode="burst" originY={1080} />
    <div style={{position: 'absolute', top: 980, left: 0, width: 960, textAlign: 'center', fontFamily: EMOJI, fontSize: 200, opacity: w, transform: `scale(${0.92 + 0.08 * w})`}}>{icon}</div>
    <div style={{position: 'absolute', top: 1360, left: 70, right: 180, fontFamily: BODY, fontSize: 34, color: C.muted, textAlign: 'center'}}>{FACTS.sources} ↓</div>
  </>;
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(frame / DURATION) * 100}%`, background: C.accent}} />;
};

/* ---------- Sound design ---------- */
const sfx = (name: string, at: number, volume = 0.6) => (
  <Sequence key={`${name}-${at}`} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);
const Sound: React.FC = () => {
  const ticks = Array.from({length: 18}).map((_, i) => sfx('tick', S.prize[0] + 10 + i * 3, 0.35));
  return <>
    <Audio src={staticFile('sfx/beat.wav')} volume={(f) => interpolate(f, [0, 10, S.prize[0], PRIZE_LAND, S.twist[0], S.twist[0] + 8, S.mech[0], DURATION - 20, DURATION], [0, 0.22, 0.26, 0.4, 0.34, 0.08, 0.34, 0.34, 0], clamp)} />
    {sfx('whoosh', 2)}{sfx('pop', 42)}
    {sfx('whoosh', S.ticket[0])}{sfx('thud', STAMP_AT, 0.9)}
    <Sequence from={PRIZE_LAND - 45} durationInFrames={50}><Audio src={staticFile('sfx/riser.wav')} volume={0.5} /></Sequence>{sfx('whoosh', S.prize[0])}{ticks}{sfx('ding', PRIZE_LAND, 0.7)}
    {sfx('pop', S.rice[0] + 8)}{sfx('whoosh', S.rice[0] + 66)}{sfx('ding', S.rice[0] + 88, 0.5)}
    {sfx('whoosh', S.twist[0], 0.8)}
    {FLOW.map((_, i) => sfx('pop', S.mech[0] + 8 + i * STEP, 0.5))}
    {sfx('whoosh', S.outro[0])}{sfx('pop', S.outro[0] + 8)}
  </>;
};

// Exits are simpler than entrances (§9): everything leaves together in 6 frames, with a light blur to mask the cut (§10).
const SceneExit: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [len - 6, len], [0, 1], {...clamp, easing: EASE_IN_OUT});
  return <AbsoluteFill style={{opacity: 1 - x, filter: x > 0 ? `blur(${x * 8}px)` : undefined, transform: `scale(${1 - 0.02 * x})`}}>{children}</AbsoluteFill>;
};

export const ReceiptLottery: React.FC<{tone: ToneScript}> = ({tone}) => {
  const seq = (k: keyof typeof S, node: React.ReactNode) => (
    <Sequence from={S[k][0]} durationInFrames={S[k][1] - S[k][0]}><SceneExit len={S[k][1] - S[k][0]}>{node}</SceneExit></Sequence>
  );
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Background />
      <Camera>
        {seq('hook', <><Caption text={tone.hook} size={tone.hook.includes('|') ? 86 : 104} top={180} /><Receipt top={tone.hook.includes('|') ? 960 : 700} /></>)}
        {seq('ticket', <><Caption text={tone.ticket} size={84} /><Receipt stamp /><Chip text="🗓  Draw every 2 months" delay={50} top={1400} /></>)}
        {seq('prize', <><Caption text={tone.prize} size={110} color={C.muted} /><Prize /></>)}
        {seq('rice', <><Caption text={tone.riceBall} size={96} /><RiceBall /></>)}
        {seq('twist', <Glitch><Caption text={tone.twist} size={124} top={420} /><Year /></Glitch>)}
        {seq('mech', <><Caption text={tone.mechanism} size={84} top={220} /><Flow /></>)}
        {seq('outro', <Outro text={tone.outro} icon={tone.outroIcon} />)}
      </Camera>
      <Progress />
      <Sound />
    </AbsoluteFill>
  );
};
