// Builds kakueki.app into site/. No dependencies.
//   node build.mjs            build, check, and pack site.zip
//   node build.mjs --preview  build and check, then show it at http://localhost:4174
//   node build.mjs --offline  don't ask GitHub about releases
import { asOf, downloads, extras } from './src/downloads.mjs';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, missing, credits, open, download } from './src/page.mjs';

const root = dirname(fileURLToPath(import.meta.url)), OUT = join(root, 'site'), args = new Set(process.argv.slice(2)), ORIGIN = 'https://kakueki.app', REPO = 'wittywilla/Kakueki', at = (...p) => join(root, ...p);

// GitHub decides two things: whether there's a release to download, and which branch has the guides.
async function github(path) {
  const r = await fetch('https://api.github.com/repos/' + REPO + path, { headers: { Accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN && { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN }) }, signal: AbortSignal.timeout(15000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('it answered ' + r.status);
  return r.json();
}
let release0 = null; if (args.has('--sample')) release0 = { url: `https://github.com/${REPO}/releases`, name: 'sample', files: downloads(['mac-apple-silicon.dmg', 'mac-intel.dmg', 'mac-apple-silicon-portable.zip', 'mac-intel-portable.zip', 'windows-x64-setup.exe', 'windows-x64-portable.exe', 'linux-x64.deb', 'linux-x64-portable.AppImage', 'linux-arm64.deb', 'linux-arm64-portable.AppImage', 'android-test.apk', 'Lite-android-test.apk'].map(n => ({ name: n.startsWith('Lite') ? 'Kakueki-Lite-0-android-test.apk' : 'Kakueki-0-' + n, size: 12e7, url: `https://github.com/${REPO}/releases/download/v0/Kakueki-0-${n}` }))), ...extras(['kakueki-0.zip', 'kakueki-voice-0.bin', 'SHA256SUMS.txt'].map(n => ({ name: n, size: 9e8, url: `https://github.com/${REPO}/releases/download/v0/${n}` }))) }; // to look at the layout before there's a release
let release = release0, branch = 'nightly', connect = null; // where the guide to connecting devices is
if (!args.has('--offline')) try {
  const [list, repo] = await Promise.all([github('/releases?per_page=20'), github('')]), r = (list || []).find(x => !x.draft);
  if (r) { const assets = r.assets.map(a => ({ name: a.name, size: a.size, url: a.browser_download_url })); release = { url: r.html_url, name: r.tag_name, date: new Date(r.published_at).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }), files: downloads(assets), ...extras(assets) }; }
  if (await github('/contents/docs/GUIDE.md?ref=' + repo.default_branch)) branch = repo.default_branch;
} catch (e) { console.log(`✗ couldn't ask GitHub about releases (${e.message}). Try again later, or use --offline.`); process.exitCode = 1; }

rmSync(OUT, { recursive: true, force: true }); for (const d of ['credits', 'open', ...(release ? ['download'] : [])]) mkdirSync(join(OUT, d), { recursive: true });
const facts = JSON.parse(readFileSync(at('demo/app/FROM.json'), 'utf8')), put = (f, s) => writeFileSync(join(OUT, f), s);
for (const b of new Set([branch, 'nightly', 'testing'])) if (!connect && !args.has('--offline') && await github('/contents/docs/CONNECT.md?ref=' + b).catch(() => null)) connect = `https://github.com/${REPO}/blob/${b}/docs/CONNECT.md`;
connect ||= `https://github.com/${REPO}/blob/${branch}/docs/INSTALL.md#3-connect-your-other-devices`;
put('index.html', page({ facts, release, docs: `https://github.com/${REPO}/blob/${branch}/docs`, origin: ORIGIN })); put('404.html', missing()); if (release) put('download/index.html', asOf(download({ release, docs: `https://github.com/${REPO}/blob/${branch}/docs`, connect }), release.name)); put('open/index.html', open({ connect }));
put('open/app.webmanifest', JSON.stringify({ name: 'Open my Kakueki', short_name: 'Kakueki', id: '/open/', start_url: '/open/?start', scope: '/open/', display: 'standalone', background_color: '#FFFBF5', theme_color: '#FFFBF5', icons: [192, 512].map(n => ({ src: `/images/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })).concat({ src: '/images/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }) }));
 put('credits/index.html', credits());
for (const d of ['images', 'sounds', 'demo', ...(existsSync(at('altstore')) ? ['altstore'] : [])]) cpSync(at(d), join(OUT, d), { recursive: true, filter: f => !f.endsWith('.part') });
cpSync(at('images/favicon.svg'), join(OUT, 'favicon.svg'));
// The app is many small files that each ask for more. Naming them all in the page lets the browser fetch them together.
{ const all = new Set(), follow = f => { if (all.has(f)) return; all.add(f); for (const [, , to] of readFileSync(join(OUT, 'demo', f), 'utf8').matchAll(/(from |import\(|import )'(\.[^']+\.js)'/g)) follow(join(dirname(f), to)); }; follow('start.js');
  put('demo/index.html', readFileSync(at('demo/index.html'), 'utf8').replace('</head>', [...all].map(f => `<link rel="modulepreload" href="${f}">`).join('') + '<link rel="modulepreload" href="/doors.js">\n</head>')); }
put('site.css', readFileSync(at('demo/app/mascot.css'), 'utf8') + readFileSync(at('src/doors.css'), 'utf8') + readFileSync(at('src/site.css'), 'utf8')); put('doors.css', readFileSync(at('src/doors.css'), 'utf8'));
for (const f of ['site.js', 'sound.js', 'early.js', 'open.js', 'address.js', 'doors.js', 'device.js', 'download.js', 'stroll.js', 'motion.js']) cpSync(at('src', f), join(OUT, f));
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...(release ? ['/download/'] : []), '/demo/', '/open/', '/credits/'].map(u => `<url><loc>${ORIGIN}${u}</loc></url>`).join('')}</urlset>\n`);

const HEADERS = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob: data:; connect-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Permissions-Policy': 'camera=(), microphone=(self), geolocation=(), payment=()', 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp', // together, these let the demo's speech model use several processor cores
};
put('.htaccess', `# kakueki.app, for Hostinger (Apache or LiteSpeed). Made by build.mjs.
ErrorDocument 404 /404.html
Options -Indexes
DirectoryIndex index.html
RedirectMatch 404 /\\.git
RedirectMatch 404 ^/package\\.json$
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://kakueki.app%{REQUEST_URI} [R=301,L]
  RewriteCond %{HTTP_HOST} ^www\\. [NC]
  RewriteRule ^ https://kakueki.app%{REQUEST_URI} [R=301,L]
</IfModule>
<IfModule mod_mime.c>
  AddType application/manifest+json .webmanifest
  AddType image/webp .webp
  AddType font/woff2 .woff2
  AddType image/svg+xml .svg
  AddType text/javascript .js
  AddCharset utf-8 .html .css .js .json
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/json image/svg+xml
</IfModule>
<IfModule mod_headers.c>
${Object.entries(HEADERS).map(([k, v]) => `  Header always set ${k} "${v}"`).join('\n')}
  Header always set Strict-Transport-Security "max-age=31536000"
  # Pages and code are checked for changes on every visit. Pictures and sounds are kept for a week.
  Header set Cache-Control "no-cache"
  <FilesMatch "\\.(webp|png|mp3)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`);

// Checks: local links lead somewhere, pictures have descriptions, ids are unique, and nothing loads from another site.
const files = d => readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? files(join(d, e.name)) : join(d, e.name))), problems = [];
for (const f of files(OUT).filter(x => x.endsWith('.html'))) {
  const s = readFileSync(f, 'utf8').replace(/<template[\s\S]*?<\/template>/g, ''), name = relative(OUT, f), ids = [...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) problems.push(`${name} uses the id "${id}" twice`);
  for (const [, a, u] of s.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (u.startsWith('#')) { if (!ids.includes(u.slice(1))) problems.push(`${name} links to ${u}, which isn't on the page`); }
    else if (/^https?:/.test(u)) { if (a === 'src') problems.push(`${name} loads ${u} from another site`); }
    else { const [to, part] = u.split('#'); let p = to.startsWith('/') ? join(OUT, to) : join(dirname(f), to); if (p.endsWith('/')) p += 'index.html'; if (!existsSync(p) || (part && !readFileSync(p, 'utf8').includes(`id="${part}"`))) problems.push(`${name} links to ${u}, which isn't in the site`); }
  }
  for (const [t] of s.matchAll(/<img[^>]*>/g)) if (!/\salt="/.test(t)) problems.push(`${name} has a picture without a description: ${t.slice(0, 80)}`);
}
if (!existsSync(join(OUT, 'images/share.png'))) problems.push('images/share.png, the picture for shared links, is missing');
for (const p of problems) { console.log('✗ ' + p); process.exitCode = 1; }
rmSync(at('site.zip'), { force: true });
if (!args.has('--preview')) try { execFileSync('zip', ['-q', '-r', at('site.zip'), '.'], { cwd: OUT }); } catch { console.log("! couldn't make site.zip"); }
console.log(`Built ${files(OUT).length} files, ${(files(OUT).reduce((a, f) => a + statSync(f).size, 0) / 1e6).toFixed(1)} MB. Download: ${release ? release.name : 'none yet'}. Guides: ${branch}.`);

if (args.has('--preview')) {
  const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json', '.xml': 'text/xml', '.txt': 'text/plain' }, port = +process.env.PORT || 4174;
  createServer((q, r) => {
    let f = join(OUT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (f.startsWith(OUT) && existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    const ok = f.startsWith(OUT) && existsSync(f); if (!ok) f = join(OUT, '404.html');
    r.writeHead(ok ? 200 : 404, { ...HEADERS, 'Content-Type': TYPE[extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(readFileSync(f));
  }).listen(port, '127.0.0.1', () => console.log(`Showing it at http://localhost:${port}. Press Ctrl+C to stop.`));
}
