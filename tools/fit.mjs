// Plays through every kind of question at one screen size and says what doesn't fit. node tools/fit.mjs <base> <width>x<height> [text size, e.g. 125%]
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const base = process.argv[2] || 'http://localhost:4174', port = 9300 + process.pid % 90, dir = mkdtempSync(join(tmpdir(), 'try-')), w = ms => new Promise(r => setTimeout(r, ms));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--window-size=390,844', '--autoplay-policy=no-user-gesture-required', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' });
let ws; for (let i = 0; i < 60 && !ws; i++) { await w(200); ws = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page')?.webSocketDebuggerUrl, () => null); }
const sock = new WebSocket(ws), waiting = new Map(), errors = []; let id = 0, bad = 0; await new Promise(r => { sock.onopen = r; });
sock.onmessage = m => { const d = JSON.parse(m.data); waiting.get(d.id)?.(d.result || d); waiting.delete(d.id); if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description?.slice(0, 200)); if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push(d.params.entry.text.slice(0, 200) + ' ' + (d.params.entry.url || '')); };
const cdp = (method, params = {}) => new Promise(r => { waiting.set(++id, r); sock.send(JSON.stringify({ id, method, params })); }), js = async e => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${e}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) errors.push(r.exceptionDetails.exception?.description?.slice(0, 200)); return r.result?.value; };
const go = async p => { await cdp('Page.navigate', { url: base + p }); await w(1300); }, ok = (name, v) => { if (!v) bad++; console.log((v ? 'ok   ' : 'FAIL ') + name); }, CODES = { Tab: 9, Enter: 13, ' ': 32, Escape: 27 };
const key = async k => { const e = { key: k, code: k === ' ' ? 'Space' : k, windowsVirtualKeyCode: CODES[k], ...(k === 'Enter' ? { text: '\r' } : k === ' ' ? { text: ' ' } : {}) }; await cdp('Input.dispatchKeyEvent', { type: 'keyDown', ...e }); await cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...e }); };
await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Log.enable');


const [W, H] = (process.argv[3] || '411x642').split('x').map(Number), text = process.argv[4];
await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 700 });
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.confirm=()=>true;const cw=console.warn;console.warn=(...a)=>{(window.unsaid??=[]).push(a.join(' '));cw(...a)};speechSynthesis.speak=()=>{};HTMLMediaElement.prototype.play=function(){setTimeout(()=>this.onended?.({}),20);return Promise.resolve()};${text ? `document.addEventListener('DOMContentLoaded',()=>document.documentElement.style.fontSize='${text}')` : ''}` });
await go('/demo/'); await js(`localStorage.clear();localStorage.setItem('kk-untimed','1')`); await go('/demo/'); await w(2500); await js(`[...document.querySelectorAll('.choose button')].find(b=>/brand new/.test(b.textContent))?.click()`); await w(1500);
const PART = process.env.PART || ''; // lessons, games, tests or stories: run one part, so they can go side by side
const walk = async (name, open, n = 30) => {
  const r = await js(`const w=ms=>new Promise(r=>setTimeout(r,ms)),c=await import('/demo/app/core.js'),S=c.S,out={seen:0,boxes:0,whole:0,cut:0,small:0,levels:{},ex:[]};location.hash='#/';await w(80);${open};await w(350);
    for(let k=0;k<${n};k++){const s=document.querySelector('.player>.stage');if(!s)break;out.seen++;const b=s.getBoundingClientRect(),sc=[...s.querySelectorAll('.scroller')],title=(s.querySelector('.qtitle,h1')?.textContent||'').slice(0,44);
      const sq=s.dataset.fit;out.levels[sq]=(out.levels[sq]||0)+1;out.boxes+=sc.length>0;if(s.classList.contains('scroller')||(!s.matches('.tale')&&s.scrollHeight>s.clientHeight+1)){out.whole++;if(out.ex.length<3)out.ex.push('WHOLE '+title+' over '+(s.scrollHeight-s.clientHeight)+' '+[...(s.querySelector('.q,.teach')||s).children].map(x=>x.className+':'+x.offsetHeight).join(' '))}
      for(const o of s.querySelectorAll('.opt,.btn,.tile,.tilekey,.lostcard,.car')){const q=o.getBoundingClientRect();if(!q.height||o.closest('.scroller'))continue;if(q.bottom>b.bottom+2||q.right>${W}+1){out.cut++;if(out.ex.length<3)out.ex.push('CUT '+title+' '+o.className+' '+[q.left,q.right,q.bottom,b.bottom].map(Math.round))}if(q.height<43.5&&!o.closest('.tools,.train')){out.small++;if(out.ex.length<3)out.ex.push('SMALL '+o.className+' '+q.height)}}
      for(const x of sc)if(x.scrollHeight>x.clientHeight+12&&(!x.querySelector(':scope>.more')||x.clientHeight<78)){out.cut++;out.ex.push('NO HINT '+x.className+x.clientHeight)}
      const foot=document.querySelector('.foot'),m=foot?.querySelector('.main:not(:disabled)'),bs=[...s.querySelectorAll('button:not(:disabled):not(.say)')];if(bs.length&&(!m||Math.random()<.6))bs[Math.random()*bs.length|0].click();else (m||foot?.querySelector('button:not(:disabled)'))?.click();await w(70);}
    document.querySelector('.player .x')?.click();await w(60);return out`);
  if (!r?.ex) { console.log(errors.at(-1)); return ok(name + ' ran', false); } ok(`${name}: ${r.seen} screens${r.boxes ? ', ' + r.boxes + ' with a scroll box' : ''}, tightness ${JSON.stringify(r.levels)}`, r.seen > 0 && !r.whole && !r.cut && !r.small); r.ex.forEach(x => console.log('       ' + x));
};
const L = `const L=await import('/demo/app/learn.js');`;
if (!PART || PART === 'lessons') for (const id of await js(`const {S}=await import('/demo/app/core.js');return S.content.stations.map(s=>s.id).filter((_,i)=>i%7===0)`)) await walk('lesson ' + id, L + `L.startLesson('${id}',0)`);
if (!PART || PART === 'games') {
for (const t of await js(`location.hash='#/games';await new Promise(r=>setTimeout(r,400));return [...document.querySelectorAll('.tiles .tile strong,.tiles .tile b')].length?[...document.querySelectorAll('.tiles .tile')].map((_,i)=>i):[...document.querySelectorAll('.tiles>*')].map((_,i)=>i)`)) await walk('game ' + t, `location.hash='#/games';await w(200);const t=document.querySelectorAll('.tiles>*')[${t}];if(/Writing practice/.test(t.textContent)){location.hash='#/write';await w(300);document.querySelector('.page .btn.main:not(:disabled)')?.click()||document.querySelector('.glyphs .glyph')?.click()}else t.click()`, 14);
for (const [g, h] of await js(`const {S}=await import('/demo/app/core.js'),{choicesAt}=await import('/demo/app/stops.js');const m={};for(const s of S.content.stations)for(const c of choicesAt(S.content,s))if(c.type==='Play')m[c.id]??=c.href;return Object.entries(m)`) || []) await walk('stop game ' + g, `location.hash='${h}'`, 14);
}
if (!PART || PART === 'tests') {
await walk('practice test', `location.hash='#/exam/N5';await w(300);[...document.querySelectorAll('.page .btn.main')].at(-1).click();await w(300)`, 60);
await walk('find my stop', `location.hash='#/placement'`, 26); await walk('writing', `location.hash='#/write';await w(300);document.querySelector('.glyphs .glyph').click()`, 16);
}
if (!PART || PART === 'stories') {
for (const [k, q] of [['quest', `(await import('/demo/app/quests.js')).QUESTS`]]) for (const id of await js(`return (${q}).map(x=>x.id)`) || []) await walk(k + ' ' + id, `location.hash='#/play/${id}'`, 40);
for (const id of await js(`const {S}=await import('/demo/app/core.js');return S.content.journeys.map(x=>x.id)`)) await walk('story ' + id, `location.hash='#/read/${id}'`, 30);
}
for(let i=errors.length;i--;)if((process.env.UNRECORDED&&/voice/.test(errors[i]))||/microphone is not allowed/.test(errors[i]))errors.splice(i,1); // while recording, some clips aren't there yet
for (const t of new Set(await js(`return window.unsaid||[]`) || [])) ok(t, false);
ok('no errors' + (errors.length ? ': ' + errors[0] : ''), !errors.length); sock.close(); chrome.kill(); console.log(bad ? bad + ' problems' : 'All good.'); process.exit(bad ? 1 : 0);
