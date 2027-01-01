// One beat said alone, such as か, 木 or 目, comes out of VOICEVOX as mostly breath. It says the same beat clearly at the start of a longer
// sound, so Kakueki has it say か'ても and keeps the か. The cut falls in the silence before the t, so nothing of the て is heard.
const ALONE = /^[ァ-ヴ][ャュョァィゥェォ]?$/, VOWEL = 0.2, FADE = 0.035, TAIL = 0.1;
// ask(path, query, body) talks to the engine. q is its own plan for the line. Gives back a WAV, or null when the line isn't a single beat.
// A single katakana is said as written, so ハ is "ha" and ヘ is "he". The engine reads は and へ as the particles "wa" and "e".
export async function oneBeat(ask, speaker, text, q) {
  const all = q.accent_phrases.flatMap(p => p.moras), beat = ALONE.test(text) ? text : all.length === 1 ? all[0].text : ''; if (!beat || 'ンッー'.includes(beat)) return null;
  const accent_phrases = await (await ask('/accent_phrases', { speaker, is_kana: 'true', text: beat + "'テモ" })).json(), m = accent_phrases[0].moras[0]; m.vowel_length = VOWEL;
  const wav = Buffer.from(await (await ask('/synthesis', { speaker }, { ...q, accent_phrases })).arrayBuffer());
  return keep(wav, (q.prePhonemeLength + (m.consonant_length || 0) + VOWEL) / (q.speedScale || 1));
}
// The engine takes a は or へ in plain kana for the particle too often: はち comes out as "wachi". One that starts a word, or is doubled, is never the particle,
// so those are asked for in katakana. The plan is swapped only when the engine really had it wrong, because katakana can change the melody.
const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96)), count = q => q.accent_phrases.flatMap(p => p.moras).filter(m => 'ハヘ'.includes(m.text)).length, ODD = { はなは: 'ハナハ' };
export const spelled = text => ODD[text] || text.replace(/は{2,}/g, kata).replace(/(^|[^ぁ-んァ-ヶー一-龠々])(は(?=[ぁ-ん])|へ[ぁ-ん]{1,2})/g, (_, a, b) => a + kata(b)).replace(/こうへい/g, kata);
export const fixed = new WeakSet(); // the plans that had to be corrected
export async function plan(ask, speaker, text) {
  const get = async t => (await ask('/audio_query', { speaker, text: t })).json(), q = await get(text), t = spelled(text); if (t === text) return q;
  const better = await get(t), m = better.accent_phrases[0]?.moras[0];
  if (/^へ/.test(text) && m?.text === 'エ') { m.text = 'ヘ'; m.consonant = 'h'; m.consonant_length = 0.06; better.accent_phrases = await (await ask('/mora_data', { speaker }, better.accent_phrases)).json(); } // it won't take へ here however it's spelled
  if (count(better) <= count(q)) return q; fixed.add(better); return better;
}
// The first part of a 16-bit mono WAV, faded out, with a little silence after it.
export function keep(wav, seconds) {
  const rate = wav.readUInt32LE(24), at = wav.indexOf('data', 12, 'latin1') + 8, n = Math.min(Math.round(seconds * rate), (wav.length - at) >> 1), fade = Math.min(n, Math.round(FADE * rate)), pcm = Buffer.alloc((n + Math.round(TAIL * rate)) * 2);
  for (let i = 0; i < n; i++) pcm.writeInt16LE(Math.round(wav.readInt16LE(at + i * 2) * Math.min(1, (n - i) / fade)), i * 2);
  const head = Buffer.from(wav.subarray(0, at)); head.writeUInt32LE(at - 8 + pcm.length, 4); head.writeUInt32LE(pcm.length, at - 4); return Buffer.concat([head, pcm]);
}
