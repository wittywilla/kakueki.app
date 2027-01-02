// Kana and kanji tests, plus JLPT-style practice papers.
import { heldFor } from './hold.js';
import { here } from './where.js';
import { h, add, fill, go, S, $app, api, shuffle, card, known, record, speak, hush, muted, setting, saveSettings, toast, LINES, pct } from './core.js';
import { play, summary, M } from './learn.js';
import { KANA, KANA_ROWS } from './kana.js';
import { mike } from './mascot.js';
import { gradedTiles } from './graded.js';
export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
export const seg = (label, options, value, set) => h('fieldset.seg', h('legend', label), h('div', options.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(v === value()), onclick: e => { set(v); for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, t))));

export function testsPage(page) {
  const P = S.data.progress, last = l => S.data.exams.find(e => e.level === l);
  const script = (id, name, ch, t, note) => h('a.tile', { href: '#/test/' + id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, ch), h('span', h('strong', name), h('small', note || `${t.learned} of ${t.total} learned`)));
  const kj = LEVELS.reduce((a, l) => a + P.levels[l].kanji.learned, 0);
  fill(page, h('header.phero', h('div', h('h1', 'Tests'), h('p.muted', 'See what\'s stuck. Anything you miss goes into your reviews.')), mike('think', 104)),
    h('section', h('h2', 'Kana and kanji'), h('div.tiles', script('hiragana', 'Hiragana', 'あ', P.other.hiragana), script('katakana', 'Katakana', 'ア', P.other.katakana), script('kanji', 'Kanji', '字', null, `${kj} learned`))),
    gradedTiles(), h('section', h('h2', 'JLPT practice'), h('p.muted', 'Our own questions, laid out like the real test.'), h('div.tiles', LEVELS.map(l => { const n = Object.values(S.data.examInfo[l]).flatMap(p => Object.values(p)).reduce((a, b) => a + b, 0), e = last(l); return h('a.tile', { href: n ? '#/exam/' + l : '#/tests', 'data-line': l, 'aria-disabled': n ? null : 'true' }, h('span.roundel', l), h('span', h('strong', l + ' practice'), h('small', !n ? 'In the full app' : e ? `Last time: ${e.right} of ${e.count}` : `${n} questions`))); }))));
}
export function scriptSetup(page, script) {
  const kanji = script === 'kanji', name = script[0].toUpperCase() + script.slice(1), all = S.content.items.filter(i => (kanji ? i.kind === 'kanji' : i.script === script));
  const o = { mode: 'tap', n: 10, level: 'N5', from: all.some(i => card(i.id)) ? 'learned' : 'all', ask: 'both' }, rows = new Set(KANA_ROWS.slice(0, 5)); let help;
  const pool = () => all.filter(i => (kanji ? i.level === o.level && (o.from === 'all' || card(i.id)) : rows.has(i.row)));
  const count = h('p.muted', { role: 'status' }), upd = () => { const n = pool().length; count.textContent = n ? `${Math.min(o.n, n)} questions from ${n} characters` : 'There\'s nothing to test yet. Try picking more characters.'; if (help) { const off = o.mode === 'hard' || o.ask === 'read'; help.disabled = off; help.parentNode.classList.toggle('off', off); why.textContent = off ? 'This is off for now, because it would give away the answer.' : 'Shows how to say each kanji when you\'re asked what it means.'; } };
  const why = h('small'); const begin = () => {
    const set = shuffle(pool()).slice(0, o.n); if (!set.length) return upd();
    const ask = i => { if (!kanji) return o.mode === 'hard' ? M.kanaType(i) : Math.random() < .5 ? M.kanaRead(i) : M.kanaPick(i); const read = o.ask === 'read' || (o.ask === 'both' && Math.random() < .5); return o.mode === 'hard' ? (read ? M.kanjiWord(i) : M.kanjiMeaning(i, { hard: true, kana: false })) : read ? M.kanjiRead(i) : M.kanjiMeaning(i, { kana: help.checked }); };
    play({ title: name + ' test', steps: set.map(i => ({ ...ask(i), item: i, skill: 'recognise', fixed: true })), back: '#/test/' + script, retry: false, immediate: true, source: 'test', onDone: list => summary({ title: name + ' test', jpTitle: 'テスト', list, more: [h('button.btn.main.wide', { onclick: begin }, 'Test again')], back: '#/tests' }) });
  };
  const chip = r => h('button.chip', { type: 'button', 'aria-pressed': String(rows.has(r)), onclick: e => { rows.has(r) ? rows.delete(r) : rows.add(r); e.currentTarget.setAttribute('aria-pressed', String(rows.has(r))); upd(); } }, h('b', { lang: 'ja' }, KANA.find(k => k.row === r && k.script === script).char), ' ' + r);
  const chips = !kanji && h('div.chips', KANA_ROWS.map(chip)), set = k => v => { o[k] = v; upd(); };
  fill(page, h('a.backlink', { href: '#/tests' }, 'Tests'), h('h1', name + ' test'), h('div.panel.form',
    kanji ? [seg('Level', LEVELS.map(l => [l, l]), () => o.level, set('level')), seg('Which kanji', [['learned', 'Learned'], ['all', 'All in this level']], () => o.from, set('from')), seg('Ask for', [['both', 'Both'], ['mean', 'Meaning'], ['read', 'Reading']], () => o.ask, set('ask'))] : h('fieldset.seg', h('legend', 'Rows'), chips, h('div.row', h('button.btn.quiet', { type: 'button', onclick: () => { KANA_ROWS.forEach(r => rows.add(r)); fill(chips, ...KANA_ROWS.map(chip)); upd(); } }, 'All'), h('button.btn.quiet', { type: 'button', onclick: () => { rows.clear(); fill(chips, ...KANA_ROWS.map(chip)); upd(); } }, 'None'))),
    seg('Difficulty', [['tap', 'Tap the answer'], ['hard', kanji ? 'Harder' : 'Type it']], () => o.mode, set('mode')), seg('Length', [[10, '10'], [20, '20'], [50, '50']], () => o.n, set('n')),
    kanji && h('label.switch', help = h('input', { type: 'checkbox', checked: setting('kanjiKana'), onchange: e => saveSettings({ kanjiKana: e.target.checked }) }), h('span', h('strong', 'Show how to say it'), why)), count, h('button.btn.main.wide', { onclick: begin }, 'Start'))); upd();
}
// A written version of the recording, for anyone who can't hear it or can't play sound right now.
function transcript(q, bs) {
  const who = { N: 'Narrator', A: 'Speaker A', B: 'Speaker B' };
  return h('details.script', { ontoggle: e => { if (q.spokenOptions && e.currentTarget.open) bs.forEach((b, n) => b.lastChild.replaceWith(rich(q.options[n]))); } }, h('summary', 'Read it instead'), q.script.map(l => h('p', h('b', who[l.voice] || l.voice), ' ', rich(l.text))));
}
export const SECTION = { language: 'Language', reading: 'Reading', listening: 'Listening' };
export const TYPE = { 'kanji-reading': 'How is the underlined word read?', orthography: 'How is the underlined word written?', context: 'Choose the word that fits', paraphrase: 'Choose the closest meaning', usage: 'Choose the correct use', grammar: 'Choose the grammar that fits', composition: 'Which piece goes in the ★ slot?', 'text-grammar': 'Choose what fits the text', 'short-passage': 'Read and answer', 'mid-passage': 'Read and answer', 'info-search': 'Find the information', task: 'Listen for what to do', point: 'Listen for the key point', utterance: 'What do you say?', 'quick-response': 'Choose the best reply', 'word-formation': 'Complete the word', 'long-passage': 'Read and answer', 'integrated-reading': 'Compare the texts and answer', gist: 'Listen for the main idea', 'integrated-listening': 'Listen, compare and answer' };
export function rich(text) { const el = h('span', { lang: 'ja' }); for (const p of String(text).split(/(<u>.*?<\/u>)/)) add(el, p.startsWith('<u>') ? h('u', p.slice(3, -4)) : p); return el; }
// Says false if a line can't be played, so a question is never left half said.
export async function playScript(q, alive) {
  hush(); const vs = { N: {}, A: { pitch: 1.12, role: 'A' }, B: { pitch: .78, role: 'B' } };
  for (const l of q.script) { if (!alive()) return; if (await speak(l.text, { ...vs[l.voice], pace: .95, keep: true }) === false) return false; }
  if (q.spokenOptions) for (let i = 0; i < q.options.length; i++) { if (!alive()) return; if (await speak(`${['いち', 'に', 'さん', 'よん'][i]}。${q.options[i]}`, { keep: true }) === false) return false; }
}
export function examSetup(page, level) {
  const info = S.data.examInfo[level]; if (!info || !Object.keys(info).length) return void (go('#/tests'));
  const papers = Object.keys(info), o = { paper: papers.at(-1), sec: 'all', timed: 'yes' }, past = S.data.exams.filter(e => e.level === level), missed = past[0]?.missed || [];
  const size = p => Object.values(info[p]).reduce((a, b) => a + b, 0), slot = h('div');
  const sections = () => fill(slot, seg('Section', [['all', `Full test (${size(o.paper)})`], ...Object.keys(info[o.paper]).map(s => [s, `${SECTION[s]} (${info[o.paper][s]})`])], () => o.sec, v => (o.sec = v)));
  sections(); page.dataset.line = level;
  fill(page, h('a.backlink', { href: '#/tests' }, 'Tests'), h('h1', level + ' practice'), h('div.panel.form', papers.length > 1 && seg('Paper', papers.map(p => [p, `Paper ${p}`]), () => o.paper, v => { o.paper = v; o.sec = 'all'; sections(); }), slot, seg('Timer', [['yes', 'On'], ['no', 'Off']], () => o.timed, v => (o.timed = v)), h('button.btn.main.wide', { onclick: () => run(level, q => String(q.paper) === o.paper && (o.sec === 'all' || q.section === o.sec), o.timed === 'yes') }, 'Start'), missed.length > 0 && h('button.btn.wide', { onclick: () => run(level, q => missed.includes(q.id), false) }, `Retry the ${missed.length} you missed last time`)),
    past.length > 0 && h('section', h('h2', 'Past results'), h('ul.words', past.slice(0, 8).map(e => h('li', h('span', new Date(e.ts).toLocaleDateString('en', { day: 'numeric', month: 'short' })), h('span', `${e.right} of ${e.count}` + (e.estimate ? `, about ${e.estimate.score} of 180` : '')))))));
}
// The last two integrated-listening items share one conversation; only the closing question differs.
export const talk = q => q?.script?.length > 1 ? JSON.stringify(q.script.slice(0, -1)) : null;
async function run(level, filter, timed) {
  let qs; try { qs = (await api('exam?level=' + level)).questions.filter(filter); } catch (e) { return toast(e.status ? e.message : 'You need to be online to take a practice test. Try again once you\'re connected.'); }
  const order = ['language', 'reading', 'listening']; qs.sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section));
  document.body.classList.add('playing'); const ans = {}, start = Date.now(), before = heldFor(), spent = () => (Date.now() - start - heldFor() + before) / 1000 | 0, limit = Math.max(60, qs.reduce((a, q) => a + ({ reading: 150, listening: 75 }[q.section] || 40), 0)); let i = 0, live = true, playing = 0;
  const clock = h('span.score'), stage = h('main.stage'), foot = h('footer.foot'), stop = () => { live = false; playing++; clearInterval(tick); hush(); document.body.classList.remove('playing'); removeEventListener('hashchange', stop); removeEventListener('keydown', keys); };
  const keys = e => { if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; const n = +e.key; if (n) stage.querySelectorAll('.opt')[n - 1]?.click(); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') foot.querySelector('.main')?.click(); };
  addEventListener('keydown', keys);
  const show = () => { const s = timed ? limit - spent() : spent(); if (timed && s <= 0) return void send(); clock.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; }, tick = setInterval(show, 1000);
  setTimeout(() => live && addEventListener('hashchange', stop)); show();
  fill($app(), h('div.player', { 'data-line': level }, h('header.phead', h('button.x', { 'aria-label': 'Leave the test', onclick: () => { if (confirm('Leave the test? You\'ll lose your answers.')) { stop(); go('#/tests'); } } }, '×'), h('strong.gname', level + ' practice'), clock), stage, foot));
  const draw = () => {
    here({ area: 'test', title: level + ' practice test', level, id: qs[i].id, type: qs[i].type || qs[i].section, step: i + 1, of: qs.length }); playing++; hush(); const me = playing, q = qs[i], alive = () => live && me === playing;
    const bs = q.options.map((t, n) => h('button.opt', { 'aria-pressed': String(ans[q.id] === n), onclick: () => { ans[q.id] = n; bs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === n))); } }, h('span.key', n + 1), q.spokenOptions ? `Option ${n + 1}` : rich(t)));
    fill(stage, h('div.q.exam', h('p.kicker', `${SECTION[q.section]} · ${i + 1} of ${qs.length}`), h('h1.qtitle', TYPE[q.type] || 'Choose the best answer'), talk(q) && talk(q) === talk(qs[i - 1]) && h('p.note', 'This is the same conversation as before, but the question at the end is different.'), q.script && h('button.btn', { onclick: () => { if (muted()) return toast('Sound is off. Turn it on in Settings to hear this.'); const id = ++playing; playScript(q, () => live && id === playing); } }, 'Play audio'), q.script && transcript(q, bs), q.passage && h('div.passage', rich(q.passage)), q.stem && h('p.stem', rich(q.stem)), h('div.opts', bs))); stage.scrollTop = 0;
    const lastQ = i === qs.length - 1; fill(foot, h('div.row', i > 0 && h('button.btn.quiet', { onclick: () => { i--; draw(); } }, 'Back'), h('button.btn.main', { onclick: () => { if (!lastQ) { i++; return draw(); } const left = qs.filter(x => ans[x.id] === undefined).length; if (!left || confirm(`You haven't answered ${left} of these. Finish anyway?`)) send(); } }, lastQ ? 'Finish' : 'Next')));
  };
  let sent = false; const send = async () => {
    if (sent) return; sent = true; clearInterval(tick);
    try { const r = await api('exam', { level, ids: qs.map(q => q.id), answers: ans, seconds: spent() }); stop(); S.data = { ...S.data, ...(await api('state').catch(() => ({}))) }; results(level, qs, r); }
    catch (e) { sent = false; toast('Not graded: ' + e.message + ' Press Finish to try again.'); }
  };
  draw();
}
function results(level, qs, r) {
  const e = r.estimate, by = new Map(r.detail.map(d => [d.id, d]));
  fill($app(), h('main.page.finish', { 'data-line': level }, mike(e?.pass ? 'proud' : r.right === r.count ? 'love' : r.right / r.count > .7 ? 'cheer' : 'happy', 140), h('h1', `${r.right} of ${r.count} right`),
    e && h('section.panel', h('h2', `That's about ${e.score} out of 180. You need ${e.need} to pass ${level}.`), h('ul.words', e.parts.map(p => h('li', h('span', p.name), h('span', `${p.score} of ${p.max} (minimum ${p.min})`)))), h('p.muted', 'This is only a rough guide. The real test is longer and works out scores differently.')),
    h('section', h('h2', 'Review your answers'), qs.map((q, n) => { const d = by.get(q.id); return h('details.ans', { open: !d.ok && n < 3 }, h('summary', h('b', { class: d.ok ? 'good' : 'bad' }, d.ok ? 'Right' : 'Missed'), ' ', rich((q.spokenOptions ? q.script.at(-1).text : q.stem || q.passage || '').slice(0, 60))), q.passage && h('div.passage', rich(q.passage)), q.stem && h('p.stem', rich(q.stem)), q.script && h('div.passage', { lang: 'ja' }, q.script.map(l => (l.voice === 'N' ? '' : l.voice + '：') + l.text).join('\n')), q.spokenOptions && h('ol', { lang: 'ja' }, q.options.map(o => h('li', rich(o)))), h('p', 'Answer: ', rich(q.options[d.answer])), !d.ok && h('p', 'You chose: ', d.given === null ? 'nothing' : rich(q.options[d.given])), h('p.muted', d.explain)); })),
    h('a.btn.main.wide', { href: '#/tests' }, 'Done'))); scrollTo(0, 0);
}
