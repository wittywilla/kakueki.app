// What an episode sounds like on its own: footsteps that fit the floor, a quiet background for every place, and little sounds for what people do and how they react.
// A script can always say more with * sound and * noise. Those win: a sound of its own next to something that would sound by itself takes its place.
import { SET_SOUND } from './anime-sets.js';
// How loud each kind is, in dB: 0 is as it was made, 6 is twice as strong, -6 half. This is the one place to change them. They hold for every episode.
// `handling` is paper, bags, clothes and things picked up. What a script asks for with * sound isn't changed.
export const LEVELS = { footsteps: 0, backgrounds: 0, reactions: 0, handling: 0 };
// Which place has which background. Places that aren't listed (a page close up, a plain color) keep what was playing.
const PLACE = {
  room: 'home', nightroom: 'home', kitchen: 'home', class: 'home', clinic: 'hall', museum: 'hall', corridor: 'hall', stage: 'hall', lostoffice: 'home', library: 'reading', lift: 'motor', liftopen: 'hall',
  office: 'office', cafe: 'cafe', shop: 'konbini', station: 'platform', platform: 'platform', gate: 'platform', carriage: 'train', oldcarriage: 'train', cab: 'train', street: 'evening', park: 'birds', paving: 'birds', shrine: 'birds',
  onsen: 'stream', lake: 'stream', beach: 'waves', nightsea: 'waves', mountain: 'wind', oldline: 'wind', oldlineopen: 'wind', snow: 'wind', night: 'crickets', nightfield: 'crickets', rain: 'rain', rainy: 'rain',
};
const INDOORS = new Set('room nightroom kitchen class clinic museum corridor stage lostoffice library lift liftopen office cafe shop carriage oldcarriage cab'.split(' '));
const inside = bg => INDOORS.has(bg) || !!SET_SOUND[bg]?.inside;
export const placeNoise = x => { const own = SET_SOUND[x.bg]?.noise || PLACE[x.bg]; if (!own) return null; if (inside(x.bg)) return own; if (x.weather === 'rain') return 'rain'; if (x.weather === 'wind' || x.weather === 'snow') return 'wind'; return x.time === 'night' && own === 'birds' ? 'crickets' : own; };
// The background just before step i of scene s. One that the script chose lasts until it chooses another or the story moves to a different place.
export function noiseAt(scenes, s, i = 0) {
  let noise = 'none', here = null; const run = steps => { for (const t of steps) if (t.t === 'noise') noise = t.name; };
  scenes.slice(0, s + 1).forEach((x, n) => { const own = placeNoise(x); if (own && own !== here) { here = own; noise = own; } run(n < s ? x.steps : x.steps.slice(0, i)); }); return noise;
}
const FLOOR = { room: 'soft', nightroom: 'soft', kitchen: 'wood', class: 'wood', library: 'wood', lostoffice: 'wood', stage: 'wood', shrine: 'stone', street: 'stone', paving: 'stone', park: 'grass', mountain: 'grass', lake: 'grass', nightfield: 'grass', night: 'grass', oldline: 'gravel', oldlineopen: 'gravel', beach: 'sand', nightsea: 'sand', snow: 'snow', carriage: 'train', oldcarriage: 'wood', cab: 'train', rain: 'wet' };
// Each character moves in their own way, whatever the floor: paws, wheels, a slow slide, flat feet. The rest are heavier or lighter on the same floor.
const GAIT = { mike: 'paw', ponkotsu: 'wheel', maimai: 'slide', penda: 'flap' }, WEIGHT = { kumada: .78, boss: .9, kid: 1.3, mimi: 1.2, gran: 1.06, mei: 1.08 };
export const rolls = name => name === 'ponkotsu' || name === 'maimai';
export const footstep = (name, x, run, feet) => ({ name: 'step-' + (GAIT[name] || (/^(slippers|socks)$/.test(feet) ? 'soft' : x.weather === 'rain' && !inside(x.bg) ? 'wet' : SET_SOUND[x.bg]?.floor || FLOOR[x.bg] || 'hard')), soft: run ? .9 : .65, pitch: WEIGHT[name] || 1, more: LEVELS.footsteps });
const REACT = { happy: 'char-happy', hop: 'char-happy', clap: 'clap-twice', cheer: 'char-happy', nod: 'char-nod', love: 'char-aww', proud: 'points', laugh: 'char-giggle', relieved: 'char-aww', tilt: 'char-puzzled', encourage: 'char-nod', thinking: 'char-puzzled', surprised: 'char-surprised', worried: 'char-puzzled', shy: 'char-aww', sleepy: 'char-sleepy', wave: 'char-hello', bow: 'cloth' };
export const reaction = (name, who) => ({ name: who === 'mike' && /^(love|happy)$/.test(name) ? 'purr' : who === 'ponkotsu' && /^(happy|hop|surprised|cheer)$/.test(name) ? 'robot-beep' : REACT[name], soft: .5, more: LEVELS.reactions });
const PAPER = /^(paper|blank|bill|letter|map|receipt|slip|memo|form|name|train|resign|ticket|oldticket|photo|oldphoto|classphoto|card|envelope|book|stampbook|openbook|sketchbook|scroll|calendar)/, BAG = /^(bag|taiyakibag|mailbag|envelopebag|plasticbag|basket|trash)/;
const held = q => JSON.stringify((!q?.hold ? [] : typeof q.hold[0] === 'string' ? [q.hold] : q.hold).map(v => v[0]).sort());
// What it sounds like when somebody changes what they hold, wear or how they stand. Nothing, if nothing like that changed.
export const rustle = (was, now) => { const s = handled(was, now); return s && { ...s, more: LEVELS.handling }; };
function handled(was, now) {
  const a = held(was), b = held(now), fresh = JSON.parse(b).find(n => !a.includes(`"${n}"`));
  if (fresh) return { name: PAPER.test(fresh) ? 'paper' : BAG.test(fresh) ? 'plastic-bag' : fresh === 'umbrella' ? 'umbrella-open' : 'pick-up', soft: .55 };
  if (a !== b) return { name: PAPER.test(JSON.parse(a)[0] || '') ? 'paper' : 'put-down', soft: .5 };
  if ((was?.pose || '') !== (now?.pose || '')) { const p = now?.pose || 'stand'; if (p === 'jump') return { name: 'step-hop', soft: .8 }; if (p === 'fall' || p === 'lie') return { name: 'thump', soft: .5 }; if (!/^(walk|run|fly)$/.test(p)) return { name: 'cloth', soft: .4 }; }
  return (was?.wear || '') !== (now?.wear || '') || (was?.hat || '') !== (now?.hat || '') ? { name: 'cloth', soft: .5 } : null;
}
// Whether the script has a sound of its own right beside this step, so that the two don't play on top of each other.
export const covered = (steps, i) => [i - 1, i + 1, i + 2].some(n => steps[n]?.t === 'sound') || steps[i + 1]?.t === 'react' && steps[i]?.t === 'fig';
