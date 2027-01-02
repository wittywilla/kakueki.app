// Six short original songs. The words light up in time with a guide melody, and then a word goes missing. The app never listens: sing, hum or just read.
import { h } from './core.js';
import { plain } from './text.js';
import { notes, sung, gaps, markup } from './karaoke-tune.js';
import { SINGABLE } from './karaoke-songs.js';
import { play } from './sound.js';

const hz = (key, up) => 440 * 2 ** ((key + up - 69) / 12);
const pluck = (c, out, f, len) => { const t = c.currentTime + .02; for (const [k, v] of [[1, .2], [2, .05]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .05); } };

export async function singGame(k) {
  const { t, s, J, tr, ja } = k, x = SINGABLE.find(a => a.level === k.lv); let key = 0, tempo = 0, guide = true, rounds = 0;
  k.scene('room', { who: ['frog'], mic: 0, song: plain(x.title) });
  await k.tellAbout([`今日[きょう]の 歌[うた]は 「 ${x.title} 」です 。 声[こえ]は 聞[き]いて いません 。 歌[うた]っても 、 口[くち]ずさんでも 、 読[よ]むだけでも いいです 。`, `Today's song is "${x.en}". The app isn't listening. Sing, hum or just read along.`], 'wave');
  k.scenePlay(true); k.g.foot.replaceChildren();
  const rows = x.lines.map(([src, en]) => { const words = sung(src).map(({ t: w, n }) => ({ n, el: h('span.sw', h('span', J(markup(w), false))) })); return { src, en, words, el: h('li', h('div.sl', { lang: 'ja' }, words.map(w => w.el)), tr(en, 'small')) }; });
  let run = 0, on = false; const bar = h('div.singbar', h('i')), go = h('button.btn.main.wide', { type: 'button', 'data-sing': 'go', onclick: () => (on ? halt() : start()) }), count = h('output', { 'aria-hidden': 'true' });
  const label = () => { go.replaceChildren(t(on ? ['止[と]める', 'Stop'] : rounds ? ['もう 一度[いちど] 流[なが]す', 'Play it again'] : ['音楽[おんがく]を 流[なが]す', 'Play the music'])); };
  const clear = () => rows.forEach(r => { r.el.classList.remove('now'); r.words.forEach(w => w.el.classList.remove('sung', 'on')); });
  const halt = () => { run++; on = false; count.textContent = ''; label(); };
  const step = (name, get, set, lo, hi, ab) => { const out = h('output', '0'), b = (d, c) => h('button.btn', { type: 'button', 'aria-label': `${s(name)} ${c}`, onclick: () => { set(Math.max(lo, Math.min(hi, get() + d))); out.textContent = get() > 0 ? '+' + get() : String(get()).replace('-', '−'); } }, c); return h('div.singset', { role: 'group', 'aria-label': s(name) }, h('span', t(name)), b(-1, ab[0]), out, b(1, ab[1])); };
  const guideBtn = h('button.btn', { type: 'button', 'aria-pressed': 'true', onclick: () => { guide = !guide; guideBtn.setAttribute('aria-pressed', String(guide)); } }, t(['ガイド メロディー', 'Guide melody']));
  const box = h('div.sing', { 'data-at': '' }, h('div.singtop', h('b', J(x.title, false)), h('small', t([x.singer, x.by]))), h('ol.songlines', rows.map(r => r.el)), bar, count, go, h('div.singsets', step(['キー', 'Key'], () => key, v => (key = v), -6, 6, ['♭', '♯']), step(['テンポ', 'Tempo'], () => tempo, v => (tempo = v), -4, 4, ['−', '＋']), guideBtn), h('button.btn.wide', { type: 'button', onclick: () => { halt(); skip(); } }, t(['次[つぎ]へ 進[すす]む', 'Move on'])));
  let skip; const moved = new Promise(ok => (skip = ok)), wait = ms => new Promise(r => k.g.after(r, ms));
  // Nothing has to be kept up with. The words wait for the music, and the music can be stopped, slowed or played again.
  async function start() {
    const me = ++run; on = true; label(); clear(); const half = 30000 / (x.bpm * (1 + tempo * .1)), total = x.lines.reduce((n, l) => n + notes(l[2]).reduce((a, b) => a + b[1], 0), 0); let past = 0;
    for (const n of [3, 2, 1]) { count.textContent = n; if (guide) play((c, o) => pluck(c, o, hz(x.key + key, 12), .12)); await wait(half * 2); if (me !== run) return; } count.textContent = '';
    for (const [i, r] of rows.entries()) {
      rows.forEach(a => a.el.classList.toggle('now', a === r)); r.el.scrollIntoView({ block: 'nearest' }); const list = notes(x.lines[i][2]); let w = 0, left = r.words[0].n;
      for (const [up, len] of list) {
        if (!left) { r.words[w].el.classList.replace('on', 'sung'); left = r.words[++w].n; } const el = r.words[w].el; el.classList.add('on'); el.style.setProperty('--f', `${100 * (1 - (left - 1) / r.words[w].n)}%`); left--;
        if (guide) play((c, o) => pluck(c, o, hz(x.key + key, up), half * len / 1000 * 1.1)); past += len; bar.firstChild.style.width = `${100 * past / total}%`; await wait(half * len); if (me !== run) return;
      }
      r.words[w].el.classList.replace('on', 'sung'); await wait(half * 2); if (me !== run) return;
    }
    on = false; rounds++; label(); k.sfx('good'); if (rounds === 1) skip();
  }
  label(); k.show(box); await k.live(await moved);
  k.scenePlay(false);
  await k.tellAbout(rounds ? ['いい 歌[うた]でした 。 歌詞[かし]を 覚[おぼ]えて いますか 。', 'Lovely. Do you remember the words?'] : ['では 、 歌詞[かし]を 見[み]て みましょう 。', 'Let\'s look at the words, then.'], 'love');
  for (const q of gaps(x)) await k.ask(['◯◯に 入[はい]る 言葉[ことば]は どれですか 。', 'Which word is missing?'], q.opts, h('p.sentence.songgap', J(q.shown, false)), tr(q.en));
  return x.id;
}
