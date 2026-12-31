// Which app stores we may show a donate button in. See docs/DONATIONS.md.
const OPEN = ['github', 'itch', 'flathub'];
// Our own apps add "KakuekiApp/<version> (<store>)" to the browser's name. Any other wrapper is treated as a store app, to be on the safe side.
export function mayAsk(ua) {
  const app = /KakuekiApp\/\S+(?: \((\w+)\))?/.exec(ua); if (app) return OPEN.includes(app[1]);
  if (/; wv\)|Electron\/|Tauri|Valve Steam|EpicGamesLauncher|MSAppHost/i.test(ua)) return false;
  return !(/iPhone|iPad|iPod|Macintosh/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua)); // a web view inside an Apple app leaves out "Safari"
}
