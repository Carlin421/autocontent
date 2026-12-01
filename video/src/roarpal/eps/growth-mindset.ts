// Roarpal #15: growth mindset, honest effect sizes. Sources: Sisk et al. (2018); Yeager et al. (2019); Macnamara & Burgoyne (2022) (see episodes/roarpal-15_growth-mindset/script.md).
import type {Episode} from '../Engine';
import PUCK from '../gm-puck.json';

export const growthMindset: Episode = {
  id: 'growth-mindset', vo: {en: PUCK}, audio: {en: 'gm-puck'},
  foot: 'Sisk et al. 2018 · Yeager et al. 2019 (U.S. 9th graders) · Macnamara & Burgoyne 2022 · mostly teens & college students',
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: 'TEACHERS 🍎', big: 'TINY EFFECT?', sub: 'growth mindset lessons', small: 'big studies · mostly teens & college students'}},
    {bg: 'white', mascot: {pose: 'b/teacher', x: 20, y: 1090, h: 370},
      v: {type: 'cards', items: [{emoji: '🧠', text: 'Your brain grows with effort'}, {emoji: '📈', text: 'Grades should rise'}], note: 'the promise'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1120, h: 390},
      v: {type: 'bignum', value: 57155, sub: 'students · 43 results · Sisk et al. 2018', color: 'yellow', top: 600},
      at2: 0.5, v2: {type: 'bignum', value: 0.08, decimals: 2, suffix: ' SD', sub: 'average effect: very small', color: 'yellow', top: 600}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300}, at2: 0.5,
      v: {type: 'stack', title: '43 results', unit: '', segments: [{label: 'no clear effect', value: 37, color: 'grey'}, {label: 'positive', value: 5, color: 'blue'}, {label: 'negative', value: 1, color: 'orange'}]},
      v2: {type: 'bignum', value: 0.02, decimals: 2, suffix: ' SD', sub: 'best-quality studies (2022 review): no significant effect', color: 'orange', top: 600}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/search', x: -10, y: 1120, h: 380},
      v: {type: 'stat', chips: ['Yeager et al. 2019', 'Nature'], big: '12,490', sub: 'ninth graders, 65 U.S. public schools', small: 'two ~25-min online sessions'},
      at2: 0.5, v2: {type: 'bignum', value: 65, sub: 'U.S. public high schools · under 1 hour online', color: 'yellow', top: 600}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300}, at2: 0.45,
      v: {type: 'bignum', value: 0.10, decimals: 2, prefix: '+', suffix: ' GPA', sub: 'lower-achieving students', color: 'blue', top: 600},
      v2: {type: 'bars', max: 100, bars: [{label: 'D/F average: without', value: 46, color: 'grey', fixed: true}, {label: 'D/F average: with the lesson', value: 41, color: 'blue'}], note: 'lower achievers, a model estimate · higher achievers: no gain'}},
    {bg: 'lorange',
      v: {type: 'vs', left: {label: 'Schools where peers pick hard problems', value: 'up to +0.18', color: 'white', emoji: '💪'}, right: {label: 'All schools', value: '+0.10', color: 'lblue', emoji: '📊'}, note: 'GPA gains for lower achievers · a link, not a tested cause'}},
    {bg: 'yellow', mascot: {pose: 'b/teacher', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 86, items: [{text: 'Celebrate picking'}, {text: 'the hard problem.', color: 'blue'}, {text: 'Not just a poster.'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Sources: Sisk et al. (2018); Yeager et al. (2019);', 'Macnamara & Burgoyne (2022)']}},
  ],
};
