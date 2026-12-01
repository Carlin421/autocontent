// Roarpal #3 on the engine (retention pass): "Parents said 51%. Teens said 64%."
// Source: Pew Research Center (2026), How Teens Use and View AI (see episodes/roarpal-03_teens-ai-gap/script.md).
import type {Episode} from '../Engine';
import PUCK from '../tg-puck.json';
import ZH from '../tg-zh.json';

export const teensAiGap: Episode = {
  id: 'teens-ai-gap', vo: {en: PUCK, zh: ZH}, audio: {en: 'tg-puck', zh: 'tg-zh'},
  foot: {en: 'Pew Research Center (report 2026, survey fall 2025) · U.S. teens 13–17 and their parents', zh: 'Pew 研究中心（2026 報告，2025 秋季調查）・美國 13–17 歲青少年與家長'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'PARENTS 👀', zh: '家長注意 👀'},
        rows: [{label: {en: 'Parents said', zh: '家長說'}, value: '51%', color: 'white'}, {label: {en: 'Teens said', zh: '孩子說'}, value: '??', color: 'orange'}],
        small: {en: '"Does your teen use AI chatbots?"', zh: '「你家孩子有在用 AI 聊天機器人嗎？」'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400}, mascot2: {pose: 'b/wonder', x: 380, y: 1150, h: 320},
      v: {type: 'stat', chips: [{en: 'Pew Research Center', zh: 'Pew 研究中心'}], big: '1,458', sub: {en: 'U.S. teens, ages 13–17', zh: '位美國青少年，13–17 歲'},
        small: {en: 'Surveyed Sept–Oct 2025 · report Feb 2026', zh: '調查：2025 年 9–10 月・報告：2026 年 2 月'}},
      v2: {type: 'vs', left: {label: {en: 'Parents', zh: '家長'}, emoji: '🧑', color: 'lblue'}, right: {label: {en: 'Teens', zh: '青少年'}, emoji: '🧒', color: 'lorange'},
        note: {en: 'Same question for both', zh: '兩邊問同一個問題'}}},
    {bg: 'bg', mascot: {pose: 'talk-b', x: 640, y: 1080, h: 360},
      v: {type: 'bignum', value: 51, suffix: '%', sub: {en: 'of parents: "my teen uses AI chatbots"', zh: '的家長：「孩子有在用 AI 聊天機器人」'}, color: 'blue', top: 600}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 650, y: 1140, h: 300}, at2: 0.5,
      v: {type: 'bignum', value: 64, from: 51, suffix: '%', sub: {en: 'of teens said they use them', zh: '的青少年說自己有在用'}, color: 'orange', chip: {en: '+13 points', zh: '+13 個百分點'}, top: 580},
      v2: {type: 'bars', max: 100, bars: [{label: {en: 'Parents say', zh: '家長說'}, value: 51, color: 'blue', fixed: true}, {label: {en: 'Teens say', zh: '孩子說'}, value: 64, color: 'orange'}]}},
    {bg: 'white',
      v: {type: 'stack', title: {en: 'Parents: does your teen use AI chatbots?', zh: '家長：孩子有在用 AI 聊天機器人嗎？'},
        segments: [{label: {en: 'yes', zh: '有'}, value: 51, color: 'blue'}, {label: {en: 'no', zh: '沒有'}, value: 18, color: 'grey'},
          {label: {en: 'not sure', zh: '不確定'}, value: 28, color: 'orange'}, {label: {en: "haven't heard of them", zh: '沒聽過'}, value: 4, color: 'yellow'}],
        note: {en: 'May not add to 100% (rounding)', zh: '四捨五入，加總不一定是 100%'}}},
    {bg: 'lorange', mascot: {pose: 'b/read', x: 20, y: 1090, h: 360},
      v: {type: 'cards', items: [{emoji: '🔎', big: '57%', text: {en: 'search for information', zh: '查資料'}}, {emoji: '📚', big: '54%', text: {en: 'help with schoolwork', zh: '寫作業'}}],
        note: {en: '% of all U.S. teens 13–17 who have ever used chatbots to…', zh: '美國 13–17 歲青少年中，曾用聊天機器人做這件事的比例'}}},
    {bg: 'bg', mascot: {pose: 'b/search', x: 650, y: 1130, h: 310},
      v: {type: 'bignum', value: 42, suffix: '%', sub: {en: "of parents don't talk with their teen about chatbots", zh: '的家長不跟孩子聊聊天機器人'}, color: 'orange', top: 600}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 86, items: [{n: '1.', text: {en: 'Ask: "Show me how', zh: '問孩子：「示範'}}, {text: {en: 'you use AI?"', zh: '給我看好嗎？」'}},
        {n: '2.', text: {en: 'Be curious,', zh: '保持好奇，'}, color: 'blue'}, {text: {en: 'not judgy.', zh: '不要批判。'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Pew Research Center (2026),', zh: '資料來源：Pew 研究中心（2026），'}, 'How Teens Use and View AI']}},
  ],
};
