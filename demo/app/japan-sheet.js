// Where a place on Earth goes on the map of Japan. The sheet is 1000 wide and 1040 tall, and everything on it is to the same scale: about 1.8 km for each unit.
// Two groups of islands are moved closer so that the rest can be bigger: the Nansei Islands (Amami to Yonaguni), and Ogasawara.
const RAD = Math.PI / 180, SCALE = 3560;
const conic = (lon0, a, b) => { const t = f => Math.tan(Math.PI / 4 + f * RAD / 2), n = Math.log(Math.cos(a * RAD) / Math.cos(b * RAD)) / Math.log(t(b) / t(a)), F = Math.cos(a * RAD) * t(a) ** n / n; return (lon, lat) => { const r = F / t(lat) ** n, k = n * (lon - lon0) * RAD; return [r * Math.sin(k), r * Math.cos(k)]; }; };
const place = (p, [lon, lat], [x, y]) => { const c = p(lon, lat); return (a, b) => { const q = p(a, b); return [x + (q[0] - c[0]) * SCALE, y + (q[1] - c[1]) * SCALE]; }; };
export const SHEET = [1000, 1040];
export const FRAMES = [
  { id: 'main', has: (x, y) => y > 30.1 && !(x > 138 && y < 32), to: place(conic(136.5, 33, 44), [136.5, 38], [455, 560]) },
  { id: 'nansei', box: [8, 92, 432, 318], has: (x, y) => x > 122 && x < 130.3 && y > 23.9 && y < 28.7, to: place(conic(127, 24, 29), [126.5, 26.2], [226, 262]) },
  { id: 'ogasawara', box: [868, 850, 84, 120], has: (x, y) => x > 141.8 && x < 142.5 && y > 26.4 && y < 27.3, to: place(conic(142, 24, 29), [142.17, 26.87], [910, 920]) },
];
export const toSheet = (lon, lat) => (FRAMES.find(f => f.has(lon, lat)) || FRAMES[0]).to(lon, lat);
