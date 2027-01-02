// Every quest about visiting and living in Japan, one for each topic. The quests are in files by subject.
import { more } from './abroad-kit.js';
import { HELP_QUESTS } from './abroad-help.js';
import { VISIT_QUESTS } from './abroad-visit.js';
import { TRIP_QUESTS } from './abroad-trip.js';
import { SETTLE_QUESTS } from './abroad-settle.js';
import { LIFE_QUESTS } from './abroad-life.js';
import VISIT_MORE from './abroad-visit-more.js';
import LIFE_MORE from './abroad-life-more.js';
import SETTLE_MORE from './abroad-settle-more.js';
import TRIP_MORE from './abroad-trip-more.js';
export const ABROAD_QUESTS = [...HELP_QUESTS, ...more(VISIT_QUESTS, VISIT_MORE), ...more(TRIP_QUESTS, TRIP_MORE), ...more(SETTLE_QUESTS, SETTLE_MORE), ...more(LIFE_QUESTS, LIFE_MORE)];
