// Which game belongs to which side quest. Each one gives back the ending you reached.
import { remoteGame } from './karaoke-game.js';
import { singGame } from './karaoke-sing.js';
import { TALES } from './karaoke-tales.js';
import { shelfGame } from './drug-shelf.js';
import { lookGame } from './drug-guide.js';
import { DRUG_TALES } from './drug-tales.js';
import { tell } from './outing-talk.js';
export const STORIES = { ...TALES, ...DRUG_TALES };
export const GAMES = { 'k-remote': remoteGame, 'k-sing': singGame, 'y-shelf': shelfGame, 'y-look': lookGame, ...Object.fromEntries(Object.entries(STORIES).map(([id, by]) => [id, k => tell(k, by[k.lv])])) };
