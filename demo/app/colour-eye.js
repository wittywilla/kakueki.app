// How different two colours look, to people with ordinary colour vision and with the common kinds of colour blindness.
// Colour trains uses it to choose which trains may stand next to each other, and the tests use it to check every one.
const lin = v => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
const rgb = hex => [1, 3, 5].map(i => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
// Full colour blindness of each kind, in linear light: Machado, Oliveira and Fernandes (2009). Browsers' own simulations use the same numbers.
const EYES = {
  ordinary: null,
  protan: [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]],
  deutan: [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.01182, .04294, .968881]],
  tritan: [[1.255528, -.076749, -.178779], [-.078411, .930809, .147602], [.004733, .691367, .3039]],
};
export const KINDS = Object.keys(EYES);
export const lab = (hex, kind = 'ordinary') => {
  let c = rgb(hex); if (EYES[kind]) c = EYES[kind].map(r => Math.min(1, Math.max(0, r[0] * c[0] + r[1] * c[1] + r[2] * c[2])));
  const [x, y, z] = [[.4124564, .3575761, .1804375, .95047], [.2126729, .7151522, .072175, 1], [.0193339, .119192, .9503041, 1.08883]].map(([a, b, d, w]) => { const t = (a * c[0] + b * c[1] + d * c[2]) / w; return t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; });
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
// CIEDE2000: about 1 is the smallest difference anyone notices side by side.
export function difference([L1, a1, b1], [L2, a2, b2]) {
  const R = Math.PI / 180, C = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2, G = .5 * (1 - Math.sqrt(C ** 7 / (C ** 7 + 25 ** 7))), p1 = a1 * (1 + G), p2 = a2 * (1 + G), C1 = Math.hypot(p1, b1), C2 = Math.hypot(p2, b2);
  const hue = (b, a) => (a || b ? (Math.atan2(b, a) / R + 360) % 360 : 0), h1 = hue(b1, p1), h2 = hue(b2, p2), none = !(C1 * C2); let dh = none ? 0 : h2 - h1; if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  const H = none ? h1 + h2 : Math.abs(h1 - h2) <= 180 ? (h1 + h2) / 2 : (h1 + h2 + (h1 + h2 < 360 ? 360 : -360)) / 2, L = (L1 + L2) / 2, M = (C1 + C2) / 2, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 * R);
  const T = 1 - .17 * Math.cos((H - 30) * R) + .24 * Math.cos(2 * H * R) + .32 * Math.cos((3 * H + 6) * R) - .2 * Math.cos((4 * H - 63) * R), SL = 1 + .015 * (L - 50) ** 2 / Math.sqrt(20 + (L - 50) ** 2), SC = 1 + .045 * M, SH = 1 + .015 * M * T;
  const RT = -2 * Math.sqrt(M ** 7 / (M ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((H - 275) / 25) ** 2)) * R), l = (L2 - L1) / SL, c = (C2 - C1) / SC, k = dH / SH;
  return Math.sqrt(l * l + c * c + k * k + RT * c * k);
}
const seen = new Map();
// The difference for each kind of sight.
export function looks(a, b) { const k = a < b ? a + b : b + a; if (!seen.has(k)) seen.set(k, Object.fromEntries(KINDS.map(v => [v, difference(lab(a, v), lab(b, v))]))); return seen.get(k); }
// Far enough apart to tell at a glance: 20 with ordinary sight and 11 with each kind of colour blindness.
export const CLEAR = { ordinary: 20, protan: 11, deutan: 11, tritan: 11 };
export const apart = (a, b) => KINDS.every(k => looks(a, b)[k] >= CLEAR[k]);
