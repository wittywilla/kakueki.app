// What you hear at My Station. Every sound comes from the shared library in sound.js: a name it doesn't have yet is silent, and its settings, loudness and limits apply here too.
// Nothing here is needed to follow what's happening. It's all on screen as well.
import { sfx, cue, ambience } from './sound.js';

// A browser keeps sounds back until the first tap or key, then lets them all out at once. So nothing plays by itself before that.
const touched = () => navigator.userActivation?.hasBeenActive !== false;
export const TRAIN = { in: 'train-pass', stop: 'tune-platform', shut: 'doors' };
export const trainSound = stage => { if (touched() && TRAIN[stage]) cue(TRAIN[stage]); };

// A character's small noise, from the reaction they show. Ponkotsu beeps and Mike is a cat; everybody else shares one set.
const SHOWN = { surprised: 'char-surprised', tilt: 'char-puzzled', thinking: 'char-puzzled', laugh: 'char-giggle', happy: 'char-happy', hop: 'char-happy', clap: 'char-happy', cheer: 'char-happy', love: 'char-happy', proud: 'char-happy', sleepy: 'char-sleepy' };
const OWN = { ponkotsu: 'robot-beep', mike: 'cat-meow' };
export const helloName = id => OWN[id] || 'char-hello';
export const feelingName = (id, feeling) => SHOWN[feeling] && (id === 'ponkotsu' ? OWN.ponkotsu : SHOWN[feeling]);
export const hello = id => { if (touched()) cue(helloName(id)); };
export const felt = (id, feeling) => { const n = feelingName(id, feeling); if (n) cue(n); };
export const munch = () => cue('munch');
// Maimai glides and Ponkotsu rolls, so neither has footsteps.
export const walksOff = id => !['maimai', 'ponkotsu'].includes(id) && sfx('footsteps');

// An activity can bring a background with it, such as 'festival' or 'crowd', for as long as it's on.
export const backgroundAt = (extras, m) => extras.find(x => x.sound && m >= x.from && m < x.to)?.sound || null;
let playing = null;
export const background = name => { if (name === playing || (name && !touched())) return; playing = name; ambience(name); };
