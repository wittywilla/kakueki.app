import { THINGS } from './things.js';
import { WORDS } from './goods.js';
export const EARN = { answer: 1, tap: 10, journey: 30, exam: 20, ending: 15 };
export const SHOP = [
  { id: 'cap', type: 'hat', name: 'Stationmaster cap', price: 0 }, { id: 'bow', type: 'hat', name: 'Red ribbon', price: 60 }, { id: 'sakura', type: 'hat', name: 'Cherry blossom', price: 100 },
  { id: 'onigiri', type: 'hat', name: 'Rice ball', price: 150 }, { id: 'phones', type: 'hat', name: 'Headphones', price: 220 }, { id: 'crown', type: 'hat', name: 'Golden crown', price: 500 },
  { id: 'scarf', type: 'hat', name: 'Conductor scarf', days: 7 }, { id: 'kabuto', type: 'hat', name: 'Samurai helmet', days: 100 },
  // Each design needs a drawing in ART (card.js) and its colours in card.css.
  { id: 'sky', type: 'design', name: 'Platform blue', price: 0 }, { id: 'petal', type: 'design', name: 'Petals', price: 80 }, { id: 'matcha', type: 'design', name: 'Matcha', price: 80 },
  { id: 'linemap', type: 'design', name: 'Line map', price: 100 }, { id: 'kingyo', type: 'design', name: 'Goldfish', price: 120 }, { id: 'rain', type: 'design', name: 'Rainy platform', price: 140 },
  { id: 'night', type: 'design', name: 'Last train', price: 160 }, { id: 'yabane', type: 'design', name: 'Arrow feathers', price: 180 }, { id: 'asanoha', type: 'design', name: 'Hemp leaf', price: 200 },
  { id: 'wave', type: 'design', name: 'Seigaiha waves', price: 240 }, { id: 'fuji', type: 'design', name: 'Evening Fuji', price: 300 },
  { id: 'gold', type: 'design', name: 'Green Car gold', days: 30 },
].map(x => { const [ja, note, ex] = WORDS[x.id]; return { ...x, ja, note, ex }; }).concat(THINGS); // and everything for My Room, Mike, the card and My Station
// What's put on or switched to as soon as it's chosen, and kept in the settings under its type. Everything else is only owned.
export const WORN = ['hat', 'outfit', 'glasses', 'neck', 'bag', 'design', 'case', 'charm', 'beep', 'gate'];
export const isFree = x => x.price === 0;
// Streak gifts: reached by the number of study days in the current streak. A gap pauses the streak, so none can be missed.
export const MILESTONES = [
  { days: 3, points: 30, name: 'First transfer' }, { days: 7, points: 70, gift: 'scarf', name: 'One week' }, { days: 14, points: 100, name: 'Two weeks' },
  { days: 30, points: 200, gift: 'gold', name: 'One month' }, { days: 60, points: 300, name: 'Two months' }, { days: 100, points: 500, gift: 'kabuto', name: '100 days' },
];
export const GOAL = 20, GOAL_POINTS = 15;
