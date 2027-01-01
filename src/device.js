// Works out which download suits this device. Used by the Download page and its tests. Nothing is sent anywhere.
export function device({ ua = '', touch = 0, arch = '' } = {}) {
  const chip = /arm/i.test(arch) || /aarch64|arm64|armv/i.test(ua) ? 'arm' : /x86/i.test(arch) ? 'x86' : null;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) return { id: 'ios' }; // an iPad says it's a Mac
  if (/Android/.test(ua)) return { id: 'android' };
  if (/Macintosh/.test(ua)) return { id: 'mac', arch: chip }; // every Mac says it's an Intel one, so only trust a clear answer
  if (/Windows NT/.test(ua)) return { id: 'windows', arch: chip || 'x86' };
  if (/Linux/.test(ua) && !/CrOS/.test(ua)) return { id: 'linux', arch: chip || (/x86_64|amd64/i.test(ua) ? 'x86' : null) };
  return null;
}
