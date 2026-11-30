// Roarpal #7: interleaving. Source: Rohrer, Dedrick, Hartwig & Cheung (2020), Journal of Educational Psychology (see episodes/roarpal-07_interleaving/script.md).
import type {Episode} from '../Engine';
import PUCK from '../il-puck.json';

export const interleaving: Episode = {
  id: 'interleaving', vo: {en: PUCK}, audio: {en: 'il-puck'}, dings: [5],
  foot: 'Rohrer, Dedrick, Hartwig & Cheung (2020) · 787 seventh graders, Florida · surprise test ~1 month after a review',
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'Same math problems.', rows: [{text: 'Just'}, {pill: 'mixed up?', pillColor: 'orange'}], chip: '54 classes tried it 👀', below: 'none'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Rohrer et al. 2020', 'Florida'], big: '54', sub: '7th-grade math classes', small: '787 students · 15 teachers'}},
    {bg: 'white', mascot: {pose: 'b/write', x: 20, y: 1080, h: 380},
      v: {type: 'cards', items: [{emoji: '🟦', text: 'A  A  A  A'}, {emoji: '🟧', text: 'B  B  B  B'}], note: 'One type at a time'}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 20, y: 1100, h: 360},
      v: {type: 'cards', items: [{emoji: '🔀', text: 'A  C  B  D'}, {emoji: '🔀', text: 'B  D  A  C'}], note: 'Mixed: same problems, new order (this also spreads practice out)'}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '📚', big: '~4 months', text: 'of practice'}, {emoji: '🔁', text: 'A review for everyone'}, {emoji: '📝', big: '~1 month later', text: 'a surprise test'}]}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'One type at a time', value: 38, color: 'blue'}, {label: 'Mixed', value: 61, color: 'orange'}], chip: '+23 points'}},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 650, y: 1130, h: 310},
      v: {type: 'icons', n: 15, hi: 13, hiColor: 'orange', big: '13 of 15', sub: 'teachers: mixing took longer', extra: '9 of 15: slightly harder'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 84, items: [{text: 'After a new skill,'}, {text: 'mix in a few', color: 'blue'}, {text: 'older problem types.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Source: Rohrer, Dedrick, Hartwig & Cheung (2020),', 'Journal of Educational Psychology']}},
  ],
};
