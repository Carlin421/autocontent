// Roarpal #5: spacing. Source: Sobel, Cepeda & Kapler (2011), Applied Cognitive Psychology (see episodes/roarpal-05_spacing/script.md).
import type {Episode} from '../Engine';
import PUCK from '../sp-puck.json';

export const spacing: Episode = {
  id: 'spacing', vo: {en: PUCK}, audio: {en: 'sp-puck'}, dings: [6],
  foot: 'Sobel, Cepeda & Kapler (2011) · 39 fifth graders, one school in Ontario · test 5 weeks later',
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'Same lessons. Same minutes.', rows: [{text: 'Almost', pill: '3×', pillColor: 'orange'}, {text: 'the words?'}], chip: 'Do you know why? 👀', below: 'calendar'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Sobel et al. 2011', 'Ontario, Canada'], big: '39', sub: 'fifth graders', small: 'two classrooms, one school'}},
    {bg: 'white', mascot: {pose: 'b/teacher', x: 20, y: 1080, h: 380},
      v: {type: 'cards', items: [{emoji: '📝', text: '"gregarious"'}, {emoji: '📝', text: '"tacit"'}], note: '8 hard words in total'}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 650, y: 1150, h: 300},
      v: {type: 'timeline', days: 8, dayLabel: 'day', rows: [{label: 'Back to back', color: 'blue', marks: [0], cellText: {0: '×2'}}]}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 650, y: 1150, h: 300},
      v: {type: 'timeline', days: 8, dayLabel: 'day', rows: [{label: 'Back to back', color: 'blue', marks: [0], cellText: {0: '×2'}}, {label: 'Spread out', color: 'orange', marks: [0, 7]}], note: 'Same learning time'}},
    {bg: 'lorange', mascot: {pose: 'b/write', x: 640, y: 1110, h: 330},
      v: {type: 'cards', items: [{emoji: '📅', big: '5 weeks', text: 'later'}, {emoji: '✏️', text: 'Write what each word means'}], left: 70}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Back to back', value: 7.5, color: 'blue'}, {label: 'Spread out', value: 20.8, color: 'orange'}], chip: 'almost 3×', note: 'Still, most words were forgotten.'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 84, items: [{n: '1.', text: 'Learn the words'}, {text: 'this week.'}, {n: '2.', text: 'Review them', color: 'blue'}, {text: 'next week.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Source: Sobel, Cepeda & Kapler (2011),', 'Applied Cognitive Psychology']}},
  ],
};
