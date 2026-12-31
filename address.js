// Turns what someone types into the address of their server, or explains what's wrong with it. Used by the page and its tests.
const HOME = /^(localhost|.+\.(local|lan|home|internal|localhost|home\.arpa)|[^.:]+|10\.\d+\.\d+\.\d+|127\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+|\[(::1|f[cd][0-9a-f]{2}:.*|fe[89ab][0-9a-f]:.*)\])$/i;
export function serverAddress(typed) {
  let s = String(typed).normalize('NFKC').trim().replaceAll('。', '.'); if (!s) return { error: 'Type your server’s address first.' };
  if (/^[0-9a-f:]+$/i.test(s) && s.split(':').length > 2) s = `[${s}]`;
  const scheme = /^([a-z][a-z0-9+.-]*):\/\//i.exec(s)?.[1]?.toLowerCase(); if (scheme && scheme !== 'http' && scheme !== 'https') return { error: 'The address should start with http:// or https://, or with neither.' };
  let u; try { u = new URL(scheme ? s : 'http://' + s); } catch { return { error: 'That doesn’t look like an address. Try something like 192.168.1.20:4649.' }; }
  if (u.username || u.password || !/^[\w.\-[\]:]+$/.test(u.hostname) || (/^[\d.]+$/.test(s.split(':')[0]) && s.split(':')[0].split('.').length !== 4)) return { error: 'That doesn’t look like an address. Try something like 192.168.1.20:4649.' };
  const local = HOME.test(u.hostname), port = /:\d+$/.test(s.replace(/^[a-z]+:\/\//i, '').split('/')[0]);
  if (!scheme && !local) u = new URL('https://' + s); // out on the internet, only a private connection will do
  if (!scheme && local && !port) u.port = '4649'; // the port Kakueki uses unless its owner changes it
  return { url: u.origin + '/', label: u.host, local, open: u.protocol === 'http:' && !local };
}
