// Roarpal #2 on the engine (retention pass): "Teachers who use AI weekly say they get ~6 weeks a year back."
// Source: Gallup & Walton Family Foundation (2025), Teaching for Tomorrow (see episodes/roarpal-02_ai-six-weeks/script.md).
import type {Episode} from '../Engine';
import PUCK from '../ai-puck.json';
import ZH from '../ai-zh.json';

export const aiSixWeeks: Episode = {
  id: 'ai-six-weeks', vo: {en: PUCK, zh: ZH}, audio: {en: 'ai-puck', zh: 'ai-zh'},
  foot: {en: "Teachers' own estimates, not weeks off · Gallup & Walton Family Foundation, 2025", zh: '老師自己估的時間，不是放假・蓋洛普與沃爾頓家族基金會，2025'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'TEACHERS 🍎', zh: '老師注意 🍎'}, big: {en: '+6 WEEKS', zh: '+6 週'}, sub: {en: 'a year?', zh: '一年多出來？'},
        small: {en: "weekly AI users' own estimate", zh: '每週用 AI 的老師自己估的'}, tiles: {n: 6, label: {en: 'WEEK', zh: '週'}}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400}, mascot2: {pose: 'b/cheer', x: 650, y: 1130, h: 330},
      v: {type: 'stat', chips: ['Gallup 2025', {en: 'Walton Family Foundation', zh: '沃爾頓家族基金會'}], big: '2,232', sub: {en: 'U.S. public school teachers', zh: '位美國公立學校老師'}},
      v2: {type: 'bignum', value: 32, suffix: '%', sub: {en: 'use AI every week', zh: '每週都用 AI'}, color: 'yellow', top: 600}},
    {bg: 'bg', mascot: {pose: 'talk-b', x: 640, y: 1080, h: 360},
      v: {type: 'bignum', value: 5.9, decimals: 1, suffix: {en: ' h', zh: ' 小時'}, sub: {en: 'saved every week', zh: '每週省下'}, color: 'blue', top: 600}},
    {bg: 'lyellow', mascot: {pose: 'b/cheer', x: 650, y: 1140, h: 300}, at2: 0.55,
      v: {type: 'grid', n: 37, hi: 6, cols: 8, chip: {en: 'one school year ≈ 37 weeks', zh: '一個學年 ≈ 37 週'}},
      v2: {type: 'bignum', value: 220, prefix: '~', suffix: {en: ' h', zh: ' 小時'}, sub: {en: "a year: about 6 weeks' worth", zh: '一年：大約 6 週的工作時間'}, color: 'orange', top: 600}},
    {bg: 'white', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 8, bars: [{label: {en: 'Use AI every week', zh: '每週都用 AI'}, value: 5.9, unit: {en: ' h', zh: ' 小時'}, color: 'blue'},
        {label: {en: 'Once a month', zh: '一個月用一次'}, value: 2.9, unit: {en: ' h', zh: ' 小時'}, color: 'orange'}], note: {en: 'hours saved per week', zh: '每週省下的小時數'}}},
    {bg: 'lorange', mascot: {pose: 'talk-b', x: 20, y: 1090, h: 370},
      v: {type: 'cards', items: [{emoji: '📝', text: {en: 'Better feedback', zh: '更仔細的回饋'}}, {emoji: '🧩', text: {en: 'Lessons for each kid', zh: '每個孩子的教材'}},
        {emoji: '🏡', text: {en: 'Home to family', zh: '早點回家陪家人'}}]}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 650, y: 1130, h: 320}, mascot2: {pose: 'b/aha', x: 650, y: 1130, h: 320},
      v: {type: 'icons', n: 5, hi: 1, big: '19%', sub: {en: 'work at a school with an AI policy', zh: '的老師，學校有 AI 使用規範'}},
      v2: {type: 'bars', max: 3, bars: [{label: {en: 'With a policy', zh: '有規範'}, value: 2.3, unit: {en: ' h', zh: ' 小時'}, color: 'blue'},
        {label: {en: 'Without', zh: '沒有規範'}, value: 1.7, unit: {en: ' h', zh: ' 小時'}, color: 'orange'}], note: {en: 'hours saved per teacher per week', zh: '每位老師每週省下的小時數'}}},
    {bg: 'yellow', mascot: {pose: 'b/teacher', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 88, items: [{n: '1.', text: {en: 'Pick one weekly task.', zh: '挑一件每週的事。'}}, {n: '2.', text: {en: 'Let AI draft it.', zh: '讓 AI 打草稿。'}},
        {n: '3.', text: {en: 'You stay the teacher.', zh: '老師，還是你。'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Gallup & Walton Family Foundation (2025),', zh: '資料來源：蓋洛普與沃爾頓家族基金會（2025），'}, 'Teaching for Tomorrow']}},
  ],
};
