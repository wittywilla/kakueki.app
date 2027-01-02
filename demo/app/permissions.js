// What Kakueki asks the device for: reminders and the microphone here, the local network and the camera from join.js. An app gives the page window.kakuekiDevice; a browser has none.
// The system's own question only ever follows a press, one at a time, and a no is never brought up again.
import { h, fill, S, $app, go, setting, dayId } from './core.js';
import { mike } from './mascot.js';
const device = () => globalThis.kakuekiDevice, OFFERED = 'kk-offered', REMIND = 'kk-reminders', STATES = ['granted', 'ask', 'denied', 'unknown', 'unneeded', 'unavailable'], NAMES = ['notifications', 'microphone', 'localNetwork', 'camera'];
const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, soon = (p, ms, or) => Promise.race([p, new Promise(y => setTimeout(y, ms, or))]);
let states = {}, really = false, asking = false, extras = null;

// ---- the true state ----
async function browserMic() { if (!globalThis.navigator?.mediaDevices?.getUserMedia) return 'unavailable'; try { return { granted: 'granted', denied: 'denied', prompt: 'ask' }[(await navigator.permissions.query({ name: 'microphone' })).state] || 'unknown'; } catch { return 'unknown'; } }
export async function refresh() {
  let s = null; try { s = device() ? await soon(device().permissions(), 1500, null) : { microphone: await browserMic() }; } catch {}
  if (s || !device()) states = Object.fromEntries(NAMES.map(n => [n, STATES.includes(s?.[n]) ? s[n] : 'unavailable']));
  const r = saved(); if (S.user && r.on && !really && states.notifications === 'granted') await tell(r); else if (states.notifications === 'denied') really = false; // allowed again in the system's settings, or refused there
  dispatchEvent(new Event('kk-permissions')); return states;
}
export const stateOf = async name => (await refresh())[name];
export async function request(name) {
  if (asking) return states[name]; asking = true;
  try { if (device()) await device().ask(name); else if (name === 'microphone') (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach(t => t.stop()); } catch {} finally { asking = false; } offered([name]); return stateOf(name);
}

// ---- reminders ----
const me = () => S.user?.name || '', saved = () => { const r = { on: false, time: '19:00', days: [0, 1, 2, 3, 4, 5, 6], ...load(REMIND) }; return { ...r, on: r.on && (!S.user || (r.who || '') === me()) }; }; // one person's reminders never carry on for somebody else
async function tell({ on, time, days }) { try { const got = await device().setReminders({ on, time, days }); really = !!got?.on; return true; } catch { really = false; return false; } }
export async function setReminders(patch) { const r = { ...saved(), ...patch, who: me() }; keep(REMIND, r); if (!device()?.setReminders) return false; return await tell(r) && really === r.on; }
export const pauseReminders = () => { if (device()?.setReminders && load(REMIND)?.on) tell({ ...saved(), on: false }); }; // nobody is signed in: quiet until the same person is back
const studied = () => { try { device()?.studied?.(dayId())?.catch?.(() => {}); } catch {} }; // no reminder on a day that's already had some Japanese in it
export async function startPermissions() {
  for (let i = 0; i < 10 && !device() && /Android.* Kakueki(App|Client)\//.test(navigator.userAgent); i++) await new Promise(y => setTimeout(y, 50)); // on old Android web views it can turn up a moment after the page
  if (!device()) return void refresh(); await soon(refresh(), 2500); const d = new Date(); if (S.data?.reviews?.some(r => r[0] >= d.setHours(0, 0, 0, 0))) studied();
}
addEventListener('kk-studied', studied); addEventListener('focus', () => S.user && refresh()); globalThis.document?.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && S.user && refresh());

// Somebody pressed "Fix permissions": asks again, one at a time, even after a no, because that can be out of date. The camera and the local network are only tried again if they were refused; otherwise they're asked about when they're needed.
export async function fix() {
  await refresh(); const was = NAMES.filter(n => states[n] === 'denied' || (states[n] === 'ask' && (n === 'notifications' || (n === 'microphone' && setting('speaking') !== 'never')))); for (const n of was) await request(n);
  await refresh(); return { fixed: was.filter(n => states[n] === 'granted'), off: was.filter(n => states[n] !== 'granted'), reminders: device()?.setReminders && saved().on && states.notifications === 'granted' ? await setReminders({}) : null }; // setting them again mends reminders that are on but don't arrive
}

// ---- what has been offered ----
const offered = list => keep(OFFERED, [...new Set([...(load(OFFERED) || []), ...list])]);
// Worth offering: what this app can use here, and has never been offered on this device. What's been offered is kept, not the version, so an update only asks about something new.
export const toOffer = () => { if (!device()) return []; const had = load(OFFERED) || []; return ['notifications', 'microphone'].filter(n => !had.includes(n) && (n === 'notifications' ? device().setReminders && ['ask', 'granted'].includes(states[n]) && !saved().on : states[n] === 'ask' && setting('speaking') !== 'never')); };
export const setupExtras = () => (extras = extras?.length ? extras : toOffer()), setupDone = () => { offered(extras || []); extras = null; };

// ---- when it's refused ----
const WHAT = { notifications: 'Notifications are', microphone: 'The microphone is', localNetwork: 'The local network is', camera: 'The camera is' }, SWITCH = { notifications: 'Notifications', microphone: 'Microphone', localNetwork: 'Local Network', camera: 'Camera' };
function steps(name) {
  const ua = navigator.userAgent, s = SWITCH[name], ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (!device()) return 'Allow it for this site in your browser\'s settings, then try again.';
  if (ios) return `In the Settings app, find Kakueki and turn on ${s}.`;
  if (/Android/.test(ua)) return name === 'notifications' ? 'In your device\'s settings, go to Apps > Kakueki > Notifications and turn them on.' : `In your device's settings, go to Apps > Kakueki > Permissions and allow ${{ microphone: 'the microphone', camera: 'the camera' }[name] || 'nearby devices'}.`;
  if (/Macintosh/.test(ua)) return name === 'notifications' ? 'In System Settings, go to Notifications > Kakueki and allow them.' : `In System Settings, go to Privacy & Security > ${s} and turn on Kakueki.`;
  if (/Windows/.test(ua)) return name === 'notifications' ? 'In Settings, go to System > Notifications and turn on Kakueki.' : `In Settings, go to Privacy & security > ${s} and allow desktop apps to use it.`;
  return `Look for ${s.toLowerCase()} in your system's settings, and allow Kakueki.`;
}
export function refused(name) {
  const note = h('small', { role: 'status' }), open = device()?.openSettings && h('button.btn', { type: 'button', onclick: async () => { let ok = false; try { ok = await device().openSettings(name); } catch {} if (!ok) { note.textContent = 'This system has no page to open for that. The steps above will get you there.'; note.tabIndex = -1; note.focus({ preventScroll: true }); open.remove(); } } }, 'Open settings');
  return h('div.refused', h('p', `${WHAT[name]} turned off for Kakueki. ${steps(name)}`), open, note);
}

// ---- the parts people see ----
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ORDER = [1, 2, 3, 4, 5, 6, 0], open = () => device()?.reminds === 'open';
const NUDGE = () => `A kind little nudge from Mike, on the days you choose. If you've already studied that day, he stays quiet.${open() ? ' Reminders appear while Kakueki is open.' : ''}`;
// Each part keeps its own elements and only changes what they say, so nothing loses its place when the state changes. It stops listening once it has left the page.
function live(el, draw) { let was = false; const on = () => { if (el.isConnected) was = true; else if (was) return removeEventListener('kk-permissions', on); draw(); }; addEventListener('kk-permissions', on); draw(); return el; }
const clock = t => new Date('2027-01-01T' + t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '\u00a0'); // the way this device writes it, like the field itself
function reminders(button) {
  const said = h('p.muted', { role: 'status', tabindex: -1 }), no = h('div'), time = h('input', { type: 'time', required: true, onchange: () => { if (time.value) put({ time: time.value }); else time.value = saved().time; } });
  const days = ORDER.map(d => h('button.chip', { type: 'button', 'aria-label': DAYS[d], onclick: () => { const now = saved().days, next = now.includes(d) ? now.filter(x => x !== d) : [...now, d].sort(); if (next.length) put({ days: next }); else said.textContent = 'Keep at least one day, or turn reminders off.'; } }, DAYS[d].slice(0, 3)));
  const more = h('div.when', h('label.field', h('strong', 'Time'), time), h('div', h('strong', { id: 'rdays' }, 'Days'), h('div.chips', { role: 'group', 'aria-labelledby': 'rdays' }, days)));
  const put = async p => { const ok = await setReminders(p); draw(); if (!ok && states.notifications !== 'denied') said.textContent = 'That didn\'t save. Please try again.'; return ok; };
  const turnOn = async () => { if (states.notifications !== 'granted') await request('notifications'); offered(['notifications']); if (states.notifications !== 'denied') await put({ on: true }); draw(); };
  const act = button ? h('button.btn.wide', { type: 'button', onclick: async () => { act.disabled = true; await turnOn(); act.disabled = false; if (act.hidden) said.focus({ preventScroll: true }); } }, 'Turn on reminders') : h('input', { type: 'checkbox', onchange: async () => { act.disabled = true; if (act.checked) await turnOn(); else await put({ on: false }); act.disabled = false; act.focus({ preventScroll: true }); } });
  function draw() {
    const r = saved(), denied = states.notifications === 'denied', on = really && r.on; if (button) act.hidden = on || denied; else act.checked = on; more.hidden = !on; time.value = r.time; days.forEach((b, i) => b.setAttribute('aria-pressed', String(r.days.includes(ORDER[i])))); if (denied !== !!no.firstChild) fill(no, denied && refused('notifications'));
    const t = on ? `Reminders are on: ${r.days.length === 7 ? 'every day' : ORDER.filter(d => r.days.includes(d)).map(d => DAYS[d]).join(', ')} at about ${clock(r.time)}.` : ''; if (said.textContent !== t) said.textContent = t; said.hidden = false;
  }
  return live(h('div.remind', button ? [h('h2', 'Lesson reminders'), h('p', NUDGE()), act] : h('label.switch', act, h('span', h('strong', 'Lesson reminders'), h('small', NUDGE()))), no, said, more), draw);
}
function microphone(button) {
  const said = h('p.muted', { role: 'status', tabindex: -1 }), no = h('div'), act = h('button.btn' + (button ? '.wide' : ''), { type: 'button', onclick: async () => { act.disabled = true; await request('microphone'); act.disabled = false; if (act.hidden) said.focus({ preventScroll: true }); } }, 'Allow the microphone');
  const draw = () => { const s = states.microphone; act.hidden = s !== 'ask'; if ((s === 'denied') !== !!no.firstChild) fill(no, s === 'denied' && refused('microphone')); said.textContent = { granted: 'The microphone is allowed.', unknown: 'We\'ll ask the first time you say something aloud.', unavailable: globalThis.isSecureContext === false ? 'The microphone can\'t be used at this address. It needs one that starts with https.' : device() ? 'The microphone can\'t be used here.' : 'This browser can\'t use the microphone.', denied: button ? 'That\'s fine. Everything else works the same.' : '' }[s] || ''; };
  return live(h('div', h(button ? 'h2' : 'strong', 'Microphone'), h('p', 'For saying words aloud and hearing how clear they were. Your voice isn\'t saved, and speaking is always optional.'), act, no, said), draw);
}
const CARD = { notifications: reminders, microphone };
export const cards = list => h('div.asks', list.map(n => h('section.panel', CARD[n](true))));
export const asksTitle = list => (list.length > 1 ? 'Would these help?' : 'Would this help?'), asksLead = list => `${list.length > 1 ? 'Both are' : 'It\'s'} optional, and you can change your mind in Settings.`;
// On its own, when an update brings something new to ask about.
export function permissionsPage() {
  const list = toOffer(); if (!list.length) return go('#/'); offered(list);
  const title = h('h1', { tabindex: -1 }, asksTitle(list)), page = h('main.page.welcome', { tabindex: -1 }, h('div.wcat', mike('happy', 116)), title, h('p', asksLead(list)), cards(list), h('div.stack', h('button.btn.main.wide', { type: 'button', onclick: () => go('#/') }, 'Carry on')));
  fill($app(), page); scrollTo(0, 0); setTimeout(() => page.isConnected && title.focus({ preventScroll: true }));
}
function fixer() {
  const said = h('p.muted.fixsaid', { role: 'status' }), list = l => l.map(n => SWITCH[n]).join(', '); let busy = false;
  const act = h('button.btn', { type: 'button', onclick: async () => {
    if (busy) return; busy = true; said.textContent = 'Checking…'; const r = await fix(); busy = false;
    said.textContent = [r.fixed.length && `Now allowed: ${list(r.fixed)}.`, r.off.length && `Still off: ${list(r.off)}. ${device()?.openSettings ? 'Press "Open settings" above' : 'Follow the steps above'}${r.off.length > 1 ? ', one at a time' : ''}.`, !r.fixed.length && !r.off.length && 'Nothing is turned off.', r.reminders === true && 'Your reminders have been set again.', r.reminders === false && 'Your reminders couldn\'t be set. Please try again.'].filter(Boolean).join(' ');
    requestAnimationFrame(() => said.scrollIntoView({ block: 'nearest' })); // the explanations above may have just pushed it under the tabs
  } }, 'Fix permissions');
  return live(h('div', act, h('p.muted', h('small', 'If something isn\'t working, this asks for it again.')), said), () => { act.parentNode.hidden = !device() && states.microphone === 'unavailable'; });
}
export function permissionsPanel() {
  const net = h('div'), cam = h('div'), row = (el, name, title, text) => { const s = states[name]; if (el.dataset.s === s) return; el.dataset.s = s; el.hidden = !['granted', 'ask', 'denied', 'unknown'].includes(s); fill(el, h('strong', title), s === 'denied' ? refused(name) : h('p', text[s])); };
  const app = / Kakueki(App|Client)\//.test(navigator.userAgent), el = h('div.panel.form.perms', h('h2', 'Permissions'), device()?.setReminders ? reminders() : !device() && !app && h('div', h('strong', 'Lesson reminders'), h('p', 'The Kakueki apps can remind you to study. A browser can\'t once Kakueki is closed, so there are none here.')), microphone(), net, cam, fixer());
  refresh(); return live(el, () => { row(net, 'localNetwork', 'Local network', { granted: 'Kakueki can reach your server at home.', ask: 'We\'ll ask when you connect to a server at home.', unknown: 'Your device doesn\'t tell us. If a server at home can\'t be reached, check this first: ' + steps('localNetwork') }); row(cam, 'camera', 'Camera', { granted: 'Allowed, for scanning a server\'s code.', ask: 'We\'ll ask if you scan a server\'s code.', unknown: 'We\'ll ask if you scan a server\'s code.' }); });
}
