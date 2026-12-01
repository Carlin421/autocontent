// Roarpal #11: do learning games work? Sources: Clark, Tanner-Smith & Killingsworth (2016); Tokac, Novak & Thompson (2019) (see episodes/roarpal-11_learning-games/script.md).
import type {Episode} from '../Engine';
import PUCK from '../lg-puck.json';
import ZH from '../lg-zh.json';

export const learningGames: Episode = {
  id: 'learning-games', vo: {en: PUCK, zh: ZH}, audio: {en: 'lg-puck', zh: 'lg-zh'}, dings: [4], barScaleUnit: {zh: '標準差'},
  foot: {en: 'Effect sizes in standard deviations (0 = no difference) vs. typical non-game lessons · Clark et al. 2016; Tokac et al. 2019', zh: '單位為標準差，0 表示和一般上課沒有差距。Clark 等（2016）、Tokac 等（2019）'},
  scenes: [
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 285, y: 1010, h: 590},
      v: {type: 'hook', tag: {en: 'MYTH CHECK 🎮', zh: '迷思檢查 🎮'}, big: {en: 'GAMES = LEARNING?', zh: '遊戲 = 學習？'}, small: {en: 'what 57 studies found', zh: '57 篇研究怎麼說'}}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: [{en: 'Clark et al. 2016', zh: 'Clark 等，2016'}, {en: 'meta-analysis', zh: '整合分析'}], big: '57', sub: {en: 'studies, ages 6–25', zh: '項研究・學生 6 至 25 歲'}, small: {en: 'mostly 7th graders', zh: '典型參與者約為七年級'}}},
    {bg: 'bg', mascot: {pose: 'talk-b', x: 640, y: 1060, h: 370},
      v: {type: 'bignum', value: 0.33, decimals: 2, suffix: ' SD', sub: {en: 'games vs. regular lessons (0 = same)', zh: '遊戲 vs. 一般上課（0 = 一樣）'}, color: 'blue', top: 600}, v2: {type: 'bars', max: 0.6, bars: [{label: {en: 'Games vs. regular lessons', zh: '遊戲和一般上課相比'}, value: 0.33, unit: {en: ' SD', zh: ''}, color: 'blue'}], note: {en: '0 = same as regular lessons · average: real, but modest', zh: '0 表示和一般上課一樣。整體來看，遊戲組稍好。'}}, at2: 0.5},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: {en: 'Average', zh: '所有研究平均'}, value: 0.33, unit: {en: ' SD', zh: ''}, color: 'blue', fixed: true}, {label: {en: 'One session', zh: '只玩一次'}, value: 0.08, unit: {en: ' SD', zh: ''}, color: 'orange'}], note: {en: 'One session: no clear difference', zh: '只玩一次，兩組差距不明顯。'}}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: {en: 'One session', zh: '只玩一次'}, value: 0.08, unit: {en: ' SD', zh: ''}, color: 'orange', fixed: true}, {label: {en: 'Several sessions', zh: '分好幾次玩'}, value: 0.44, unit: {en: ' SD', zh: ''}, color: 'blue'}], note: {en: '', zh: '比較的是不同研究，無法單憑次數判定效果。'}}},
    {bg: 'white',
      v: {type: 'bars', max: 0.6, bars: [{label: {en: 'All studies', zh: '所有研究'}, value: 0.33, unit: {en: ' SD', zh: ''}, color: 'blue', fixed: true}, {label: {en: 'Randomized only', zh: '隨機分組的研究'}, value: 0.17, unit: {en: ' SD', zh: ''}, color: 'orange'}, {label: {en: 'Strictest 4 studies', zh: '通過一組嚴格篩選的 4 項'}, value: 0.02, unit: {en: ' SD', zh: ''}, color: 'orange'}], note: {en: 'Very few strict studies: read with caution', zh: '這 4 項差距近零，研究數少。'}}},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: {en: 'Grades 1–6, math games', zh: '一至六年級的數學遊戲'}, value: 0.13, unit: {en: ' SD', zh: ''}, color: 'orange'}], note: {en: 'Range: 0.00 to 0.27 · Tokac, Novak & Thompson (2019)', zh: '95% 信賴區間 0.00 至 0.27（Tokac 等，2019）'}}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 88, items: [{text: {en: 'A small extra,', zh: '把遊戲當作'}}, {text: {en: 'not a magic fix.', zh: '課堂的小補充'}}, {text: {en: 'Plan more than', zh: '如果要用，'}, color: 'blue'}, {text: {en: 'one session.', zh: '可以分幾次玩'}, color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: [{en: 'Sources: Clark, Tanner-Smith & Killingsworth (2016);', zh: '研究來源：Clark、Tanner-Smith、Killingsworth（2016）'}, {en: 'Tokac, Novak & Thompson (2019)', zh: 'Tokac、Novak、Thompson（2019）'}]}},
  ],
};
