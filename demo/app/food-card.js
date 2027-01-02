// My food card: a card in Japanese to show in a restaurant. It can say a lot about someone's health or faith, so:
//   it's kept on this device only, under one name, and nothing here talks to the server
//   everything on the page that depends on what was picked sits inside [data-private], which problem reports leave out
//   no choice is ever put in an address, the activity log or a sound
import { h, fill, S, toast } from './core.js';
import { parseTokens } from './text.js';
import { BESIDE, GROUPS, LINES, STARTS, WHO, cardLines, englishFor, tidyCard } from './food-lines.js';

const KEY = () => 'kk-food-card-' + (S.user?.name || '').toLowerCase();
const load = () => { try { return tidyCard(JSON.parse(localStorage.getItem(KEY()))); } catch { return tidyCard(null); } };
const save = c => { try { if (c.picks.length) localStorage.setItem(KEY(), JSON.stringify(c)); else localStorage.removeItem(KEY()); return true; } catch { return false; } };
export const hasCard = () => load().picks.length > 0;
export const deleteCard = () => { try { localStorage.removeItem(KEY()); } catch {} };

// Every reading always shows here, whatever the person has learned: someone else may be reading it out, and they have to be right.
const ruby = src => h('span', { lang: 'ja' }, parseTokens(src).reduce((all, t) => { if (t.punct && !/^[「（]/.test(t.surface) && all.length) all.at(-1).push(t); else all.push([t]); return all; }, []).map(ts => h('span.fdw', ts.flatMap(t => t.segs).map(s => (s.r ? h('ruby', s.t, h('rt', s.r)) : s.t))))); // a 。 never starts a line
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rubyText = src => parseTokens(src).map(t => t.segs.map(s => (s.r ? `<ruby>${esc(s.t)}<rt>${esc(s.r)}</rt></ruby>` : esc(s.t))).join('')).join('');
const UNCHECKED = { en: 'No native speaker has checked this card.', ja: 'この カードの 日本語[にほんご]は 、 まだ ネイティブの 人[ひと]が 確認[かくにん]して いません 。' };
/** The card as one page of its own, for keeping or printing. It opens anywhere and loads nothing. */
export function cardFile(card) {
  const c = tidyCard(card), w = WHO[c.who], rows = [[w[2], w[3]], ...cardLines(c.picks, c.who).map(l => [l.line[0], englishFor(l.line[1], c.who)])];
  return `<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>食事カード</title><style>body{margin:0;padding:20px;background:#fff;color:#111;font:600 1.7rem/2 "Hiragino Sans","Noto Sans JP","Yu Gothic UI",sans-serif}main{max-width:900px;margin:auto}h1{font-size:1.9rem;line-height:1.9;margin:0;border-bottom:4px solid #111}p{margin:0;padding:10px 0;border-bottom:1px solid #999;break-inside:avoid}rt{font-size:.5em;font-weight:500}small{display:block;font-size:1rem;line-height:1.4;font-weight:400;color:#333}footer{font-size:.95rem;line-height:1.5;font-weight:400;padding-top:10px}</style><main>${rows.map(([ja, en], i) => `<${i ? 'p' : 'h1'}>${rubyText(ja)}${c.en ? `<small lang="en">${esc(en)}</small>` : ''}</${i ? 'p' : 'h1'}>`).join('')}<footer>ありがとうございます。${c.en ? `<small lang="en">Thank you. ${UNCHECKED.en}</small>` : ''}</footer></main></html>`;
}
// The phone apps ask where to keep a file. In a browser it's an ordinary download. Printing does nothing inside those apps, so there the saved page is what you print.
const app = () => globalThis.KakuekiFiles?.save ? 'android' : globalThis.webkit?.messageHandlers?.kakuekiFiles ? 'ios' : '';
function keepFile(card) {
  const name = 'food-card.html', text = cardFile(card); // the name gives nothing away either
  if (app() === 'android') return void globalThis.KakuekiFiles.save(name, text); if (app()) return void globalThis.webkit.messageHandlers.kakuekiFiles.postMessage({ name, text });
  const url = URL.createObjectURL(new Blob([text], { type: 'text/html' })), a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}

const SAY = {
  title: ['My food card', '食事[しょくじ]カード'], lead: ['Pick what applies, then show the card in a restaurant. It works with no internet.', '当[あ]てはまる ものを 選[えら]んで 、 お店[みせ]で 見[み]せて ください 。 インターネットが なくても 使[つか]えます 。'],
  only: ['Only you can see this', '見[み]られるのは あなただけ'],
  private: ['Your card stays on this device. Kakueki never sends it, syncs it or adds it to a problem report. Anyone who uses Kakueki here under your name can open it, and a backup of your whole device may include it.', 'カードは この 端末[たんまつ]の 中[なか]だけに あります 。 Kakuekiが 送[おく]ったり 、 同期[どうき]したり 、 問題[もんだい]の 報告[ほうこく]に 入[い]れたり する ことは ありません 。 ただし 、 この 端末[たんまつ]で あなたの 名前[なまえ]の Kakuekiを 開[ひら]いた 人[ひと]は 見[み]る ことが できます 。 端末[たんまつ] 全体[ぜんたい]の バックアップには 入[はい]る ことが あります 。'],
  careful: ['Please read this if your allergy is serious', 'アレルギーが 重[おも]い 人[ひと]は 、 読[よ]んで ください'],
  check: ['No native speaker has checked this card. If you have a severe allergy, have a professional translation as well, and carry your medicine. A card can\'t make a meal safe. Kitchens share equipment, and staff may not know everything that\'s in a dish.', 'この カードの 日本語[にほんご]は 、 まだ ネイティブの 人[ひと]が 確認[かくにん]して いません 。 重[おも]い アレルギーが ある 人[ひと]は 、 専門家[せんもんか]の 翻訳[ほんやく]も 用意[ようい]して 、 薬[くすり]を 持[も]ち歩[ある]いて ください 。 カードが あっても 、 安全[あんぜん]とは 言[い]えません 。 台所[だいどころ]の 道具[どうぐ]は 共用[きょうよう]の ことが あり 、 お店[みせ]の 人[ひと]も 全部[ぜんぶ]は 知[し]らない ことが あります 。'],
  who: ['Who is it for?', 'だれの カードですか 。'], start: ['A quick start', 'まとめて 選[えら]ぶ'], startNote: ['This only ticks some boxes. People keep to these in different ways, so change whatever doesn\'t fit.', 'いくつかの 項目[こうもく]に 印[しるし]が つくだけです 。 守[まも]り方[かた]は 人[ひと]によって 違[ちが]うので 、 自分[じぶん]に 合[あ]わせて 変[か]えて ください 。'],
  beside: ['Worth saying with an allergy', 'アレルギーと いっしょに 伝[つた]えたい こと'], besideNote: ['None of these are ticked for you. Add the ones that are true.', '自動[じどう]では 入[はい]りません 。 当[あ]てはまる ものだけ 選[えら]んで ください 。'], more: ['More ↓', 'つづき ↓'],
  card: ['Your card', 'あなたの カード'], none: ['Nothing picked yet. Your card will appear here.', 'まだ 何[なに]も 選[えら]んで いません 。 選[えら]ぶと 、 ここに カードが 出[で]ます 。'], left: ['Some of your choices aren\'t on the card, because another choice already covers them or contradicts them.', '選[えら]んだ ものの うち 、 ほかの 文[ぶん]と 重[かさ]なる ものや 、 合[あ]わない ものは 、 カードに 出[で]て いません 。'],
  show: ['Show it full screen', '大[おお]きく 見[み]せる'], print: ['Print', '印刷[いんさつ]する'], save: ['Save as a page', 'ファイルに 保存[ほぞん]する'], saveNote: ['The saved page opens without Kakueki, and you can print it. Anyone with the file can read it.', '保存[ほぞん]した ページは 、 Kakuekiが なくても 開[ひら]けて 、 印刷[いんさつ]も できます 。 ファイルを 持[も]って いる 人[ひと]は 、 だれでも 読[よ]めます 。'],
  del: ['Delete my card', 'カードを 消[け]す'], sure: ['Delete it for good?', '本当[ほんとう]に 消[け]しますか 。'], yes: ['Yes, delete it', 'はい 、 消[け]します'], no: ['Keep it', '消[け]さない'], gone: ['Your card is deleted.', 'カードを 消[け]しました。'],
  en: ['English under each line', '英語[えいご]も 出[だ]す'], close: ['Close', '閉[と]じる'], failed: ['This browser isn\'t letting Kakueki save, so the card will be gone when you leave.', 'この ブラウザーでは 保存[ほぞん]できないので 、 ページを 閉[と]じると カードは 消[き]えます 。'], any: ['Anything that applies', '当[あ]てはまる もの'],
};

export function cardPage(page, { ja, back }) {
  let card = load(), kept = true, last = null; const t = k => (ja ? ruby(SAY[k][1]) : SAY[k][0]), two = (pair, sub) => h('span', h('b', ruby(pair[0])), !ja && sub !== false && h('small', pair[1])), showEn = () => card.en && !ja;
  const sheetOf = () => { const w = WHO[card.who]; return [h('h2.fdask', ruby(w[2]), showEn() && h('small', { lang: 'en' }, w[3])), h('ol.fdlines', cardLines(card.picks, card.who).map(l => h('li', { class: l.group === 'serious' ? 'hot' : null, 'data-line': l.id }, ruby(l.line[0]), showEn() && h('small', { lang: 'en' }, englishFor(l.line[1], card.who))))), h('p.fdthanks', { lang: 'ja' }, 'ありがとうございます。')]; };
  const out = h('section.fdcardwrap', { 'aria-live': 'polite', 'data-private': true }), picks = h('div', { 'data-private': true });
  // Ticking a box can move things above it, so the page is scrolled to leave that box where it was.
  const change = (next, keepFocus) => { const y = page.querySelector(keepFocus)?.getBoundingClientRect().top; card = tidyCard({ ...card, ...next }); kept = save(card); draw(keepFocus); const now = page.querySelector(keepFocus)?.getBoundingClientRect().top; if (y !== undefined && now !== undefined) scrollBy(0, now - y); };
  const box = l => h('label.fdbox', h('input', { type: 'checkbox', checked: card.picks.includes(l.id), 'data-id': l.id, onchange: e => { if (e.target.checked && l.group === 'allergy') last = l.id; change({ picks: e.target.checked ? [...card.picks, l.id] : card.picks.filter(x => x !== l.id) }, `[data-id="${l.id}"]`); } }), h('span', two(l.name), l.note && h('small.fdhint', ja ? ruby(l.note[1]) : l.note[0])));
  const beside = () => h('div.fdbeside', { role: 'group', 'aria-labelledby': 'fdbeside' }, h('h3', { id: 'fdbeside' }, t('beside')), h('p.muted', t('besideNote')), BESIDE.map(id => { const l = LINES.find(x => x.id === id); return h('label.fdbox', h('input', { type: 'checkbox', checked: card.picks.includes(id), 'data-beside': id, onchange: e => change({ picks: e.target.checked ? [...card.picks, id] : card.picks.filter(x => x !== id) }, `[data-beside="${id}"]`) }), two(l.name)); }));
  // Goes under the row with the allergy that was ticked last, so it's right there and no row is split.
  function placeBeside() {
    const grid = picks.querySelector('[data-g=allergy] .fdboxes'), boxes = [...grid.children], at = boxes.findIndex(b => b.firstChild.dataset.id === last && card.picks.includes(last)); if (!card.picks.some(x => x.startsWith('a-'))) return;
    const wide = getComputedStyle(grid).gridTemplateColumns.split(' ').length, end = at < 0 ? boxes.length - 1 : Math.min(boxes.length - 1, at - at % wide + wide - 1); boxes[end].after(beside());
  }
  function big() {
    const d = h('dialog.fdbig', { 'data-private': true, 'aria-label': ja ? 'カード' : 'Your food card' }, h('div.fdbigin', h('button.btn.fdclose', { type: 'button', onclick: () => d.close() }, t('close')), h('div.fdcard', sheetOf())));
    const was = document.activeElement; d.addEventListener('close', () => { d.remove(); was?.focus?.({ preventScroll: true }); }); document.body.append(d); d.showModal();
  }
  function ask() {
    const d = h('dialog.fdsure', { 'data-private': true, 'aria-label': ja ? 'カードを消す' : SAY.sure[0] }, h('h2', t('sure')), h('div.stack', h('button.btn.main', { type: 'button', onclick: () => { d.close(); deleteCard(); card = tidyCard(null); draw(); toast(ja ? 'カードを消しました。' : SAY.gone[0]); page.querySelector('h1').focus(); } }, t('yes')), h('button.btn', { type: 'button', onclick: () => d.close() }, t('no')))); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
  }
  function draw(focus) {
    const open = new Set([...picks.querySelectorAll('details[open]')].map(d => d.dataset.g)), list = cardLines(card.picks, card.who), any = card.picks.length > 0;
    fill(picks, h('fieldset.fdset', h('legend', t('who')), h('div.fdrow', Object.entries(WHO).map(([id, w]) => h('button.btn', { type: 'button', 'data-who': id, 'aria-pressed': String(card.who === id), onclick: () => change({ who: id }, `[data-who=${id}]`) }, two(w))))),
      h('fieldset.fdset', h('legend', t('start')), h('p.muted', t('startNote')), h('div.fdrow', STARTS.map(([id, j, en, ids]) => h('button.btn', { type: 'button', 'data-start': id, onclick: () => change({ picks: [...card.picks, ...ids] }, `[data-start=${id}]`) }, two([j, en]))))),
      GROUPS.map(([g, j, en], i) => { const mine = LINES.filter(l => l.group === g), n = mine.filter(l => card.picks.includes(l.id)).length; return h('details.fdgroup', { 'data-g': g, open: open.has(g) || (!picks.firstChild && !i) }, h('summary', two([j, en]), n > 0 && h('span.fdn', n)), h('div.fdboxes', mine.map(box))); }));
    placeBeside(); const was = new Set([...out.querySelectorAll('.fdlines>li')].map(x => x.dataset.line)), top = out.querySelector('.fdcard')?.scrollTop || 0;
    fill(out, h('h2', t('card')), !any ? h('p.muted', t('none')) : [!kept && h('p.err', { role: 'alert' }, t('failed')), h('div.fdsee', h('div.fdcard', { tabindex: 0, role: 'group', 'aria-label': ja ? 'カード' : 'Your card', onscroll: cue }, sheetOf()), h('button.fdmore', { type: 'button', hidden: true, tabindex: -1, 'aria-hidden': 'true', onclick: () => { const c = out.querySelector('.fdcard'); c.scrollBy({ top: c.clientHeight * .75, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }, ja ? 'つづき ↓' : SAY.more[0])), list.length < card.picks.length && h('p.muted', t('left')),
      !ja && h('label.switch', h('input', { type: 'checkbox', checked: card.en, 'data-en': true, onchange: e => change({ en: e.target.checked }, '[data-en]') }), h('span', h('strong', t('en')))),
      h('div.stack.fdacts', h('button.btn.main', { type: 'button', onclick: big }, t('show')), !app() && h('button.btn', { type: 'button', onclick: () => print() }, t('print')), h('button.btn', { type: 'button', onclick: () => keepFile({ ...card, en: showEn() }) }, t('save')), h('button.btn', { type: 'button', onclick: ask }, t('del'))), h('p.muted', t('saveNote'))]);
    const view = out.querySelector('.fdcard'); if (view) { view.scrollTop = top; const fresh = was.size && [...view.querySelectorAll('.fdlines>li')].find(x => !was.has(x.dataset.line)); if (fresh) { const a = fresh.getBoundingClientRect(), b = view.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom - 48) view.scrollTop += a.top - b.top - 48; } cue(); }
    if (focus) page.querySelector(focus)?.focus({ preventScroll: true });
  }
  // On wide screens the card stays in view under the app's header, and only the page has a scrollbar. "More" shows when some of the card is out of sight.
  function cue() { const c = out.querySelector('.fdcard'), m = out.querySelector('.fdmore'); if (c && m) m.hidden = c.scrollHeight - c.clientHeight - c.scrollTop < 4; }
  const size = () => { if (!page.isConnected) return removeEventListener('resize', size); page.style.setProperty('--fdtop', (document.querySelector('.top')?.offsetHeight || 0) + 'px'); cue(); };
  fill(page, back, h('h1', { tabindex: -1 }, t('title')), h('p', t('lead')), h('aside.fdwarn', h('h2', t('careful')), h('p', t('check'))), h('aside.fdnote', h('h2', t('only')), h('p', t('private'))), h('div.fdcols', picks, out)); draw(); addEventListener('resize', size); requestAnimationFrame(size); document.fonts?.ready.then(size);
}
