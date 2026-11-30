// Roarpal #11: do learning games work? Sources: Clark, Tanner-Smith & Killingsworth (2016); Tokac, Novak & Thompson (2019) (see episodes/roarpal-11_learning-games/script.md).
import type {Episode} from '../Engine';
import PUCK from '../lg-puck.json';

export const learningGames: Episode = {
  id: 'learning-games', vo: {en: PUCK}, audio: {en: 'lg-puck'}, dings: [4],
  foot: 'Effect sizes in standard deviations (0 = no difference) vs. typical non-game lessons · Clark et al. 2016; Tokac et al. 2019',
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360},
      v: {type: 'headline', kicker: 'Learning games =', rows: [{text: 'more'}, {pill: 'learning?', pillColor: 'orange'}], chip: 'True, or hype? 🤔', below: 'none'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400},
      v: {type: 'stat', chips: ['Clark et al. 2016', 'meta-analysis'], big: '57', sub: 'studies, ages 6–25', small: 'mostly 7th graders'}},
    {bg: 'bg', mascot: {pose: 'talk-b', x: 640, y: 1060, h: 370},
      v: {type: 'bars', max: 0.6, bars: [{label: 'Games vs. regular lessons', value: 0.33, unit: ' SD', color: 'blue'}], note: '0 = same as regular lessons · average: real, but modest'}},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: 'Average', value: 0.33, unit: ' SD', color: 'blue', fixed: true}, {label: 'One session', value: 0.08, unit: ' SD', color: 'orange'}], note: 'One session: no clear difference'}},
    {bg: 'bg', mascot: {pose: 'b/cheer', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: 'One session', value: 0.08, unit: ' SD', color: 'orange', fixed: true}, {label: 'Several sessions', value: 0.44, unit: ' SD', color: 'blue'}]}},
    {bg: 'white',
      v: {type: 'bars', max: 0.6, bars: [{label: 'All studies', value: 0.33, unit: ' SD', color: 'blue', fixed: true}, {label: 'Randomized only', value: 0.17, unit: ' SD', color: 'orange'}, {label: 'Strictest 4 studies', value: 0.02, unit: ' SD', color: 'orange'}], note: 'Very few strict studies: read with caution'}},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 660, y: 1150, h: 300},
      v: {type: 'bars', max: 0.6, bars: [{label: 'Grades 1–6, math games', value: 0.13, unit: ' SD', color: 'orange'}], note: 'Range: 0.00 to 0.27 · Tokac, Novak & Thompson (2019)'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true},
      v: {type: 'steps', size: 88, items: [{text: 'A small extra,'}, {text: 'not a magic fix.'}, {text: 'Plan more than', color: 'blue'}, {text: 'one session.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520},
      v: {type: 'end', source: ['Sources: Clark, Tanner-Smith & Killingsworth (2016);', 'Tokac, Novak & Thompson (2019)']}},
  ],
};
