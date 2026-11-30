// Same facts, same visuals, same timing. Only the copy changes between tones,
// so any difference in performance can be attributed to tone.
export type ToneScript = {
  id: string;
  label: string;
  hook: string;        // S1 0-3s
  ticket: string;      // S2 receipt = ticket
  prize: string;       // S3 caption under the count-up
  riceBall: string;    // S4
  twist: string;       // S5
  mechanism: string;   // S6 caption under the flow diagram
  outro: string;       // S7
  outroIcon?: string;  // emoji shown under the outro line
};

export const TONES: ToneScript[] = [
  {
    id: 'neutral',
    label: 'A · Neutral / curious',
    hook: 'In Taiwan, every receipt is a *lottery* *ticket.*',
    ticket: 'Each one has a number. Draws happen every two months.',
    prize: 'Top prize',
    riceBall: 'One winning receipt was for a rice ball.',
    twist: 'So why would a government give away money for receipts?',
    mechanism: 'If shoppers ask for receipts, stores can’t hide their sales.',
    outro: 'A tax idea from the 1950s that still works today.',
  },
  {
    id: 'bold',
    label: 'B · Bold / opinionated',
    hook: 'Taiwan turned paying taxes into a *lottery.* It’s *genius.*',
    ticket: 'Every receipt is a ticket. A new draw every two months.',
    prize: 'Top prize',
    riceBall: 'Someone won it buying a rice ball.',
    twist: 'But the real winner is the tax office.',
    mechanism: 'Shoppers demand receipts. Stores can’t hide a single sale.',
    outro: 'Every country should steal this idea. Agree?',
  },
  {
    id: 'playful',
    label: 'C · Playful',
    hook: 'In Taiwan, one receipt = *US$300,000.*|Do you know *why?*',
    ticket: 'Almost every store receipt is a *lottery* *ticket.*',
    prize: 'Top prize',
    riceBall: 'Someone hit it with… a *rice* *ball.*',
    twist: 'Plot twist: it’s a *tax* *tool.* Since *1951.*',
    mechanism: 'Here’s how it *works:*',
    outro: 'Go check your wallet. Oh wait — you’re not in Taiwan.',
  },
];
// Ending variant for an A/B test: same video, the outro asks a question instead of the joke.
const playful = TONES.find((t) => t.id === 'playful')!;
TONES.push({
  ...playful,
  id: 'playful-question',
  label: 'C · Playful (question ending)',
  outro: 'Would this work in *your* *country?*',
  outroIcon: '🌍',
});

export const FACTS = {
  prizeNtd: 10_000_000,
  prizeUsd: '≈ US$300,000',
  riceBallNtd: 'NT$27',
  riceBallUsd: 'less than US$1',
  multiple: '370,000x what they paid',
  sources: 'Sources in description',
};
