import { fullOnly, fullPage } from '../full.js';
import './hold.js'; // first, so every timer after it can be stopped
import { readManga } from './manga.js';
import { watchAnime } from './anime.js';
import { sendNow as sendWatched } from './watched.js';
import { helpPage } from './help.js';
import { playQuest } from './scenes.js';
import { mannersPage, playManners } from './manners.js';
import { psaPage } from './psa.js';
import { playStory } from './litter.js';
import { foodPage } from './food.js';
import { gesturesPage, playGestures } from './gestures.js';
import { outingPage, playOuting } from './outing.js';
import { heartPage, playHeart, talkAlone, talkPage, withHeads } from './heart.js';
import { vendingPage, playVending } from './vending.js';
import { writePage } from './write.js';
import { h, add, fill, go, S, $app, api, loadAll, LINES, card, known, dueCards, flush, setting, saveSettings, speak, toast, wordFace, face, sheet, pct, now, hush, engine, findVoices, muted, setMuted, PACES } from './core.js';
import { FRIENDS } from './train.js';
import { diorama, catTrain, friendAt, friendArt } from './diorama.js';
import { animal } from './art.js';
import './fit.js';
import './press.js';
import { notebook } from './notebook.js';
import { bookLink } from './my-stamps.js';
import './life.js';
import { react } from './react.js';
import { motionNote, motionPanel } from './motion.js';
import { WIDE, sceneryMoves, moveScenery } from './sides.js';
import { plate, plateLine } from './plate.js';
import { tutorNote } from './tutor.js';
import { donateLine, donatePanel, costNote } from './donate.js';
import { voiceBox, voiceNotice } from './getvoice.js';
import { hearingBox } from './hearing.js';
import { soundCredits } from './sound-credits.js'; import { voiceCredits, voiceTermsNote } from './voice-credits.js'; import { calm, effectsWanted, setCalm, setEffects, sfx } from './sound.js';
import { startReview, startLesson, stationState, nextStop, teach } from './learn.js';
import { gamesPage } from './games.js';
import { placesPage } from './geo.js';
import { testsPage, scriptSetup, examSetup } from './exam.js';
import { gradedPage, gradedResult, takeGraded } from './graded.js';
import { playTalk } from './talks.js';
import { playRadio } from './radio.js';
import { playNews } from './news.js';
import { playBrief } from './briefs.js';
import { libraryPage, reader, readable, rank } from './read.js';
import { glance } from './glance.js';
import { welcome } from './welcome.js';
import { mike } from './mascot.js';
import { roomPage, roomLink } from './room.js';
import { icCard, cardPage, tapped, gap, goalRing, streak } from './card.js';
import { choicesAt, moreAt } from './stops.js';
import { playStopGame } from './stopgames.js';
import { lessonNotes } from './lesson-notes.js';
import { courseNotice, courseSettings, placement } from './course.js';
import { toHira, normKana } from './kana.js';
import { keyboardPicker } from './keyboard.js';
import { reportsPage, reportsPanel } from './report.js';
import { serverPage } from './server.js';
import { auth, accountButtons, codeNotice } from './account.js';
import { insidePanel } from './inside.js';
import { erasePanel, tidyUp } from './erase.js';
import { connectPage, connectPanel } from './join.js';
import { demoEnd, demoPanel, loadPanel } from './progress-file.js';
import { parentsPage, parentsPanel } from './parental.js';
import { startSync } from './sync.js';
import { tour } from './tour.js';
import { startAway } from './away.js';
import { startPermissions, toOffer, permissionsPage, permissionsPanel, setReminders, pauseReminders } from './permissions.js';
import { todayCard, lineNow } from './today.js';
import { stationPage, stationLink } from './station.js';
import { japaneseFont } from './fonts.js';
import { expressPage, stationRaces, lineRace, expressSettings, flushExpress } from './express.js';
import { abroadPage, abroadRow, abroadAsk, abroadLine } from './abroad.js';
import { pathSettings } from './abroad-path.js';
japaneseFont();

const TABS = [['', '路', 'Map'], ['games', '遊', 'Games'], ['library', '読', 'Read'], ['tests', '試', 'Tests'], ['progress', '録', 'Progress']];
let line = null;
function shell(tab, cls = '') {
  const page = h('main.page', { class: 'page ' + cls, tabindex: -1 });
  fill($app(), h('header.top', h('a.brand', { href: '#/' }, h('img', { src: '/favicon.svg', width: 34, height: 34, alt: '' }), h('b', { lang: 'ja' }, '各駅'), h('span.brandname', ' Kakueki')), h('a.pts', { href: '#/card', 'aria-label': `IC card, ${S.data.wallet.points} points` }, h('i'), S.data.wallet.points.toLocaleString() + ' pt'), h('a.iconbtn', { href: '#/words', 'aria-label': 'Search words' }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, '辞'), h('span', { 'aria-hidden': 'true' }, 'Search')), h('a.iconbtn', { href: '#/settings', 'aria-label': 'Settings' }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, '設'), h('span', { 'aria-hidden': 'true' }, 'Settings'))),
    h('nav.tabs', { 'aria-label': 'Main' }, TABS.map(([id, k, t]) => h('a', { href: '#/' + id, 'aria-current': tab === id ? 'page' : null }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, k), h('span', t)))), page);
  return page;
}
function sign(st, action, kicker) {
  const sts = S.content.stations.filter(s => s.line === st.line), i = sts.indexOf(st), a = sts[i - 1], b = sts[i + 1];
  return h('section.sign', { 'data-line': st.line }, h('div.sign-main', kicker && h('p.sign-kicker', kicker), h('p.sign-jp', { lang: 'ja' }, st.jp), h('p', `${st.romaji} · ${st.name}`)), h('div.sign-band', h('span.num', h('small', st.line === 'KANA' ? 'KN' : st.line), String(i + 1).padStart(2, '0'))), h('div.sign-nb', a ? h('a', { href: '#/station/' + a.id, lang: 'ja', 'aria-label': 'Previous stop: ' + a.name }, '‹ ' + a.jp) : h('span'), b ? h('a', { href: '#/station/' + b.id, lang: 'ja', 'aria-label': 'Next stop: ' + b.name }, b.jp + ' ›') : h('span')), action);
}
function home() {
  line ??= lineNow();
  const page = shell('', 'home'), due = dueCards().length, next = nextStop(line) || nextStop('N5'), js = S.content.journeys, st = js.filter(j => !S.data.journeys[j.id]);
  const story = st.filter(j => j.kind === 'story').sort((a, b) => rank(a) - rank(b))[0], quest = st.filter(j => j.kind === 'quest').sort((a, b) => a.level - b.level)[0];
  const hr = new Date().getHours(), greet = hr < 5 ? ['ねむい…', "It's late. Just a quick one tonight?", 'sleepy'] : hr < 11 ? ['おはよう！', 'Good morning.', 'wave'] : hr < 18 ? ['こんにちは！', 'Good to see you.', 'wave'] : hr < 23 ? ['こんばんは！', 'Good evening.', 'happy'] : ['そろそろねるよ', 'Nearly bedtime.', 'sleepy'];
  const away = gap(); if (!tapped() && away > 0) greet.splice(0, 3, 'おかえり！', away > 2 ? 'Welcome back! Everything\'s just where you left it.' : 'Welcome back.', 'cheer');
  // Mike likes being patted, and answers a little differently each time.
  const said = h('div.mikesays', { role: 'status' }, h('p', { lang: 'ja' }, greet[0]), h('span', greet[1])), say = (j, e) => fill(said, h('p', { lang: 'ja' }, j), h('span', e));
  const cat = h('button.cat', { type: 'button', 'aria-label': 'Pat Mike', onclick: () => { const [m, j, e] = PATS[pats++ % PATS.length]; fill(cat, mike(m, 116)); say(j, e); } }, mike(greet[2], 116));
  const tap = tapped() ? h('small.muted', 'You\'ve tapped in today') : h('a.tapin', { href: '#/card' }, h('i'), 'Tap in for today'), bubble = h('div.bubble', said, tap);
  // The platform: Mike in front, the cat train behind him, and this line's countryside beyond.
  const aboard = S.content.stations.filter(s => stationState(s).done).length, mkScene = l => add(diorama(l, '.dio-home'), catTrain(aboard), h('i.dio-plat'), cat, bubble); let sceneEl = mkScene(line);
  const row = (jpT, t, right, href) => h('a.dep', { href }, h('span', { lang: 'ja' }, jpT), h('span', t), h('b', right));
  const board = h('section.board', { 'aria-label': 'Departures' }, h('header', h('h2', { lang: 'ja' }, '発車案内'), h('span', 'For a change')), story && row('読書', story.en, pct(readable(story)) + ' known', '#/read/' + story.id), quest && row('寄道', quest.en, 'Quest', '#/read/' + quest.id), row('遊ぶ', 'A quick game', 'Games', '#/games'), abroadRow(row));
  const map = h('section.map', { 'data-line': line }), drawMap = () => {
    const sts = S.content.stations.filter(s => s.line === line), here = nextStop(line), state = new Map(sts.map(s => [s, stationState(s)])), done = sts.filter(s => state.get(s).done).length, ids = Object.keys(LINES), after = ['KANA', 'N5', 'N4', 'N3', 'N2'].includes(line) && ids[ids.indexOf(line) + 1]; map.dataset.line = line;
    const stop = (s, i) => { const x = state.get(s), now = s === here; return h('li', { class: x.done ? 'done' : now ? 'here' : x.n ? 'part' : '' }, h('a', { href: '#/station/' + s.id, 'aria-current': now ? 'step' : null }, x.done ? friend(i) : h('i.dot'), h('span.sn', now && h('small.herelabel', 'You are here'), h('span', { lang: 'ja' }, s.jp), h('small', s.name)), now && h('span.catpin', mike('happy', 56)), h('small.cnt', x.done ? [h('span', { 'aria-hidden': 'true' }, '✓ '), 'Done'] : x.n ? `${x.n} of ${x.total}` : null, x.fresh > 0 && (x.done || x.n) ? h('span.newmark', `${x.fresh} new`) : null))); };
    // Stops behind you fold away once there are a few, so the map opens where you are.
    let past = here ? sts.indexOf(here) : sts.length; if (past < 4) past = 0;
    fill(map, h('header', h('h2', LINES[line].name), h('p.muted', LINES[line].about), h('div.linebar', { style: `--p:${done / sts.length}` }, h('i'), h('img', { src: '/favicon.svg', width: 30, height: 31, alt: '' })), h('p.linecount', done ? `${done} of ${sts.length} stops finished` : `${sts.length} stops to explore`)), lineRace(line), tutorNote(line), abroadLine(line),
      past > 0 && h('details.behind', h('summary', h('span.pals', { 'aria-hidden': 'true' }, sts.slice(Math.max(0, past - 4), past).map((s, i) => friend(Math.max(0, past - 4) + i))), h('span', `${past} ${sts.slice(0, past).every(s => state.get(s).done) ? 'finished' : 'earlier'} ${past === 1 ? 'stop' : 'stops'}`)), h('ol', sts.slice(0, past).map(stop))),
      h('ol', sts.slice(past).map((s, i) => stop(s, past + i)), h('li.end', h('div', h('i.dot'), h('span.sn', h('span', { lang: 'ja' }, '終点'), h('small', after && !(S.user.demo && !S.content.stations.some(s => s.line === after)) ? `End of the line. Change here for the ${LINES[after].name}.` : 'End of the line.'))))), S.user.demo && line !== 'KANA' && demoEnd());
  };
  const picker = h('nav.lines', { 'aria-label': 'Lines' }, Object.keys(LINES).filter(l => S.content.stations.some(s => s.line === l)).map(id => h('button', { 'data-line': id, 'aria-pressed': String(id === line), onclick: e => { line = id; picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); drawMap(); const n = nextStop(id); if (n) { const s = mkSign(n); signEl.replaceWith(s); signEl = s; } const v = mkScene(id); sceneEl.replaceWith(v); sceneEl = v; saveSettings({ line: id }); } }, id === 'KANA' ? 'Kana' : LINES[id].name.replace(' Line', ''))));
  // One main thing to do: the next stop, or Today once there's something to review. Reviews sit right under the lesson when some are ready.
  const mkSign = s => sign(s, [h('button.btn.wide' + (S.cards.size ? '' : '.main'), { onclick: () => startLesson(s.id) }, stationState(s).n ? 'Continue lesson' : 'Start lesson'), due > 0 && h('button.btn.wide', { onclick: () => startReview() }, 'Review', h('span.due', `${due} ready`)), !S.cards.size && h('a.btn.quiet.wide', { href: '#/placement' }, 'I already know some Japanese')], [h('span', { lang: 'ja' }, 'つぎは'), ' Next stop']); let signEl = next ? mkSign(next) : h('div');
  drawMap(); add(page, h('h1.vh', 'Map'), h('div.left', sceneEl, S.cards.size > 0 && todayCard(), signEl, abroadAsk(), stationLink(), codeNotice(boot), courseNotice(), lessonNotes(), goalRing(), roomLink(), bookLink(), board, voiceNotice()), h('div.right', picker, map));
  add(page, h('div.homefoot', donateLine(), plateLine('#/settings/ai')));
}
const PATS = [['love', 'ごろごろ…', 'Purr, purr…'], ['yum', 'もぐもぐ…', 'Munch, munch…'], ['excited', 'わくわく！', 'How exciting!'], ['surprised', 'にゃっ！', 'Meow! You made me jump.'], ['sing', 'ランララン♪', 'La la la!'], ['proud', 'えっへん！', 'Smart hat, isn\'t it?'], ['cheer', 'がんばろう！', 'Let\'s do our best!']]; let pats = 0;
// A friend waits at every stop you've finished.
const friend = i => { const s = h('span.pal', { 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="-34 -50 68 78">${animal(FRIENDS[i % (FRIENDS.length - 1)], 0, 0)}</svg>`; return s; }; // fixed markup only
function station(id) {
  const st = S.content.stations.find(s => s.id === id); if (!st) return void (location.hash = '#/');
  const page = shell('', 'stopover'), x = stationState(st), at = S.content.stations.filter(s => s.line === st.line).indexOf(st); page.dataset.line = st.line;
  // Whoever lives at this stop is waiting on the platform.
  const scene = add(diorama(st.line, '.dio-stop'), h('i.dio-plat'), friendArt(friendAt(at), 64, true), h('p.palsays', x.done ? 'All done here!' : x.n ? `${x.n} of ${x.total} learned` : 'Welcome!', h('small', x.done ? 'Come back whenever you like.' : x.n ? 'Keep going, you\'re doing well.' : 'There\'s lots to do at this stop.')));
  react(scene, x.done ? 'happy' : 'wave', { after: 500 });
  const list = h('ul.items', st.items.map(i => S.items.get(i)).map(i => h('li', h('button', { onclick: () => sheet(face(i), teach(i)) }, h('span', { lang: 'ja' }, face(i)), h('span.muted', i.en || i.romaji), h('span', { class: 'mem ' + mem(i.id), 'aria-label': MEM[mem(i.id)] })))));
  const here = choicesAt(S.content, st, rank), more = moreAt(S.content, st, here);
  fill(page, h('a.backlink', { href: '#/' }, 'Map'), h('h1.vh', st.name), h('section.depot', scene, sign(st)), st.credit && h('p.muted.saidby', 'Recordings: ' + st.credit), h('div.stack.lessons', st.lessons.map((ids, n) => { const left = ids.filter(i => !card(i)).length; return h('button.btn.wide' + (left ? '' : '.learned') + (left && st.lessons.slice(0, n).every(l => l.every(i => card(i))) ? '.main' : ''), { onclick: () => startLesson(st.id, n) }, `Lesson ${n + 1}`, h('small', left ? `${left} new` : '✓ Practise')); })), stationRaces(st), h('section', { 'aria-label': 'Things to do at this stop' }, h('h2', 'Things to do here'), ['Read', 'Interact', 'Play'].map(t => h('div', h('h3', t), h('div.tiles', here.filter(c => c.type === t).map(c => h('a.tile', { href: c.href }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, c.jp), h('span', h('strong', c.name), h('span', c.about), (c.id.startsWith('j:') ? S.data.journeys[c.id.slice(2)] : S.data.scenes?.[c.id.slice(2)]) && h('small', 'Done before')))))))), more.length > 0 && h('section.again', h('h2', 'Meet these words again'), h('p.muted', 'This stop\'s words in other places. A different sentence each time is what makes them stick.'), h('div.tiles', more.map(c => h('a.tile', { href: c.href }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, c.jp), h('span', h('strong', c.name), h('span', c.about), h('span.uses', { lang: 'ja' }, c.words.join('・')), S.data.scenes?.[c.id.slice(2)] && h('small', 'Done before')))))), h('h2', 'Words and characters'), h('p.muted.memkey', h('span', h('i.mem.new'), 'Not studied'), h('span', h('i.mem.weak'), 'Needs review'), h('span', h('i.mem.ok'), 'Learned'), h('span', h('i.mem.strong'), 'Strong')), list,
    x.n < x.total && h('button.btn.quiet.wide', { 'data-lock': 'level', onclick: async () => { if (!confirm('Mark everything at this stop as known? We\'ll still quiz you on it over the next few weeks, just to be sure.')) return; try { await api('known', { items: st.items }); await loadAll(); station(id); } catch (e) { toast(e.message); } } }, 'I know all of this already'));
}
const MEM = { new: 'Not studied', weak: 'Needs review', ok: 'Learned', strong: 'Strong' };
const mem = id => { const c = card(id); return !c ? 'new' : c.rating === 1 || c.due <= now() ? 'weak' : c.s >= 21 ? 'strong' : 'ok'; };
function words() {
  const page = shell(null), out = h('ul.items'), note = h('p.muted', { role: 'status' }), none = h('div.nothing'), input = h('input.type', { type: 'search', 'aria-label': 'Search words, kanji and grammar', placeholder: 'English, romaji, kana or kanji', oninput: () => find() });
  const find = () => { const q = input.value.trim().toLowerCase(), k = normKana(q); const hits = S.content.items.filter(i => !q ? card(i.id) : (i.en || '').toLowerCase().includes(q) || face(i).includes(q) || (k && /^[ぁ-ゖー]+$/.test(k) && toHira(i.kana || '').startsWith(k))).sort((a, b) => q ? (face(b) === q) - (face(a) === q) || ((a.en || '').length - (b.en || '').length) : (card(b.id)?.last || 0) - (card(a.id)?.last || 0)); note.textContent = q ? `${hits.length || 'None'} found` : hits.length ? 'Recently studied' : 'Search for a word. The ones you\'ve studied will show up here too.'; fill(none, !hits.length && [mike(q ? 'think' : 'happy', 120), h('p', q ? 'Mike looked everywhere, but that one isn\'t in the course. Try another spelling, or search in English.' : 'Try "cat", "neko" or "ねこ".')]); fill(out, ...hits.slice(0, 60).map(i => h('li', h('button', { onclick: () => sheet(face(i), teach(i)) }, h('span', { lang: 'ja' }, face(i)), h('span.muted', i.en || i.romaji), h('span', { class: 'mem ' + mem(i.id), 'aria-label': MEM[mem(i.id)] }))))); };
  add(page, h('h1', 'Words'), input, note, none, out); find(); input.focus();
}
function settings() {
  const page = shell(null, 'column'), sel = (k, label, opts, help) => h('label.field', h('strong', label), h('select', { onchange: e => saveSettings({ [k]: typeof opts[0][0] === 'number' ? +e.target.value : e.target.value }) }, opts.map(([v, t]) => h('option', { value: v, selected: String(setting(k)) === String(v) }, t))), help && h('small', help)), tog = (k, label, help) => h('label.switch', h('input', { type: 'checkbox', checked: setting(k), onchange: e => saveSettings({ [k]: e.target.checked }) }), h('span', h('strong', label), h('small', help)));
  const voicePart = h('div.voicepart'), drawVoice = () => { const nv = engine().voices; fill(voicePart, nv.length ? [nv.length > 1 && sel('vox', 'Voice', nv.map(v => [v.id, v.name])), voiceTermsNote([...new Set(nv.flatMap(v => v.credit.split(', ')))].join(', '))] : S.user.inside ? h('p.muted', 'This copy of Kakueki doesn\'t have its voice.') : S.user.owner ? voiceBox(drawVoice) : h('p.muted', 'The voice isn\'t on this server yet. Its owner can add it.')); }, short = Object.entries(S.data.progress.levels).filter(([, L]) => ['vocab', 'kanji', 'grammar'].some(k => L[k].bundled < L[k].total));
  drawVoice(); if (!engine().voices.length) findVoices(1).then(v => v.voices.length && drawVoice());
  add(page, h('h1', 'Settings'), h('div.panel.form', { 'data-lock': 'study' }, h('h2', 'Reading help'), sel('furigana', 'Furigana', [['smart', 'Only on kanji I\'m still learning'], ['always', 'Always'], ['never', 'Never']]), sel('follow', 'Highlight words as they\'re read aloud', [['fade', 'Less and less as stories get harder'], ['always', 'Always'], ['never', 'Never']]), tog('kanjiKana', 'Show how to say kanji in tests', 'Harder questions never show it.'), tog('romaji', 'Show romaji on word cards', 'Handy at first. Turn it off once you\'re comfortable with kana.')),
    h('div.panel.form', { 'data-lock': 'speaking' }, h('h2', 'Speaking'), sel('speaking', 'Say things aloud in lessons', [['on', 'In every lesson'], ['never', 'Never']], 'Kakueki listens and tells you how clear it was. Your voice is graded on this device and isn\'t saved.' + (S.user.inside ? '' : ' If your server has speech recognition, it may listen too.') + ' You can always skip, and it never affects your reviews.'), hearingBox()),
    permissionsPanel(), h('div.panel.form', { 'data-lock': 'study' }, h('h2', 'Typing'), sel('typing', 'Type answers in Japanese', [['advanced', 'At every level, getting harder'], ['always', 'As often as possible'], ['never', 'Never, just let me choose']], 'You\'ll start by copying short words, and build up to whole sentences.'), h('div.field', keyboardPicker(() => {}, 'Keyboard on this device'), h('small', 'If your device doesn\'t have a Japanese keyboard, Kakueki has its own. You can type in romaji or kana and turn it into kanji.'))),
    h('div.panel.form', h('h2', 'Voice'), h('div.form', { 'data-lock': 'sound' }, h('label.switch', h('input', { type: 'checkbox', checked: !muted(), onchange: e => setMuted(!e.target.checked) }), h('span', h('strong', 'Sound'), h('small', 'Reads Japanese aloud on this device. You\'ll need it for listening questions.'))), h('label.switch', h('input', { type: 'checkbox', checked: effectsWanted(), onchange: e => { setEffects(e.target.checked); sfx('good'); } }), h('span', h('strong', 'Sound effects'), h('small', 'A little tune when you get something right, and train sounds between stops. Needs Sound to be on.'))), h('label.switch', h('input', { type: 'checkbox', checked: calm(), onchange: e => { setCalm(e.target.checked); sfx('good'); } }), h('span', h('strong', 'Calmer sounds'), h('small', 'Fewer effects, and nothing in the background.'))), voicePart), sel('rate', 'Speed', PACES.map(([v, t]) => [v, `${t} (${v}×)`]), 'You can also change it from the top of any lesson, story or manga.'), h('button.btn', { onclick: () => speak('次は、各駅。各駅です。') }, 'Try it')),
    expressSettings(), pathSettings(), h('div.panel.form', { 'data-lock': 'study' }, h('h2', 'Reviews'), sel('retention', 'How much do you want to remember?', [[0.85, '85%: fewer reviews'], [0.9, '90%: balanced'], [0.95, '95%: many more reviews']], 'This takes effect the next time each word comes up.')), h('div.panel.form', h('h2', 'Look'), sel('theme', 'Theme', [['auto', 'Match my device'], ['light', 'Light'], ['dark', 'Dark']]), WIDE.matches && h('label.switch', h('input', { type: 'checkbox', checked: sceneryMoves(), onchange: e => moveScenery(e.target.checked) }), h('span', h('strong', 'Moving scenery'), h('small', 'The views on each side drift slowly. They always rest during lessons.')))),
    motionPanel(), short.length > 0 && h('div.panel.form', h('h2', 'Course content'), h('p.muted', 'What\'s in Kakueki so far. Your progress is measured against everything the level covers, not just this.'), h('ul.words', short.map(([l, L]) => h('li', h('strong', l), h('span', `${L.vocab.bundled} words, ${L.kanji.bundled} kanji, ${L.grammar.bundled} grammar points`))))),
    courseSettings(), !S.user.demo && parentsPanel(), connectPanel(), h('div.panel.form', h('h2', 'Help'), h('a.btn', { href: '#/tour' }, 'Show me the tutorial'), h('a.btn', { href: '#/help' }, 'Find an answer')), reportsPanel(), S.user.owner && h('div.panel.form', h('h2', S.user.desktop ? 'This app' : 'Server'), h('a.btn', { href: '#/server' }, S.user.desktop ? 'Manage Kakueki' : 'Manage this server'), h('small', 'Lessons, updates, accounts and backups.')), !S.user.demo && loadPanel(), S.user.demo ? demoPanel() : S.user.inside ? insidePanel() : h('div.panel.form', h('h2', 'Account'), h('p.muted', `Signed in as ${S.user.name}`), accountButtons(boot), h('a.btn', { href: '/api/export', download: '' }, 'Export my data'), h('button.btn', { 'data-lock': 'account', onclick: async () => { await flush(); try { await api('logout', {}); localStorage.removeItem('kk-state'); } catch (e) { return toast(e.message); } setReminders({ on: false }); S.user = null; S.data = null; line = null; boot(); } }, 'Sign out')), !S.user.demo && erasePanel(boot), h('div.panel.form', h('h2', 'Credits'), h('a.btn', { href: '#/credits' }, 'Who made the sounds'), h('a.btn', { href: '#/credits/voices' }, 'Who made the voices')), donatePanel() || costNote(), plate());
}
function route() {
  if (!S.user) return; hush(); document.body.classList.remove('playing'); const [, a = '', b, c] = location.hash.split('/'); delete $app().dataset.line;
  if (fullOnly(a, b)) fullPage(shell(null, 'column'), a); else if (a === '') home(); else if (a === 'room') roomPage(shell(null), b, c); else if (a === 'games') gamesPage(shell('games')); else if (a === 'library') b === 'stamps' ? go('#/stamps') : libraryPage(shell('library'), b || 'stories', c); else if (a === 'stamps') notebook(shell('library'), b, c); else if (a === 'read') reader(b); else if (a === 'tests') testsPage(shell('tests'));
  else if (a === 'test' && ['hiragana', 'katakana', 'kanji'].includes(b)) scriptSetup(shell('tests'), b); else if (a === 'help') helpPage(shell(null, 'column')); else if (a === 'exam') examSetup(shell('tests'), b); else if (a === 'graded' && ['N5', 'N4', 'N3', 'N2', 'N1', 'ALL'].includes(b)) { if (c === 'go') takeGraded(b); else if (c) gradedResult(shell('tests'), b, c); else gradedPage(shell('tests'), b); } else if (a === 'manga') withHeads(b, '#/library/manga', readManga); else if (a === 'anime') withHeads(b, '#/library/anime', watchAnime); else if (a === 'talk') playTalk(b); else if (a === 'radio') playRadio(b); else if (a === 'news') playNews(b); else if (a === 'brief') playBrief(b); else if (a === 'play') playQuest(b, c); else if (a === 'manners') b && !['rules', 'help'].includes(b) ? playManners('m-' + b) : mannersPage(shell('library'), b); else if (a === 'psa') b === 'story' ? playStory(c) : psaPage(shell('library'), b); else if (a === 'food') foodPage(shell, b, c); else if (a === 'gestures') b && b !== 'guide' ? playGestures('g-' + b) : gesturesPage(shell('library'), b); else if (a === 'heart') b === 'talk' ? talkPage(shell('library')) : b ? playHeart('h-' + b) : heartPage(shell('library')); else if (a === 'karaoke' || a === 'drugstore') b && b !== 'guide' ? playOuting((a === 'karaoke' ? 'k-' : 'y-') + b) : outingPage(shell('library'), a, b); else if (a === 'vending') b && b !== 'facts' ? playVending('v-' + b) : vendingPage(shell('library'), b); else if (a === 'write') writePage(shell('games')); else if (a === 'progress') glance(shell('progress', 'glance')); else if (a === 'station') station(b); else if (a === 'express') expressPage(shell('', 'column'), b, c); else if (a === 'station-life') stationPage(shell(null)); else if (a === 'placement') placement(); else if (a === 'at' && S.content.stations.some(s => s.id === b)) playStopGame(S.content.stations.find(s => s.id === b), c); else if (a === 'abroad') abroadPage(shell(null), b, c); else if (a === 'words') words(); else if (a === 'settings') settings(); else if (a === 'connect') connectPage(b, c); else if (a === 'credits') (b === 'voices' ? voiceCredits : soundCredits)(shell(null, 'column')); else if (a === 'parents') parentsPage(shell(null, 'column'), b); else if (a === 'reports') reportsPage(shell(null, 'column')); else if (a === 'welcome') welcome(); else if (a === 'permissions') permissionsPage(); else if (a === 'tour') tour(shell(null)); else if (a === 'server') serverPage(shell(null), b, c); else if (a === 'card') { shell(null); cardPage(); } else location.hash = '#/';
  scrollTo(0, 0); document.querySelector('.page')?.focus({ preventScroll: true });
  // The AI plate on the map leads straight to the full notice. Parts of Settings load late and push it down, so it's kept in view until the page settles or the reader moves.
  if (a === 'settings' && b === 'ai') {
    const el = document.querySelector('.plate'), stay = () => el.scrollIntoView({ block: 'start' }), ro = new ResizeObserver(stay), stop = () => ro.disconnect();
    el.tabIndex = -1; el.focus({ preventScroll: true }); stay(); ro.observe(el.parentNode); setTimeout(stop, 2000); for (const t of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange']) addEventListener(t, stop, { once: true, passive: true });
  } setTimeout(nameTab); motionNote();
}
// The tab title says where you are, which screen readers announce on every move.
const nameTab = () => { const el = document.querySelector('#app h1, #app .gname')?.cloneNode(true); el?.querySelectorAll('rt').forEach(r => r.remove()); const t = el?.textContent.trim(); document.title = t && location.hash.length > 2 ? `${t} · Kakueki` : 'Kakueki'; };
const needsTalk = () => /^#\/heart\/talk\b/.test(location.hash); // the one page that opens for anybody
async function boot() {
  try { let st; try { st = await api('status'); } catch (e) { if (e.status) throw e; }
    if (st && !st.user) { tidyUp(); pauseReminders(); return needsTalk() ? talkAlone() : auth(st, boot); } await loadAll(); findVoices(); await flush(); flushExpress(); sendWatched(); startSync(); await Promise.all([startPermissions(), startAway()]); if (location.hash.length < 3) { const to = !S.settings.tour && !S.cards.size ? '#/welcome' : toOffer().length ? '#/permissions' : null; if (to) history.replaceState(null, '', to); } route(); }
  catch (e) { if (needsTalk()) return talkAlone(); fill($app(), h('main.auth', mike('sleepy', 150), h('h1', e.data?.inside ? 'Kakueki couldn\'t start' : 'No connection'), h('p', e.status ? e.message : 'Kakueki can\'t reach its server. Is it running?'), h('button.btn.main', { onclick: boot }, 'Try again'))); }
}
addEventListener('hashchange', () => { document.querySelector('#sheet-root dialog')?.close(); route(); }); addEventListener('kk-line', () => (line = null)); addEventListener('kk-fresh', route); // another device's progress has arrived
// Progress was reset somewhere else, so this page is showing what no longer exists.
let again = null; addEventListener('kk-reset', () => (again ??= loadAll().then(() => { line = null; go('#/'); toast('Your progress was reset or put back to an earlier point, so this device now matches it.'); }, () => {}).finally(() => { again = null; })));
addEventListener('click', e => { const a = e.target.closest?.('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash && !e.defaultPrevented) { e.preventDefault(); dispatchEvent(new HashChangeEvent('hashchange')); } });
boot();
