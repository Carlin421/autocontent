// Roarpal #5: spacing. Source: Sobel, Cepeda & Kapler (2011), Applied Cognitive Psychology (see episodes/roarpal-05_spacing/script.md).
import type {Episode} from '../Engine';
import PUCK from '../sp-puck.json';
import ZH from '../sp-zh.json';

export const spacing: Episode = {
  id: 'spacing', vo: {en: PUCK, zh: ZH}, audio: {en: 'sp-puck', zh: 'sp-zh'}, dings: [6],
  foot: {en: 'Sobel, Cepeda & Kapler (2011) · 39 fifth graders, one school in Ontario · test 5 weeks later', zh: '加拿大安大略省・39 位五年級生・第二次學完 5 週後測驗（Sobel 等，2011）'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'TEACHERS 🍎', zh: '老師注意 🍎'}, big: '~3×', sub: {en: 'the words remembered', zh: '記住的字義'}, small: {en: 'same lessons, same minutes · 5th graders', zh: '同樣的課、同樣的時間・五年級生'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: [{en: 'Sobel et al. 2011', zh: 'Sobel 等，2011'}, {en: 'Ontario, Canada', zh: '加拿大安大略省'}], big: '39', sub: {en: 'fifth graders', zh: '位五年級生'}, small: {en: 'two classrooms, one school', zh: '來自同校兩個班級'}}},
    {bg: 'white', mascot: {pose: 'b/teacher', x: 20, y: 1080, h: 380},
      v: {type: 'cards', items: [{emoji: '📝', text: {en: '"gregarious"', zh: 'gregarious\n合群的'}}, {emoji: '📝', text: {en: '"tacit"', zh: 'tacit\n心照不宣的'}}], note: {en: '8 hard words in total', zh: '共學 8 個英文單字'}}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 650, y: 1150, h: 300},
      v: {type: 'timeline', days: 8, dayLabel: {en: 'day', zh: '天數'}, rows: [{label: {en: 'Back to back', zh: '同天'}, color: 'blue', marks: [0], cellText: {0: '×2'}}]}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 650, y: 1150, h: 300},
      v: {type: 'timeline', days: 8, dayLabel: {en: 'day', zh: '天數'}, rows: [{label: {en: 'Back to back', zh: '同天'}, color: 'blue', marks: [0], cellText: {0: '×2'}}, {label: {en: 'Spread out', zh: '隔週'}, color: 'orange', marks: [0, 7]}], note: {en: 'Same learning time', zh: '兩種安排的上課時間相同'}}},
    {bg: 'lorange', mascot: {pose: 'b/write', x: 640, y: 1110, h: 330},
      v: {type: 'cards', items: [{emoji: '📅', big: {en: '5 weeks', zh: '5 週後'}, text: {en: 'later', zh: '第二次學完開始算'}}, {emoji: '✏️', text: {en: 'Write what each word means', zh: '寫下每個單字的意思'}}], left: 70}},
    {bg: 'bg', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300},
      v: {type: 'bignum', value: 20.8, from: 7.5, decimals: 1, suffix: '%', sub: {en: 'spread out · back to back: 7.5%', zh: '隔週再學・同天連學：7.5%'}, color: 'orange', chip: {en: 'almost 3×', zh: '將近 3 倍'}, top: 580}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'Back to back', zh: '同天連學'}, value: 7.5, color: 'blue'}, {label: {en: 'Spread out', zh: '隔週再學'}, value: 20.8, color: 'orange'}], chip: {en: 'almost 3×', zh: '將近 3 倍'}, note: {en: 'Still, most words were forgotten.', zh: '5 週後，多數字義仍忘了。'}}, at2: 0.55},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 84, items: [{n: '1.', text: {en: 'Learn the words', zh: '這週'}}, {text: {en: 'this week.', zh: '教新單字'}}, {n: '2.', text: {en: 'Review them', zh: '下週'}, color: 'blue'}, {text: {en: 'next week.', zh: '再拿出來複習'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Sobel, Cepeda & Kapler (2011),', zh: '研究來源：Sobel、Cepeda、Kapler（2011）'}, 'Applied Cognitive Psychology']}},
  ],
};
