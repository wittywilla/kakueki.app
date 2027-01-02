// For a word that changes from country to country, such as apartment and flat. It's an extra: a lesson never needs it, and nothing here shows until Kakueki can give each person their own English.
import { h, sheet, toast } from './core.js';
import { markOf } from './maker-doc.js';
import { uniq } from './maker-jp.js';

const LANDS = [['us', 'American English'], ['uk', 'British English']], MORE = [['ca', 'Canadian English'], ['au', 'Australian English'], ['nz', 'New Zealand English'], ['ie', 'Irish English']];
// The app swaps the marks as it draws, so drawing one tells whether it can.
export const canVary = () => h('i', '[[color]]').textContent === 'color';
// The boxes an owner writes English in. A stop's name is the same for everyone, so it isn't one of them.
export const isEnglish = e => e.matches('#mk-text') || e.matches('input.type:not([type=search]):not([lang=ja]),textarea:not([lang=ja])') && !!e.closest('.mk-field') && !/:(name|romaji|level|stop|voice)$/.test(e.closest('.mk-field').dataset.key || ':name') && e.closest('.mk-field').dataset.kind !== 'num' && !e.closest('.mk-who');

// at: the box that was last written in, and what was chosen in it.
export function vary(at) {
  if (!at?.box.isConnected) return void toast('Click in the English you want to change first. Then open this again.');
  const { box, from, to } = at, err = h('p.err', { role: 'alert' }), boxes = {}, one = ([k, name]) => { const id = uniq(); boxes[k] = h('input.type', { id, autocomplete: 'off', value: k === 'us' ? box.value.slice(from, to) : '' }); return [h('label', { for: id }, name), boxes[k]]; };
  const close = sheet('Words that differ by country', h('form.form', { onsubmit: e => {
    e.preventDefault(); const v = Object.fromEntries(Object.entries(boxes).map(([k, b]) => [k, b.value])), bad = Object.keys(v).find(k => /[[\]|;\n]/.test(v[k])), none = !v.us.trim() ? 'us' : !v.uk.trim() ? 'uk' : '';
    if (bad || none) { err.textContent = bad ? 'Leave out these signs: [ ] | ;' : 'Write both the American and the British words.'; return boxes[bad || none].focus(); }
    close(); setTimeout(() => { box.focus(); box.setRangeText(markOf(v), from, to, 'end'); box.dispatchEvent(new Event('input', { bubbles: true })); toast('Added. Everyone sees the words from their own country.'); });
  } }, h('h2', 'Words that differ by country'), h('p', 'An American apartment is a British flat. You can give both, and each person sees their own. You never have to: a lesson in one kind of English is fine.'), LANDS.map(one), h('details', h('summary', 'More countries'), h('p.muted', 'Leave these empty unless they need words of their own. Canada uses the American words, and the others use the British ones.'), MORE.map(one)), err, h('button.btn.main.wide', 'Add it')));
  boxes[boxes.us.value ? 'uk' : 'us'].focus();
}
