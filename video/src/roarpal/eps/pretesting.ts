// Roarpal #8: pretesting. Source: Yu, Heng, Arden-Gardner, Ding & Pan (2025), Learning and Instruction (see episodes/roarpal-08_pretesting/script.md).
import type {Episode} from '../Engine';
import PUCK from '../pt-puck.json';
import ZH from '../pt-zh.json';

export const pretesting: Episode = {
  id: 'pretesting', vo: {en: PUCK, zh: ZH}, audio: {en: 'pt-puck', zh: 'pt-zh'}, dings: [4],
  foot: {en: 'Ages 5–6, Singapore · quiz right after the story · Yu et al. 2025, Learning and Instruction', zh: '新加坡・5 至 6 歲・聽完故事立即測驗（Yu 等，2025）'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'PARENTS & TEACHERS 📚', zh: '家長、老師注意 📚'}, big: {en: 'QUIZ FIRST?', zh: '先考再教？'}, sub: {en: 'it helps, with one catch', zh: '有用，但有一個條件'}, small: {en: 'ages 5–6 · Yu et al. 2025', zh: '5–6 歲・Yu 等，2025'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: [{en: 'Yu et al. 2025', zh: 'Yu 等，2025'}, {en: 'Singapore', zh: '新加坡'}], big: '44', sub: {en: 'kids ages 5–6 in Experiment 1', zh: '位 5 至 6 歲孩子參加實驗一'}, small: {en: '87 across two experiments', zh: '兩個實驗共 87 人'}}},
    {bg: 'white', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '🌋', text: {en: 'What are hot liquids deep inside the Earth called?', zh: '地底深處熱燙的液體叫什麼？'}}]}},
    {bg: 'lyellow', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300},
      v: {type: 'cards', left: 70, items: [{emoji: '🤔', text: {en: 'Kids guess: almost all wrong', zh: '孩子先猜，幾乎都猜錯'}}, {emoji: '✅', text: {en: 'Grown-up: "It\'s magma!"', zh: '大人說：「是岩漿！」'}}]}},
    {bg: 'bg', mascot: {pose: 'b/read', x: 660, y: 1150, h: 300},
      v: {type: 'bignum', value: 60, suffix: '%', sub: {en: 'guess, then hear the answer', zh: '先猜，再馬上聽答案'}, color: 'blue', chip: {en: 'chance = 25%', zh: '亂猜 = 25%'}, top: 580}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'Guess, then answer', zh: '猜完立刻聽答案'}, value: 60, color: 'blue'}], note: {en: 'Experiment 1 (44 kids) · four-choice quiz, chance = 25%', zh: '實驗一共 44 人。四選一，隨機猜中機率為 25%。'}}, at2: 0.55},
    {bg: 'bg', mascot: {pose: 'b/write', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 100, bars: [{label: {en: 'Guess, then answer', zh: '猜完立刻聽答案'}, value: 60, color: 'blue', fixed: true}, {label: {en: 'Free drawing', zh: '自由畫畫'}, value: 36, color: 'yellow'}]}},
    {bg: 'lorange',
      v: {type: 'bars', max: 100, chip: {en: '', zh: '實驗一・44 人'}, bars: [{label: {en: 'Guess, then answer', zh: '猜完立刻聽答案'}, value: 60, color: 'blue', fixed: true}, {label: {en: 'Guess, answer later', zh: '猜完晚點聽答案'}, value: 45, color: 'orange'}, {label: {en: 'Free drawing', zh: '自由畫畫'}, value: 36, color: 'yellow', fixed: true}], note: {en: 'Answer later: not a reliable gain. Experiment 2: gains only on the questions asked.', zh: '晚答和畫畫差異不明顯。實驗二和只聽學習目標相比，只有問過的題目答得較好。'}}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 82, items: [{n: '1.', text: {en: 'Ask 2–3 questions.', zh: '先問兩三題'}}, {n: '2.', text: {en: 'Let them guess.', zh: '讓孩子猜'}}, {n: '3.', text: {en: 'Tell them right away.', zh: '馬上說出答案'}, color: 'blue'}, {n: '4.', text: {en: 'Then read.', zh: '再讀故事'}}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Source: Yu, Heng, Arden-Gardner, Ding & Pan (2025),', zh: '研究來源：Yu、Heng、Arden-Gardner、Ding、Pan（2025）'}, 'Learning and Instruction']}},
  ],
};
