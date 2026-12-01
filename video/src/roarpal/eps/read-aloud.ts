// Roarpal #14: read-aloud word estimate. Source: Logan, Justice, Yumuş & Chaparro-Moreno (2019), J Dev Behav Pediatr (see episodes/roarpal-14_read-aloud-words/script.md).
import type {Episode} from '../Engine';
import PUCK from '../ra-puck.json';

export const readAloud: Episode = {
  id: 'read-aloud', vo: {en: PUCK}, audio: {en: 'ra-puck'},
  foot: "Logan, Justice, Yumuş & Chaparro-Moreno 2019 · estimate from word counts of 60 children's books · birth to age 5",
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: 'PARENTS 👀', big: '300,000 WORDS', sub: '1 book a day', small: 'birth to age 5 · an estimate (Logan et al. 2019)'}},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: '"Kids who are read to hear 1.4 million more words."', stamp: 'WHERE FROM?'}},
    {bg: 'white', mascot: {pose: 'b/read', x: 20, y: 1090, h: 370},
      v: {type: 'bignum', value: 60, sub: "popular children's books: every word counted", color: 'blue', top: 600}},
    {bg: 'bg', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '📖', text: 'words per book'}, {emoji: '✖️', text: 'books per week × 52 weeks'}, {emoji: '🎂', text: '× 5 years (birth to 5)'}], note: 'a calculation, not a test of kids'}},
    {bg: 'lorange', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300}, at2: 0.45,
      v: {type: 'bignum', value: 4662, sub: 'words by kindergarten: never read to', color: 'orange', top: 600},
      v2: {type: 'bignum', value: 296660, from: 4662, sub: '1 book a day (estimate)', color: 'blue', top: 600}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 380, y: 1170, h: 300},
      v: {type: 'vs', left: {label: '5 books a day', value: '1,483,300', color: 'lblue', emoji: '📚'}, right: {label: 'never', value: '4,662', color: 'lorange', emoji: '🚫'}, note: 'gap ≈ 1.4 million: five books a day, not one'}},
    {bg: 'white', mascot: {pose: 'b/search', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '✅', text: 'Estimate of words heard'}, {emoji: '❌', text: 'Not a vocabulary test'}, {emoji: '💬', text: 'Talking about pictures: not counted'}]}},
    {bg: 'yellow', mascot: {pose: 'b/read', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 88, items: [{text: '1 book a day'}, {text: '+ talk about', color: 'blue'}, {text: 'the pictures.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Source: Logan, Justice, Yumuş & Chaparro-Moreno (2019),', 'J Dev Behav Pediatr']}},
  ],
};
