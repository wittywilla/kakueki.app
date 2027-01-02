// Short ways to write the "life in Japan" stories that change with the learner's level. Anything said to the learner comes in English and in Japanese.
import { LEVELS } from './ride-rules.js';
export const L = (en, ja) => ({ en, ja });
// One answer to choose: the Japanese, the English, how well it fits, then what happens, in English and in Japanese. v is what the story gets back.
export const O = (jp, en, tone, noteEn, noteJa, v = 0) => ({ jp, en, tone, v, note: noteEn && L(noteEn, noteJa) });
// For a story with several visits in it. own: levels with a tale of their own. pools: which visits the other levels deal from.
// play(s, job) runs one visit. A lesson can ask for a visit by name, and it gets it unless the level has its own tale.
export const visits = ({ key, own, pools, play }) => s => { const lv = LEVELS.includes(s.lv) ? s.lv : 'N5'; return own[lv] ? own[lv](s) : play(s, Object.values(pools).flat().includes(s.theme) ? s.theme : s.vary(`${key}-${lv}`, pools[lv])); };
// Runs the story for the learner's level. Each one gives back the name of its ending.
export const story = tales => s => tales[LEVELS.includes(s.lv) && tales[s.lv] ? s.lv : 'N5'](s);
