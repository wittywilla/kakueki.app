// Inside the preview: the app's own lesson, conversation and story screens, showing a lesson that may not be saved yet.
import './maker-quiet.js';
import { S, $app, fill, h, findVoices, hush, jp, sayBtn } from './core.js';
import { play, summary } from './learn.js';
import { plan } from './lesson.js';
import { pickForm } from './drills.js';
import { playTalk } from './talks.js';
import { reader } from './read.js';
import { plain } from './text.js';
import { mike } from './mascot.js';

let leave = () => {}, base = null; const say = (title, ...kids) => fill($app(), h('main.page.finish', mike('think', 104), h('h1', { tabindex: -1 }, title), kids));
function load({ content, data, settings, cards, made }) {
  const ids = new Set(made.items.map(i => i.id)), own = new Set([...made.talks, ...made.journeys].map(x => x.id)), sp = content.spoken || { talks: [], people: {}, words: {}, radio: [], news: [], briefs: [] };
  const c = { ...content, items: [...content.items.filter(i => !ids.has(i.id)), ...made.items], stations: made.stop ? [...content.stations.filter(s => s.id !== made.stop.id), made.stop] : content.stations, journeys: [...made.journeys, ...content.journeys.filter(j => !own.has(j.id))], spoken: { ...sp, talks: [...made.talks, ...sp.talks.filter(t => !own.has(t.id))] } };
  S.content = c; S.items = new Map(c.items.map(i => [i.id, i])); S.byWord = new Map(); for (const i of c.items) if (i.kind === 'vocab') for (const w of [i.word, i.kana]) if (!S.byWord.has(w) || ids.has(i.id)) S.byWord.set(w, i);
  S.data = window.kkState = JSON.parse(data); S.user = { ...S.data.user, name: 'preview' }; S.settings = { ...settings }; S.cards = new Map(cards); for (const k of S.cards.keys()) if (ids.has(k.split('\n')[0])) S.cards.delete(k); // everything in this lesson is new to whoever tries it
}
const SHOW = {
  item(w) { const i = S.items.get(w.id); if (!i) return SHOW.none(); play({ title: 'the preview', rate: false, retry: false, back: '#/done', source: 'preview', steps: [{ teach: i }, ...(w.quick ? [] : ['check', 'recall'].map(s => ({ item: i, make: ctx => pickForm(i, s, ctx) })))], onDone: () => say('That\'s all of it', h('p', 'Learners meet it once more at the end of the lesson.'), h('button.btn.main.wide', { onclick: () => SHOW.item(w) }, 'See it again')) }); },
  lesson(w) { const items = w.ids.map(i => S.items.get(i)).filter(Boolean); if (!items.length) return SHOW.none(); const p = plan(items); play({ title: w.title, steps: p.steps, ctx: p.ctx, line: w.line, rate: false, source: 'lesson', back: '#/done', onDone: list => { const n = w.more || 0; summary({ title: n ? 'Lesson complete' : `You've finished ${w.title}`, mood: 'proud', jpTitle: '到着', list: list.filter(r => r.skill === 'recognise'), view: w.line, back: '#/done', more: [h('p.muted', 'This was only a try, so nothing was saved.'), n > 0 && h('button.btn.main.wide', { onclick: () => leave('next') }, 'Try the next one')] }); } }); },
  talk(w) { playTalk(w.id); }, story(w) { reader(w.id); },
  line(w) { fill($app(), h('main.page', w.title && h('p.kicker', w.title), (w.lines || []).map(l => h('div.example', l.who && h('strong', l.who), h('p', jp(l.jp.replace(/[{}]/g, ''))), h('p.muted', l.en), sayBtn(plain(l.jp), 'Play this line'))))); },
  none() { say('Nothing to show yet', h('p', 'Fill in a little more, and it appears here as learners will see it.')); },
};
// The parent calls this with what to show. "live" is for trying a lesson properly: with sound, and with the keyboard.
window.kkShow = async o => {
  hush(); leave = o.leave || (() => {}); window.kkLive = false; dispatchEvent(new Event('hashchange')); document.body.className = ''; document.getElementById('sheet-root').replaceChildren(); await null; load(o); base = o; document.documentElement.dataset.theme = o.theme;
  localStorage.setItem('kk-mute', o.live ? (o.muted ? '1' : '0') : '1'); window.kkLive = !!o.live; try { await (findVoices.done ||= findVoices(1)); } catch {} if (base !== o) return;
  try { SHOW[o.what.view](o.what); } catch (e) { console.warn(e); SHOW.none(); }
};
const out = e => { const a = e.target.closest?.('a[href]'); if (!a) return; e.preventDefault(); e.stopPropagation(); hush(); leave('done'); }; document.addEventListener('click', out, true);
addEventListener('hashchange', () => { if (location.hash && location.hash !== '#' && base) { hush(); try { history.replaceState(null, '', location.pathname + location.search); } catch {} leave('done'); } });
window.kkReady?.();
