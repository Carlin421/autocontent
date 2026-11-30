// Roarpal #8: pretesting. Source: Yu, Heng, Arden-Gardner, Ding & Pan (2025), Learning and Instruction (see episodes/roarpal-08_pretesting/script.md).
import type {Episode} from '../Engine';
import PUCK from '../pt-puck.json';

export const pretesting: Episode = {
  id: 'pretesting', vo: {en: PUCK}, audio: {en: 'pt-puck'}, dings: [4],
  foot: 'Ages 5–6, Singapore · quiz right after the story · Yu et al. 2025, Learning and Instruction',
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'Quiz kids', rows: [{pill: 'BEFORE', pillColor: 'orange'}, {text: 'the lesson?'}], chip: 'It can help, with a catch 👀', below: 'none'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Yu et al. 2025', 'Singapore'], big: '44', sub: 'kids ages 5–6 in Experiment 1', small: '87 across two experiments'}},
    {bg: 'white', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '🌋', text: 'What are hot liquids deep inside the Earth called?'}]}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '🤔', text: 'Kids guess: almost all wrong'}, {emoji: '✅', text: 'Grown-up: "It\'s magma!"'}]}},
    {bg: 'bg', mascot: {pose: 'b/read', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Guess, then answer', value: 60, color: 'blue'}], note: 'Experiment 1 (44 kids) · four-choice quiz, chance = 25%'}},
    {bg: 'bg', mascot: {pose: 'b/write', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Guess, then answer', value: 60, color: 'blue', fixed: true}, {label: 'Free drawing', value: 36, color: 'yellow'}]}},
    {bg: 'lorange',
      v: {type: 'bars', max: 100, bars: [{label: 'Guess, then answer', value: 60, color: 'blue', fixed: true}, {label: 'Guess, answer later', value: 45, color: 'orange'}, {label: 'Free drawing', value: 36, color: 'yellow', fixed: true}], note: 'Answer later: not a reliable gain. Experiment 2: gains only on the questions asked.'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 82, items: [{n: '1.', text: 'Ask 2–3 questions.'}, {n: '2.', text: 'Let them guess.'}, {n: '3.', text: 'Tell them right away.', color: 'blue'}, {n: '4.', text: 'Then read.'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Source: Yu, Heng, Arden-Gardner, Ding & Pan (2025),', 'Learning and Instruction']}},
  ],
};
