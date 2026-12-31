// Plays the konbini quest in the demo the way that once went quiet: a heated lunch, a bag, and cash. Muted. node tools/konbini.mjs [base address] [folder for pictures]
import { spawn } from 'node:child_process'; import { mkdtempSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const base = process.argv[2] || 'http://localhost:4174', out = process.argv[3], port = 9500 + process.pid % 90, w = ms => new Promise(r => setTimeout(r, ms));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--autoplay-policy=no-user-gesture-required', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'kon-'))}`, 'about:blank'], { stdio: 'ignore' }); setTimeout(() => { console.log('FAIL timed out'); chrome.kill(); process.exit(1); }, 80000).unref();
let u; for (let i = 0; i < 60 && !u; i++) { await w(200); u = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page')?.webSocketDebuggerUrl, () => null); }
const sock = new WebSocket(u), wait = new Map(); let id = 0, bad = 0; await new Promise(r => { sock.onopen = r; }); sock.onmessage = m => { const d = JSON.parse(m.data); wait.get(d.id)?.(d.result || d); if (d.method === 'Runtime.exceptionThrown') { bad++; console.log('FAIL', d.params.exceptionDetails.exception?.description?.slice(0, 200)); } };
const c = (method, params = {}) => new Promise(r => { wait.set(++id, r); sock.send(JSON.stringify({ id, method, params })); }), js = async e => { const r = await c('Runtime.evaluate', { expression: `(async()=>{${e}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) { bad++; console.log('FAIL', r.exceptionDetails.exception?.description?.slice(0, 200)); } return r.result?.value; };
const ok = (n, v, more) => { if (!v) bad++; console.log((v ? 'ok   ' : 'FAIL ') + n + (v ? '' : ' ' + JSON.stringify(more ?? null))); }, shot = async n => out && writeFileSync(join(out, n), Buffer.from((await c('Page.captureScreenshot', {})).data, 'base64'));
await c('Page.enable'); await c('Runtime.enable'); await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 780, deviceScaleFactor: 1, mobile: true });
await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.said=[];window.lost=[];window.device=0;SpeechSynthesis.prototype.speak=()=>{device++};const warn=console.warn;console.warn=(...a)=>{if(/No recording/.test(a[0]))lost.push(a[0]);warn(...a)};const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const a=this,o={src:a.src,t:0};if(/voice\\//.test(a.src)){said.push(o);a.addEventListener('timeupdate',()=>o.t=Math.max(o.t,a.currentTime))}return p.call(a)}` });
await c('Page.navigate', { url: base + '/demo/#/play/a-konbini' }); await w(2500); if (!await js(`return !!document.querySelector('.scene')`)) { await js(`(await import('/demo/app/scenes.js')).playQuest('a-konbini')`); await w(800); }
let heated = null, paid = false, change = null, exactness = 0;
for (let i = 0; i < 110; i++) {
  const st = await js(`const f=document.querySelector('.scene'),v=e=>e&&e.offsetHeight>0;if(!f)return {end:document.querySelector('h1')?.textContent};const s=document.querySelector('.set'),t=f.innerText,B=[...document.querySelectorAll('button')].filter(b=>v(b)&&!b.disabled),by=r=>B.find(b=>r.test(b.textContent));
    if(/hot/.test(s.className)||(/warm/.test(s.className)&&!window.w1))return (window.w1=/warm/.test(s.className),{hot:s.className});
    const shelf=[...document.querySelectorAll('.goods')];if(shelf.length){for(const g of shelf.filter(g=>/弁当/.test(g.textContent)&&g.getAttribute('aria-pressed')!=='true'))g.click();by(/Go to the till/)?.click();return {did:'shop'}}
    if(document.querySelector('.purse')){const pay=by(/^Pay$/);if(pay){pay.click();return {did:'pay'}}by(/^1000$/).click();return {did:'note'}}
    if(by(/現金で/)){const x={ask:document.querySelector('.sentence').textContent};await new Promise(r=>setTimeout(r,1500));x.t=said.at(-1)?.t;by(/現金で/).click();return x}
    if(/返し/.test(document.querySelector('.sentence')?.textContent)&&!window.once){window.once=1;await new Promise(r=>setTimeout(r,1500));return {change:document.querySelector('.sentence').textContent,t:said.at(-1)?.t}}
    const opts=[...document.querySelectorAll('.opt:not(:disabled)')];if(opts.length&&!by(/^Continue$/)){(opts.find(o=>/願/.test(o.textContent))||opts[0]).click();return {did:'opt'}}
    const n=by(/^(Start|Next|Continue)$/);n?.click();return {did:n?.textContent}`);
  if (st?.end !== undefined) { ok('the quest reaches an ending', st.end, st); break; }
  if (st?.hot && !heated) { heated = {}; await w(500); await shot('hot.png'); } if (/warm/.test(st?.hot) && !heated.warm) { heated.warm = 1; await shot('warm.png'); }
  if (st?.ask) { paid = true; ok('the clerk says what you owe: ' + st.ask, st.t > .3 && /5円/.test(st.ask), st); await shot('pay.png'); } if (st?.change) { change = 1; ok('and your change: ' + st.change, st.t > .3, st); }
  await w(st?.hot ? 150 : 260);
}
ok('the lunch is heated, then waits on the counter', heated?.warm); ok('payment and change were both reached', paid && change); const end = await js('return {lost,device,said:said.length}'); ok(`nothing went unsaid (${end.said} lines)`, end.said > 5 && !end.lost.length && !end.device, end);
chrome.kill(); process.exit(bad ? 1 : 0);
