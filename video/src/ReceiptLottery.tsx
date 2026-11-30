import React from 'react';
import '@fontsource/anton';
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FACTS, ToneScript} from './scripts';

const C = {
  bg: '#0f1115',
  paper: '#f6f1e4',
  ink: '#1b1b1b',
  accent: '#ffcc33',
  red: '#e5484d',
  muted: '#9aa0aa',
  white: '#ffffff',
};
const HEAD = 'Anton, Impact, sans-serif';
const BODY = 'Inter, Arial, sans-serif';

// Scene timing in frames (30fps)
const S = {
  hook: [0, 90],
  ticket: [90, 195],
  prize: [195, 315],
  rice: [315, 435],
  twist: [435, 525],
  mech: [525, 675],
  outro: [675, 780],
} as const;
export const DURATION = 780; // 26s

const useIn = (delay = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping: 200, mass: 0.6}});
};

const Caption: React.FC<{text: string; top?: number; size?: number; delay?: number; color?: string}> = ({
  text, top = 260, size = 92, delay = 0, color = C.white,
}) => {
  const words = text.split(' ');
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top, left: 80, right: 80, fontFamily: HEAD, fontSize: size,
      lineHeight: 1.08, color, textTransform: 'uppercase', letterSpacing: 0.5}}>
      {words.map((w, i) => {
        const o = interpolate(frame - delay - i * 3, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const y = interpolate(o, [0, 1], [24, 0]);
        return (
          <span key={i} style={{display: 'inline-block', opacity: o, transform: `translateY(${y}px)`, marginRight: '0.25em'}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Receipt: React.FC<{highlight?: boolean; stamp?: boolean}> = ({highlight, stamp}) => {
  const p = useIn(4);
  const frame = useCurrentFrame();
  const stampP = stamp ? spring({frame: frame - 40, fps: 30, config: {damping: 12}}) : 0;
  return (
    <div style={{position: 'absolute', left: 190, width: 700, top: 700 + (1 - p) * 1000,
      transform: `rotate(${-4 + p * 2}deg) scale(1.08)`, background: C.paper, color: C.ink, fontFamily: BODY,
      padding: '52px 48px 190px', boxShadow: '0 30px 80px rgba(0,0,0,.5)',
      clipPath: 'polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)'}}>
      <div style={{textAlign: 'center', fontWeight: 700, fontSize: 34}}>CONVENIENCE STORE</div>
      <div style={{textAlign: 'center', fontSize: 24, color: '#666', marginBottom: 24}}>e-Invoice · Taiwan</div>
      <div style={{fontFamily: 'monospace', fontSize: 64, textAlign: 'center', letterSpacing: 4, padding: '10px 0',
        background: highlight ? C.accent : 'transparent', transition: 'none'}}>AB-1234 5678</div>
      <div style={{borderTop: '3px dashed #aaa', margin: '24px 0'}} />
      {['Rice ball ......... NT$27', 'Tea ............... NT$25', 'TOTAL ............. NT$52'].map((l) => (
        <div key={l} style={{fontFamily: 'monospace', fontSize: 30, margin: '8px 0'}}>{l}</div>
      ))}
      <div style={{position: 'absolute', right: 60, bottom: 60, transform: `rotate(-8deg) scale(${1.6 - stampP * 0.6})`,
        opacity: stampP, border: `6px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontSize: 64, padding: '6px 22px'}}>
        LOTTERY TICKET
      </div>
    </div>
  );
};

const CountUp: React.FC = () => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [10, 70], [0, FACTS.prizeNtd], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const usd = interpolate(frame, [70, 85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 720, width: '100%', textAlign: 'center'}}>
      <div style={{fontFamily: HEAD, fontSize: 150, color: C.accent}}>NT${Math.round(v).toLocaleString('en-US')}</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 72, color: C.white, opacity: usd, marginTop: 20}}>{FACTS.prizeUsd}</div>
    </div>
  );
};

const RiceBall: React.FC = () => {
  const p = useIn(6);
  const price = useIn(40);
  return (
    <div style={{position: 'absolute', top: 700, width: '100%', textAlign: 'center'}}>
      <svg width={420} height={400} viewBox="0 0 420 400" style={{transform: `scale(${p}) rotate(${(1 - p) * -30}deg)`}}>
        <path d="M210 20 C 260 20, 400 300, 380 350 C 360 390, 60 390, 40 350 C 20 300, 160 20, 210 20 Z" fill="#fbfbf7" />
        <rect x="120" y="250" width="180" height="140" rx="10" fill="#1f3b2a" />
      </svg>
      <div style={{opacity: price, transform: `translateY(${(1 - price) * 40}px)`}}>
        <div style={{fontFamily: HEAD, fontSize: 130, color: C.accent}}>{FACTS.riceBallNtd}</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 56, color: C.white}}>({FACTS.riceBallUsd})</div>
      </div>
    </div>
  );
};

const Flow: React.FC = () => {
  const items = ['Shopper wants the prize', 'Asks for a receipt', 'Sale is on record', 'Tax gets paid'];
  return (
    <div style={{position: 'absolute', top: 700, left: 140, right: 140}}>
      {items.map((t, i) => {
        const p = useIn(10 + i * 18);
        return (
          <div key={t} style={{opacity: p, transform: `translateX(${(1 - p) * -60}px)`}}>
            <div style={{background: i === 3 ? C.accent : '#1d2129', color: i === 3 ? C.ink : C.white,
              border: '3px solid #2c313b', borderRadius: 22, padding: '30px 36px', fontFamily: BODY, fontWeight: 700, fontSize: 50}}>{t}</div>
            {i < items.length - 1 && <div style={{textAlign: 'center', color: C.muted, fontSize: 60, lineHeight: '80px'}}>↓</div>}
          </div>
        );
      })}
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(frame / DURATION) * 100}%`, background: C.accent}} />;
};

export const ReceiptLottery: React.FC<{tone: ToneScript}> = ({tone}) => {
  const seq = (k: keyof typeof S, node: React.ReactNode) => (
    <Sequence from={S[k][0]} durationInFrames={S[k][1] - S[k][0]}>{node}</Sequence>
  );
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {seq('hook', <><Caption text={tone.hook} size={110} /><Receipt /></>)}
      {seq('ticket', <><Caption text={tone.ticket} size={86} /><Receipt highlight stamp /></>)}
      {seq('prize', <><Caption text={tone.prize} size={110} color={C.muted} /><CountUp /></>)}
      {seq('rice', <><Caption text={tone.riceBall} size={96} /><RiceBall /></>)}
      {seq('twist', <Caption text={tone.twist} size={120} top={620} />)}
      {seq('mech', <><Caption text={tone.mechanism} size={84} top={220} /><Flow /></>)}
      {seq('outro', <>
        <Caption text={tone.outro} size={110} top={600} />
        <div style={{position: 'absolute', bottom: 260, left: 80, right: 80, fontFamily: BODY, fontSize: 30, color: C.muted}}>{FACTS.sources}</div>
      </>)}
      <Progress />
    </AbsoluteFill>
  );
};
