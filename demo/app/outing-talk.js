// Short ways to write what people say at the karaoke place and the drugstore. Every line is Japanese first, then English.
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
export const PEOPLE = { ミケ: 'Mike', 店員: 'Clerk', ハル: 'Haru', メイ: 'Mei', ケロ: 'Kero, a friend', 受付: 'Front desk', 電話: 'On the phone', 薬剤師: 'Pharmacist', アナウンス: 'Announcement' };
// Punctuation stands on its own, so every word can be tapped.
export const j = s => s.replace(/ ?([。、？！「」：〜…・]) ?/g, ' $1 ').replace(/ +/g, ' ').trim();
// Lines people say can be tapped word by word, so particles and endings come away from the word they follow.
const TAIL = /(?:ですか|ですね|ですよ|ですが|でした|でしょう|です|から|まで|より|だけ|など|は|が|を|に|で|と|の|も|へ|ね|よ|か)$/, WHOLE = /^(?:それ|これ|こちら|そちら|ここ|そこ|どこ|どれ|どちら|ほか|サイズ|メモ|カード|アレルギー|レジ|ポイント|レシート|ドリンク|マイク|キー|テンポ|エコー|リモコン|カラオケ|ビデオ|ジェネリック|フリータイム|シャッター|わたし|ぼく|みんな|メイさん|ハルさん|ネット|ドア|アメリカ|おむつ|ナプキン|パンツ|テープ|タイプ|スピーカー|ボタン|いつも|ソフトレンズ|ハードレンズ)$/;
const KEEP = /^(?:とても|でも|では|もっと|ところ|それで|だから|けれど|いつも|どうも|ですから|なので)$/;
export const loose = src => j(src).split(' ').flatMap(w => { const end = []; if (w.includes('=') || KEEP.test(w)) return [w]; for (let m; (m = w.match(TAIL)) && m.index > 0;) { const rest = w.slice(0, m.index), tail = m[0]; if (!(rest.endsWith(']') || WHOLE.test(rest) || (/^(?:です|でした|でしょう)/.test(tail) && rest.length > 1) || (end.length && /^(?:です|でした)/.test(end[0]) && rest.endsWith(']')))) break; end.unshift(...(tail.length > 2 && /^です[かねよが]$/.test(tail) ? ['です', tail[2]] : [tail])); w = rest; } return [w, ...end]; }).join(' ');
export const say = (who, ja, en) => ['say', who, loose(ja), en];
const opt = tone => (ja, en, noteJa, noteEn, reply, go) => ({ tone, ja: j(ja), en, note: noteJa ? [j(noteJa), noteEn] : undefined, reply: reply && [reply[0], loose(reply[1]), reply[2]], go });
// good: natural. okay: understood, with something to add. oops: a light consequence, then another go. `go` names an ending.
export const good = opt('good'), okay = opt('okay'), oops = opt('oops');
export const ask = (ja, en, ...opts) => ['ask', [j(ja), en], opts];
export const at = (scene, o) => ['scene', scene, o];
export const about = (ja, en, rule, mood) => ['about', [j(ja), en], mood, rule];
export const read = ({ prompt, title, rows, good: g, wrong, ...o }) => ['read', { ...o, prompt: [j(prompt[0]), prompt[1]], title: [j(title[0]), title[1]], rows: rows.map(r => [j(r[0]), r[1]]), good: g && [j(g[0]), g[1]], wrong: wrong && [j(wrong[0]), wrong[1]] }];
export const sum = (ja, en, answer, others, g) => ['number', { prompt: [j(ja), en], answer, others, good: g && [j(g[0]), g[1]] }];
export const end = name => ['end', name];
// Tells a story from its steps. Gives back the ending.
export async function tell(k, steps) {
  let over = null;
  for (const [what, ...a] of steps) {
    if (what === 'scene') k.scene(...a); else if (what === 'say') await k.say(...a); else if (what === 'about') await k.tellAbout(...a); else if (what === 'read') await k.read(a[0]); else if (what === 'number') await k.number(a[0]);
    else if (what === 'ask') { const o = await k.ask(...a); if (o.go) over = o.go; } else if (what === 'if') { if (over === a[0]) { const e = await tell(k, a[1]); if (e) over = e; } } else if (what === 'do') await a[0](k); else if (what === 'end') over ??= a[0];
    await k.live();
  }
  return over;
}
export const only = (name, ...steps) => ['if', name, steps];
