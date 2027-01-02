// Ways to begin a lesson. Each comes finished, as something to change, or empty, as something to fill.
import { Doc } from './maker-doc.js';
const head = (id, stop, empty) => `// Made with Kakueki's lesson maker.\n== lesson\nid | ${id}\nlevel | N5\n${empty ? '' : `stop | ${stop}\n`}`;
const talkHead = (id, name, rest) => `\n== talk\n@ own-${id} | N5/${name} | ${rest}\n`;
export const STARTS = [
  { id: 'words', icon: '語', name: 'A word list', about: 'New words, each in a sentence. The easiest to start with.', steps: ['words', 'sentences'],
    full: id => head(id, 'In the bathroom | お風呂場 | ofuroba') + `\n== words
歯ブラシ|はぶらし|n|toothbrush
歯磨き粉|はみがきこ|n|toothpaste
タオル|たおる|n|towel
湯船|ゆぶね|n|bathtub
くし|くし|n|comb

== examples
@ 歯ブラシ|はぶらし
- 新[あたら]しい {歯[は]ブラシ} を 買[か]いました 。|I bought a new toothbrush.
@ 歯磨き粉|はみがきこ
- {歯磨[はみが]き粉[こ]} は どこ です か 。|Where's the toothpaste?
! It means "powder for brushing teeth", even though it's been a paste for a hundred years.
@ タオル|たおる
- この {タオル} を 使[つか]って ください 。|Please use this towel.
@ 湯船|ゆぶね
- {湯船[ゆぶね]} に 入[はい]る 前[まえ] に 、 体[からだ] を 洗[あら]います 。|You wash before you get into the bath.
! You soak in it once you're clean, and everyone in the house uses the same water.
@ くし|くし
- {くし} が ありません 。|There's no comb.
`, empty: id => head(id, '', true) + '\n== words\n|||\n' },
  { id: 'talk', icon: '話', name: 'A short conversation', about: 'Two people talking. Learners listen, then take a part.', steps: ['words', 'talk', 'sentences'],
    full: id => head(id, 'A lost hat | 忘れ物 | wasuremono') + `\n== words
帽子|ぼうし|n|hat
忘れ物|わすれもの|n|something left behind
青い|あおい|adj-i|blue
よかった|よかった|exp|thank goodness
${talkHead(id, 'A lost hat', '帽子[ぼうし] を 忘[わす]れました | The hat on the train | ask for something you left on a train | station-gate')}ミケ> すみません 。 電車[でんしゃ] に 帽子[ぼうし] を 忘[わす]れました 。|Excuse me. I left my hat on the train.
- すみません 。 電車[でんしゃ] で 帽子[ぼうし] を 買[か]いました 。|Excuse me. I bought a hat on the train.|You didn't buy one. You left yours behind, which is 忘れました.
- すみません 。 電車[でんしゃ] は どこ です か 。|Excuse me. Where's the train?|They'd tell you the platform, and your hat would still be gone.
駅員> どんな 帽子[ぼうし] です か 。|What kind of hat is it?
ミケ> 青[あお]い 帽子[ぼうし] です 。|It's a blue hat.
- はい 、 帽子[ぼうし] です 。|Yes, it's a hat.|どんな asks what it's like, so say something about it.
駅員> これ です か 。|Is it this one?
ミケ> はい 、 それ です 。 よかった 。|Yes, that's it. Thank goodness.
? What colour is the hat? | Blue | Red | White
? Where was it left? | On the train | In a shop | At home
`, empty: id => head(id, '', true) + '\n== words\n|||\n' + talkHead(id, '', ' |  |  | station-gate') + '駅員> |\nミケ> |\n?  |  |  | \n' },
  { id: 'grammar', icon: '文', name: 'A grammar point', about: 'One pattern, explained simply, with sentences to fill in.', steps: ['grammar', 'words', 'sentences'],
    full: id => head(id, 'Have a taste | 味見 | ajimi') + `\n== words
味見|あじみ|vs|taste, have a little try of
熱い|あつい|adj-i|hot (to touch)
甘い|あまい|adj-i|sweet

== grammar
@ 〜てみて ください|Please have a go at…
Take the て form and add みて ください. You're inviting someone to try something and see what it's like.
- この ケーキ を 食[た]べて {みて} ください 。|Please have a taste of this cake.|みる,みた,いて
- この 帽子[ぼうし] を かぶって {みて} ください 。|Try this hat on.|みます,見[み]る,いる
- もう 一度[いちど] {言[い]って} みて ください 。|Have a go at saying it again.|言[い]う,言[い]います,言[い]った
`, empty: id => head(id, '', true) + '\n== grammar\n@ |\n…\n- ||,,\n' },
  { id: 'story', icon: '本', name: 'A little story', about: 'A few lines to read, with a question or two along the way.', steps: ['story', 'words', 'sentences'],
    full: id => head(id, 'A rainy day | 雨の日 | ame no hi') + `\n== words
雨|あめ|n|rain
傘|かさ|n|umbrella
濡れる|ぬれる|v1|get wet
カエル|かえる|n|frog

== story
@ own-${id} | story | 雨[あめ] の 日[ひ] | あめのひ | A rainy day | 1 | A wet street |
:start
> 今日[きょう] は 雨[あめ] です 。|It's raining today.
> ミケ は 傘[かさ] が ありません 。|Mike doesn't have an umbrella.
カエル> こんにちは 、 ミケさん 。 いい 天気[てんき] です ね 。|Hello, Mike. Lovely weather, isn't it?
? Mike is getting wet. What does he say?
* いいえ 、 濡[ぬ]れます よ 。|No, I'm getting wet!|end|good|
* はい 、 いい 天気[てんき] です 。|Yes, lovely weather.|end|okay|The frog is happy, at least.
:end
> カエル は 大[おお]きい 葉[は] を 取[と]りました 。|The frog picked a big leaf.
カエル> どうぞ 。 これ が 傘[かさ] です 。|Here you are. This is an umbrella.
`, empty: id => head(id, '', true) + `\n== words\n|||\n\n== story\n@ own-${id} | story |  |  |  | 1 |  |\n:start\n> |\n? \n* ||end|good|\n* ||end|okay|\n:end\n> |\n` },
];
export const newId = () => { const a = crypto.getRandomValues(new Uint8Array(6)); return [...a].map(x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join(''); };

// ---- a lesson from someone else ----
// Nothing in it is trusted: it's only ever text, and the server checks every line before it's shown.
export const BIGGEST = 200000;
export function renumber(text, id) { const d = new Doc('own', text), old = d.head('id')[0]; d.setHead('id', id); for (const n of d.all) if (n.type === 'talk' || n.type === 'story') { const x = d.get(n, 'id'); d.set(n, 'id', old && x.startsWith('own-' + old) ? 'own-' + id + x.slice(4 + old.length) : 'own-' + id); } return d.text; }
// Recordings and stamps travel after the lesson, each as a line that says what it is and one line of JSON. They're taken off before the lesson is read.
export const MOST = 120e6;
export const tail = (voice, stamps) => (voice?.lines?.length ? `\n// Voices: ${voice.credit}\n== voice\n${JSON.stringify(voice)}\n` : '') + (stamps?.stamps?.length ? `\n== stamps\n${JSON.stringify(stamps)}\n` : '');
export function untail(text) {
  text = String(text).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n'); const at = text.search(/^== (voice|stamps)$/m), got = { text, voice: null, stamps: null }; if (at < 0) return got; got.text = text.slice(0, at).replace(/\n*(\/\/ Voices: .*\n*)?$/, '\n');
  for (const m of text.slice(at).matchAll(/^== (voice|stamps)\n(.*)$/gm)) { let v; try { v = JSON.parse(m[2]); } catch { continue; } if (m[1] === 'voice' && Array.isArray(v?.lines)) got.voice = { credit: String(v.credit || '').slice(0, 300), lines: v.lines.slice(0, 600).filter(l => l && typeof l.text === 'string' && typeof l.data === 'string') }; if (m[1] === 'stamps' && Array.isArray(v?.stamps)) got.stamps = { stamps: v.stamps.slice(0, 50), pictures: v.pictures && typeof v.pictures === 'object' ? v.pictures : {} }; } return got;
}
export function readShared(whole, { taken = [] } = {}) { const { text, voice, stamps } = untail(whole); if (new Blob([text]).size > BIGGEST) throw new Error('That file is too big to be a lesson.'); const first = text.split('\n').find(l => l.trim() && !/^\s*(\/\/|#)/.test(l)) || ''; if (!/^\s*== *lesson\s*$/.test(first)) throw new Error('That isn\'t a Kakueki lesson. Look for a file that ends in .kakueki.txt.'); const d = new Doc('own', text), old = d.head('id')[0] || '', again = taken.includes(old), id = /^[a-z0-9]{6}$/.test(old) && !again ? old : newId(); return { id, again, voice, stamps, text: id === old ? text : renumber(text, id) }; }
