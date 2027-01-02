// Turns a release's files into the Download page: which Kakueki to choose, then each device's files and how to set it up. Anything without a real file is left out.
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
export const extras = (assets = []) => ({ server: file(assets, /^(Kakueki-Server|kakueki)-\d[\w.-]*\.zip$/), sums: file(assets, /^SHA256SUMS\.txt$/), voice: file(assets, /^kakueki-voice-\w+\.bin$/) });

const button = (f, word, who, cls = '') => f ? `<a class="btn${cls}" href="${f.url}"><span>${word}<span class="vh"> for ${who}</span></span><small>${f.type}, ${f.size}</small></a>` : '';
const row = (s, g) => `<li class="dl-row${g.files.length > 2 ? ' many' : ''}"${g.arch ? ` data-arch="${g.arch}"` : ''}${g.lite ? ' data-lite' : ''}><div class="dl-who"><b>${g.name}</b>${g.hint && `<span>${g.hint}</span>`}</div><div class="dl-acts">${g.files.map((f, i) => button(f, g.lite ? f.word.replace('Get the', 'Get the Lite') : f.word, `${g.lite ? 'Kakueki Lite, ' : ''}${s.name}, ${g.name}`, i ? ' pale' : '')).join('')}</div></li>`;
const edition = (s, e, both) => `${both ? `<div class="dl-ed"><h4>Kakueki${e.lite ? ' Lite' : ''}</h4>${kind(e.kind)}${e.lite ? '<p>Only for people who have a server.</p>' : ''}</div>` : ''}<ul class="dl-rows">${e.groups.map(g => row(s, g)).join('')}</ul>`;
// Setting up is drawn as a line with a stop for each thing to do: [name, what to do, is it optional?].
const stop = ([t, d, opt]) => `<li${opt ? ' class="maybe"' : ''}><h3>${t}${opt && !t.endsWith('?') ? ' <small>if you like</small>' : ''}</h3>${d}</li>`, trip = stops => `<ol class="trip">${stops.filter(Boolean).map(stop).join('')}</ol>`;
const DEMO = ['Coming from the demo?', '<p>In the demo’s <b>Settings</b>, choose <b>Save my progress</b>. Then load that file here: choose <b>I’ve used the demo</b> when Kakueki asks where to start, or <b>Load progress</b> in Settings later.</p>', true];
const CONNECT = ['Connect to a server', '<p>Choose <b>Connect to a Kakueki server…</b> in the <b>Kakueki</b> menu on a Mac, or the <b>File</b> menu elsewhere. Your progress here stays here. To take it along, choose <b>Export my data</b> in Settings first, then <b>Load progress</b> on the server.</p>', true];
// Loading progress from a file, and connecting a computer's app to a server, came with 0.2.0. Until that's the version on offer, the page doesn't promise either.
const early = name => { const [, a, b] = /(\d+)\.(\d+)\./.exec(name || '') || []; return a === '0' && +b < 2; };
export const asOf = (html, name) => !early(name) ? html : html.replaceAll(stop(DEMO), stop([DEMO[0], '<p>Choose <b>Save my progress</b> in the demo’s <b>Settings</b> and keep the file. This version can’t load it yet, but the next one, 0.2.0, will.</p>', true])).replaceAll(stop(CONNECT), '').replaceAll('<li>Connect to a server later, if you like</li>', '').replaceAll('You can take your progress with you later.', 'You can save your progress there, and load it in the app from version 0.2.0.');
const computer = (open, v) => [...open,
  ['Make your account', '<p>Choose a name and a password. They stay on this computer. Write down the recovery code you get, because nobody can send you a new password.</p>'],
  ['Get the voice', `<p>Press <b>Get the voice</b> on the map. It’s one download${v ? ` of ${v.size}` : ''}, and then you can study without the internet.</p>`], DEMO, CONNECT];
const SETUP = {
  mac: v => computer([['Move it in', '<p>Open the .dmg and drag Kakueki into <b>Applications</b>. For the portable version, unzip it and move Kakueki to where you’ll keep it.</p>'], ['Open it the first time', '<p>Your Mac says it can’t check the app, so press <b>Done</b>. Then open <b>System Settings</b>, <b>Privacy &amp; Security</b>, scroll down and press <b>Open Anyway</b>. You do this once for each version.</p><p class="why">Kakueki doesn’t have a paid Apple certificate yet, so only do this with a file from this page.</p>']], v),
  windows: v => computer([['Open it the first time', '<p>Open the file you downloaded. If a blue window says “Windows protected your PC”, press <b>More info</b>, then <b>Run anyway</b>. You don’t need to be an administrator.</p><p class="why">Kakueki doesn’t have a paid Microsoft certificate yet, so only do this with a file from this page.</p>']], v),
  linux: v => computer([['Open it the first time', '<p><b>A package for your system:</b> open it with your software app.</p><p><b>Portable AppImage:</b> in its file properties, allow it to run as a program, then open it. On Ubuntu 24.04 and later, choose the .deb, because one of the app’s safety features can’t run there without it.</p>']], v),
  android: (v, alone) => [['Open the file', '<p>Android asks whether to allow installs from that app. Allow it this once.</p><p class="why">These are test apps. A later signed version won’t install over them, so export your progress before you switch.</p>'],
    alone ? ['Start studying', '<p>Kakueki opens the course straight away. The voice is already inside, and there’s no account to make.</p>'] : ['Connect to your server', '<p>Scan the code on your server’s page, then sign in. No server yet? You can open the demo from the same screen.</p>'],
    alone && DEMO,
    alone && ['Using Kakueki Lite?', '<p>Install it the same way. On your server, open <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>, and scan the code there.</p>', true]],
};
const ALT = '<div class="dl-alt"><h3>Or install an app with AltStore</h3><p>These are unofficial copies of our own apps, and nobody has tried them on a real device yet. Install AltStore on your iPhone or iPad, using a Mac or Windows computer. Then open <b>Sources</b> in AltStore, tap <b>+</b> and type <b>https://kakueki.app/altstore/altstore.json</b>. Or download the .ipa below on your device and open it in AltStore. With a free Apple ID, AltStore has to refresh the app every 7 days. Your progress stays when it does.</p>';
// On iPhone and iPad the best way, for now, is your own server in the browser.
const web = (docs, connect) => trip([
  ['Start your server', '<p><a href="#server">Set one up</a> on a Mac, Windows or Linux computer you own. Your progress is kept there.</p>'],
  ['Let your devices in', '<p>On that computer, open Kakueki and go to <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>. Let your home network in.</p>'],
  ['Scan the code', '<p>Point your iPhone or iPad’s camera at the code on that page, then sign in.</p>'],
  ['Add it to your home screen', '<p>In Safari, choose Share, then <b>Add to Home Screen</b>, and turn on <b>Open as Web App</b>.</p>'],
  ['Use it away from home', `<p>A private connection such as Tailscale or NetBird reaches your server from anywhere. <a href="${connect}">Follow the remote access guide</a>. It also covers https, which the microphone needs.</p>`, true]])
  + '<div class="dl-acts"><a class="btn" href="/demo/"><span>Play the demo now</span></a><a class="btn pale" href="/open/"><span>I have a server</span></a></div>';
const server = (f, docs, connect) => trip([
  ['Get the files', `<ul class="dl-rows"><li class="dl-row"><div class="dl-who"><b>Mac, Windows or Linux</b><span>Also install <a href="https://nodejs.org/en/download">Node.js</a> 22.13 or later. It’s free: choose the one marked LTS.</span></div><div class="dl-acts">${f ? button(f, 'Server files', 'Mac, Windows or Linux') : `<a class="btn" href="${docs}/INSTALL.md#1-start-the-server"><span>How to get them</span></a>`}</div></li><li class="dl-row"><div class="dl-who"><b>Docker</b><span>Nothing else to install.</span></div><div class="dl-acts"><a class="btn pale" href="${docs}/INSTALL.md#docker"><span>Docker guide</span></a></div></li></ul>`],
  ['Start it', '<p>Unzip the files. On a Mac, double-click <b>start.command</b>. On Windows, double-click <b>start.bat</b>. On Linux, run <b>./start.sh</b>. Keep the window open.</p>'],
  ['Make the first account', '<p>On that computer, open <b>localhost:4649</b> in your browser. The first account owns the server, so do this before you let anyone else in. Save your recovery code.</p>'],
  ['Let your devices in', '<p>Go to <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>, and let your home network in. Scan the code with each phone or tablet.</p>'],
  ['Invite your family', '<p>Under <b>People</b> on the same page, let people create accounts. Everyone gets their own progress. Turn it off again once they’ve joined.</p>', true],
  ['Use it away from home', `<p><a href="${connect}">The remote access guide</a> has the easy ways, one step at a time.</p>`, true]]);
const part = (id, name, sub, body) => `<section class="dl" id="${id}" data-name="${name}" aria-labelledby="dl-${id}"><header><h2 id="dl-${id}" tabindex="-1">${name}</h2><p>${sub}</p></header>${body}</section>`;
const guide = (docs, f) => `<p class="dl-note"><a href="${docs}/${f}">Read the full guide</a></p>`;
// Three ways to have Kakueki, as three tickets. One that this release has no file for isn't sold.
function tickets(list, serverFile) {
  const where = (test, more = []) => { const l = list.filter(s => s.editions.some(test)).map(s => s.name).concat(more); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]; }, full = where(e => e.kind === ALONE), lite = where(e => e.lite);
  const t = (id, name, k, who, points, on, to, go) => `<li class="tk tk-${id}"><div class="tk-top"><h3>${name}</h3>${kind(k)}</div><p class="tk-who">${who}</p><ul>${points.map(x => `<li>${x}</li>`).join('')}</ul><p class="tk-on"><b>For</b> ${on}</p><a class="btn${id === 'full' ? '' : ' pale'}" href="${to}"${to === '#devices' ? ' data-pick' : ''}>${go}</a></li>`;
  return [full && t('full', 'Kakueki', ALONE, 'Start here if you’re not sure.', ['The whole course, in one app', 'No server to set up', 'Study without the internet', 'Connect to a server later, if you like'], full, '#devices', 'Choose my device'),
    t('server', 'Kakueki server', ['alone', 'For sharing'], 'For several devices, or a family.', ['Keeps everyone’s progress on a computer you own', 'The same progress on all your devices', 'Change lessons, or write your own', 'The way in for iPhone and iPad'], 'Mac, Windows, Linux and Docker', '#server', 'Set up a server'),
    lite && t('lite', 'Kakueki Lite', NEEDS, 'For people who already have a server.', ['A tiny app that opens your server', 'Everything comes from there', 'Does nothing on its own'], lite, '#' + list.find(s => s.editions.some(e => e.lite)).id, 'Get Kakueki Lite')].filter(Boolean).join('');
}
export function platforms(release, docs, connect) {
  const list = release.files, out = list.filter(s => s.id !== 'ios').map(s => {
    const both = s.editions.length > 1, files = s.editions.map(e => edition(s, e, both)).join('');
    return [s.id, s.name, part(s.id, s.name, s.needs + '.', trip([['Get the file', files + (s.editions.some(e => e.groups.some(g => g.files.some(f => f.word === 'Portable'))) ? '<p class="why"><b>Portable</b> installs nothing, and keeps your progress in a folder beside it. It fits on a USB stick.</p>' : '')], ...SETUP[s.id](release.voice, s.kind === ALONE)]) + guide(docs, s.id === 'android' ? 'MOBILE.md#android' : 'DESKTOP.md#2-open-it-the-first-time'))];
  }), ipa = list.find(s => s.id === 'ios');
  out.push(['ios', 'iPhone and iPad', part('ios', 'iPhone and iPad', 'Official apps are planned for later. For now, your browser is the best way in.', web(docs, connect) + (ipa ? ALT + ipa.editions.map(e => edition(ipa, e, ipa.editions.length > 1)).join('') + guide(docs, 'ALTSTORE.md') + '</div>' : ''))]);
  out.push(['server', 'Your own server', part('server', 'Your own server', 'Optional. It runs on a computer you own, and it’s free too.', server(release.server, docs, connect) + guide(docs, 'INSTALL.md'))]);
  return { nav: out.map(([id, name]) => `<a href="#${id}">${name}</a>`).join(''), body: out.map(x => x[2]).join('\n'), tickets: tickets(list, release.server) };
}
