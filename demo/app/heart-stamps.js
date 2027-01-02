// One stamp for each lesson in "How are you, really?". They show a thing from the story and say nothing about the person who earned it.
export const heartArt = ({ D, C, R, L, T, at, who, heart, star, door, clock, cup, brolly, sun, say, paper, steam }) => ({
  'h-feel': { done: ['Learned words for every kind of day', at(50, 50, 1.3, R(-22, -20, 44, 40, 3), L('M0-20v40M-22 0h44', 2.4)) + at(61, 38, .62, sun)] },
  'h-notok': { done: ['Learned to say when it isn\'t fine', at(50, 50, 1.5, brolly) + at(50, 76, .5, heart())] },
  'h-listen': { done: ['Learned to sit down and listen', who('mike', 36, 46, .85, 'joy') + who('bear', 64, 46, .85, 'ok', 'ink') + R(20, 64, 60, 5, 1, 'ink') + L('M28 69v8M72 69v8', 3)] },
  'h-words': { done: ['Found kinder words', at(50, 58, 1.6, cup) + at(49, 32, 1, steam)] },
  'h-tell': { done: ['Learned to ask for time', at(40, 52, 1.35, door) + at(70, 42, .8, say('あの…', 30))] },
  'h-visit': { done: ['Followed a first appointment', at(34, 40, .95, clock(10, 0)) + at(60, 60, 1.1, R(-20, -12, 40, 24, 3), T(0, 6, '12', 18))] },
  'h-form': { done: ['Read a form from top to bottom', at(44, 50, 1.55, paper('')) + [40, 50, 60].map(y => C(38, y, 2.6) + C(46, y, 2.6) + C(54, y, 2.6)).join('') + at(70, 56, 1, D('M-3-18h6v28l-3 7l-3-7z', 'ink'))] },
});
export const heartShapes = ({ poly, wavy, soft }) => ({ 'h-feel': ['#2F7F8C', soft(6)], 'h-notok': ['#4A5FA5', wavy(9, 2)], 'h-listen': ['#2F6B3A', () => 46], 'h-words': ['#A3421A', wavy(14, 1.8)], 'h-tell': ['#6B4A9E', soft(4)], 'h-visit': ['#0F6E6E', poly(8)], 'h-form': ['#3F5560', soft(9)] });
