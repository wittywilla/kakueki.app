// "Life in Japan": every side quest about how daily life works, and the lessons that lead into them. Each topic has a file of its own.
import { CARD_QUESTS, CARD_TRIPS } from './life-card.js';
import { ROAD_QUESTS, ROAD_TRIPS } from './life-roads.js';
import { SCHOOL_QUESTS, SCHOOL_TRIPS } from './life-school.js';
import { VISIT_QUESTS, VISIT_TRIPS } from './life-visit.js';
import { HOME_QUESTS, HOME_TRIPS } from './life-home.js';
import { YEAR_QUESTS, YEAR_TRIPS } from './life-year.js';
import { HOLY_QUESTS, HOLY_TRIPS } from './life-holy.js';
import { LESSON_QUESTS, LESSON_TRIPS } from './life-lesson.js';
import { DAY_QUESTS, DAY_TRIPS } from './life-days.js';
import { RITE_QUESTS, RITE_TRIPS } from './life-rites.js';
export const LIFE = [...CARD_QUESTS, ...ROAD_QUESTS, ...SCHOOL_QUESTS, ...LESSON_QUESTS, ...VISIT_QUESTS, ...HOLY_QUESTS, ...DAY_QUESTS, ...HOME_QUESTS, ...YEAR_QUESTS, ...RITE_QUESTS];
export const LIFE_TRIPS = { ...CARD_TRIPS, ...ROAD_TRIPS, ...SCHOOL_TRIPS, ...VISIT_TRIPS, ...HOME_TRIPS, ...YEAR_TRIPS, ...HOLY_TRIPS, ...LESSON_TRIPS, ...DAY_TRIPS, ...RITE_TRIPS };
