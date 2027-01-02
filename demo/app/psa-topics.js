// Which notices, stories and stamps this account may see. Everything that picks, lists, counts or opens one goes through here. The rule is mayShow() in psa-sets.js.
import { S } from './core.js';
import { mayShow } from './psa-sets.js';
export const shown = x => mayShow(x, S.data?.controls);
// What may be suggested, and what counts towards a total. Optional ones never do either.
export const counted = list => list.filter(x => shown(x) && !x.optional);
