// Who made the sounds, from the same list the player uses. scripts/sound-credits.js writes the same thing into CREDITS.md.
import { h, add } from './core.js'; import { SOUNDS } from './sound-list.js';
// The only licenses a sound here may have. Each one lets anybody use, change and share it, and fits with this project's own.
export const LICENSES = { 'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/', 'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' };
export const CHANGED = 'Each recording was cut to a short part, made softer and brought to the same loudness.';
export const recorded = () => SOUNDS.filter(s => s.from), ours = () => SOUNDS.filter(s => !s.from);
const out = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
export function soundCredits(page) {
  add(page, h('h1', 'Who made the sounds'), h('p.muted', 'Thank you to everyone who records sounds and lets others use them. ' + CHANGED),
    h('div.panel', h('h2', 'Recordings'), h('ul.credits', recorded().map(s => h('li', h('strong', s.name), ' ', out(s.from, s.title), ` by ${s.by}. `, out(LICENSES[s.license], s.license))))),
    h('div.panel', h('h2', 'The moving train'), h('p.credits', out('https://commons.wikimedia.org/wiki/File:Sound_of_a_MoHa_201_series_electric_multiple_unit_train_on_the_Ch%C5%AB%C5%8D_Main_Line_(Ochanomizu%E2%80%93Yotsuya),_Tokyo,_Japan_-_20101010.ogg', 'Train on the Chūō line'), ', recorded by Toshinori baba in 2010. Public domain.')),
    h('div.panel', h('h2', 'Made for Kakueki'), h('p', `The other ${ours().length} are made from plain tones by the Kakueki contributors, and aren't copies of any real station, shop or game. `, out(LICENSES['CC BY-SA 4.0'], 'CC BY-SA 4.0')), h('p.muted.credits', ours().map(s => s.name).join(', '))));
}
