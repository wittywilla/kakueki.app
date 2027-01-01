// Some computers, mostly Linux ones, have no Japanese letters at all and draw boxes instead. They get Kakueki's own font. Everyone else keeps the one they have, and downloads nothing.
// 一 is a single thin line. If it comes out tall, it's a placeholder box.
export function lacksJapanese() {
  try { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d', { willReadFrequently: true }); x.font = '40px "Hiragino Sans","Yu Gothic UI",system-ui,sans-serif'; x.textBaseline = 'middle'; x.fillText('一', 8, 32);
    const d = x.getImageData(0, 0, 64, 64).data; let top = 64, low = 0; for (let y = 0; y < 64; y++) for (let i = 0; i < 64; i++) if (d[(y * 64 + i) * 4 + 3] > 60) { top = Math.min(top, y); low = Math.max(low, y); } return low < top || low - top > 16; } catch { return false; }
}
export async function japaneseFont() {
  if (!lacksJapanese()) return false; const f = new FontFace('Noto Sans JP', `url(${new URL('./fonts/noto-sans-jp.woff2', import.meta.url)}) format("woff2")`, { weight: '100 900', display: 'swap' }); document.fonts.add(f);
  try { await f.load(); return true; } catch { return false; }
}
