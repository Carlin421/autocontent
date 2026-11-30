// Roarpal #10: "Most kids still ask a trusted adult first. Homework is the exception."
// Source: Common Sense Media (2026), AI Use by Tweens and Teens (verified against the report PDF; see episodes/roarpal-10_kids-chatbots/script.md).
import type {Episode} from '../Engine';
import PUCK from '../kc-puck.json';

export const kidsChatbots: Episode = {
  id: 'kids-chatbots',
  vo: {en: PUCK},
  audio: {en: 'kc-puck'},
  foot: 'Common Sense Media, 2026 · 1,204 U.S. kids 9–17 · asked: "If given the choice, who would you ask first?"',
  dings: [4],
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'When kids need help…', rows: [{text: 'Grown-up first,'}, {text: 'or', pill: 'AI first?', pillColor: 'orange'}], chip: '1,204 kids answered 👀', below: 'phone'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Common Sense Media', '2026'], big: '1,204', sub: 'U.S. kids, ages 9–17', small: 'Surveyed March 2026'}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 650, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Trusted adult first', value: 73, color: 'blue'}, {label: 'AI chatbot first', value: 12, color: 'orange'}], note: 'Health questions'}},
    {bg: 'lyellow', mascot: {pose: 'b/read', x: 20, y: 1120, h: 330},
      v: {type: 'cards', items: [{emoji: '🧑‍🏫', big: '56%', text: 'trusted adult first'}, {emoji: '🧒', big: '32%', text: 'friend first'}, {emoji: '🤖', big: '5%', text: 'AI chatbot first'}], note: 'Feelings & personal problems'}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 650, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: 'Trusted adult first', value: 58, color: 'blue'}, {label: 'AI chatbot first', value: 23, color: 'orange'}], chip: 'Homework is different', note: 'Homework help'}},
    {bg: 'lorange',
      v: {type: 'bars', max: 100, bars: [{label: 'Ages 9–12', value: 14, color: 'orange'}, {label: 'Ages 13–15', value: 25, color: 'orange'}, {label: 'Ages 16–17', value: 38, color: 'orange'}], note: 'AI chatbot first for homework'}},
    {bg: 'white', mascot: {pose: 'b/search', x: 650, y: 1120, h: 310}, foot: 'Common Sense Media, 2026 · 1,204 U.S. kids ages 9–17',
      v: {type: 'icons', n: 9, hi: 4, hiColor: 'orange', big: '44%', sub: 'of kids: no parent has talked with them about using AI safely', extra: 'Ages 9–12: 47%'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 80, items: [{text: 'Ask your kid:'}, {text: '"When would you', color: 'blue'}, {text: 'ask AI?"', color: 'blue'}, {text: '"When would you'}, {text: 'ask me?"'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Source: Common Sense Media (2026),', 'AI Use by Tweens and Teens']}},
  ],
};
