// Roarpal #6: myth check, laptop vs handwritten notes. Sources: Mueller & Oppenheimer (2014); Urry et al. (2021) (see episodes/roarpal-06_laptop-notes-myth/script.md).
import type {Episode} from '../Engine';
import PUCK from '../ln-puck.json';
import ZH from '../ln-zh.json';

export const laptopNotes: Episode = {
  id: 'laptop-notes', vo: {en: PUCK, zh: ZH}, audio: {en: 'ln-puck', zh: 'ln-zh'}, dings: [5],
  foot: {en: 'College students · short video lectures · Mueller & Oppenheimer 2014; Urry et al. 2021, Psychological Science', zh: '大學生看短講・Mueller 與 Oppenheimer（2014）、Urry 等（2021）'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'MYTH CHECK 🔍', zh: '迷思檢查 🔍'}, big: {en: 'PEN > LAPTOP?', zh: '手寫 > 筆電？'}, small: {en: 'what the studies actually found', zh: '研究到底發現什麼'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Mueller & Oppenheimer', '2014'], big: '65', sub: {en: 'college students', zh: '位大學生'}, small: {en: 'TED talks · notes on laptop or by hand', zh: '看短講，用筆電或手寫'}}, v2: {type: 'vs', left: {label: {en: 'Laptop', zh: '筆電'}, emoji: '💻', color: 'lblue'}, right: {label: {en: 'By hand', zh: '手寫'}, emoji: '✍️', color: 'lorange'}, note: {en: 'notes during a TED talk', zh: '看 TED 演講時做筆記'}}, mascot2: {pose: 'b/write', x: 650, y: 1130, h: 320}},
    {bg: 'bg', mascot: {pose: 'b/write', x: 650, y: 1150, h: 300},
      v: {type: 'bars', max: 350, bars: [{label: {en: 'Laptop', zh: '筆電'}, value: 310, unit: {en: ' words', zh: ' 詞'}, color: 'blue'}, {label: {en: 'By hand', zh: '手寫'}, value: 173, unit: {en: ' words', zh: ' 詞'}, color: 'orange'}], note: {en: 'Laptop notes: more word-for-word', zh: '平均筆記詞數。筆電組也更常逐字抄寫。'}}},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: {en: '"Laptop note-takers scored lower on big-idea questions."', zh: '「考概念應用，筆電組分數較低。」'}, stamp: {en: 'THE 2014 FINDING', zh: '2014 年的結果'}, note: {en: 'Original paper: 3 studies (65, 151 and 109 students).', zh: '原論文有三個實驗，分別有 65、151、109 人。'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/search', x: -10, y: 1110, h: 380},
      v: {type: 'stat', chips: [{en: 'Urry et al.', zh: 'Urry 等'}, '2021'], big: '142', sub: {en: 'college students', zh: '位大學生'}, small: {en: 'Same TED talks · a preregistered redo', zh: '同一批短講・事先登記研究計畫'}}},
    {bg: 'bg', mascot: {pose: 'b/aha', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 350, bars: [{label: {en: 'Laptop', zh: '筆電'}, value: 231, unit: {en: ' words', zh: ' 字'}, color: 'blue'}, {label: {en: 'By hand', zh: '手寫'}, value: 136, unit: {en: ' words', zh: ' 字'}, color: 'orange'}], note: {en: '2021: laptop notes still longer', zh: '2021：筆電筆記還是比較長'}}, v2: {type: 'bars', max: 100, bars: [{label: {en: 'Laptop', zh: '筆電'}, value: 74, color: 'blue'}, {label: {en: 'By hand', zh: '手寫'}, value: 70, color: 'orange'}], note: {en: 'Big-idea quiz: no significant difference', zh: '概念題答對率：兩組差異不顯著'}}, at2: 0.45},
    {bg: 'lorange', mascot: {pose: 'b/scientist', x: 660, y: 1150, h: 300},
      v: {type: 'myth', claim: {en: '"Handwriting beats laptops."', zh: '「手寫一定比打字記得牢。」'}, stamp: {en: 'NO CLEAR WINNER', zh: '當天測驗難分高下'}, stampColor: 'blue', note: {en: '8 similar studies: near-zero gap (quiz right after the lecture). The week-later test after reviewing notes was not redone.', zh: '8 個研究的當天測驗差距近零。一週後才考、考前可看筆記的設計，這次沒重做。'}}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 320, y: 960, h: 440, halo: true}, foot: {en: 'This tip comes from retrieval-practice research (Roediger & Karpicke, 2006), not from the note-taking studies.', zh: '做法出自回想練習研究（Roediger 與 Karpicke，2006）。'},
      v: {type: 'steps', size: 96, items: [{text: {en: 'Close the notes.', zh: '先闔上筆記'}}, {text: {en: 'Explain it back.', zh: '憑記憶說一遍'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Sources: Mueller & Oppenheimer (2014);', zh: '研究來源：Mueller 與 Oppenheimer（2014）'}, {en: 'Urry et al. (2021), Psychological Science', zh: 'Urry 等（2021），Psychological Science'}]}},
  ],
};
