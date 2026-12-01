// Roarpal #10: "Most kids still ask a trusted adult first. Homework is the exception."
// Source: Common Sense Media (2026), AI Use by Tweens and Teens (verified against the report PDF; see episodes/roarpal-10_kids-chatbots/script.md).
import type {Episode} from '../Engine';
import PUCK from '../kc-puck.json';
import ZH from '../kc-zh.json';

export const kidsChatbots: Episode = {
  id: 'kids-chatbots',
  vo: {en: PUCK, zh: ZH},
  audio: {en: 'kc-puck', zh: 'kc-zh'},
  foot: {en: 'Common Sense Media, 2026 · 1,204 U.S. kids 9–17 · asked: "If given the choice, who would you ask first?"', zh: '美國 1,204 位 9 至 17 歲孩子・題目問「如果能選，你會先問誰？」（Common Sense Media，2026）'},
  dings: [4],
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'PARENTS 👀', zh: '家長注意 👀'}, big: {en: 'YOU or AI?', zh: '問你還是問AI？'}, small: {en: 'who kids would ask first · ages 9–17', zh: '孩子會先問誰・9–17 歲'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Common Sense Media', '2026'], big: '1,204', sub: {en: 'U.S. kids, ages 9–17', zh: '位美國孩子，9 至 17 歲'}, small: {en: 'Surveyed March 2026', zh: '2026 年 3 月調查'}}, v2: {type: 'vs', left: {label: {en: 'Trusted adult', zh: '信任的大人'}, emoji: '🧑‍🏫', color: 'lblue'}, right: {label: {en: 'AI chatbot', zh: 'AI 聊天機器人'}, emoji: '🤖', color: 'lorange'}, note: {en: '"If given the choice, who would you ask first?"', zh: '「如果能選，你會先問誰？」'}}, mascot2: {pose: 'b/wonder', x: 380, y: 1150, h: 320}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 650, y: 1150, h: 300},
      v: {type: 'bignum', value: 73, suffix: '%', sub: {en: 'health questions: trusted adult first', zh: '健康問題：先問信任的大人'}, color: 'blue', top: 600}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'Trusted adult first', zh: '先問信任的大人'}, value: 73, color: 'blue'}, {label: {en: 'AI chatbot first', zh: '先問 AI 聊天機器人'}, value: 12, color: 'orange'}], note: {en: 'Health questions', zh: '遇到健康問題會先問誰？'}}, at2: 0.5},
    {bg: 'lyellow', mascot: {pose: 'b/read', x: 20, y: 1120, h: 330},
      v: {type: 'cards', items: [{emoji: '🧑‍🏫', big: '56%', text: {en: 'trusted adult first', zh: '會先找信任的大人'}}, {emoji: '🧒', big: '32%', text: {en: 'friend first', zh: '會先找朋友'}}, {emoji: '🤖', big: '5%', text: {en: 'AI chatbot first', zh: '先問 AI 聊天機器人'}}], note: {en: 'Feelings & personal problems', zh: '心事或私事・節錄三項'}}},
    {bg: 'bg', mascot: {pose: 'b/wonder', x: 650, y: 1150, h: 300},
      v: {type: 'bignum', value: 23, suffix: '%', sub: {en: 'homework: AI chatbot first', zh: '作業：先問 AI 聊天機器人'}, color: 'orange', chip: {en: 'Homework is different', zh: '作業不一樣'}, top: 580}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'Trusted adult first', zh: '先問信任的大人'}, value: 58, color: 'blue'}, {label: {en: 'AI chatbot first', zh: '先問 AI 聊天機器人'}, value: 23, color: 'orange'}], chip: {en: 'Homework is different', zh: '作業遇到困難呢？'}, note: {en: 'Homework help', zh: '作業求助仍以大人為首選'}}, at2: 0.55},
    {bg: 'lorange',
      v: {type: 'bars', max: 100, chip: {en: '', zh: '作業會先問 AI？'}, bars: [{label: {en: 'Ages 9–12', zh: '9 至 12 歲'}, value: 14, color: 'orange'}, {label: {en: 'Ages 13–15', zh: '13 至 15 歲'}, value: 25, color: 'orange'}, {label: {en: 'Ages 16–17', zh: '16 至 17 歲'}, value: 38, color: 'orange'}], note: {en: 'AI chatbot first for homework', zh: '各年齡層中選擇先問 AI 的比例'}}},
    {bg: 'white', mascot: {pose: 'b/search', x: 650, y: 1120, h: 310}, foot: {en: 'Common Sense Media, 2026 · 1,204 U.S. kids ages 9–17', zh: '美國 1,204 位 9 至 17 歲孩子（Common Sense Media，2026）'},
      v: {type: 'icons', n: 9, hi: 4, hiColor: 'orange', big: '44%', sub: {en: 'of kids: no parent has talked with them about using AI safely', zh: '的孩子說，家長沒跟他聊過怎麼安全使用 AI'}, extra: {en: 'Ages 9–12: 47%', zh: '9 至 12 歲有 47%'}}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 80, items: [{text: {en: 'Ask your kid:', zh: '今晚問問孩子'}}, {text: {en: '"When would you', zh: '什麼時候'}, color: 'blue'}, {text: {en: 'ask AI?"', zh: '你會想問 AI？'}, color: 'blue'}, {text: {en: '"When would you', zh: '什麼時候'}}, {text: {en: 'ask me?"', zh: '你會想問我？'}}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Common Sense Media (2026),', zh: '調查來源：Common Sense Media（2026）'}, 'AI Use by Tweens and Teens']}},
  ],
};
