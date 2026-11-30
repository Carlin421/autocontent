// Roarpal #1: "Reading it 14 times lost to reading it 3 times."
// Source: Roediger & Karpicke (2006), Psychological Science, Experiment 2.
// Style: LinkEdu Game / Roarpal brand (ink outlines, flat brand colours, hard shadows, Fredoka).
import React from 'react';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import LINES from './te-lines.json';

const C = {
  ink: '#1D1B3A', sub: '#3D3A5C', blue: '#2B5CFF', dblue: '#1F47CC', orange: '#FF7A1A',
  yellow: '#FFD84D', lyellow: '#FFE9A8', lblue: '#E8EEFF', lorange: '#FFE9D6', lgreen: '#DFF5E6',
  bg: '#F1F5FF', white: '#FFFFFF', grey: '#B9BCCB',
};
const F = 'Fredoka, sans-serif';
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FPS = 30;
const GAP = 0.3; // seconds of air after each line

// Timeline derived from voiceover durations
const SCENES = (() => {
  let t = 6; // short lead-in so frame 0 is not silent text
  return LINES.map((l, i) => {
    const len = Math.ceil((l.dur + GAP + (i === LINES.length - 1 ? 1.2 : 0)) * FPS);
    const s = {...l, from: t, len};
    t += len;
    return s;
  });
})();
export const TE_DURATION = SCENES[SCENES.length - 1].from + SCENES[SCENES.length - 1].len;

const ink = (w = 4) => `${w}px solid ${C.ink}`;
const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  background: C.white, border: ink(5), borderRadius: 36, boxShadow: `0 10px 0 ${C.ink}`, boxSizing: 'border-box', ...extra,
});

// ---------- captions (word reveal proportional to the voiceover) ----------
const Caption: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const weights = words.map((w) => w.replace(/\*/g, '').length + 2);
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  return (
    <div style={{position: 'absolute', top: 150, left: 70, right: 170, fontFamily: F, fontWeight: 700, fontSize: 64,
      lineHeight: 1.18, color: C.ink}}>
      {words.map((raw, i) => {
        const hl = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        const start = (acc / total) * dur * FPS * 0.92;
        acc += weights[i];
        const o = interpolate(frame - start, [0, 6], [0, 1], {...clamp, easing: EASE_OUT});
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: 0.18 + 0.82 * o,
            transform: `translateY(${(1 - o) * 10}px)`, color: hl ? C.blue : C.ink}}>{w}</span>
        );
      })}
    </div>
  );
};

// ---------- mascot ----------
type Pose = 'hug' | 'point' | 'confused' | 'surprised' | 'jump' | 'head' | 'front';
const Mascot: React.FC<{pose: Pose; size?: number}> = ({pose, size = 330}) => {
  const frame = useCurrentFrame();
  const enter = spring({frame, fps: FPS, config: {damping: 14, mass: 0.7}});
  const bob = Math.sin(frame / 9) * 6;
  return (
    <div style={{position: 'absolute', left: 50, top: 1520 - size, width: size, height: size, display: 'flex',
      alignItems: 'flex-end', justifyContent: 'center', opacity: enter,
      transform: `translateY(${(1 - enter) * 40 + bob}px) scale(${0.92 + 0.08 * enter})`, transformOrigin: 'bottom center'}}>
      <Img src={staticFile(`mascot/${pose}.png`)} style={{maxWidth: '100%', maxHeight: '100%'}} />
    </div>
  );
};

// ---------- small building blocks ----------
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
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <div style={{display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', height: 440, justifyContent: 'flex-start'}}>
        {Array.from({length: n}).map((_, i) => {
          const p = spring({frame: frame - delay - i * (n > 5 ? 2 : 5), fps: FPS, config: {damping: 16}});
          return <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * -60}px) rotate(${(i % 3 - 1) * 3}deg)`, marginTop: -3}}>
            <Book color={color} /></div>;
        })}
      </div>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 84, color: C.ink}}>{label}</div>
    </div>
  );
};

const Bar: React.FC<{label: string; from: number; to: number; color: string; start: number; win?: boolean; dim?: boolean}> = ({
  label, from, to, color, start, win, dim,
}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + 22], [from, to], {...clamp, easing: EASE_IN_OUT});
  const H = 360;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 250}}>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 80, color: dim ? C.grey : C.ink}}>{Math.round(v)}%</div>
      <div style={{height: H, width: 170, display: 'flex', alignItems: 'flex-end', position: 'relative'}}>
        <div style={{width: '100%', height: (v / 100) * H, background: dim ? C.grey : color, border: ink(5), borderRadius: 22,
          boxShadow: `0 8px 0 ${C.ink}`}} />
        {win && <Pop delay={start + 22} style={{position: 'absolute', top: -150, right: -70}}>
          <svg width="100" height="100" viewBox="0 0 100 100"><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30-23-20 30-3z" fill={C.yellow} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" /></svg>
        </Pop>}
      </div>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: C.ink, textAlign: 'center', lineHeight: 1.1}}>{label}</div>
    </div>
  );
};

const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; delay?: number}> = ({children, bg = C.yellow, color = C.ink, delay = 0}) => (
  <Pop delay={delay} style={{display: 'inline-block'}}>
    <div style={{background: bg, color, border: ink(4), borderRadius: 999, padding: '10px 28px', fontFamily: F, fontWeight: 700,
      fontSize: 42, transform: 'rotate(-3deg)', boxShadow: `0 6px 0 ${C.ink}`}}>{children}</div>
  </Pop>
);

// ---------- scene visuals ----------
const VIS_TOP = 560;
const Visual: React.FC<{i: number; len: number}> = ({i, len}) => {
  const frame = useCurrentFrame();
  const box = (child: React.ReactNode) => <div style={{position: 'absolute', top: VIS_TOP, left: 70, right: 170}}>{child}</div>;
  switch (i) {
    case 0: // 14 vs 3
      return box(<div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end'}}>
        <Stack n={14} color={C.blue} label="×14" delay={4} />
        <Pop delay={30} style={{fontFamily: F, fontWeight: 700, fontSize: 70, color: C.orange, marginBottom: 200}}>VS</Pop>
        <Stack n={3} color={C.orange} label="×3" delay={36} />
      </div>);
    case 1: // the study
      return box(<Pop delay={4} style={card({padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 22})}>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap'}}><Chip bg={C.lblue}>2006</Chip><Chip bg={C.lyellow} delay={6}>Psychological Science</Chip></div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 96, color: C.ink, lineHeight: 1}}>180</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: C.sub}}>college students, one short passage</div>
      </Pop>);
    case 2: // group A tallies
    case 3: { // group B: read 3, then recall
      const isA = i === 2;
      const n = isA ? 14 : 3;
      return box(<Pop delay={2} style={card({padding: '36px 40px', background: isA ? C.lblue : C.lorange})}>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 72, color: isA ? C.dblue : C.ink}}>Group {isA ? 'A' : 'B'}</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 44, color: C.sub, marginBottom: 26}}>{isA ? 'reread, reread, reread… ×14' : 'read ×3, then write down what you remember'}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center'}}>
          {Array.from({length: n}).map((_, k) => <Pop key={k} delay={8 + k * (isA ? 4 : 7)}><Book color={isA ? C.blue : C.orange} w={isA ? 112 : 160} /></Pop>)}
        </div>
        {!isA && <Pop delay={40} style={{marginTop: 26}}>
          <svg width="640" height="150" viewBox="0 0 640 150">
            <rect x="4" y="4" width="632" height="142" rx="20" fill={C.white} stroke={C.ink} strokeWidth="5" />
            {[40, 75, 110].map((y, k) => {
              const d = interpolate(frame, [48 + k * 10, 70 + k * 10], [0, 1], clamp);
              return <path key={y} d={`M40 ${y} q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} fill="none" stroke={C.blue}
                strokeWidth="7" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - d} />;
            })}
          </svg>
        </Pop>}
      </Pop>);
    }
    case 4: // 5 minutes later
      return box(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <Chip bg={C.lblue}>⏱ 5 minutes later</Chip>
        <div style={{display: 'flex', gap: 90, marginTop: 20}}>
          <Bar label="Group A (reread)" from={0} to={83} color={C.blue} start={8} />
          <Bar label="Group B (recalled)" from={0} to={71} color={C.orange} start={12} />
        </div>
      </div>);
    case 5: { // 1 week later
      const swap = 26;
      return box(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <Chip bg={C.lyellow}>📅 1 week later</Chip>
        <div style={{display: 'flex', gap: 90, marginTop: 20}}>
          <Bar label="Group A (reread)" from={83} to={40} color={C.blue} start={swap} dim />
          <Bar label="Group B (recalled)" from={71} to={61} color={C.orange} start={swap} win />
        </div>
      </div>);
    }
    case 6: { // retrieval practice
      const out = interpolate(frame, [20, 50], [0, 1], {...clamp, easing: EASE_OUT});
      return box(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
        <svg width="760" height="420" viewBox="0 0 760 420">
          <path d="M150 210c-40-10-60-60-30-95 10-45 70-60 100-40 25-40 95-40 115 0 40-15 95 10 95 55 35 20 35 75 0 95 5 45-50 70-90 55-25 35-95 35-115 0-45 15-95-10-75-70z"
            fill="#FFB8C8" stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
          <path d="M230 150q30 20 0 50M330 120q-20 40 20 60M300 250q40-20 70 10" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <g transform={`translate(${470 + out * 170} ${200 - out * 40}) scale(${0.6 + 0.4 * out})`} opacity={out}>
            <path d="M0 -44l12 26 28 3-21 19 6 28-25-15-25 15 6-28-21-19 28-3z" fill={C.yellow} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
          </g>
          <path d={`M455 205 L${455 + out * 150} ${205 - out * 34}`} stroke={C.blue} strokeWidth="12" strokeLinecap="round" />
          <text x="560" y="300" fontFamily="Fredoka" fontWeight="700" fontSize="54" fill={C.blue} opacity={out}>OUT!</text>
        </svg>
        <Chip bg={C.blue} color={C.white} delay={len - 70 > 40 ? len - 70 : 40}>retrieval practice</Chip>
      </div>);
    }
    case 7: // takeaway
      return box(<Pop delay={6} style={card({padding: '50px 46px', background: C.yellow})}>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 76, color: C.ink, lineHeight: 1.15}}>A quiz game isn’t a break from learning.</div>
        <Pop delay={44}><div style={{fontFamily: F, fontWeight: 700, fontSize: 112, color: C.blue, marginTop: 24}}>It IS learning.</div></Pop>
      </Pop>);
    case 8: // outro
      return box(<Pop delay={2} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <Img src={staticFile('mascot/head.png')} style={{width: 210}} />
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 120, color: C.ink}}>Roar<span style={{color: C.orange}}>pal</span></div>
        </div>
        <Chip bg={C.lyellow}>Follow for more science of learning</Chip>
        <div style={{fontFamily: F, fontWeight: 500, fontSize: 30, color: C.sub, marginTop: 30, textAlign: 'center'}}>
          Source: Roediger &amp; Karpicke (2006), Psychological Science</div>
      </Pop>);
    default:
      return null;
  }
};

const POSES: Pose[] = ['confused', 'point', 'hug', 'point', 'hug', 'surprised', 'point', 'jump', 'front'];

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background: C.bg}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.lblue} 3px, transparent 3px)`, backgroundSize: '44px 44px',
      backgroundPosition: `${frame * 0.3}px ${frame * 0.6}px`}} />
  </AbsoluteFill>;
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${(frame / TE_DURATION) * 100}%`, background: C.orange}} />;
};

const SceneExit: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [len - 5, len], [0, 1], {...clamp, easing: EASE_IN_OUT});
  return <AbsoluteFill style={{opacity: 1 - x, transform: `scale(${1 - 0.02 * x})`}}>{children}</AbsoluteFill>;
};

const sfx = (name: string, at: number, volume = 0.5) => (
  <Sequence key={`${name}-${at}`} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);

export const TestingEffect: React.FC = () => {
  const s5 = SCENES[5];
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Background />
      {SCENES.map((s, i) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.len}>
          <SceneExit len={s.len}>
            <Visual i={i} len={s.len} />
            <Caption text={s.caption} dur={s.dur} />
            <Mascot pose={POSES[i]} size={i === 8 ? 300 : 330} />
          </SceneExit>
          <Audio src={staticFile(`vo/${s.id}.wav`)} />
        </Sequence>
      ))}
      <Audio src={staticFile('sfx/beat.wav')} volume={(f) => interpolate(f, [0, 10, TE_DURATION - 20, TE_DURATION], [0, 0.1, 0.1, 0], clamp)} loop />
      {SCENES.map((s) => sfx('pop', s.from + 2, 0.35))}
      {sfx('ding', s5.from + 26 + 22, 0.6)}
      <Progress />
    </AbsoluteFill>
  );
};
