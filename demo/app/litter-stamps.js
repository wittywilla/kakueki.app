// Stamps for the trash stories, drawn with the pieces in stamps.js: [how it was earned, the picture].
export const litterArt = ({ D, C, E, R, L, T, at, tilt, who, heart, tick, burst, bin }) => {
  const sack = D('M-10 13q-5-3-3-10q2-8 8-10h10q6 2 8 10q2 7-3 10z', 'wash') + D('M-5-8l-4-7q5 1 6 3q3-3 6 0q1-2 6-3l-4 7z') + L('M-5-7.500h10', 2.6);
  const crow = D('M-17-5q7-3 11-3q4-8 13-8q9 1 9 8l8 3l-8 2q-2 9-12 9q-9 0-13-6q-5-1-8-5z', 'ink') + C(8, -9, 1.3, 'cut') + L('M-1 6v6M5 6v6', 2), net = D('M-20 13q1-26 12-28h16q11 2 12 28z') + L('M-17 3h34M-13-6h26M-10 13l5-27M0 13v-28M10 13l-5-27', 1.3);
  const truck = D('M-26 10v-16l6-9h6v25z', 'ink') + R(-14, -17, 24, 27, 1.5, 'wash') + D('M12 10v-22h8l7 11v11z') + C(-12, 12, 4.5, 'ink') + C(17, 12, 4.5, 'ink') + C(-12, 12, 1.5, 'cut') + C(17, 12, 1.5, 'cut');
  const pack = D('M-15 15q-4-20 2-27q13-7 26 0q6 7 2 27z', 'wash') + R(-9, 1, 18, 11, 2, 'ink') + L('M-5-14q0-6 5-6t5 6', 2.4), pet = D('M-6-12h12v22q0 3-3 3h-6q-3 0-3-3z', 'wash') + R(-3, -18, 6, 5, 1, 'ink') + R(-6, -4, 12, 8, 0, 'ink'), rod = L('M26 76L58 24', 3) + L('M58 24L60 36', 1.3) + L('M70 72q5-4 10 0M44 74q7-4 14 0t12 0', 2), can = D('M-15-14h30l-3 30h-24z', 'wash') + R(-17, -18, 34, 5, 2, 'ink') + L('M-6-10l1 23M6-10l-1 23', 1.5);
  const glass = D('M-9-11h18l-3 21h-12z', 'wash') + R(-11, -14, 22, 4, 1, 'ink') + L('M2-14l4-9', 2), wrap = D('M0-18l20 33q-20 6-40 0z', 'wash') + D('M-15 6q15 5 30 0l5 9q-20 6-40 0z', 'ink') + L('M0-16v21', 2), couch = R(-22, -16, 44, 20, 6, 'wash') + R(-20, -3, 40, 11, 2, 'ink') + R(-27, -8, 9, 18, 3, 'ink') + R(18, -8, 9, 18, 3, 'ink') + L('M-20 10v4M20 10v4', 2.6);
  const flower = (x, y, k) => at(x, y, k, [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${E(0, -7, 4.5, 6, 'wash')}</g>`).join('') + C(0, 0, 2.6, 'ink'));
  return { 'g-bag': {
    net: ['Put the right trash out on the right morning, under the net', at(50, 57, 1.35, net) + at(50, 60, .8, sack) + at(50, 29, .7, heart())],
    crows: ['Left a bag out overnight, and met the crows', at(38, 57, 1.25, crow) + at(68, 60, 1, sack) + at(64, 31, .7, crow) + C(30, 76, 1.6, 'ink') + C(51, 77, 1.6, 'ink') + L('M38 77l6-2M58 78h5', 2)],
    sticker: ['Put cans out on burnable day', at(50, 51, 1.9, sack) + at(50, 58, 1, R(-16, -6, 32, 12, 1, 'ink'), T(0, 3.5, 'できません', 6, '#FFFBF0'))],
    fire: ['Saw what a battery can do inside a garbage truck', at(54, 62, 1.15, truck) + E(27, 42, 5, 4.5, 'wash') + E(32, 33, 7, 6, 'wash') + E(41, 24, 9, 7, 'wash') + D('M24 62q-5-7 1-13q1 4 3 4q0-6 5-9q0 6 3 9q2 7-4 10z', 'ink')],
  }, 'g-bottle': {
    pocket: ['Put the bottle in the right box, and took the rest home', at(50, 52, 1.5, pack) + at(74, 66, .5, heart())],
    splash: ['Left a bottle by the river, and it was caught', rod + at(60, 54, 1, pet)],
    tumble: ['Put one more on top of a full trash can', at(44, 58, 1.25, can) + D('M66 72l12-4l3 8l-12 4z', 'wash') + C(28, 76, 4, 'ink') + D('M56 26l10 3l-3 11l-10-3z', 'wash') + C(70, 48, 4, 'ink') + L('M50 20l-3-6M76 36l6-3', 2)],
    stuck: ['Pushed a bento container into the recycling box', R(32, 24, 36, 54, 3, 'wash') + C(42, 42, 6, 'ink') + C(58, 42, 6, 'ink') + tilt(50, 41, 1, -14, R(-17, -7, 34, 14, 2, 'ink'), R(-13, -3, 26, 3, 1, 'cut')) + L('M40 52v8M48 50v12', 3)],
  }, 'g-picnic': {
    tidy: ['Held out a bag instead of a lecture', at(50, 62, 1.25, sack) + flower(50, 29, 1.1)],
    flyer: ['Let a wrapper fly into the stationmaster', at(50, 52, 1.5, wrap) + L('M20 36q8-5 14 0M18 46q7-4 12 0', 2.2)],
    quiet: ['Said nothing, and one cup became twenty', [[30, 72], [43, 72], [56, 72], [69, 72], [36, 56], [50, 56], [63, 56], [43, 40], [57, 40], [50, 25]].map(([x, y]) => at(x, y, .62, glass)).join('')],
    loud: ['Was right, much too loudly', D('M26 42l12-4v22l-12-4z', 'ink') + D('M38 38l24-13v48l-24-13z', 'wash') + L('M68 38l9-5M69 49h11M68 60l9 5', 2.6)],
  }, 'g-sofa': {
    booked: ['Booked a day, and put the ticket on', at(50, 60, 1.2, couch) + tilt(50, 36, 1, -5, R(-17, -8, 34, 14, 1, 'wash'), T(0, 2.5, '予約', 9))],
    gift: ['Gave the sofa to someone who needed it', at(50, 60, 1.2, couch) + at(50, 32, .8, heart())],
    curb: ['Left the sofa in the street, and the crow moved in', at(50, 62, 1.2, couch) + at(50, 36, .8, crow)],
    forest: ['Gave the sofa to a truck that dumped it', D('M28 52l-11 0l11-26l11 26zM72 52l-11 0l11-26l11 26z', 'ink') + at(50, 64, 1, couch)],
  } };
};
export const litterShapes = ({ wavy, soft, poly }) => ({ 'g-bag': ['#9A4A17', wavy(7, 2.4)], 'g-bottle': ['#1F6E8C', soft(5)], 'g-picnic': ['#A23C63', wavy(5, 3)], 'g-sofa': ['#5B4A8A', poly(8)] });
