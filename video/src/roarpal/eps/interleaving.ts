// Roarpal #7: interleaving. Source: Rohrer, Dedrick, Hartwig & Cheung (2020), Journal of Educational Psychology (see episodes/roarpal-07_interleaving/script.md).
import type {Episode} from '../Engine';
import PUCK from '../il-puck.json';
import ZH from '../il-zh.json';

export const interleaving: Episode = {
  id: 'interleaving', vo: {en: PUCK, zh: ZH}, audio: {en: 'il-puck', zh: 'il-zh'}, dings: [5],
  foot: {en: 'Rohrer, Dedrick, Hartwig & Cheung (2020) · 787 seventh graders, Florida · surprise test ~1 month after a review', zh: '美國佛州・787 位七年級生・複習約 1 個月後小考（Rohrer 等，2020）'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'MATH TEACHERS ➗', zh: '數學老師注意 ➗'}, big: '38% → 61%', sub: {en: 'same problems, mixed up', zh: '同樣題目，混著練'}, small: {en: '7th-grade math · surprise test', zh: '七年級數學・突擊測驗'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: [{en: 'Rohrer et al. 2020', zh: 'Rohrer 等，2020'}, {en: 'Florida', zh: '美國佛州'}], big: '54', sub: {en: '7th-grade math classes', zh: '個七年級數學班'}, small: {en: '787 students · 15 teachers', zh: '787 位學生・15 位老師'}}, v2: {type: 'bignum', value: 787, sub: {en: 'seventh graders · 15 teachers', zh: '位七年級生・15 位老師'}, color: 'yellow', top: 600}, mascot2: {pose: 'b/cheer', x: 650, y: 1130, h: 320}},
    {bg: 'white', mascot: {pose: 'b/write', x: 20, y: 1080, h: 380},
      v: {type: 'cards', items: [{emoji: '🟦', text: {en: 'A  A  A  A', zh: 'A  A  B  B'}}, {emoji: '🟧', text: {en: 'B  B  B  B', zh: 'C  C  D  D'}}], note: {en: 'One type at a time', zh: '同類題集中練'}}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 20, y: 1100, h: 360},
      v: {type: 'cards', items: [{emoji: '🔀', text: 'A  C  B  D'}, {emoji: '🔀', text: 'B  D  A  C'}], note: {en: 'Mixed: same problems, new order (this also spreads practice out)', zh: '字母代表題型。同類題隔得更開。'}}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '📚', big: {en: '~4 months', zh: '約 4 個月'}, text: {en: 'of practice', zh: '練習數學'}}, {emoji: '🔁', text: {en: 'A review for everyone', zh: '兩組都做了複習題'}}, {emoji: '📝', big: {en: '~1 month later', zh: '約 1 個月後'}, text: {en: 'a surprise test', zh: '沒有預告的小考'}}]}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 660, y: 1150, h: 300},
      v: {type: 'bignum', value: 61, from: 38, suffix: '%', sub: {en: 'mixed · one type at a time: 38%', zh: '混著練・一次一種：38%'}, color: 'orange', chip: {en: '+23 points', zh: '+23 個百分點'}, top: 580}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'One type at a time', zh: '同類題集中練'}, value: 38, color: 'blue'}, {label: {en: 'Mixed', zh: '不同題型混著練'}, value: 61, color: 'orange'}], chip: {en: '+23 points', zh: '差 23 個百分點'}}, at2: 0.55},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 650, y: 1130, h: 310},
      v: {type: 'icons', n: 15, hi: 13, hiColor: 'orange', big: {en: '13 of 15', zh: '13／15'}, sub: {en: 'teachers: mixing took longer', zh: '位老師說，學生混著練較花時間'}, extra: {en: '9 of 15: slightly harder', zh: '9 位說學生做起來稍難'}}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 84, items: [{text: {en: 'After a new skill,', zh: '教完新題型'}}, {text: {en: 'mix in a few', zh: '也穿插幾題'}, color: 'blue'}, {text: {en: 'older problem types.', zh: '以前學過的'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Rohrer, Dedrick, Hartwig & Cheung (2020),', zh: '研究來源：Rohrer、Dedrick、Hartwig、Cheung（2020）'}, 'Journal of Educational Psychology']}},
  ],
};
