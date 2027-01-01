// Whether each app works alone or needs a server, said on its card so nobody has to guess.
const ALONE = ['alone', 'Everything inside', 'No server needed.'], NEEDS = ['needs', 'Needs a server', 'Connects to Kakueki on your computer, or opens the demo.'];
const KIND = { mac: ALONE, windows: ALONE, linux: ALONE, android: NEEDS };
// Turns a release's files into the download buttons. A system is only shown if its files are really there.
const MB = n => Math.round(n / 1e6) + ' MB', OK = /^https:\/\/github\.com\/wittywilla\/Kakueki\/releases\/download\/[\w./-]+$/;
const SYSTEMS = [
  ['Mac', 'mac', [[/mac-apple-silicon\.dmg$/, 'Apple silicon'], [/mac-intel\.dmg$/, 'Intel'], [/mac-apple-silicon-portable\.zip$/, 'Portable, Apple silicon'], [/mac-intel-portable\.zip$/, 'Portable, Intel']]],
  ['Windows', 'windows', [[/windows-x64-setup\.exe$/, 'Installer'], [/windows-x64-portable\.exe$/, 'Portable']]],
  ['Linux', 'linux', [[/linux-x64\.deb$/, 'Ubuntu and Debian'], [/linux-x64-portable\.AppImage$/, 'Portable AppImage'], [/linux-arm64\.deb$/, 'ARM, Ubuntu and Debian'], [/linux-arm64-portable\.AppImage$/, 'ARM, portable AppImage']]],
  ['Android', 'android', [[/android\.apk$/, 'App (.apk)'], [/android-test\.apk$/, 'Test app (.apk)']]],
];
export function downloads(assets = []) {
  return SYSTEMS.map(([name, id, kinds]) => ({ name, id, files: kinds.map(([re, label]) => { const a = assets.find(x => re.test(x.name) && !/unsigned|debug/i.test(x.name)); return a && OK.test(a.url) ? { label, url: a.url, size: MB(a.size) } : null; }).filter(Boolean) })).filter(s => s.files.length);
}
export const shelf = list => list.length ? `<div class="gets"><h3 id="get-h">Get the app</h3><ul aria-labelledby="get-h">${list.map(s => `<li class="get-${s.id}"><h4>${s.name}</h4><p class="kind ${KIND[s.id][0]}"><b>${KIND[s.id][1]}</b> ${KIND[s.id][2]}</p>${s.files.map((f, i) => `<a class="btn small${i ? ' pale' : ''}" href="${f.url}"><span class="vh">${s.name}: </span>${f.label} <small>${f.size}</small></a>`).join('')}</li>`).join('')}</ul><p class="which">Want to study on several devices, share with family or edit the lessons? <a href="https://github.com/wittywilla/Kakueki/blob/alpha/docs/INSTALL.md">Set up a server</a>. It’s optional on a computer.</p></div>` : '';
