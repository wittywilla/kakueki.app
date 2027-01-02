// Arms for the animals in town, drawn in one place so everyone's match. No imports, so react.js can use it on the server too.
//
//   animal('bear', x, y, 1, '', feet, '', 'wave')          both arms do the same
//   animal('bear', x, y, 1, '', feet, '', 'down wave')     the arm on the left of the picture, then the one on the right
//   animal('bear', x, y, 1, '', feet, '', '-20,30 hold')   a spot for the paw instead, in the animal's own units (shoulders at 15,26, feet at 58)
//
// Leave it out and nobody has arms, as in every scene drawn before this. To hold something, draw it at the paw: under it in the picture, so the paw goes over it.
// Each pose: where the paw is, the way the elbow bends, and 1 if the arm comes in front of the body. They're for the right of the picture and are mirrored for the left.
export const ARMS = {
  down: [[29, 45], [31, 34]], wave: [[34, 1], [33, 23]], up: [[33, -15], [36, 14]], reach: [[42, 27], [30, 36]], give: [[38, 40], [27, 40]],
  hip: [[20, 44], [38, 37], 1], hold: [[9, 39], [26, 44], 1], together: [[3.5, 34], [25, 45], 1], chin: [[9, 18], [28, 40], 1], mouth: [[5, 14], [28, 38], 1],
};
const SHOULDER = [15, 26], SHADE = 'stroke="#2A1A1A" stroke-opacity=".13"', f1 = n => +n.toFixed(1), isSpot = s => /^-?[\d.]+,-?[\d.]+$/.test(s);
// One arm. side is -1 for the left of the picture. Gives [is it in front of the body, the drawing]. It's the fur colour a touch darker, so it shows against the body and the tail without an outline.
export function arm(kind, pose, side, fur) {
  const spot = isSpot(pose) && pose.split(',').map(Number), [at, bend, front] = spot ? [[spot[0] * side, spot[1]], null, Math.abs(spot[0]) < 23 && spot[1] > 20 ? 1 : 0] : ARMS[pose] || ARMS.down;
  const [sx, sy] = SHOULDER, [hx, hy] = at, [ex, ey] = bend || [Math.max(hx, sx) * .55 + 15, (sy + hy) / 2 + 8]; let d, w = 11, fill = 'fill="none"';
  if (kind === 'penguin' && !front) { // a flipper: one piece, wide in the middle and narrow at the tip
    const a = Math.atan2(hy - sy, hx - sx), nx = -Math.sin(a), ny = Math.cos(a), wide = Math.min(9, Math.hypot(hx - sx, hy - sy) * .32), q = (x, y, n) => `${f1(x + nx * n)} ${f1(y + ny * n)}`, mx = (sx + hx) / 2 + (ex - (sx + hx) / 2) * .4, my = (sy + hy) / 2 + (ey - (sy + hy) / 2) * .4;
    d = `M${q(sx, sy, 4)}Q${q(mx, my, wide)} ${hx} ${hy}Q${q(mx, my, -wide)} ${q(sx, sy, -4)}z`; w = 6; fill = '';
  } else d = `M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`;
  const line = `stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`, art = `<path d="${d}" ${fill || `fill="${fur}"`} stroke="${fur}" ${line}/>` + (fill ? `<path d="${d}" fill="none" ${SHADE} ${line}/>` : `<g opacity=".13"><path d="${d}" fill="#2A1A1A" stroke="#2A1A1A" ${line}/></g>`);
  return [front, `<g class="a-arm ${side < 0 ? 'l' : 'r'}" style="transform-origin:${sx * side}px ${sy}px">${side < 0 ? `<g transform="scale(-1 1)">${art}</g>` : art}</g>`];
}
// Both arms as [behind the body, in front of it].
export function bothArms(kind, poses, fur) {
  if (!poses) return ['', '']; const [a, b] = poses.split(' '), r = b || a, l = !b && isSpot(a) ? a.replace(/^(-?)/, (_, m) => (m ? '' : '-')) : a, all = [arm(kind, l, -1, fur), arm(kind, r, 1, fur)];
  return [0, 1].map(front => { const s = all.filter(x => (x[0] || 0) === front).map(x => x[1]).join(''); return s && `<g class="a-arms">${s}</g>`; });
}
