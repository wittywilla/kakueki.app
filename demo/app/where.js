// Where someone is in Kakueki, for reports. Every screen is described by its address and its heading, so a new one works without doing anything.
// A screen with questions or steps adds the exact spot with one line each time it changes:
//   here({ id: question.id, type: 'listening', step: 3, of: 12 });
// Keys: see SPOT. Never pass anything a person typed, except an answer to the question on screen, as `given`. `want` is the right answer, and only once they've answered.
// { open: true } means the question hasn't been answered yet, so the form doesn't show `item`, which could give the answer away.
// { runs: true } means that this screen's clock can't be stopped, as in a timed test the server keeps time for.
export const SPOT = ['area', 'id', 'item', 'title', 'level', 'type', 'step', 'of', 'scene', 'given', 'want', 'score', 'seed'];
let spot = {}, at = null;
const now = () => globalThis.location?.hash || '#/';
export function here(more) { if (at !== now()) { spot = {}; at = now(); } spot = more === null ? {} : { ...spot, ...more }; }
export const spotNow = () => (at === now() ? { ...spot } : {});

// [area, what it's called, whether its words on screen may be included]. Pages that show names, addresses or progress are left out, whatever a screen asks for.
const PAGES = {
  '': ['map', 'Map', false], games: ['games', 'Games', true], library: ['library', 'Read', true], tests: ['tests', 'Tests', true], progress: ['progress', 'Progress', false], read: ['story', 'Story', true], test: ['script-test', 'Kana and kanji test', true], exam: ['test', 'Test', true],
  graded: ['test', 'Graded test', false], manga: ['manga', 'Manga', true], anime: ['anime', 'Anime', true], talk: ['talk', 'Conversation', true], radio: ['radio', 'Radio', true], news: ['news', 'News', true], brief: ['news', 'News in brief', true], play: ['quest', 'Side quest', true], write: ['writing', 'Writing', true], station: ['stop', 'Stop', true], express: ['express', 'Express', false],
  placement: ['placement', 'Placement quiz', true], at: ['stop-game', 'Game at a stop', true], words: ['words', 'Words', false], settings: ['settings', 'Settings', false], connect: ['server', 'Connecting to a server', false], parents: ['parents', 'Parental controls', false], welcome: ['welcome', 'Welcome', false], tour: ['tour', 'Tutorial', true], server: ['owner', 'Server pages', false], card: ['card', 'IC card', false], reports: ['reports', 'Your reports', false],
};
// The words that can be seen right now, as a person sees them, without readings, buttons for moving around, or anything they typed.
const LEAVE = 'input,textarea,select,rt,rp,script,style,svg,[hidden],[aria-hidden=true],.vh,[data-private],.phead,.top,.tabs,.kk-report';
function words(root, most = 600) {
  const out = []; let n = 0; const walk = el => {
    for (const c of el.childNodes) { if (n > most) return; if (c.nodeType === 3) { const t = c.data.replace(/\s+/g, ' '); if (t.trim()) { out.push(t); n += t.length; } } else if (c.nodeType === 1 && !c.matches(LEAVE)) { const r = c.getBoundingClientRect?.(); if (r && r.height > 0 && (r.bottom < 0 || r.top > innerHeight)) continue; const block = !/^(SPAN|B|STRONG|I|EM|SMALL|RUBY|WBR|A)$/.test(c.tagName); if (block) out.push('\n'); walk(c); if (block) out.push('\n'); } }
  }; walk(root); return out.join('').replace(/[ \t]*\n\s*/g, '\n').trim().slice(0, most);
}
const plain = (el, most = 80) => (el ? words(el, most).replace(/\n/g, ' ') : '');

// A comic's panel is the one in the middle of the screen.
const inView = () => { for (const k of document.querySelectorAll('.koma[aria-label]')) { const r = k.getBoundingClientRect(); if (r.bottom > innerHeight / 2) return k.getAttribute('aria-label'); } return undefined; };

// Everything about the place, without changing anything on the page. `sheet` is an open card, such as one word's, that the report is about.
export function whereAmI({ sheet = null } = {}) {
  if (/\/server\.html$/.test(globalThis.location?.pathname || '')) return { area: 'owner', title: plain(document.querySelector('.room h1')), page: '#/' + now().slice(2).split('/')[0].replace(/[^\w-]/g, '') };
  const doc = globalThis.document, [, a = '', b = '', c = ''] = now().split('?')[0].split('/'), s = spotNow(), app = doc?.getElementById('app'), known = Object.hasOwn(PAGES, a) ? PAGES[a] : [a.replace(/[^\w-]/g, '').slice(0, 30) || 'page', '', true], player = app?.querySelector('.phead');
  // A lesson or a game has no address of its own. It opens over the page it was started from.
  const playing = !!player && doc.body.classList.contains('playing'), over = playing && ['', 'station', 'games', 'tests', 'graded'].includes(a), head = plain(app?.querySelector('.phead .gname')) || plain(app?.querySelector('.page h1, main h1:not(.vh)')) || known[1];
  const area = s.area || (over ? (a === 'games' ? 'game' : ['tests', 'graded'].includes(a) ? 'test' : 'lesson') : known[0]), line = app?.querySelector('[data-line]')?.dataset.line || app?.dataset.line || '', may = (over || known[2]) && !['express', 'owner', 'parents', 'server', 'card', 'settings'].includes(known[0]) || area === 'express' && playing;
  const look = sheet || (playing ? app.querySelector('.stage') || app.querySelector('main') || app : app?.querySelector('main')), id = [b, c].filter(x => /^[\w:.\-ぁ-ヿ一-龠]{1,80}$/.test(x)).join('/');
  let from = ''; try { from = decodeURIComponent(id); } catch {}
  return Object.fromEntries(Object.entries({ area, title: s.title || (over && a !== 'games' ? '' : head), level: s.level || ((over || a === 'station') && /^(N[1-5]|KANA|EK|TK)$/.test(line) ? line : ''), id: s.id || (known[2] || a === 'station' ? from : ''), stop: a === 'station' && over ? from : s.stop || '', item: s.item, type: s.type, step: s.step, of: s.of, scene: s.scene || inView(), seed: s.seed, given: s.given, want: s.want, score: s.score, page: '#/' + (a && known[2] ? [a, from].filter(Boolean).join('/') : a), card: sheet?.getAttribute('aria-label') || '', screen: look && (may || sheet?.dataset.kkWord) ? words(look) : '' }).filter(([, v]) => v !== undefined && v !== null && v !== ''));
}
export const clockRuns = () => !!spotNow().runs, unanswered = () => !!spotNow().open;
