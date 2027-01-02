// For browsers a few years old, back to Safari 15.0 (iOS 15). It loads before everything else, and each part does nothing where the browser already has the feature.
// test/older.test.js checks that nothing newer than Safari 15.0 is used without help from here or a plain rule before it.
(() => {
  const add = (to, name, value) => { if (!(name in to)) Object.defineProperty(to, name, { value, writable: true, configurable: true }); };
  const at = function (n) { n = Math.trunc(n) || 0; return this[n < 0 ? this.length + n : n]; };
  for (const C of [Array, String, Object.getPrototypeOf(Int8Array)]) add(C.prototype, 'at', at);
  add(Array.prototype, 'findLastIndex', function (f, me) { let i = this.length; while (i-- && !f.call(me, this[i], i, this)); return i; });
  add(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));

  const root = document.documentElement, can = (...x) => CSS.supports(...x), jobs = [];
  const style = css => { const s = document.createElement('style'); s.textContent = css; return s; };

  // A sheet over the page: focus stays in it, Escape and a tap outside close it, and screen readers skip what's behind.
  if (!document.createElement('dialog').showModal) {
    document.head.prepend(style('dialog{display:none}dialog[open]{display:block;position:fixed;inset:0;height:-webkit-fit-content;height:fit-content;overflow:auto;z-index:1001}.scrim{position:fixed;inset:0;z-index:1000;background:#0A141ACC}'));
    let tidy = null; const STOPS = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex]:not([tabindex^="-"])';
    add(HTMLElement.prototype, 'showModal', function () {
      tidy?.(); const d = this, stops = () => [...d.querySelectorAll(STOPS)].filter(x => x.getClientRects().length), first = () => (d.querySelector('[autofocus]') || stops()[0] || d).focus();
      const behind = [...document.body.children].filter(x => !x.contains(d) && x.id !== 'toast').map(x => [x, x.getAttribute('aria-hidden')]), scrim = document.createElement('div');
      const key = e => {
        if (!d.isConnected) return tidy?.();
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (d.dispatchEvent(new Event('cancel', { cancelable: true }))) d.close(); }
        if (e.key !== 'Tab') return; const all = stops(), end = e.shiftKey ? all[0] : all[all.length - 1];
        if (!all.length || document.activeElement === end || !d.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0])?.focus(); }
      };
      const stay = e => { if (!d.isConnected) tidy?.(); else if (!d.contains(e.target)) first(); };
      tidy = () => { tidy = null; removeEventListener('keydown', key, true); document.removeEventListener('focusin', stay); scrim.remove(); for (const [x, was] of behind) was === null ? x.removeAttribute('aria-hidden') : x.setAttribute('aria-hidden', was); };
      scrim.className = 'scrim'; scrim.onclick = () => d.click(); d.before(scrim);
      for (const [x] of behind) x.setAttribute('aria-hidden', 'true');
      d.tabIndex = -1; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('open', '');
      addEventListener('keydown', key, true); document.addEventListener('focusin', stay); first();
    });
    add(HTMLElement.prototype, 'close', function () { if (!this.hasAttribute('open')) return; this.removeAttribute('open'); tidy?.(); setTimeout(() => this.dispatchEvent(new Event('close'))); });
  }

  // The height that's really on show, for browsers without dvh.
  if (!can('height', '1dvh')) { const tall = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); tall(); addEventListener('resize', tall); }

  // Things sized by the box they're in, for browsers without container queries.
  if (!can('container-type', 'inline-size')) {
    const BOXES = '.ic,.dio-home,.band,.dio-arrive,.dio-welcome,.lane,.set,.tv,.vmstand', known = new WeakSet();
    const size = el => {
      const s = getComputedStyle(el), px = k => parseFloat(s[k]) || 0, w = el.clientWidth - px('paddingLeft') - px('paddingRight');
      el.style.setProperty('--cqw', w / 100 + 'px'); el.style.setProperty('--cqh', (el.clientHeight - px('paddingTop') - px('paddingBottom')) / 100 + 'px');
      el.toggleAttribute('data-slim', w <= (el.matches('.tv') ? 350 : 290)); el.toggleAttribute('data-wide', w >= 560);
    };
    const sizes = new ResizeObserver(es => es.forEach(e => size(e.target)));
    jobs.push(() => { for (const el of document.querySelectorAll(BOXES)) if (!known.has(el)) { known.add(el); size(el); sizes.observe(el); } });
  }

  // :has(), for browsers without it. Each one in the styles becomes a mark, [data-has~="3"], put on whatever it would have matched.
  if (!can('selector(:has(a))')) {
    const marks = new Map(), ring = can('selector(:focus-visible)') ? s => s : s => s.replace(/:focus-visible/g, ':focus');
    const shut = (s, i) => { for (let n = 1; ; i++) { if (s[i] === '(') n++; if (s[i] === ')' && !--n || i >= s.length) return i; } };
    const parts = s => { const out = ['']; let n = 0; for (const c of s) { if (c === '(') n++; if (c === ')') n--; if (c === ',' && !n) out.push(''); else out[out.length - 1] += c; } return out; };
    const owner = s => { let i = s.length, n = 0; while (i--) { const c = s[i]; if (c === ')' || c === ']') n++; else if ((c === '(' || c === '[') && n) n--; else if (!n && /[\s>+~,{}/]/.test(c)) break; } return s.slice(i + 1).split(/(?::not\()?:has\(|:not\($/)[0]; };
    const swap = (css, mark) => { let out = '', from = 0, i; while ((i = css.indexOf(':has(', from)) >= 0) { const end = shut(css, i + 5); out += css.slice(from, i) + mark(css.slice(i + 5, end), css.slice(0, i)); from = end + 1; } return out + css.slice(from); };
    const restyle = css => ring(swap(css, (inner, before) => {
      // One inside another never matches, as in newer browsers.
      const arg = swap(inner, () => ':not(*)'), of = owner(before), k = of + ' ' + arg; if (!marks.has(k)) marks.set(k, { id: String(marks.size), of, parts: parts(arg).map(s => s.trim()) });
      const weight = (arg.replace(/,[^()]*(?=\))/g, '').match(/[.[]|:(?!is\(|not\()/g) || []).length, m = `[data-has~="${marks.get(k).id}"]`; return weight ? m.repeat(weight) : `:where(${m})`;
    }));
    const fits = (el, s) => { if (s[0] === '+') return el.nextElementSibling?.matches(s.slice(1)); if (s[0] !== '~') return el.querySelector(':scope ' + s); for (let x = el; (x = x.nextElementSibling);) if (x.matches(s.slice(1))) return true; };
    const mark = () => {
      const on = new Map(), put = (el, id) => on.set(el, on.has(el) ? on.get(el) + ' ' + id : id);
      for (const { id, of, parts } of marks.values()) if (of) { for (const el of document.querySelectorAll(of)) if (parts.some(s => fits(el, s))) put(el, id); } else for (const s of parts) new Set([...document.querySelectorAll(s.slice(1))].map(x => x.parentElement)).forEach(el => put(el, id));
      for (const el of document.querySelectorAll('[data-has]')) if (!on.has(el)) el.removeAttribute('data-has');
      on.forEach((ids, el) => { if (el.getAttribute('data-has') !== ids) el.setAttribute('data-has', ids); });
    };
    jobs.push(mark);
    addEventListener('DOMContentLoaded', () => Promise.all([...document.querySelectorAll('link[rel=stylesheet]')].map(async link => {
      try { const r = await fetch(link.href), css = r.ok ? await r.text() : ''; if (/:has\(|:focus-visible/.test(css)) link.replaceWith(style(restyle(css))); } catch { /* the page still works, only less tidily */ }
    })).then(() => { mark(); dispatchEvent(new Event('resize')); }));
  }

  // Before fit.js starts watching, so what it measures is already right.
  if (jobs.length) new MutationObserver(() => jobs.forEach(f => f())).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();
