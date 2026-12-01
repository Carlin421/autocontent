// Roarpal #13: myth check, learning styles. Sources: Newton & Salvi (2020); Pashler et al. (2008); Clinton-Lisell & Litzinger (2024) (see episodes/roarpal-13_learning-styles-myth/script.md).
import type {Episode} from '../Engine';
import PUCK from '../ls-puck.json';

export const learningStyles: Episode = {
  id: 'learning-styles', vo: {en: PUCK}, audio: {en: 'ls-puck'},
  foot: 'Newton & Salvi 2020 (educator surveys) · Pashler et al. 2008 · Clinton-Lisell & Litzinger 2024',
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: 'MYTH CHECK 🔍', big: '89%', sub: 'of educators believe it', small: 'Teach kids in "their" learning style?'}},
    {bg: 'white', mascot: {pose: 'b/teacher', x: 20, y: 1090, h: 370},
      v: {type: 'cards', items: [{emoji: '👁️', text: 'visual → pictures'}, {emoji: '👂', text: 'auditory → listening'}], note: 'the "matching" idea'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1120, h: 390}, mascot2: {pose: 'b/wonder', x: 650, y: 1130, h: 320},
      v: {type: 'bignum', value: 89, suffix: '%', sub: 'agreed · 37 surveys, 15,000+ educators', color: 'yellow', top: 600},
      v2: {type: 'bignum', value: 95, suffix: '%', sub: 'trainee teachers', color: 'yellow', top: 600}},
    {bg: 'lyellow',
      v: {type: 'vs', left: {label: 'Preferences', value: 'real ✓', color: 'white', emoji: '🙋'}, right: {label: 'Matching helps?', value: '?', color: 'lorange', emoji: '🎯'}, note: 'Kids do have preferences. The question is the matching.'}},
    {bg: 'bg', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '🧑‍🎓', text: '1. Sort students by style'}, {emoji: '🔀', text: '2. Teach each way'}, {emoji: '📝', text: '3. Same test'}], note: 'the fair test (Pashler et al. 2008)'}},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: 'Each style learns best with its own method?', stamp: 'NOT PROVEN', note: 'The review found "virtually no evidence" (Pashler et al. 2008)'}},
    {bg: 'white', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'bignum', value: 0.31, decimals: 2, prefix: 'g = ', sub: '2024 meta-analysis: a small average edge', color: 'blue', top: 600},
      at2: 0.5, v2: {type: 'stack', title: '…but outcomes fitting the theory:', segments: [{label: 'fit', value: 26, color: 'blue'}, {label: "didn't", value: 74, color: 'grey'}],
        note: '21 studies · single sessions · low study quality'}},
    {bg: 'yellow', mascot: {pose: 'b/read', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 88, items: [{text: 'Skip the style quiz.'}, {text: 'Words + pictures', color: 'blue'}, {text: 'for everyone.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Sources: Newton & Salvi (2020); Pashler et al. (2008);', 'Clinton-Lisell & Litzinger (2024)']}},
  ],
};
