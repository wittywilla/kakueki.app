// All the "daily" side quests, in the order they're shown.
import './daily-rooms.js';
import { TRASH } from './daily-trash.js';
import { KONBINI } from './daily-konbini.js';
import { SUPA } from './daily-supa.js';
import { TOWN } from './daily-town.js';
import { TOWN2 } from './daily-town2.js';
import { SHIFTS } from './daily-shift.js';
export const DAILY = [...KONBINI, ...SUPA, ...SHIFTS, ...TOWN, ...TOWN2, ...TRASH];
