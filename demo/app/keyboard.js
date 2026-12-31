// A Japanese keyboard inside the app, for devices that don't have one. The device's own keyboard always comes first.
import { h, fill, S } from './core.js';
import { toKana, toKata, KANA } from './kana.js';
import { FLICK, cycle, flickDir, dictionary, candidates } from './ime.js';
const NAMES = { auto: 'My keyboard, or the app\'s if I need it', device: 'Always my own keyboard', flick: 'App: flick (12 keys)', qwerty: 'App: QWERTY', godan: 'App: Godan', kana: 'App: kana chart' };
// Kept on this device, because every device has different keyboards.
const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
export const choice = () => (NAMES[get('kk-keys')] ? get('kk-keys') : 'auto');
const touch = () => matchMedia('(pointer: coarse)').matches;
let dict, dictOf; const words = () => (dictOf === S.content ? dict : (dictOf = S.content, dict = dictionary(S.content.items)));
export function keyboardPicker(onpick = () => {}, label = 'Keyboard') {
  return h('label.kbpick', h('span', label), h('select', { onchange: e => { put('kk-keys', e.target.value); onpick(); } }, Object.entries(NAMES).map(([v, t]) => h('option', { value: v, selected: choice() === v }, t))));
}
// Adds the keyboard to a text box. `kanaOnly` hides kanji, for questions that ask for a reading.
export function attach(input, { kanaOnly = false, submit }) {
  const bar = h('div.kbbar', { role: 'group', 'aria-label': 'Write it as' }), keys = h('div.kbkeys'), panel = h('div.kb', { hidden: true, role: 'group', 'aria-label': 'Japanese keyboard' }, keys);
  let a = 0, b = 0, shown = null, tapKey = null, tapAt = 0, tapN = 0;
  // From a to b is the kana still being typed, which can turn into kanji.
  const draft = () => input.value.slice(a, b), caret = n => { try { input.setSelectionRange(n, n); } catch {} };
  const refresh = () => {
    const d = draft(), list = kanaOnly || !d ? [] : candidates(toKana(d), words()); bar.hidden = kanaOnly || (!shown && !list.length);
    fill(bar, list.map(c => h('button.kbcand', { type: 'button', lang: 'ja', onclick: () => { const k = toKana(d); splice(a, b, c.t + k.slice(c.n)); a += c.t.length; tapKey = null; caret(b); refresh(); } }, c.t)));
  };
  const splice = (from, to, t) => { input.value = input.value.slice(0, from) + t + input.value.slice(to); b = from + t.length; caret(b); };
  const type = t => { if (input.disabled) return; const c = input.selectionStart ?? input.value.length; if (c !== b || a > b) a = b = c; splice(b, input.selectionEnd > b ? input.selectionEnd : b, t); if (/[a-z]/i.test(draft())) splice(a, b, toKana(draft(), false)); refresh(); };
  const back = () => { if (input.disabled) return; tapKey = null; const c = input.selectionStart, e = input.selectionEnd; if (e > c) { a = Math.min(a, c); splice(c, e, ''); } else if (c) { splice(c - 1, c, ''); a = Math.min(a, b); } refresh(); };
  const commit = () => { if (draft()) splice(a, b, toKana(draft())); a = b; tapKey = null; refresh(); };
  const mark = () => { tapKey = null; const c = input.selectionStart; if (!c || input.disabled) return; const from = Math.min(a, c - 1), n = cycle(input.value[c - 1]); splice(c - 1, c, n); a = from; refresh(); };
  const enter = () => (draft() ? commit() : submit());
  const kana = () => { if (draft()) { splice(a, b, toKata(toKana(draft()))); refresh(); } };
  const key = (label, fn, cls = '', name) => h('button.kbkey' + cls, { type: 'button', lang: 'ja', 'aria-label': name, onclick: fn }, label);
  const DEL = () => key('⌫', back, '.fn', 'Delete'), ENTER = () => key('確定', enter, '.fn.go', 'Enter'), KATA = () => key('カナ', kana, '.fn', 'Change to katakana'), SPACE = () => key('空白', () => { commit(); type(' '); commit(); }, '.fn', 'Space'), MARK = () => key('゛゜小', mark, '', 'Voicing marks and small kana'), NEXT = () => key('→', () => { tapKey = null; if (input.selectionStart < input.value.length) caret(input.selectionStart + 1); }, '.fn', 'Next letter');
  // Swipe for the other four kana, or tap again and again to step through them.
  const flick = set => {
    let start = null, swiped = false; const pop = h('span.kbpop', { 'aria-hidden': 'true' }, set.map((c, i) => h('i', { 'data-d': i }, c)));
    const el = h('button.kbkey.flick', { type: 'button', lang: 'ja', 'aria-label': `${set[0]}. Press again for ${set.slice(1).join(', ')}` }, h('b', set[0]), pop);
    const dir = e => flickDir(e.clientX - start[0], e.clientY - start[1]), show = d => { el.dataset.dir = d; };
    el.addEventListener('pointerdown', e => { start = [e.clientX, e.clientY]; swiped = false; try { el.setPointerCapture(e.pointerId); } catch {} show(0); });
    el.addEventListener('pointermove', e => start && show(dir(e))); el.addEventListener('pointercancel', () => { start = null; delete el.dataset.dir; });
    el.addEventListener('pointerup', e => { if (!start) return; const d = dir(e); start = null; delete el.dataset.dir; if (d) { swiped = true; tapKey = null; type(set[d]); } });
    el.addEventListener('click', () => {
      if (swiped) { swiped = false; return; } const t = Date.now();
      if (tapKey === el && t - tapAt < 1000 && input.selectionStart === b && b > 0) { tapN = (tapN + 1) % set.length; const from = a; splice(b - 1, b, set[tapN]); a = Math.min(from, b - 1); refresh(); } else { tapN = 0; type(set[0]); }
      tapKey = el; tapAt = t;
    });
    return el;
  };
  const roman = (c, up) => { if (!up) return key(c.toUpperCase(), () => type(c), '', c); const el = key([h('b', c.toUpperCase()), h('small', { 'aria-hidden': 'true' }, up.toUpperCase())], () => { if (!el.done) type(c); el.done = false; }, '', `${c}. Swipe up for ${up}`); let y = null; el.addEventListener('pointerdown', e => { y = e.clientY; el.done = false; try { el.setPointerCapture(e.pointerId); } catch {} }); el.addEventListener('pointerup', e => { if (y !== null && y - e.clientY > 18) { el.done = true; type(up); } y = null; }); return el; };
  const BUILD = {
    flick: () => { const f = FLICK.map(flick); return [NEXT(), f[0], f[1], f[2], DEL(), KATA(), f[3], f[4], f[5], SPACE(), key('ー', () => type('ー'), '.fn', 'Long vowel mark'), f[6], f[7], f[8], key('確定', enter, '.fn.go.tall', 'Enter'), key('？', () => type('？'), '.fn', 'Question mark'), MARK(), f[9], f[10]]; },
    qwerty: () => ['qwertyuiop', 'asdfghjkl-', 'zxcvbnm'].flatMap(r => [...r].map(c => (c === '-' ? key('ー', () => type('ー'), '', 'Long vowel mark') : roman(c)))).concat(key('⌫', back, '.fn.w3', 'Delete'), key('カナ', kana, '.fn.w2', 'Change to katakana'), key('、', () => type('、'), '', 'Comma'), key('空白', () => { commit(); type(' '); commit(); }, '.fn.w3', 'Space'), key('。', () => type('。'), '', 'Full stop'), key('確定', enter, '.fn.go.w3', 'Enter')),
    godan: () => [roman('a'), roman('k', 'g'), roman('h', 'b'), key('ー', () => type('ー'), '', 'Long vowel mark'), DEL(), roman('i'), roman('s', 'z'), roman('m'), roman('p'), KATA(), roman('u'), roman('t', 'd'), roman('y'), roman('j'), SPACE(), roman('e'), roman('n'), roman('r'), key('っ', () => type('っ'), '', 'Small tsu'), key('確定', enter, '.fn.go.tall', 'Enter'), roman('o'), MARK(), roman('w'), key('ん', () => type('ん'), '', 'n')],
    kana: () => { const cols = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'].map(r => { const c = KANA.filter(k => k.script === 'hiragana' && k.row === r).map(k => k.char); return r === 'ya' ? [c[0], '', c[1], '', c[2]] : r === 'wa' ? [c[0], '', c[2], '', c[1]] : c; }).reverse(); return [0, 1, 2, 3, 4].flatMap(n => cols.map(c => (c[n] ? key(c[n], () => type(c[n])) : h('span')))).concat(key('゛゜小', mark, '.w2', 'Voicing marks and small kana'), key('ー', () => type('ー'), '', 'Long vowel mark'), key('カナ', kana, '.fn.w2', 'Change to katakana'), key('⌫', back, '.fn.w2', 'Delete'), key('確定', enter, '.fn.go.w3', 'Enter')); },
  };
  const open = layout => { shown = layout; panel.hidden = !layout; if (layout) { input.inputMode = 'none'; panel.dataset.layout = layout; fill(keys, BUILD[layout]()); } else input.removeAttribute('inputmode'); refresh(); };
  const pickLayout = () => { const c = choice(); open(c === 'auto' ? (get('kk-ime') === 'no' && touch() ? 'qwerty' : null) : c === 'device' ? null : c); };
  // "Automatic": nothing can ask a device which keyboards it has, so watch what happens instead.
  const none = () => { if (choice() !== 'auto' || shown || get('kk-ime') === 'yes') return; put('kk-ime', 'no'); open('qwerty'); };
  input.addEventListener('compositionend', e => { if (/[ぁ-ヿ一-鿿]/.test(e.data || '')) put('kk-ime', 'yes'); else if (/[a-z]/i.test(e.data || '') && touch()) none(); });
  input.addEventListener('beforeinput', e => { if (!e.isComposing && touch() && !shown && e.inputType === 'insertText' && /^[a-z]$/i.test(e.data || '') && !hard) none(); });
  let hard = false; input.addEventListener('keydown', e => { if (e.isTrusted && e.code && !['Enter', 'Tab', 'Escape'].includes(e.code)) hard = true; });
  // A tap that brings up no keyboard at all means there isn't one.
  input.addEventListener('pointerup', () => { if (!touch() || shown || choice() !== 'auto' || !window.visualViewport) return; const was = visualViewport.height, had = input.value; if (innerHeight - was > 120) return; setTimeout(() => { if (input.isConnected && !hard && input.value === had && document.activeElement === input && was - visualViewport.height < 80 && innerHeight - visualViewport.height < 80) none(); }, 1500); });
  // Letters typed on a real keyboard can still be turned into kanji.
  input.addEventListener('input', e => { if (e.isComposing) return; const c = input.selectionStart ?? input.value.length; if (a > c || /[ぁ-ヿ]/.test(input.value.slice(a, c)) === false && c > a + 1 && !/[a-z]/i.test(input.value.slice(a, c))) a = c; if (e.inputType === 'insertCompositionText' || e.inputType === 'insertFromComposition') a = c; b = c; tapKey = null; refresh(); });
  keys.addEventListener('pointerdown', e => e.preventDefault()); bar.addEventListener('pointerdown', e => e.preventDefault()); // keep the cursor in the box
  pickLayout();
  return { bar, panel, picker: keyboardPicker(pickLayout), finish: commit, get composing() { return !!draft(); } };
}
