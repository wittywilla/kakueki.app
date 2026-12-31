// FSRS-5: models each memory with a stability (days until recall falls to 90%) and a difficulty (1-10).
const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5, FACTOR = 19 / 81, DAY = 86400000;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const initD = g => W[4] - Math.exp(W[5] * (g - 1)) + 1;
export const recall = (s, days) => Math.pow(1 + FACTOR * Math.max(0, days) / s, DECAY);
export const interval = (s, target) => (s / FACTOR) * (Math.pow(target, 1 / DECAY) - 1);

// rating: 1 again, 2 hard, 3 good, 4 easy
export function review(card, rating, now, target = 0.9) {
  const g = clamp(Math.round(rating), 1, 4);
  let s, d;
  if (!card) { s = W[g - 1]; d = clamp(initD(g), 1, 10); }
  else {
    const days = Math.max(0, (now - card.last) / DAY), r = recall(card.s, days);
    const next = card.d + (-W[6] * (g - 3)) * (10 - card.d) / 9;
    d = clamp(W[7] * initD(4) + (1 - W[7]) * next, 1, 10);
    if (days < 1) s = card.s * Math.exp(W[17] * (g - 3 + W[18]));
    else if (g === 1) s = Math.min(card.s, W[11] * Math.pow(card.d, -W[12]) * (Math.pow(card.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
    else s = card.s * (1 + Math.exp(W[8]) * (11 - card.d) * Math.pow(card.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
    // Repeating a card several times in one sitting must not inflate how long it is assumed to last.
    if (days < 1 && g > 1) s = Math.min(s, card.s * 1.15);
  }
  s = clamp(s, 0.05, 36500);
  let wait = g === 1 ? 10 / 1440 : Math.max(0.5, interval(s, target));
  if (!card && g < 4) wait = Math.min(wait, 1);
  return { s, d, last: now, due: Math.round(now + wait * DAY), reps: (card?.reps || 0) + 1, lapses: (card?.lapses || 0) + (g === 1 && card ? 1 : 0), rating: g };
}
