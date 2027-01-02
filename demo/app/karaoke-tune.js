// Working out a song: the notes of a line, the sounds in a word, and which word to leave out.
import { parseTokens, hasKanji } from './text.js';
import { SUNG_WORDS } from './karaoke-songs.js';
const SCALE = [0, 2, 4, 5, 7, 9, 11], semi = n => SCALE[(n - 1) % 7] + 12 * Math.floor((n - 1) / 7);
// The notes of a line, as [semitones above the key, half-beats].
export const notes = s => s.trim().split(/\s+/).map(x => { const n = parseInt(x, 10), long = (x.match(/_/g) || []).length; return [semi(n), 1 + long]; });
const small = /[ゃゅょぁぃぅぇぉャュョァィゥェォ]/;
export const beats = kana => [...kana].reduce((a, c) => { if (small.test(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []);
// Each word of a line, with how many notes it takes.
export const sung = src => parseTokens(src).filter(t => !t.punct).map(t => ({ t, n: beats(t.kana).length }));
// Puts a word back the way it's written in the songs.
export const markup = w => w.segs.map(g => (g.r ? `${g.t}[${g.r}]` : g.t)).join('');
const PARTICLE = /^[はがのにもをでと、。 ]$|^(?:です|でした|ます|います|から|まで|だけ|ほど|ながら|それでも|のに|いる|いて|いい|しまった|しまう|よと|いく|くる|なる|ので|よ|ね|か)$/;
// Two lines with a word taken out. The other choices come from the rest of the song.
export function gaps(x) {
  const all = x.lines.map(l => parseTokens(l[0]).filter(t => !t.punct && !PARTICLE.test(t.surface) && t.surface.length > 1)), pool = [...new Map(all.flat().map(t => [t.surface, t])).values()];
  const elsewhere = t => { const l = x.lines[all.findIndex(a => a.some(b => b.surface === t.surface))]; return [`「 ${markup(t)} 」は 、 「 ${l[0]} 」の 言葉[ことば]です 。`, `${t.surface} means "${SUNG_WORDS[t.surface]}". It's from another line: "${l[1]}."`]; };
  return [1, 3].map(i => {
    const toks = parseTokens(x.lines[i][0]), w = all[i].find(t => hasKanji(t.surface)) || all[i].at(-1), others = mix(pool.filter(t => t.surface !== w.surface && !all[i].includes(t))).slice(0, 2);
    return { shown: toks.map(t => (t.surface === w.surface ? '◯◯' : markup(t))).join(' '), en: x.lines[i][1], word: markup(w), opts: [w, ...others].map(t => ({ ja: markup(t), en: '', tone: t === w ? 'good' : 'oops', note: t === w ? [`「 ${x.lines[i][0]} 」 です 。`, `That's the line: "${x.lines[i][1]}."`] : elsewhere(t) })) };
  });
}
function mix(a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const k = Math.random() * (i + 1) | 0; [b[i], b[k]] = [b[k], b[i]]; } return b; }
