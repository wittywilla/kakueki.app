// Copies a light version of the real Kakueki app into demo/app/, for the demo page.
//   node tools/sync-app.mjs <path to a Kakueki checkout>
// Nothing in the checkout changes. The parts of the app that need a server are answered by demo/server.js instead.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const from = resolve(process.argv[2] || '../Kakueki'), out = join(dirname(fileURLToPath(import.meta.url)), '..', 'demo', 'app'), read = f => readFileSync(join(from, f), 'utf8');
// The demo is a sample. These are the parts it has; everything else says it's in the full app. Every line and sound they use is on the website: see tools/voice.mjs.
const SERIES = ['hello-mike', 'my-first-local-train', 'the-little-zoo-next-door', 'can-you-swim', 'wheres-my-right'];
const QUESTS = ['a-konbini', 'a-supa', 'a-densha', 'a-bus', 'a-tram', 'a-koban', 'a-shokudo', 'd-ramen', 'd-bakery', 'd-konbini', 'm-take', 'm-sign', 'g-hands', 'g-ok', 'v-buy', 'v-pay', 'k-remote', 'y-which', 'l-tap', 'l-shrine'];
const LINES = new Set(['KANA', 'N5', 'EK', 'TK']), LEVELS = new Set(['N5']), SKIP = new Set(['sw.js', 'index.html', 'manifest.webmanifest', 'secret.js', 'account.js', 'report.js', 'server.js', 'icon.svg', 'inside.js', 'join.js', 'join.css', 'address.js', 'sync.js', 'away.js', 'away-link.js', 'away.css', 'erase.js', 'parental.js', 'room.js', 'station.js', 'graded.js', 'lesson-notes.js']);
// The parts that need a server, or are only in the full app, still have to answer to their names. What each one gives when it isn't just nothing:
const QUIET = { topicShown: '() => true', askFirst: 'async () => true', shut: '() => false', toOffer: '() => []', setupExtras: '() => []', accountButtons: '() => []', canSync: '() => false', linked: '() => false', canJoin: '() => false', canAway: 'async () => false', ISSUES: "''", notesFor: '() => []', reportIssue: "() => open('https://github.com/wittywilla/Kakueki/issues', '_blank', 'noopener')" };
rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'strokes'), { recursive: true });
for (const f of readdirSync(join(from, 'client'))) if (!SKIP.has(f) && !/^manga-n[1-4]\.js$/.test(f) && !/^server-.*\.js$/.test(f) && /\.(js|css|svg)$/.test(f)) cpSync(join(from, 'client', f), join(out, f));

for (const f of SKIP) if (/\.js$/.test(f) && f !== 'sw.js' && !/^(secret|address)\.js$/.test(f)) { const names = [...read('client/' + f).matchAll(/^export (?:async )?(?:const|let|function) (\w+)/gm)].map(m => m[1]), more = [...read('client/' + f).matchAll(/^export (?:const|let) (.*)$/gm)].flatMap(([, l]) => [...l.matchAll(/, (\w+) = (?:async )?(?:\(|\w+ =>)/g)].map(m => m[1]));
  writeFileSync(join(out, f), `// Made by sync-app.mjs. The demo leaves ${f} out.\n` + [...new Set([...names, ...more])].map(n => `export const ${n} = ${QUIET[n] || (/Page$/.test(n) ? "() => { location.hash = '#/'; }" : '() => null')};\n`).join('')); }
for (const d of ['anime', 'sounds', 'book']) cpSync(join(from, 'client', d), join(out, d), { recursive: true });
cpSync(join(from, 'client/fonts'), join(out, 'fonts'), { recursive: true }); // for computers with no Japanese letters

// Each change must match exactly once, so a change in the app stops this rather than breaking the demo quietly.
const edit = (f, ...pairs) => { let s = readFileSync(join(out, f), 'utf8'); for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(`${f} has changed. Look at: ${a.slice(0, 70)}`); s = s.replace(a, () => b); } writeFileSync(join(out, f), s); };
edit('app.js',
  ["if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('/sw.js').catch(() => {});\n", ''],
  ['const picker = h(\'nav.lines\', { \'aria-label\': \'Lines\' }, Object.keys(LINES).map(', 'const picker = h(\'nav.lines\', { \'aria-label\': \'Lines\' }, Object.keys(LINES).filter(l => S.content.stations.some(s => s.line === l)).map(']);
// Only the sample's anime, quests and sections. A quest with its own page keeps working; the big sections lead to a page about the full app.
edit('anime-list.js', ['export const ANIME = [', 'const ALL = [']); writeFileSync(join(out, 'anime-list.js'), readFileSync(join(out, 'anime-list.js'), 'utf8') + `\nexport const ANIME = ALL.filter(a => ${JSON.stringify(SERIES)}.includes(a.series) && ['NEW', 'N5'].includes(a.level));\n`);
{ const { ANIME } = await import(pathToFileURL(join(from, 'client/anime-list.js')).href), keep = new Set(ANIME.filter(a => SERIES.includes(a.series)).map(a => a.file)); for (const f of readdirSync(join(out, 'anime'))) if (f.endsWith('.txt') && f !== 'series.txt' && !keep.has(f)) rmSync(join(out, 'anime', f)); }
edit('quests.js', ['export const QUESTS = [', 'const ALL = [']); writeFileSync(join(out, 'quests.js'), readFileSync(join(out, 'quests.js'), 'utf8') + `\nexport const QUESTS = ALL.filter(q => ${JSON.stringify(QUESTS)}.includes(q.id));\n`);
// The stamp book shows the stamps that can be earned in the sample.
edit('stamp-list.js', ['export const catalogue = content => { let l = made.get(content.stations); if (!l) made.set(content.stations, l = build(content)); return l; };', 'export const catalogue = content => { let l = made.get(content.stations); if (!l) made.set(content.stations, l = build(content).filter(inDemo(content))); return l; };']);
writeFileSync(join(out, 'stamp-list.js'), "import { inDemo } from '../stamps.js';\n" + readFileSync(join(out, 'stamp-list.js'), 'utf8'));
edit('write.js', ["...['N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, l + ' kanji', l])", "['N5', 'N5 kanji', 'N5']"]);
edit('progress-file.js', ["to carry on in the full app, or", "to carry on in the full app (version 0.2.0 or later), or"], ["Save your progress and take it with you.'", "Save your progress now, and load it in version 0.2.0 or later.'"]);
edit('exam.js', ["'Questions still to come'", "'In the full app'"]);
// The demo's card says what's here and what's in the full app, where the app's own would show zeros.
edit('app.js', ["short.length > 0 && h('div.panel.form', h('h2', 'Course content'), h('p.muted', 'What\\'s in Kakueki so far. Your progress is measured against everything the level covers, not just this.'), h('ul.words', short.map(([l, L]) => h('li', h('strong', l), h('span', `${L.vocab.bundled} words, ${L.kanji.bundled} kanji, ${L.grammar.bundled} grammar points`))))),", 'courseCard(),']);
edit('app.js', ["  if (a === '') home(); else if", "  if (fullOnly(a, b)) fullPage(shell(null, 'column'), a); else if (a === '') home(); else if"]);
writeFileSync(join(out, 'app.js'), "import { courseCard, fullOnly, fullPage } from '../full.js';\n" + readFileSync(join(out, 'app.js'), 'utf8'));
// The speech model is served from this website, in pieces small enough for GitHub. demo/listening/ is made by tools/listening.mjs.
edit('hearing.js',
  ["`/api/listening/${f.name}?v=${f.sha256.slice(0, 12)}`", "`listening/${f.name}?v=${f.sha256.slice(0, 12)}`"],
  ["new Worker('/hearing-worker.js', { type: 'module' })", "new Worker(new URL('./hearing-worker.js', import.meta.url), { type: 'module' })"]);
// The demo plays its own recordings, and never the device's voice, so it sounds the same everywhere.
edit('core.js',
  ["const lineAt = q => '/api/tts?' + q;", "const lineAt = q => { const k = voiceKey(q.get('text') + (q.get('kana') ? '|' + q.get('kana') : ''), Object.hasOwn(CAST, q.get('role') || '') ? q.get('role') : 'n'); return `voice/${k[0]}/${k}.mp3?v=2`; };"],
  ['let vox = { voices: [], listen: false }, stopPlayer', "let vox = { voices: [{ id: 0, name: 'Kakueki', credit: CREDITS, recorded: true }], listen: false }, stopPlayer"],
  ["if (r !== 'failed') return r;\n", "if (r !== 'failed') return r; console.warn('No recording for: ' + text);\n"]);
writeFileSync(join(out, 'core.js'), "import { voiceKey } from '../voice-key.js';\nimport { CAST, CREDITS } from './cast.js';\n" + readFileSync(join(out, 'core.js'), 'utf8'));
edit('manga-data.js', ['export const MANGA = ', 'const ALL = '], ...[4, 3, 2, 1].map(n => [`import { N${n} } from './manga-n${n}.js';\n`, '']), ['MANGA.push(...parseManga(LONG), ...[N5, N4, N3, N2, N1].flatMap(parseManga), ...parseManga(HEART_MANGA));', 'ALL.push(...parseManga(LONG), ...parseManga(N5));']); writeFileSync(join(out, 'manga-data.js'), readFileSync(join(out, 'manga-data.js'), 'utf8') + "\nexport const MANGA = ALL.filter(m => m.level === 'N5');\n");

// What the trips can say is worked out the same way for the website's recordings.
writeFileSync(join(out, '../../tools/quest-lines.mjs'), '// Copied from the app by sync-app.mjs. Change it there.\n' + read('scripts/quest-lines.js'));
const { loadContent, REFERENCE, LEVELS: ALL_LEVELS } = await import(pathToFileURL(join(from, 'server/content.js')).href), c = loadContent(join(out, 'none')), d = JSON.parse(c.json);
d.stations = d.stations.filter(s => LINES.has(s.line)); const ids = new Set(d.stations.flatMap(s => s.items)); d.items = d.items.filter(i => ids.has(i.id)); d.journeys = d.journeys.filter(j => j.level <= 1);
// Conversations, radio, the newspaper and news in brief, for the demo's level only, with just the words they need.
for (const k of ['talks', 'radio', 'news', 'briefs']) d.spoken[k] = d.spoken[k].filter(x => LEVELS.has(x.level)); const heard = JSON.stringify([d.spoken.talks, d.spoken.radio, d.spoken.news]).replace(/\[[ぁ-ヶー]+\]/g, ''); d.spoken.words = Object.fromEntries(Object.entries(d.spoken.words).filter(([w]) => heard.includes(w)));
const here = new Set(d.journeys.map(j => j.id)); for (const j of d.journeys) if (j.next && !here.has(j.next)) delete j.next;
writeFileSync(join(out, 'content.json'), JSON.stringify(d)); writeFileSync(join(out, 'exams.json'), JSON.stringify({ N5: c.exams.N5 }));
const { strokes, credit } = JSON.parse(read('third_party/kanjivg/strokes.json')), sets = { hiragana: i => i.script === 'hiragana', katakana: i => i.script === 'katakana', N5: i => i.kind === 'kanji' && LEVELS.has(i.level) };
for (const [n, f] of Object.entries(sets)) writeFileSync(join(out, 'strokes', n + '.json'), JSON.stringify({ credit, strokes: Object.fromEntries(d.items.filter(i => i.char && f(i) && strokes[i.char]).map(i => [i.char, strokes[i.char]])) }));
for (const f of ['fsrs.js', 'exam.js']) writeFileSync(join(out, 'srv-' + f), read('server/' + f));
// The app's own files, which find each other under these names here. Each must match, or this stops.
const own = (f, ...pairs) => { let s = read('server/' + f); for (const [a, b] of [...pairs, ["from './content.js'", "from './srv-content.js'"]]) { if (s.split(a).length !== 2) throw new Error(`server/${f} has changed. Look at: ${a}`); s = s.replace(a, () => b); } writeFileSync(join(out, 'srv-' + f), s); };
writeFileSync(join(out, 'srv-content.js'), `// Made by sync-app.mjs from server/content.js in the app.\nexport const LEVELS = ${JSON.stringify(ALL_LEVELS)}, REFERENCE = ${JSON.stringify(REFERENCE)};\n`);
own('progress.js', ["'./fsrs.js'", "'./srv-fsrs.js'"]); writeFileSync(join(out, 'srv-overall.js'), read('server/overall.js').replace("from './exam.js'", "from './srv-exam.js'")); own('carried.js', ["'../client/shop.js'", "'./shop.js'"], ["'../client/express-rules.js'", "'./express-rules.js'"], ["'../client/watched-rules.js'", "'./watched-rules.js'"], ["'./fsrs.js'", "'./srv-fsrs.js'"], ["'./overall.js'", "'./srv-overall.js'"]); own('progress-file.js', ["'./carried.js'", "'./srv-carried.js'"]);
// The demo's page loads every style the app's page does, in the same order, so a new part of the app never turns up undressed.
{ const sheets = [...read('client/index.html').matchAll(/<link rel="stylesheet" href="\/([\w-]+\.css)">/g)].map(m => m[1]).filter(f => !SKIP.has(f) && f !== 'server-stamps.css'), at = join(out, '../index.html'), page = readFileSync(at, 'utf8'), line = /^(?:<script src="app\/older\.js"><\/script>)?<link rel="stylesheet" href="app\/.*$/m; if (sheets.length < 25 || !line.test(page)) throw new Error('The list of styles has changed. Look at client/index.html and demo/index.html.');
  writeFileSync(at, page.replace(line, '<script src="app/older.js"></script>' + sheets.map(f => `<link rel="stylesheet" href="app/${f}">`).join(''))); }
const git = (...a) => execFileSync('git', ['-C', from, ...a], { encoding: 'utf8' }).trim();
writeFileSync(join(out, 'FROM.json'), JSON.stringify({ version: JSON.parse(read('package.json')).version, commit: git('rev-parse', 'HEAD'), counts: { words: c.items.filter(i => i.kind === 'vocab').length, kanji: c.items.filter(i => i.kind === 'kanji').length, grammar: c.items.filter(i => i.kind === 'grammar').length, stops: c.stations.length, manga: (await import(pathToFileURL(join(from, 'client/manga-data.js')).href)).MANGA.length, stories: c.journeys.filter(j => j.kind === 'story').length, questions: Object.values(c.exams).reduce((n, x) => n + x.length, 0), talks: c.spoken.talks.length, radio: c.spoken.radio.length, news: c.spoken.news.length }, lines: Object.fromEntries([...new Set(c.stations.map(s => s.line))].map(l => [l, c.stations.filter(s => s.line === l).length])) }, null, 2) + '\n');
{ // The recordings in the demo have the same terms as the app's, so both repositories carry the same page.
  const site = join(out, '..', '..'); writeFileSync(join(site, 'VOICEVOX-TERMS.txt'), read('third_party/voicevox/TERMS.txt'));
  writeFileSync(join(site, 'LICENSE-VOICES.md'), read('LICENSE-VOICES.md').replaceAll('third_party/voicevox/TERMS.txt', 'VOICEVOX-TERMS.txt').replace('(docs/VOICES.md)', '(https://github.com/wittywilla/Kakueki/blob/alpha/docs/VOICES.md)').replace(/made by scripts\/people-docs\.js/g, 'copied from the app by tools/sync-app.mjs'));
}
{ // What each level has, here and in the full app.
  const lists = async dir => Promise.all([['anime-list.js', 'ANIME'], ['manga-data.js', 'MANGA'], ['quests.js', 'QUESTS']].map(async ([f, k]) => (await import(pathToFileURL(join(dir, f)).href))[k]));
  const sizes = async (x, exams, dir) => { const [anime, manga, quests] = await lists(dir), of = (l, a) => a.filter(i => i.level === l).length, kind = (l, k) => x.items.filter(i => i.kind === k && i.level === l).length; return { quests: quests.length, levels: Object.fromEntries(ALL_LEVELS.map(l => [l, { words: kind(l, 'vocab'), kanji: kind(l, 'kanji'), grammar: kind(l, 'grammar'), lessons: x.stations.filter(s => s.line === l).reduce((n, s) => n + s.lessons.length, 0), talks: of(l, x.spoken.talks), questions: exams[l]?.length || 0, manga: of(l, manga), anime: of(l, anime) }])) }; };
  writeFileSync(join(out, 'sizes.js'), '// Counted by sync-app.mjs.\nexport const DEMO = ' + JSON.stringify(await sizes(d, { N5: c.exams.N5 }, out)) + ', FULL = ' + JSON.stringify(await sizes(c, c.exams, join(from, 'client'))) + ';\n');
}
console.log(`Copied ${d.items.length} items, ${d.stations.length} stops and ${d.journeys.length} stories.`);
