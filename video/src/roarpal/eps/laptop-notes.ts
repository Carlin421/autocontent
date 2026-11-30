// Roarpal #6: myth check, laptop vs handwritten notes. Sources: Mueller & Oppenheimer (2014); Urry et al. (2021) (see episodes/roarpal-06_laptop-notes-myth/script.md).
import type {Episode} from '../Engine';
import PUCK from '../ln-puck.json';

export const laptopNotes: Episode = {
  id: 'laptop-notes', vo: {en: PUCK}, audio: {en: 'ln-puck'}, dings: [5],
  foot: 'College students · short video lectures · Mueller & Oppenheimer 2014; Urry et al. 2021, Psychological Science',
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'Myth check', rows: [{text: 'Pen beats'}, {pill: 'laptop?', pillColor: 'orange'}], chip: "Let's check 🔍", below: 'none'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Mueller & Oppenheimer', '2014'], big: '65', sub: 'college students', small: 'TED talks · notes on laptop or by hand'}},
    {bg: 'bg', mascot: {pose: 'b/write', x: 650, y: 1150, h: 300},
      v: {type: 'bars', max: 350, bars: [{label: 'Laptop', value: 310, unit: ' words', color: 'blue'}, {label: 'By hand', value: 173, unit: ' words', color: 'orange'}], note: 'Laptop notes: more word-for-word'}},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: '"Laptop note-takers scored lower on big-idea questions."', stamp: 'THE 2014 FINDING', note: 'Original paper: 3 studies (65, 151 and 109 students).'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/search', x: -10, y: 1110, h: 380},
      v: {type: 'stat', chips: ['Urry et al.', '2021'], big: '142', sub: 'college students', small: 'Same TED talks · a preregistered redo'}},
    {bg: 'bg', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Laptop', value: 74, color: 'blue'}, {label: 'By hand', value: 70, color: 'orange'}], note: 'Big-idea quiz: no significant difference'}},
    {bg: 'lorange', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: '"Handwriting beats laptops."', stamp: 'NO CLEAR WINNER', stampColor: 'blue', note: '8 similar studies: near-zero gap (quiz right after the lecture). The week-later test after reviewing notes was not redone.'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 320, y: 960, h: 440, halo: true}, foot: 'This tip comes from retrieval-practice research (Roediger & Karpicke, 2006), not from the note-taking studies.',
      v: {type: 'steps', size: 96, items: [{text: 'Close the notes.'}, {text: 'Explain it back.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Sources: Mueller & Oppenheimer (2014);', 'Urry et al. (2021), Psychological Science']}},
  ],
};
