// Engine smoke test: every scene type once, using #3's English voiceover for timing. Not an episode.
import type {Episode} from '../Engine';
import PUCK from '../tg-puck.json';

export const engineTest: Episode = {
  id: 'engine-test',
  vo: {en: PUCK},
  audio: {en: 'tg-puck'},
  foot: 'Test footnote · Source, 2026',
  dings: [3],
  scenes: [
    {bg: 'bg', mascot: {pose: 'peek-b', x: 560, y: 1146, h: 360}, v: {type: 'headline', kicker: 'Same study time.', rows: [{text: 'Spread it out:'}, {pill: '2× better', pillColor: 'orange'}], chip: 'Do you know why? 👀', below: 'calendar'}},
    {bg: 'blue', dark: true, mascot: {pose: 'b/point', x: -10, y: 1110, h: 400}, v: {type: 'stat', chips: ['2011', 'Journal'], big: '39', sub: '5th graders', icons: {n: 9, hi: 3}, beat: {big: '3×', sub: 'the words'}}},
    {bg: 'bg', mascot: {pose: 'talk-b', x: 620, y: 1060, h: 370}, v: {type: 'bars', max: 100, bars: [{label: 'Crammed', value: 7, color: 'blue'}, {label: 'Spaced', value: 20, color: 'orange'}], chip: '+13 points'}},
    {bg: 'lyellow', mascot: {pose: 'b/wonder', x: 650, y: 1100, h: 330}, v: {type: 'timeline', days: 8, rows: [{label: 'Crammed', color: 'blue', marks: [0, 1, 2]}, {label: 'Spaced', color: 'orange', marks: [0, 3, 7]}], dayLabel: 'day', note: 'Same total time'}},
    {bg: 'white', mascot: {pose: 'b/read', x: 40, y: 1080, h: 360}, v: {type: 'cards', items: [{emoji: '🔎', big: '57%', text: 'search'}, {emoji: '📚', text: 'homework help'}], note: 'note line'}},
    {bg: 'lorange', mascot: {pose: 'b/search', x: 640, y: 1100, h: 330}, v: {type: 'icons', n: 10, hi: 3, big: '28%', sub: 'not sure', extra: '18% said no'}},
    {bg: 'bg', mascot: {pose: 'b/aha', x: 660, y: 1100, h: 330}, v: {type: 'myth', claim: '"Handwritten notes always beat laptops."', stamp: 'NOT SO FAST', note: 'A bigger replication found no clear difference.'}},
    {bg: 'yellow', mascot: {pose: 'b/wave', x: 300, y: 1030, h: 480, halo: true}, v: {type: 'steps', items: [{n: '1.', text: 'Study today.'}, {n: '2.', text: 'Review in 2 days.', color: 'blue'}]}},
    {bg: 'blue', dark: true, mascot: {pose: 'talk-b', x: 290, y: 1000, h: 520}, v: {type: 'end', source: ['Source: Test (2026),', 'Some Journal']}},
  ],
};
