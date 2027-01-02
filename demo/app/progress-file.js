// Saving what you've learned as a file, and adding it somewhere else: from the website's demo to a server or an app, or to the demo in another browser.
// Every check is made where the progress is kept (server/progress-file.js). This is only the part people see.
import { h, fill, S, api, flush, go, loadAll, sheet, toast, dayId, uid } from './core.js';
import { sync } from './write.js';

// The phone apps ask where to keep the file. In a plain browser it's an ordinary download.
export function saveFile(name, text) {
  const ios = globalThis.webkit?.messageHandlers?.kakuekiFiles; if (globalThis.KakuekiFiles?.save) return void globalThis.KakuekiFiles.save(name, text); if (ios) return void ios.postMessage({ name, text });
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
const settled = async () => { await flush(); await sync(); }; // answers still on their way go in first
const n = (x, one, many) => `${x.toLocaleString('en')} ${x === 1 ? one : many}`, both = l => (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]);
const day = t => new Date(t).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' }), words = x => n(x, 'word or character', 'words and characters');
const where = () => (S.user.demo ? 'The file is read in this browser. Nothing is uploaded.' : S.user.inside || S.user.desktop ? 'The file is read on this device. Nothing is uploaded.' : 'The file is only sent to this server.');

export async function saveProgress() { try { await settled(); saveFile(`kakueki-progress-${dayId()}.json`, JSON.stringify(await api('export'))); toast('Your progress is in a file called kakueki-progress. Keep it somewhere safe.'); } catch (e) { toast(e.message); } }

// What a file would add, in a few lines. Only numbers and dates from it are ever shown.
function story(it) {
  const { new: fresh, better, same, left, stops } = it, more = stops.after - stops.before, things = fresh.stories + better.stories, here = same.words + same.writing + same.stories, other = left.words + left.writing + left.stories;
  const behind = both(['points', 'study days', left.tests && 'test results', left.shop && 'things from the shop'].filter(Boolean));
  return [
    it.changes ? [h('h3', 'What it adds'), h('ul.pf-list', fresh.words > 0 && h('li', h('strong', words(fresh.words)), ' you haven\'t learned here'), better.words > 0 && h('li', h('strong', words(better.words)), ' with a better review schedule'), fresh.writing + better.writing > 0 && h('li', h('strong', n(fresh.writing + better.writing, 'character', 'characters')), ' you\'ve practiced writing'), things > 0 && h('li', h('strong', n(things, 'story or activity', 'stories and activities')), ' you\'ve finished'), more > 0 && h('li', h('strong', n(more, 'stop', 'stops')), ' finished on the map')), h('p', here > 0 && `${n(here, 'thing', 'things')} in the file ${here === 1 ? 'is' : 'are'} already here and won't change. `, 'Nothing you have here is replaced.')]
      : h('p', h('strong', here ? 'Everything in this file is already here.' : other ? `This file has nothing for the lessons ${S.user.demo ? 'in the demo' : 'here'}.` : 'There\'s no progress in this file yet.'), ' Nothing will change.'),
    (it.changes || other > 0) && [h('h3', 'What stays in the file'), h('ul.pf-list', other > 0 && h('li', S.user.demo ? `${n(other, 'thing', 'things')} from lessons the demo doesn't have. The full app has them all, and your file still does too.` : `${n(other, 'thing', 'things')} from lessons that aren't here.`), it.changes && h('li', `Your ${behind}. Anyone can edit a file, so you earn those where you study.${things > 0 ? ' Finish a story again here to get its points.' : ''}`))],
  ];
}
// text: what was in the file. then: what to do once it's added.
export async function openProgress(text, then) {
  let it; try { await settled(); it = await api('load', { file: text, check: true }); } catch (e) { return void toast(e.message); }
  const err = h('p.err', { role: 'alert' }), id = uid() + uid(), yes = it.changes && h('button.btn.main.wide', { type: 'button', onclick: async () => {
    yes.disabled = true; yes.textContent = 'Just a moment…'; err.textContent = '';
    try { await settled(); await api('load', { id, file: text }); } catch (e) { err.textContent = e.message || 'That didn\'t work. Try again.'; yes.disabled = false; yes.textContent = 'Add to my progress'; return; }
    close(); await then?.(); await refresh(); toast('Your progress is here. You can undo this in Settings.');
  } }, 'Add to my progress');
  const close = sheet('Load progress', h('h2', 'Load progress'), h('p', `This file is from ${it.from === 'demo' ? 'the demo on kakueki.app' : 'Kakueki'}${it.exported ? `, saved on ${day(it.exported)}` : ''}.`), story(it), h('p.muted', where()), err, yes);
}
async function refresh(to = '#/') { try { await loadAll(); } catch { return location.reload(); } dispatchEvent(new Event('kk-line')); go(to); }

// A button that asks for a file. Any file can be picked, because some phones hide .json files otherwise.
function picker(label, cls, then) {
  const most = S.user.demo ? 5e6 : 32e6, input = h('input', { type: 'file', hidden: true, 'aria-hidden': 'true', tabindex: -1, onchange: async () => {
    const [f] = input.files; if (!f) return; if (f.size > most) { input.value = ''; return toast(`This file is too big. Progress files can be up to ${most / 1e6} MB here. Nothing has changed.`); }
    let text; try { text = await f.text(); } catch { return toast('That file couldn\'t be opened. Try another copy of it.'); } finally { input.value = ''; } openProgress(text, then);
  } });
  return [h('button.btn' + cls, { type: 'button', 'data-lock-hint': 'restore', onclick: () => input.click() }, label), input];
}
// The last file that was added, and a way back.
function lastOne() {
  const box = h('div.form'), draw = ({ last }) => {
    if (!last) return fill(box); const t = last.new.words + last.better.words, s = last.new.stories + last.better.stories + last.new.writing + last.better.writing;
    fill(box, h('p.pf-last', h('strong', `Added on ${day(last.ts)}`), h('br'), both([t > 0 && words(t), s > 0 && n(s, 'other thing', 'other things')].filter(Boolean)) || ''), h('button.btn.quiet', { type: 'button', onclick: async e => {
      if (!confirm('Take out what this file added? Anything you\'ve studied since then stays.')) return; const b = e.currentTarget; b.disabled = true;
      try { await settled(); await api('load/undo', { id: last.id }); await refresh('#/settings'); toast('Undone. Your progress is as it was before, plus anything you\'ve studied since.'); } catch (x) { b.disabled = false; toast(x.message); }
    } }, 'Undo'));
  };
  api('load').then(draw).catch(() => {}); return box; // an older server has no such thing
}
// ---- Settings ----
export const loadPanel = () => h('div.panel.form', h('h2', 'Progress from a file'), h('p', 'Did you start in the demo on kakueki.app? Open Settings there, choose ', h('strong', 'Save my progress'), ', then load the file here. A file from another Kakueki works too.'), picker('Load progress', ''), h('small', 'It\'s added to what you have, and nothing is replaced. You\'ll see what\'s in it first.'), lastOne());
export const demoPanel = () => h('div.panel.form', h('h2', 'Your progress'), h('p', h('strong', 'It\'s kept in this browser only.'), ' Save it as a file to carry on in the full app (version 0.2.0 or later), or in another browser. Nothing is uploaded.'),
  h('button.btn', { type: 'button', onclick: saveProgress }, 'Save my progress'), h('small', 'The file has what you\'ve learned, and nothing about you or your device.'), picker('Load progress', ''), h('small', 'Adds the lessons the demo has, up to 5 MB. You\'ll see what\'s in the file first.'), lastOne(), h('a.btn.quiet', { href: S.user.demo }, 'Get the full app'));
// ---- setup ----
// done: what setup does when someone leaves it. It's only called once a file has been added.
export const demoButton = done => picker('I\'ve used the demo', '.quiet.wide', done);
// ---- the demo ----
// At the end of each line, and on the map once a whole line is finished.
export const demoEnd = () => h('div.pf-end', h('p', h('strong', 'The demo ends here, but the line goes on.'), ' The full app is free and has every level. Save your progress now, and load it in version 0.2.0 or later.'), h('div.pf-acts', h('button.btn', { type: 'button', onclick: saveProgress }, 'Save my progress'), h('a.btn.quiet', { href: S.user.demo }, 'Get the full app')));
