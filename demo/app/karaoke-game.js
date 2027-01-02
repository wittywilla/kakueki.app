// Run the karaoke remote: friends ask, you press. A press that upsets somebody's turn is explained, and the song goes back where it was.
import { h } from './core.js';
import { plain } from './text.js';
import { machine, met, remote } from './karaoke-remote.js';
import { REQUESTS } from './karaoke-requests.js';
import { song } from './karaoke-songs.js';
import { j } from './outing-talk.js';

const san = who => `${who}さん`;
const OOPS = { // what happens when it was somebody else's song
  jump: who => [`${san(who)} の 番[ばん]を 飛[と]ばして しまいました 。 「 割[わ]り込[こ]み 予約[よやく] 」は みんなに 聞[き]いてから 使[つか]います 。 あなたの 歌[うた]は 、 最後[さいご]に 入[い]れ直[なお]しました 。`, 'That cut in front of somebody. "Play next" is for when everyone has said yes. We\'ve put your song at the back instead.'],
  stop: who => [`${san(who)} が まだ 歌[うた]って いました 。 人[ひと]の 歌[うた]は 、 途中[とちゅう]で 止[と]めません 。 もう 一度[いちど] 最初[さいしょ]から 流[なが]します 。`, 'They were still singing. We don\'t stop other people\'s songs halfway. It\'s starting again from the top.'],
  drop: who => [`それは ${san(who)} の 歌[うた]です 。 勝手[かって]に 取[と]り消[け]さないで 、 まず 聞[き]きましょう 。 元[もと]に 戻[もど]しました 。`, 'That was somebody else\'s song. Ask before you cancel it. We\'ve put it back.'],
};
// What to say about a press, and the machine as it should be afterwards. Nothing when all is well.
export function upset(before, m, mine = []) {
  const [what, who] = m.log.pop() || [], other = x => x && x !== 'you' && !mine.includes(x);
  if (what === 'jump') { const i = m.queue.shift(); m.queue.push(i); return OOPS.jump(m.queue.find(x => x.who !== 'you').who); }
  if ((what === 'stop' && who !== 'you') || (what === 'drop' && other(who))) { m.playing = before.playing; m.queue = before.queue; return OOPS[what](who); }
}
const copy = m => JSON.parse(JSON.stringify({ playing: m.playing, queue: m.queue }));

export async function remoteGame(k) {
  const { t, s, J, tr, ja } = k, who = { ハル: 'shiba', メイ: 'rabbit', ケロ: 'frog' };
  k.scene('room', { who: ['shiba', 'rabbit'] });
  let free = false; k.show(k.head('wave', h('h2', t(['今日[きょう]は リモコン 係[がかり]です 。', 'You\'re in charge of the remote today.'])), h('p', t(['本物[ほんもの]の リモコンは 機械[きかい]によって 違[ちが]いますが 、 できる ことは だいたい 同[おな]じです 。', 'This tablet is our own design. Real ones look different but do much the same things.']))),
    h('div.stack', h('button.btn.main.wide', { type: 'button', 'data-go': 'friends' }, t(['友[とも]だちの お願[ねが]いを 聞[き]く', 'Take requests from friends'])), h('button.btn.wide', { type: 'button', 'data-go': 'free' }, t(['自由[じゆう]に 押[お]して みる', 'Press whatever you like']))));
  await k.live(await new Promise(ok => k.panel.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { free = b.dataset.go === 'free'; ok(); }))));
  k.scenePlay(true); const said = x => h('span', { lang: 'ja' }, x), list = free ? [{ free: true, start: { playing: { id: 'ruler', who: 'メイ', key: 0, tempo: 0 }, queue: [{ id: 'ramen', who: 'ハル', key: 0, tempo: 0 }] } }] : REQUESTS[k.lv].filter(x => !(ja && x.lang));
  let m = machine();
  for (const [n, x] of list.entries()) {
    m = machine({ ...m, playing: null, queue: [], score: false, guide: true, sound: { music: 6, mic: 6, echo: 4 }, ...x.start, log: [] });
    const cast = ['ハル', 'メイ', ...(x.who === 'ケロ' ? ['ケロ'] : [])].map(a => who[a]); k.scene('room', { who: cast, mic: m.playing ? ['ハル', 'メイ', 'ケロ'].indexOf(m.playing.who) : undefined, song: m.playing && plain(song(m.playing.id).title) });
    let before = copy(m), won; const got = new Promise(ok => (won = ok)), box = h('div.otrm');
    const r = remote(m, { ja, said, help: () => k.en, changed: what => {
      const o = upset(before, m, x.free ? [] : x.mine); box.querySelector('.otnote')?.remove();
      if (o) { k.slip(); k.sfx('near'); box.prepend(k.note(o)); } else if (!x.free && met(m, x.want)) won(); else k.sfx(what === 'add' ? 'place' : 'tap');
      before = copy(m);
    } });
    const tip = h('button.btn.quiet', { type: 'button', 'aria-expanded': 'false', onclick: e => { const p = e.currentTarget.nextSibling; p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', String(!p.hidden)); } }, t(['ヒント', 'Hint']));
    box.append(r.el);
    if (x.free) { k.show(h('div.otleft', k.head('happy', h('h2', t(['好[す]きに 押[お]して ください 。 何[なに]も 壊[こわ]れません 。', 'Press anything. Nothing breaks.'])))), box); await k.next('done'); return 'free'; }
    k.show(h('div.otleft', h('p.kicker', `${n + 1} / ${list.length}`), k.line(x.who, x.ja, x.en), h('div.othint', tip, h('p', { hidden: true }, t(x.tip)))), box); k.voice(x.who, x.ja);
    await k.live(await got); k.sfx('good'); r.stop(); const thanks = THANKS[n % THANKS.length]; k.g.foot.replaceChildren(h('p.otthanks', { role: 'status' }, h('strong', { lang: 'ja' }, x.who + '：'), J(j(thanks[0])), tr(thanks[1], 'span')), h('button.btn.main.wide', { type: 'button' }, t('next')));
    const b = k.g.foot.querySelector('.main'); b.focus({ preventScroll: true }); await k.live(await new Promise(ok => b.addEventListener('click', ok)));
  }
  return k.slips ? 'queue' : 'captain';
}
export const THANKS = [['ありがとう！', 'Thanks!'], ['そう、それ！', 'Yes, that\'s it!'], ['助[たす]かった！', 'You saved me!'], ['ばっちり！', 'Perfect!'], ['さすが！', 'Nicely done!']];
