// Turns a release's files into the Download page and the cards on the front page. Anything without a real file is left out.
const MB = n => Math.round(n / 1e6) + ' MB', OK = /^https:\/\/github\.com\/wittywilla\/Kakueki\/releases\/download\/[\w./-]+$/;
// Whether an app works alone or needs a server, said beside it so nobody has to guess. Both kinds can connect to one.
const ALONE = ['alone', 'Everything inside', 'No server needed.'], NEEDS = ['needs', 'Needs a server', 'Connects to Kakueki on your computer, or opens the demo.'];
const kind = k => `<p class="kind ${k[0]}"><b>${k[1]}</b></p>`;
// Each group is one line on the page: who it's for, then its files as [ending, what the button says]. The first is the one most people want.
const pc = (arch, name, hint, ...files) => ({ arch, name, hint, files }), two = (a, b) => [[a, 'Installer'], [b, 'Portable']];
const linux = a => [[`linux-${a}.deb`, 'Ubuntu, Debian, Mint'], [`linux-${a}.rpm`, 'Fedora, openSUSE'], [`linux-${a}.pkg.tar.zst`, 'Arch, Manjaro'], [`linux-${a}.flatpak`, 'Flatpak'], [`linux-${a}.snap`, 'Snap'], [`linux-${a}-portable.AppImage`, 'Portable']];
const SYSTEMS = [
  ['Mac', 'mac', 'macOS 13 or later', [pc('arm', 'Apple silicon', 'M1 or newer', ...two('mac-apple-silicon.dmg', 'mac-apple-silicon-portable.zip')), pc('x86', 'Intel', 'Most Macs from before 2020', ...two('mac-intel.dmg', 'mac-intel-portable.zip'))]],
  ['Windows', 'windows', 'Windows 10 and 11', [pc('x86', '64-bit', 'Almost every PC', ...two('windows-x64-setup.exe', 'windows-x64-portable.exe')), pc('arm', 'ARM', 'Snapdragon PCs', ...two('windows-arm64-setup.exe', 'windows-arm64-portable.exe'))]],
  ['Linux', 'linux', 'Choose the button for your kind of Linux', [pc('x86', '64-bit', 'Most computers', ...linux('x64')), pc('arm', 'ARM', 'Such as a Raspberry Pi with a 64-bit system', ...linux('arm64'))]],
  ['Android', 'android', 'Android 8 or later', [pc('', 'Phones and tablets', '', ['android.apk', 'Get the app'], ['android-test.apk', 'Get the test app'])]],
  ['iPhone and iPad', 'ios', 'Official apps are planned for later. There’s no date yet', [pc('', 'iPhone and iPad', '', ['ios.ipa', 'Get the app'])]],
];
const shape = a => a && OK.test(a.url) ? { url: a.url, size: MB(a.size), type: /(\.pkg\.tar\.zst|\.\w+)$/.exec(a.name)[0] } : null;
const file = (assets, re) => shape(assets.find(x => re.test(x.name)));
// The full app and Kakueki Lite have the same endings, so the beginning of the name decides.
const pick = (assets, end, lite) => shape(assets.find(x => /^Kakueki-Lite-/.test(x.name) === lite && /^Kakueki-/.test(x.name) && x.name.endsWith('-' + end) && !/unsigned|debug/i.test(x.name)));
export function downloads(assets = []) {
  const split = assets.some(a => /^Kakueki-Lite-.*android/.test(a.name)); // until there's a Lite app, the Android app is the one that needs a server
  return SYSTEMS.map(([name, id, needs, groups]) => {
    const editions = [false, true].map(lite => ({ lite, kind: lite || (id === 'android' && !split) ? NEEDS : ALONE, groups: groups.map(g => ({ ...g, lite, files: g.files.map(([end, word]) => { const f = pick(assets, end, lite); return f && { ...f, word }; }).filter(Boolean) })).filter(g => g.files.length) })).filter(e => e.groups.length);
    return { name, id, needs, editions, kind: editions[0]?.kind };
  }).filter(s => s.editions.length);
}
export const extras = (assets = []) => ({ server: file(assets, /^kakueki-\d[\w.-]*\.zip$/), sums: file(assets, /^SHA256SUMS\.txt$/) });

// The front page: one card for each system, leading to its part of the Download page.
export const shelf = list => list.length ? `<div class="gets"><h3>Where will you study?</h3><ul>${list.map(s => `<li class="get-${s.id}"><h4>${s.name}</h4>${kind(s.kind)}<a class="btn" href="/download/#${s.id}">Get it<span class="vh"> for ${s.name}</span></a></li>`).join('')}</ul></div>` : '';

const button = (f, word, who, cls = '') => f ? `<a class="btn${cls}" href="${f.url}"><span>${word}<span class="vh"> for ${who}</span></span><small>${f.type}, ${f.size}</small></a>` : '';
const row = (s, g) => `<li class="dl-row${g.files.length > 2 ? ' many' : ''}"${g.arch ? ` data-arch="${g.arch}"` : ''}${g.lite ? ' data-lite' : ''}><div class="dl-who"><b>${g.name}</b>${g.hint && `<span>${g.hint}</span>`}</div><div class="dl-acts">${g.files.map((f, i) => button(f, f.word, `${g.lite ? 'Kakueki Lite, ' : ''}${s.name}, ${g.name}`, i ? ' pale' : '')).join('')}</div></li>`;
const edition = (s, e) => `<div class="dl-ed"><h3>Kakueki${e.lite ? ' Lite' : ''}</h3>${kind(e.kind)}<p>${e.lite ? 'A much smaller app for people who already have a Kakueki server. It can’t do anything without one.' : e.kind === ALONE ? 'The whole course works on its own. You can connect it to a server if you like.' : e.kind[2]}</p></div><ul class="dl-rows">${e.groups.map(g => row(s, g)).join('')}</ul>`;
const FIRST = {
  mac: d => `<ol><li>Open the .dmg and drag Kakueki into Applications. For the portable version, unzip it and move Kakueki to where you’ll keep it.</li><li>Open it. Your Mac says it can’t check the app, so press <b>Done</b>.</li><li>Go to <b>System Settings</b>, then <b>Privacy &amp; Security</b>. Scroll down and press <b>Open Anyway</b>.</li></ol><p>You do this once for each version. Kakueki doesn’t have a paid Apple certificate yet, so only do it with a file from this page.</p><p><b>Which chip do I have?</b> Open the Apple menu and choose <b>About This Mac</b>. If it says M1, M2 or another M, choose Apple silicon.</p>`,
  windows: d => `<ol><li>Open the file you downloaded.</li><li>If a blue window says “Windows protected your PC”, press <b>More info</b>, then <b>Run anyway</b>.</li></ol><p>The installer doesn’t need an administrator. Kakueki doesn’t have a paid Microsoft certificate yet, so only do this with a file from this page.</p>`,
  linux: d => `<ul><li><b>Package for your system:</b> open it with your software app.</li><li><b>Portable AppImage:</b> in its file properties, allow it to run as a program, then open it.</li></ul><p>On Ubuntu 24.04 and later, choose the .deb. The portable version runs without one of its safety features there.</p>`,
  android: d => `<ol><li>Open the file on your phone or tablet.</li><li>Android asks whether to allow installs from that app. Allow it this once.</li></ol><p>This is a test app. A later signed version won’t install over it, so you’ll need to remove this one first.</p>`,
  ios: () => `<ol><li>Install AltStore on your iPhone or iPad, using a Mac or Windows computer.</li><li>Download the .ipa on your device, then open it in AltStore.</li></ol><p>With a free Apple ID, AltStore has to refresh the app every 7 days. Your progress stays when it does.</p>`,
};
// On iPhone and iPad the best way, for now, is your own server in the browser.
const web = (docs, connect) => `<div class="dl-ed"><h3>In your web browser</h3><p class="kind alone"><b>Best way for now</b></p><p>Run Kakueki on a computer you own, then open it on your iPhone or iPad. Your progress stays on that computer.</p></div>
<ol class="dl-steps"><li><b>Start your server.</b> <a href="${docs}/INSTALL.md#1-start-the-server">Set it up</a> on a Mac, Windows or Linux computer.</li><li><b>Let your devices in.</b> On that computer, open Kakueki and go to <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>. Let your home network in.</li><li><b>Scan the code.</b> Point your iPhone or iPad’s camera at the code on that page, then sign in.</li><li><b>Add it to your home screen.</b> In Safari, choose Share, then <b>Add to Home Screen</b>, and turn on <b>Open as Web App</b>.</li></ol>
<p><b>Away from home?</b> A private connection such as Tailscale or NetBird lets you reach your server from anywhere. <a href="${connect}">Follow the remote access guide</a>. It also covers https, which the microphone needs.</p>
<div class="dl-acts"><a class="btn" href="/open/"><span>Open my Kakueki</span></a><a class="btn pale" href="/demo/"><span>Play the demo</span></a></div>`;
const part = (i, id, name, sub, body) => `<section class="dl" id="${id}" data-name="${name}" aria-labelledby="dl-${id}"><header><span class="dl-no" aria-hidden="true">${i}</span><div><h2 id="dl-${id}">${name}</h2><p>${sub}</p></div></header>${body}</section>`;
// The list of platforms, like a station: one for each kind of device.
export function platforms(release, docs, connect) {
  const list = release.files, out = list.map((s, i) => [s.id, s.name, part(i + 1, s.id, s.name, s.needs + '.', `${s.id === 'ios' ? web(docs, connect) + '<h3 class="dl-or">Or install an app with AltStore</h3>' : ''}${s.editions.map(e => edition(s, e)).join('')}<details><summary>Opening it the first time</summary>${FIRST[s.id]()}<p><a href="${docs}/${{ android: 'MOBILE.md#android', ios: 'ALTSTORE.md' }[s.id] || 'DESKTOP.md#2-open-it-the-first-time'}">Read the full guide</a></p></details>`)]);
  if (!list.some(s => s.id === 'ios')) out.push(['ios', 'iPhone and iPad', part(out.length + 1, 'ios', 'iPhone and iPad', 'Official apps are planned for later. There’s no date yet.', web(docs, connect))]);
  out.push(['server', 'Your own server', part(out.length + 1, 'server', 'Your own server', 'Optional. For several devices, a family, or changing the lessons.', `<ul class="dl-rows">${release.server ? `<li class="dl-row"><div class="dl-who"><b>Mac, Windows or Linux</b><span>You’ll need Node.js 22.13 or later, which is free.</span></div><div class="dl-acts">${button(release.server, 'Server files', 'Mac, Windows or Linux')}<a class="btn pale" href="${docs}/INSTALL.md#1-start-the-server"><span>How to set it up</span></a></div></li>` : ''}<li class="dl-row"><div class="dl-who"><b>Docker</b><span>Nothing else to install.</span></div><div class="dl-acts"><a class="btn pale" href="${docs}/INSTALL.md#docker"><span>Docker guide</span></a></div></li></ul><p class="dl-note">Every Kakueki app can connect to a server, including the ones with everything inside.</p>`)]);
  return { nav: out.map(([id, name]) => `<a href="#${id}">${name}</a>`).join(''), body: out.map(x => x[2]).join('\n') };
}
