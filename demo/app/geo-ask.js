// Questions about places in Japan: the map board, the cards that teach a place, and every kind of question. Lessons, games and reviews all use these.
// Every question holds all three languages at once and the page shows one, so the language can be changed in the middle of a question.
import { h, S, card, shuffle, pick, jp, sayBtn, speak, setting, silent, sheet, speaker } from './core.js';
import { hasKanji, plain, segments } from './text.js';
import { ASKED, LEVEL, LEVELS, OFFICE, marked } from './geo-lines.js';
import { REGION, VIEWS, inView, japan, nameSpot, neighbours, regionOf, silhouette } from './japan-art.js';
import { toSheet } from './japan-sheet.js';
import { LAKE, RIVER } from './japan-water.js';

// ---- language ----
const KEY = 'kk-places', LANGS = ['en', 'easy', 'ja'], root = document.documentElement;
const keep = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
// The level and the Japanese-only switch have the same names as in the other activities, so they're only chosen once.
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
export const onlyJa = () => store('kk-only-ja') === '1';
export const level = () => { const k = store('kk-ride-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };
export const my = () => LEVEL[level()];
export const setOnlyJa = on => { store('kk-only-ja', on ? '1' : '0'); show(); };
export const setLevel = k => { store('kk-ride-level', k); setPrefs({ q: LEVEL[k].q, a: LEVEL[k].a }); };
export const prefs = () => ({ q: my().q, a: my().a, list: false, timed: false, ...keep() });
export function setPrefs(patch) { const p = { ...prefs(), ...patch }; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* it still works until the page closes */ } show(p); }
export const show = (p = prefs()) => { const ja = onlyJa(), is = l => (ja && l === 'en' || !LANGS.includes(l) ? ja ? 'easy' : 'en' : l); root.dataset.gonly = ja ? 'on' : 'off'; root.dataset.gq = is(p.q); root.dataset.ga = is(p.a); root.dataset.glist = p.list ? 'on' : 'off'; };
try { show(); } catch { /* the settings haven't arrived yet: every question and page does this again */ }
// Japanese with every reading showing, whatever the reading settings are.
// A 。 or 、 stays with the word before it, and an opening bracket with the word after.
const easy = src => { const w = h('span.jp', { lang: 'ja' }); for (const t of src.replace(/ +(?=[、。！？：」』）])/g, '').replace(/([「『（]) +/g, '$1').split(' ')) { w.append(h('span.gword', segments(t).map(s => (s.r ? h('ruby', s.t, h('rt', s.r)) : s.t))), h('wbr')); } return w; };
const three = (at, en, soft, ja = soft) => [h(`span.${at}.g-en`, en), h(`span.${at}.g-easy`, easy(soft)), h(`span.${at}.g-ja`, jp(ja))];
// What the app itself says, in English or, with Japanese only, in easy Japanese. Both are there, so the switch works at any moment.
export const W = (en, ja) => [h('span.ge', en), h('span.gj', ja ? easy(ja) : '')];
export const say = (en, ja) => (onlyJa() ? plain(ja).replace(/ /g, '') : en); // for labels that can only be text
// A question the way this level asks it.
const asked = (k, en, x, y) => { const s = ASKED[k][LEVELS.indexOf(level())](x, y); return Q(en, s); };
export const Q = (...x) => three('gq', ...x), A = (...x) => three('ga', ...x);

// ---- places ----
export const places = type => S.content.places?.filter(p => !p.quiet && (!type || [].concat(type).includes(p.type))) || [];
export const met = p => !!card(p.id);
export const prefOf = n => places('pref').find(p => p.in[0] === n);
export const numOf = p => p.in[0];
const KINDS = { region: 'region', pref: 'prefecture', city: 'city', sea: 'sea', strait: 'strait', bay: 'bay', river: 'river', lake: 'lake', mountain: 'mountain', plain: 'plain', island: 'island', peninsula: 'peninsula', climate: 'climate' };
export const kindName = p => (p.word === '東京都' ? 'metropolis' : p.range ? 'mountain range' : p.word.endsWith('区') ? 'ward of Tokyo' : KINDS[p.type]);
export const nameA = p => A(p.en, marked(p)), nameQ = p => Q(p.en, marked(p));
// Rivers, seas, plains and mountain ranges take "the" in a sentence.
const the = p => (/(River|Sea|Ocean|Peninsula|Plain|Mountains|Straits?|Channel|climate|region)( \(.*\))?$|^Sea of/.test(p.en) ? 'the ' : '');
export const whereIs = p => (p.type === 'climate' ? `Where do you find the ${p.en.replace(/^Inland/, 'inland')}?` : `Where ${/Mountains|Straits/.test(p.en) ? 'are' : 'is'} ${the(p)}${p.en}?`);
export const both = p => `${p.word}${hasKanji(p.word) ? `（${p.kana}）` : ''} · ${p.en}`;
const regionsOf = p => [...new Set(p.in.map(regionOf))];
const alone = p => p.type === 'pref' || p.type === 'region';
// The part of the map that shows a place best. Islands far to the southwest are only on the map of everything.
export const viewOf = p => { const r = regionsOf(p), far = toSheet(...p.at)[1] < 420 && p.at[1] < 29; return p.type === 'region' || p.type === 'climate' || r.length !== 1 || p.type === 'sea' || (far && p.at[1] !== 26.212 && p.type !== 'pref') ? 'all' : r[0]; };
const spotOf = p => (p.type === 'pref' ? nameSpot(numOf(p)) : p.draw && RIVER[p.draw] ? RIVER[p.draw].at : toSheet(...p.at));
// A view is a name, or a box around a few places so they aren't all in one corner of the country.
const boxOf = v => VIEWS[v] || v;
const around = list => { const p = list.map(spotOf), lo = i => Math.min(...p.map(q => q[i])), hi = i => Math.max(...p.map(q => q[i])); if (list.some(x => x.at[1] < 29)) return 'all'; const w = Math.max(240, hi(0) - lo(0) + 120), t = Math.max(240, hi(1) - lo(1) + 120); return [(lo(0) + hi(0) - w) / 2, (lo(1) + hi(1) - t) / 2, w, t]; };
// Where each prefecture really is, in the order of their numbers. It's for people who can't see the map, so it's the country's own geography and not where a picture happens to put things.
const WHERE = [
  ['The big island at the north end of the country', 'いちばん 北[きた] の 大[おお]きい 島[しま]'],
  ['The north end of Honshu, with sea on three sides', '本州[ほんしゅう] の いちばん 北[きた] で 、 三[みっ]つ の ほう に 海[うみ]'], ['Northeastern Tohoku, on the Pacific', '東北地方[とうほくちほう] の 北東[ほくとう] で 、 太平洋[たいへいよう] の ほう'], ['Eastern Tohoku, a little south of the middle, on the Pacific', '東北地方[とうほくちほう] の 東[ひがし] で 、 真[ま]ん中[なか] より 少[すこ]し 南[みなみ] 、 太平洋[たいへいよう] の ほう'], ['Northwestern Tohoku, on the Sea of Japan', '東北地方[とうほくちほう] の 北西[ほくせい] で 、 日本海[にほんかい] の ほう'], ['Southwestern Tohoku, on the Sea of Japan', '東北地方[とうほくちほう] の 南西[なんせい] で 、 日本海[にほんかい] の ほう'], ['The south end of Tohoku, on the Pacific', '東北地方[とうほくちほう] の いちばん 南[みなみ] で 、 太平洋[たいへいよう] の ほう'],
  ['Northeastern Kanto, on the Pacific', '関東地方[かんとうちほう] の 北東[ほくとう] で 、 太平洋[たいへいよう] の ほう'], ['Northern Kanto, with no coast', '関東地方[かんとうちほう] の 北[きた] で 、 海[うみ] は なし'], ['Northwestern Kanto, with no coast', '関東地方[かんとうちほう] の 北西[ほくせい] で 、 海[うみ] は なし'], ['The middle of Kanto, with no coast', '関東地方[かんとうちほう] の 真[ま]ん中[なか] で 、 海[うみ] は なし'], ['Southeastern Kanto, mostly a peninsula, on the Pacific', '関東地方[かんとうちほう] の 南東[なんとう] の 半島[はんとう] で 、 太平洋[たいへいよう] の ほう'], ['Southern Kanto, long and narrow, at the top of a bay', '関東地方[かんとうちほう] の 南[みなみ] で 、 東[ひがし] と 西[にし] に 長[なが]く 、 湾[わん] の いちばん 奥[おく]'], ['Southwestern Kanto, with sea to the east and the south', '関東地方[かんとうちほう] の 南西[なんせい] で 、 東[ひがし] と 南[みなみ] に 海[うみ]'],
  ['Northeastern Chubu, with a long coast on the Sea of Japan', '中部地方[ちゅうぶちほう] の 北東[ほくとう] で 、 日本海[にほんかい] の ほう に 長[なが]い 海岸[かいがん]'], ['Northern Chubu, around a bay of the Sea of Japan', '中部地方[ちゅうぶちほう] の 北[きた] で 、 日本海[にほんかい] の 湾[わん] の まわり'], ['Northwestern Chubu, with a long peninsula in the Sea of Japan', '中部地方[ちゅうぶちほう] の 北西[ほくせい] で 、 日本海[にほんかい] に 出[で]た 長[なが]い 半島[はんとう]'], ['The west end of Chubu, on the Sea of Japan', '中部地方[ちゅうぶちほう] の いちばん 西[にし] で 、 日本海[にほんかい] の ほう'], ['Eastern Chubu, with no coast', '中部地方[ちゅうぶちほう] の 東[ひがし] で 、 海[うみ] は なし'], ['The middle of Chubu, long from north to south, with no coast', '中部地方[ちゅうぶちほう] の 真[ま]ん中[なか] で 、 北[きた] と 南[みなみ] に 長[なが]く 、 海[うみ] は なし'], ['Western Chubu, with no coast', '中部地方[ちゅうぶちほう] の 西[にし] で 、 海[うみ] は なし'], ['Southeastern Chubu, with a long coast on the Pacific', '中部地方[ちゅうぶちほう] の 南東[なんとう] で 、 太平洋[たいへいよう] の ほう に 長[なが]い 海岸[かいがん]'], ['Southwestern Chubu, on the Pacific side, with two peninsulas', '中部地方[ちゅうぶちほう] の 南西[なんせい] で 、 太平洋[たいへいよう] の ほう に 半島[はんとう] が 二[ふた]つ'],
  ['The east side of Kansai, with a long coast on the Pacific side', '近畿地方[きんきちほう] の 東[ひがし] で 、 太平洋[たいへいよう] の ほう に 長[なが]い 海岸[かいがん]'], ['Northeastern Kansai, around a big lake, with no sea coast', '近畿地方[きんきちほう] の 北東[ほくとう] の 、 大[おお]きい 湖[みずうみ] の まわり で 、 海[うみ] は なし'], ['Northern Kansai, long and narrow, reaching the Sea of Japan', '近畿地方[きんきちほう] の 北[きた] で 、 細[ほそ]く 長[なが]く 、 日本海[にほんかい] まで'], ['The middle of Kansai, small, with a bay to the west', '近畿地方[きんきちほう] の 真[ま]ん中[なか] で 、 小[ちい]さく 、 西[にし] に 湾[わん]'], ['The west end of Kansai, with sea to the north and the south', '近畿地方[きんきちほう] の いちばん 西[にし] で 、 北[きた] と 南[みなみ] に 海[うみ]'], ['Southern Kansai, inland, with no coast', '近畿地方[きんきちほう] の 南[みなみ] の 内陸[ないりく] で 、 海[うみ] は なし'], ['The south end of Kansai, with sea to the west and the south', '近畿地方[きんきちほう] の いちばん 南[みなみ] で 、 西[にし] と 南[みなみ] に 海[うみ]'],
  ['Northeastern Chugoku, on the Sea of Japan', '中国地方[ちゅうごくちほう] の 北東[ほくとう] で 、 日本海[にほんかい] の ほう'], ['Northwestern Chugoku, long and narrow, on the Sea of Japan', '中国地方[ちゅうごくちほう] の 北西[ほくせい] で 、 細[ほそ]く 長[なが]く 、 日本海[にほんかい] の ほう'], ['Southeastern Chugoku, on the Seto Inland Sea', '中国地方[ちゅうごくちほう] の 南東[なんとう] で 、 瀬戸内海[せとないかい] の ほう'], ['The south side of Chugoku, near the middle, on the Seto Inland Sea', '中国地方[ちゅうごくちほう] の 南[みなみ] の 真[ま]ん中[なか] で 、 瀬戸内海[せとないかい] の ほう'], ['The west end of Honshu, with sea on three sides', '本州[ほんしゅう] の いちばん 西[にし] で 、 三[みっ]つ の ほう に 海[うみ]'],
  ['Eastern Shikoku', '四国地方[しこくちほう] の 東[ひがし]'], ['Northeastern Shikoku, small, on the Seto Inland Sea', '四国地方[しこくちほう] の 北東[ほくとう] で 、 小[ちい]さく 、 瀬戸内海[せとないかい] の ほう'], ['Northwestern Shikoku, with a long coast', '四国地方[しこくちほう] の 北西[ほくせい] で 、 長[なが]い 海岸[かいがん]'], ['The south side of Shikoku, along the Pacific', '四国地方[しこくちほう] の 南[みなみ] で 、 太平洋[たいへいよう] の ほう'],
  ['The north end of Kyushu', '九州[きゅうしゅう] の いちばん 北[きた]'], ['Northwestern Kyushu, small, with sea to the north and the south', '九州[きゅうしゅう] の 北西[ほくせい] で 、 小[ちい]さく 、 北[きた] と 南[みなみ] に 海[うみ]'], ['The west end of Kyushu, with peninsulas and many islands', '九州[きゅうしゅう] の いちばん 西[にし] で 、 半島[はんとう] と たくさん の 島[しま]'], ['The west side of Kyushu, near the middle', '九州[きゅうしゅう] の 西[にし] で 、 真[ま]ん中[なか] の あたり'], ['Northeastern Kyushu', '九州[きゅうしゅう] の 北東[ほくとう]'], ['Southeastern Kyushu, on the Pacific', '九州[きゅうしゅう] の 南東[なんとう] で 、 太平洋[たいへいよう] の ほう'], ['The south end of Kyushu, and islands farther south', '九州[きゅうしゅう] の いちばん 南[みなみ] と 、 もっと 南[みなみ] の 島[しま]'],
  ['Islands far to the southwest', 'ずっと 南西[なんせい] の 島[しま]'],
];
// The regions, in the same way.
const WHERE_R = { hokkaido: WHERE[0], tohoku: ['The north of Honshu', '本州[ほんしゅう] の 北[きた]'], kanto: ['The east of Honshu, on the Pacific', '本州[ほんしゅう] の 東[ひがし] で 、 太平洋[たいへいよう] の ほう'], chubu: ['The middle of Honshu, from sea to sea', '本州[ほんしゅう] の 真[ま]ん中[なか] で 、 北[きた] と 南[みなみ] に 海[うみ]'], kansai: ['The west of Honshu, from its middle to a wide peninsula in the south', '本州[ほんしゅう] の 真[ま]ん中[なか] より 西[にし] で 、 南[みなみ] に 大[おお]きい 半島[はんとう]'], chugoku: ['The west end of Honshu', '本州[ほんしゅう] の いちばん 西[にし]'], shikoku: ['The smallest of the four main islands, south of western Honshu', '四[よっ]つ の 大[おお]きい 島[しま] の 中[なか] で いちばん 小[ちい]さい 島[しま]'], kyushu: ['The big island in the southwest, and the islands beyond it', '南西[なんせい] の 大[おお]きい 島[しま] と 、 もっと 南西[なんせい] の 島[しま]'] };
const touching = (p, others) => neighbours(numOf(p)).map(k => others.findIndex(o => numOf(o) === k) + 1).filter(Boolean);
// From the middle of a view: which way is it?
const WAY = [['northwest', 'north', 'northeast'], ['west', 'middle', 'east'], ['southwest', 'south', 'southeast']], third = v => (v < .36 ? 0 : v > .64 ? 2 : 1);
// What the map shows, in words, without naming the place. others: the same list the buttons are in, so neighbours can be given by number.
export function describe(p, view, others = []) {
  if (p.type === 'pref') { const by = touching(p, others); return `${WHERE[numOf(p) - 1][0]}${by.length ? `, next to number${by.length > 1 ? 's' : ''} ${by.length > 1 ? by.slice(0, -1).join(', ') + ' and ' + by.at(-1) : by[0]}` : ''}`; }
  const own = OWN[p.id.slice(3)], r = regionsOf(p); if (own || p.type === 'region') return (own || WHERE_R[r[0]])[0]; if (!r.length) return cap(compass(p));
  const names = r.slice(0, 2).map(k => REGION_EN[k]), w = compass(p); if (w === 'far southwest') return 'Far to the southwest, beyond Kyushu'; return p.type === 'strait' ? `The water between ${names.join(' and ')}` : `In ${names.join(' and ')}, ${w === 'middle' ? 'near the middle' : 'toward the ' + w}`;
}
const WAYJA = [['北西[ほくせい]', '北[きた]', '北東[ほくとう]'], ['西[にし]', '真[ま]ん中[なか]', '東[ひがし]'], ['南西[なんせい]', '南[みなみ]', '南東[なんとう]']];
const inJa = way => (way === 'far southwest' ? 'ずっと 南西[なんせい]' : WAYJA[WAY.findIndex(r => r.includes(way))][WAY.find(r => r.includes(way)).indexOf(way)]);
// The same in Japanese.
export function describeJa(p, view, others = []) {
  if (p.type === 'pref') { const by = touching(p, others); return `${WHERE[numOf(p) - 1][1]}${by.length ? ` 、 ${by.map(k => k + ' 番[ばん]').join(' と ')} の となり` : ''}`; }
  const own = OWN[p.id.slice(3)], r = regionsOf(p); if (own || p.type === 'region') return (own || WHERE_R[r[0]])[1]; if (!r.length) return `${inJa(compass(p))} の ほう`;
  const names = r.slice(0, 2).map(k => marked(places('region').find(x => x.in.includes(REGION[k][0])))), w = compass(p); if (w === 'far southwest') return '九州[きゅうしゅう] より ずっと 南西[なんせい]'; return p.type === 'strait' ? `${names.join(' と ')} の 間[あいだ]` : `${names.join(' と ')} 、 ${w === 'middle' ? '真[ま]ん中[なか] の あたり' : inJa(w) + ' の ほう'}`;
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const REGION_EN = { hokkaido: 'Hokkaido', tohoku: 'Tohoku', kanto: 'Kanto', chubu: 'Chubu', kansai: 'Kansai', chugoku: 'Chugoku', shikoku: 'Shikoku', kyushu: 'Kyushu' };
// The box around a region isn't the region: the Noto Peninsula and the far islands stretch it. These are where a map of the region by itself would put them.
const SIDE = Object.fromEntries(Object.entries({ north: 'toyama-city matsue toyama-wan tateyama daisen', west: 'nagasaki-city kumamoto-city ariake yamaguchi-city shimonoseki kobe osaka-wan', south: 'kochi-city shinjuku', east: 'sendai sendai-heiya kofu', northeast: 'otsu tottori-city nagano-city mito', northwest: 'saga-city kanazawa maebashi', southeast: 'miyazaki-city tokachi', southwest: 'yamagata-city', middle: 'asosan c-hokkaido c-inland' }).flatMap(([w, ids]) => ids.split(' ').map(k => [k, w])));
// Seas, and places that one region can't describe.
const OWN = {
  pacific: ['The open ocean along the east and the south', '東[ひがし] と 南[みなみ] の 広[ひろ]い 海[うみ]'], nihonkai: ['The sea to the northwest, between Japan and the mainland', '日本[にほん] の 北西[ほくせい] の 海[うみ]'], 'east-china': ['The sea west of Kyushu and Okinawa', '九州[きゅうしゅう] と 沖縄[おきなわ] の 西[にし] の 海[うみ]'], okhotsk: ['The sea northeast of Hokkaido', '北海道[ほっかいどう] の 北東[ほくとう] の 海[うみ]'], setonaikai: ['The narrow sea between western Honshu and Shikoku', '本州[ほんしゅう] の 西[にし] と 四国[しこく] の 間[あいだ] の せまい 海[うみ]'],
  honshu: ['The biggest island, in the middle of the country', '真[ま]ん中[なか] の いちばん 大[おお]きい 島[しま]'], 'c-japansea': ['The side of Honshu that faces the mainland, from Tohoku down to Chugoku', '本州[ほんしゅう] の 北[きた] と 西[にし] の 海[うみ] の ほう'], 'c-pacific': ['The ocean side, from Kanto down to Kyushu', '関東[かんとう] から 九州[きゅうしゅう] まで の 、 南[みなみ] と 東[ひがし] の 海[うみ] の ほう'], 'c-setouchi': ['Both shores of the sea between Chugoku and Shikoku', '中国地方[ちゅうごくちほう] と 四国[しこく] の 間[あいだ] の 海[うみ] の まわり'], 'c-nansei': ['The islands far to the southwest', 'ずっと 南西[なんせい] の 島[しま]'],
};
const compass = p => { const side = SIDE[p.id.slice(3)]; if (side) return side; const r = regionsOf(p), v = p.type !== 'region' && r.length === 1 && viewOf(p) !== 'all' ? VIEWS[r[0]] : VIEWS.all, [x, y] = spotOf(p); if (p.at[1] < 29) return 'far southwest'; const w = WAY[third((y - v[1]) / v[3])][third((x - v[0]) / v[2])]; return w; };

// ---- the map board ----
// Moves buttons apart until nobody could press the wrong one. Each starts at its own place on the map.
export function spread(points, W, H, gap = 46, edge = 23) {
  const fit = ([x, y]) => [Math.min(W - edge, Math.max(edge, x)), Math.min(H - edge, Math.max(edge, y))], at = points.map((p, i) => fit([p[0] + (i % 3) * .01, p[1] + i * .01]));
  for (let k = 0; k < 600; k++) { let moved = false;
    for (let i = 0; i < at.length; i++) for (let j = 0; j < i; j++) { let dx = at[i][0] - at[j][0], dy = at[i][1] - at[j][1]; const d = Math.hypot(dx, dy) || .01; if (d >= gap) continue; moved = true; const s = (gap - d) / d * .52; dx *= s; dy *= s; at[i] = fit([at[i][0] + dx, at[i][1] + dy]); at[j] = fit([at[j][0] - dx, at[j][1] - dy]); }
    if (!moved) break; if (k % 60 === 59) at.forEach((p, i) => (at[i] = fit([p[0] + Math.sin(i * 2.4 + k) * 9, p[1] + Math.cos(i * 2.4 + k) * 9]))); }
  return at;
}
// Where a spot on the sheet is drawn in a view, in the view's own units.
const drawn = (view, p) => { if (!VIEWS[view]) return spotOf(p); const v = VIEWS[view], [x, y] = inView(view, spotOf(p), p.type === 'pref' ? numOf(p) : p.in.length === 1 ? p.in[0] : 0); return [v[0] + x * v[2], v[1] + y * v[3]]; };
const pin = ([x, y], k) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"><path class="jpin" d="M0 0C-4-8-9-11-9-18A9 9 0 0 1 9-18C9-11 4-8 0 0z"/><circle class="jpinhole" cy="-18" r="3.500"/></g>`;
// Marks a place so it can be seen without relying on color: a pin, and a ring or a thick line for things that aren't one spot.
export function mark(p, view) {
  const k = boxOf(view)[2] / 330, [x, y] = drawn(view, p); let out = '';
  if (p.draw && (RIVER[p.draw] || LAKE[p.draw])) out += `<path class="${RIVER[p.draw] ? 'jhotline' : 'jhotlake'}" d="${(RIVER[p.draw] || LAKE[p.draw]).d}"/>`;
  else if (['bay', 'plain', 'sea', 'strait', 'peninsula', 'mountain'].includes(p.type)) { const r = (p.type === 'sea' ? 34 : p.range ? 22 : p.type === 'plain' ? 15 : 10) * (view === 'all' ? 1.3 : 1); out += `<ellipse class="jring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(p.range ? r * .45 : r).toFixed(1)}" ry="${r}"/>`; }
  return p.type === 'region' || p.type === 'climate' || p.big ? out : out + pin([x, y], k);
}
const HONSHU = Array.from({ length: 34 }, (_, i) => i + 2);
export const painted = p => n => ((p.big ? HONSHU : p.type === 'region' || p.type === 'pref' || p.type === 'climate' ? p.in : []).includes(n) ? 'here' : 'dim');
const HILLS = { kanto: 1, chubu: 1, all: 1.2 }, hills = view => (HILLS[view] ? [[...toSheet(138.727, 35.361), view === 'all' ? 1.2 : .7]] : []);
// A picture of a place on the map. say is for people who can't see it.
export function mapOf(p, { view = viewOf(p), say = '' } = {}) { const el = h('div.jboard.still'); el.innerHTML = japan({ view, water: view !== 'all' || !!p.draw, say, paint: painted(p), hills: p.id === 'pl:fujisan' ? [] : hills(view), over: mark(p, view) }); return el; } // fixed markup only
// A map whose buttons are its places. lay(buttons) puts them on it, numbered, each joined to its own spot.
export function board(view, list, { paint = () => '', over = '' } = {}) {
  const pic = h('div.jpic', { 'aria-hidden': 'true' }), el = h('div.jboard', pic), v = boxOf(view), water = view !== 'all'; pic.innerHTML = japan({ view, water, paint, over, hills: hills(view) }); const lines = h('div.jlines', { 'aria-hidden': 'true' }); el.append(lines); let bs = [];
  const put = () => {
    const W = pic.clientWidth, H = pic.clientHeight; if (!W || !H || !bs.length) return; const k = Math.min(W / v[2], H / v[3]), x0 = (W - v[2] * k) / 2, y0 = (H - v[3] * k) / 2, spots = list.map(p => { const [x, y] = drawn(view, p); return [x0 + (x - v[0]) * k, y0 + (y - v[1]) * k]; }), at = spread(spots, W, H);
    at.forEach(([x, y], i) => { bs[i].style.left = x.toFixed(1) + 'px'; bs[i].style.top = y.toFixed(1) + 'px'; bs[i].classList.toggle('jl', x < W * .3); bs[i].classList.toggle('jr', x > W * .7); }); // a name opens toward the middle
    lines.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${at.map(([x, y], i) => `<path class="jlead" d="M${x.toFixed(1)} ${y.toFixed(1)}L${spots[i][0].toFixed(1)} ${spots[i][1].toFixed(1)}"/><circle class="jdot" cx="${spots[i][0].toFixed(1)}" cy="${spots[i][1].toFixed(1)}" r="4"/><text class="jnum" x="${spots[i][0].toFixed(1)}" y="${(spots[i][1] + 4).toFixed(1)}">${i + 1}</text>`).join('')}</svg>`;
  };
  // The land can be pressed as well as the number on it.
  pic.addEventListener('click', e => { const n = +e.target.closest?.('[data-p]')?.dataset.p, i = list.findIndex(p => p.type === 'pref' && numOf(p) === n); const r = i < 0 && list[0]?.type === 'region' ? list.findIndex(p => p.in.includes(n)) : i; if (r >= 0) bs[r]?.click(); });
  return { el, put, lay(buttons) { bs = buttons; buttons.forEach(b => { b.classList.add('jchip'); el.append(b); }); new ResizeObserver(put).observe(pic); setTimeout(put); return el; }, repaint(f, top = '') { pic.innerHTML = japan({ view, water, paint: f, over: top, hills: hills(view) }); } };
}

// ---- cards that teach a place ----
const KINDJA = { region: '地方[ちほう]', pref: '都道府県[とどうふけん]', city: 'まち', sea: '海[うみ]', strait: '海峡[かいきょう]', bay: '湾[わん]', river: '川[かわ]', lake: '湖[みずうみ]', mountain: '山[やま]', plain: '平野[へいや]', island: '島[しま]', peninsula: '半島[はんとう]', climate: '気候[きこう]' };
const reads = p => `「 ${p.word} 」 の 読[よ]み方[かた] は 「 ${p.kana} 」 です 。`;
const clueQ = c => Q(c[2], c[0], c[1]);
const list = ns => ns.map(prefOf).filter(Boolean);
export function teachPlace(p) {
  const cap1 = S.items.get(p.capital), c = h('div.teach.placecard', h('p.kicker', W(`${card(p.id) ? '' : 'New '}${kindName(p)}`.replace(/^./, x => x.toUpperCase()), KINDJA[p.type])), mapOf(p, { say: say(`${p.en} on the map. ${describe(p, viewOf(p))}.`, `地図[ちず] の ${marked(p)} 。 ${describeJa(p, viewOf(p))} 。`) }), h('div.big.long', h('span.jp', { lang: 'ja' }, p.word), hasKanji(p.word) && h('span.reading', { lang: 'ja' }, p.kana)), h('p.cue', W(p.en, '')), sayBtn(p.word));
  if (cap1) c.append(h('p.gfact', Q(numOf(p) === 13 ? 'Government office: ' : 'Capital: ', `${OFFICE(numOf(p))} の ある まち： `), h('b', nameQ(cap1)))); // where the prefecture's office is
  if (p.type === 'region') c.append(h('p.gfact', Q(list(p.in).map(x => x.en).join(', '), list(p.in).map(marked).join(' 、 '))));
  if (p.type === 'city' && p.capital) c.append(h('p.gfact', Q(p.in[0] === 13 ? 'Tokyo\'s government office is here.' : `The capital of ${prefOf(p.in[0]).en}.`, `${marked(prefOf(p.in[0]))} の ${OFFICE(p.in[0])} が あります 。`)));
  for (const x of p.clues.slice(-2).reverse()) c.append(h('p.gfact', clueQ(x))); if (p.note) c.append(h('p.note', W(whole(noted(p)), reads(p)))); return c;
}

// ---- questions ----
const same = (a, b) => a.en === b.en || a.word === b.word;
// Other places to choose from: ones already met and close by come first.
export function others(p, n, ok = () => true) {
  const near = new Set(p.type === 'pref' ? neighbours(numOf(p)) : []), r = regionsOf(p), rank = o => (met(o) ? 0 : 4) + (o.in.some(k => near.has(k)) ? 0 : regionsOf(o).some(k => r.includes(k)) ? 1 : 2);
  return shuffle(places(p.type)).filter(o => o !== p && !same(o, p) && ok(o)).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}
const langs = () => { show(); return h('button.glang', { type: 'button', onclick: langSheet }, h('span', { 'aria-hidden': 'true' }, '文A'), ' ', W('Language', 'ことば')); };
const PICKS = [['en', 'English'], ['easy', 'Easy Japanese (やさしい日本語)', 'やさしい日本語'], ['ja', 'Japanese', 'ふつうの日本語']];
export function langPicks(redraw) { const p = prefs(), one = (k, t) => h('label.field', h('strong', W(...t)), h('select', { onchange: e => setPrefs({ [k]: e.target.value }) }, PICKS.filter(([v]) => v !== 'en' || !onlyJa()).map(([v, l, j]) => h('option', { value: v, selected: root.dataset['g' + k] === v }, onlyJa() ? j : l)))); return [h('label.switch', h('input', { type: 'checkbox', checked: onlyJa(), onchange: e => { setOnlyJa(e.target.checked); redraw?.(); } }), h('span', h('strong', h('span', { lang: 'ja' }, '日本語だけ'), W(' Japanese only', '')), h('small', W('Turns off all the English here and in the games.', '英語[えいご] を 全部[ぜんぶ] 消[け]します 。')))), one('q', ['Questions in', '質問[しつもん]']), one('a', ['Answers in', '答[こた]え']), h('label.switch', h('input', { type: 'checkbox', checked: p.list, onchange: e => setPrefs({ list: e.target.checked }) }), h('span', h('strong', W('Places as a list', '場所[ばしょ] を リスト で')), h('small', W('Shows the places on a map as a list in words, not as numbers on the map.', '地図[ちず] の 番号[ばんごう] の 代[か]わり に 、 ことば で 見[み]せます 。'))))]; }
function langSheet() { const box = h('div'), draw = () => box.replaceChildren(...langPicks(draw)); draw(); sheet(say('Language', 'ことば'), h('h2', W('Language', 'ことば')), h('p.muted', W('Change it whenever you like. The question stays where it is.', 'いつでも 変[か]えられます 。 問題[もんだい] は そのまま です 。')), box); document.querySelector('#sheet-root .btn.wide:last-child')?.replaceChildren(...W('Close', '閉[と]じる')); }
const ask = (...kids) => () => h('div.gask', langs(), ...kids);
// The last clue is about "it". After a wrong answer two places are in play, so the clue says which one it means.
const whole = en => en.split(/([ぁ-ゖァ-ヶー一-龠々]+(?:（[ぁ-ゖー]+）)?[.,]?)/).map((x, n) => (n % 2 && x.length < 13 ? h('span.nobr', x) : x)); // a Japanese word in an English note stays on one line
const noted = p => p.note.replace(/\[([ぁ-ゖー]+)\]/g, '（$1）'); // an English note gives a reading in brackets
const named = (p, s) => { const n = /^It('s written| means)\b/.test(s) ? p.word : the(p) + p.en, N = n[0].toUpperCase() + n.slice(1); return /^It's\b/.test(s) ? s.replace("It's", N + ' is') : /^Its\b/.test(s) ? s.replace('Its', N + "'s") : /^It\b/.test(s) ? s.replace('It', N) : `${p.en}: ${s}`; };
export const about = p => (p.note || p.clues.length ? named(p, p.note ? noted(p) : p.clues.at(-1)[2]) : `${both(p)}.`);
export const aboutJa = p => { const c = p.clues.at(-1)?.[0]; return c ? `${marked(p)}： ${c}` : `${marked(p)} です 。`; };
const wrong = (p, say) => g => { const o = g?.item; return [o && o !== p ? say?.(o) || `That's ${both(o)}.` : '', about(p)]; };
const wrongJa = p => g => { const o = g?.item; return [o && o !== p ? `それ は ${marked(o)} です 。` : '', p.note ? reads(p) : aboutJa(p)]; };
const opts = (p, n, node = nameA, ok) => shuffle([p, ...others(p, n, ok)]).map(o => ({ node: node(o), ok: o === p, item: o }));
const base = (p, x) => ({ item: p, look: 'geo', skill: 'recognise', answer: both(p), answerJa: marked(p), after: p.word, why: wrong(p), whyJa: wrongJa(p), ...x }), few = () => my().choices - 1;
// Which places share a map for "where is it?". Hokkaido is on its own, so it joins Tohoku.
const mapView = p => (p.type === 'pref' ? (numOf(p) < 8 ? 'north' : regionOf(numOf(p))) : 'all');
export const findView = (p, set) => (['pref', 'region', 'sea', 'climate'].includes(p.type) ? mapView(p) : around(set));
export const onMap = p => (p.type === 'pref' ? places('pref').filter(o => mapView(o) === mapView(p)) : p.type === 'region' ? places('region') : shuffle([p, ...others(p, 5, o => Math.hypot(...spotOf(o).map((v, i) => v - spotOf(p)[i])) > 45)]).sort((a, b) => spotOf(a)[1] - spotOf(b)[1]));

export const G = {
  placeFind(p) {
    const set = onMap(p), view = findView(p, set), b = board(view, set); if (set.length < 3) return null;
    return base(p, { title: asked(p.type === 'climate' ? 'weather' : 'find', whereIs(p), marked(p)), prompt: ask(), options: set.map(o => ({ node: [h('span.jsay', W(describe(o, view, set), describeJa(o, view, set))), h('b.jname', W(o.en, marked(o)))], ok: o === p, item: o })), lay: b.lay });
  },
  placeName: p => base(p, { title: asked('name', `Which ${kindName(p) === 'metropolis' ? 'prefecture' : p.type === 'city' ? 'city' : kindName(p)} is this?`), prompt: ask(mapOf(p, { say: say(`A map. The place is marked. ${describe(p, viewOf(p))}.`, `地図[ちず] に しるし が あります 。 ${describeJa(p, viewOf(p))} 。`) })), options: opts(p, few()), grid: true }),
  placeClue(p, n = Math.random() * p.clues.length | 0) { const c = p.clues[n]; return c && base(p, { title: asked('clue', `Which ${KINDS[p.type]} is it?`), prompt: ask(h('p.gclue', clueQ(c))), options: opts(p, few()), grid: true, extra: c[2], extraJa: c[0] }); },
  placeRead(p) { const w = misread(p); return hasKanji(p.word) && w.length > 2 ? base(p, { title: asked('read', 'How do you read this name?'), prompt: ask(h('div.big.long', { lang: 'ja' }, p.word), h('p.muted', W(p.en, ''))), options: shuffle([p.kana, ...w.slice(0, few())]).map(k => ({ node: h('span.jp', { lang: 'ja' }, k), ok: k === p.kana, t: k })), grid: [p.kana, ...w.slice(0, few())].every(k => k.length < 6), why: () => ['That isn\'t how this one is read.', p.note ? about(p) : `${p.word} is ${p.kana}.`], whyJa: () => ['その 読[よ]み方[かた] では ありません 。', reads(p)] }) : null; },
  // From one language to the other, whichever way round the answers are.
  placeMean: p => base(p, { title: [['g-en', '英語[えいご]'], ['g-easy', '日本語[にほんご]'], ['g-ja', '日本語[にほんご]']].map(([k, x]) => h('span.ga.' + k, asked('mean', 'Which name is the same place?', x))), prompt: ask(h('div.big.long', h('span.ga.g-en', { lang: 'ja' }, p.word), h('span.ga.g-easy', W(p.en, p.kana)), h('span.ga.g-ja', W(p.en, p.kana)))), options: opts(p, few()), grid: true }),
  placeHear: p => (silent() ? null : base(p, { title: asked('hear', 'Which place did you hear?'), prompt: ask(h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => speak(p.word) }, speaker())), auto: p.word, options: opts(p, few(), nameA, o => o.kana !== p.kana), grid: true, reveal: true })),
  placeCapital(p) { const c = S.items.get(p.capital); if (!c || numOf(p) === 13 || c.en.startsWith(p.en)) return null; const o = ['sapporo', 'sendai', 'kobe', 'nagoya', 'yokohama', 'matsue', 'takamatsu', 'matsuyama', 'mito', 'utsunomiya', 'maebashi', 'kofu', 'kanazawa', 'tsu', 'otsu', 'naha', 'morioka'].map(k => S.items.get('pl:' + k)).filter(x => x && x !== c), near = shuffle(o).sort((a, b) => Math.abs(a.in[0] - c.in[0]) - Math.abs(b.in[0] - c.in[0])).slice(0, few()); return base(p, { title: asked('capital', `What's the capital of ${p.en}?`, marked(p), OFFICE(numOf(p))), prompt: ask(mapOf(p)), options: shuffle([c, ...near]).map(x => ({ node: nameA(x), ok: x === c, item: x })), grid: true, answer: both(c), answerJa: marked(c), whyJa: g => [g?.item && g.item !== c ? `${marked(g.item)} は 、 ${marked(prefOf(g.item.in[0]))} の まち です 。` : '', `${marked(p)} の ${OFFICE(numOf(p))} は 、 ${marked(c)} に あります 。`], after: c.word, why: g => [g?.item && g.item !== c ? `${g.item.en} is the capital of ${prefOf(g.item.in[0]).en}.` : '', `The capital of ${p.en} is ${both(c)}.`] }); },
  placeNear(p) { if (p.type !== 'pref' || !neighbours(numOf(p)).length) return null; const ns = neighbours(numOf(p)), a = prefOf(pick(ns)), far = shuffle(places('pref')).filter(o => o !== p && !ns.includes(numOf(o))).sort((x, y) => near2(x, p) - near2(y, p)).slice(0, few()); return base(p, { title: asked('near', `Which one shares a border with ${p.en}?`, marked(p)), prompt: ask(mapOf(p)), options: shuffle([a, ...far]).map(o => ({ node: nameA(o), ok: o === a, item: o })), grid: true, answer: both(a), answerJa: marked(a), whyJa: g => [g?.item && g.item !== a ? `${marked(g.item)} は 、 ${marked(p)} の となり では ありません 。` : '', `${marked(p)} の となり は 、 ${ns.map(n => marked(prefOf(n))).join(' と ')} です 。`], after: a.word, why: g => [g?.item && g.item !== a ? `${g.item.en} doesn't touch ${p.en}.` : '', `${p.en} touches ${ns.map(n => prefOf(n).en).join(', ')}.`] }); },
};
const near2 = (a, b) => (met(a) ? 0 : 200) + Math.hypot(...spotOf(a).map((v, i) => v - spotOf(b)[i]));
// Readings that look possible but aren't right. First the ones people really try, from the other readings of the same kanji; then the other ways to say 山, 島 and 川; then other places that end the same way.
const NEAR = {
  北海道: 'ほくかいどう ほっかいみち きたかいどう', 青森: 'せいもり あおしん あおきもり', 岩手: 'いわで がんて いわしゅ', 宮城: 'みやじょう みやしろ きゅうぎ', 秋田: 'あきだ しゅうた あきでん', 山形: 'やまかた やまけい さんがた', 福島: 'ふくじま ふくとう ふくしょう', 茨城: 'いばらぎ いばしろ いばらじょう', 栃木: 'とちき とちもく とちこ', 群馬: 'ぐんば むらうま ぐんめ', 埼玉: 'さいだま さきだま さいぎょく', 千葉: 'せんば ちよう せんよう', 東京: 'とうきょ ひがしきょう とうけ', 神奈川: 'かみながわ かなかわ じんながわ', 新潟: 'しんがた にいかた あらがた', 富山: 'とみやま ふやま とみさん', 石川: 'いしがわ せきかわ いわかわ', 福井: 'ふくせい ふくいど ふっこい', 山梨: 'さんなし やまり やまなち', 長野: 'ちょうの ながや なのか', 岐阜: 'きふ ぎぶ えだふ', 静岡: 'せいおか しずこう しずがおか', 愛知: 'あいしり あいじ まなち', 三重: 'さんじゅう みつえ みじゅう', 滋賀: 'じが しか しげが', 京都: 'きょうつ けいと きょと', 大阪: 'おおはん だいさか おさか', 兵庫: 'へいこ ひょうこ へいご', 奈良: 'なりょう ないら なよ', 和歌山: 'わかさん わうたやま わがやま', 鳥取: 'とりとり とりしゅ ちょうとり', 島根: 'しまこん とうね じまね', 岡山: 'おかさん こうやま おがやま', 広島: 'ひろじま こうしま ひろとう', 山口: 'やまくち さんこう やまこう', 徳島: 'とくじま とくとう とこしま', 香川: 'かおりがわ こうがわ かかわ', 愛媛: 'あいひめ あいえん えひい', 高知: 'たかち こうじ たかしり', 福岡: 'ふくがおか ふくこう ふこおか', 佐賀: 'さか さが さかい', 長崎: 'ながざき ちょうさき おさざき', 熊本: 'くまほん ゆうもと ゆうほん', 大分: 'おおぶん だいぶん おおわけ', 宮崎: 'みやさき きゅうざき ぐうざき', 鹿児島: 'しかこじま かごじま かごとう', 沖縄: 'おきじょう おきつな ちゅうなわ',
  札幌: 'さつほろ さつぽろ ふだほろ', 盛岡: 'もりがおか せいおか もおか', 仙台: 'せんたい せんと せんだ', 水戸: 'みずと すいと みずど', 宇都宮: 'うとのみや うつみや うつのぐう', 前橋: 'まえはし ぜんばし さきばし', 新宿: 'しんしゅく にいじゅく しんやど', 横浜: 'よこばま おうはま よこひん', 金沢: 'かなさわ きんざわ かねさわ', 甲府: 'こうぶ こふ かんふ', 名古屋: 'なこや めいこや なふるや', 津: 'つう しん づ', 大津: 'おおづ だいつ おおしん', 神戸: 'かみと しんど かみど', 松江: 'まつこう しょうえ まつかわ', 高松: 'たかまち こうまつ たかまと', 松山: 'まつさん しょうざん まつざん', 那覇: 'なば なわ ないは', 函館: 'はこたて かんだて はこかん', 旭川: 'あさひせん きょくがわ あさがわ', 川崎: 'かわざき かわさい せんざき', 鎌倉: 'かまぐら かまそう れんくら', 日光: 'にちこう ひこう にっこ', 浜松: 'はままち ひんまつ はまばつ', 松本: 'まつほん しょうもと しょうほん', 高山: 'こうざん たかさん だかやま', 堺: 'かい さが ざかい', 姫路: 'ひめみち ひめろ きじ', 倉敷: 'くらじき そうしき くらしい', 尾道: 'おみち おどう びどう', 下関: 'しもせき したのせき げかん', 北九州: 'ほくきゅうしゅう きたくしゅう きたきゅうす', 佐世保: 'させほ さよほ させいほ', 別府: 'べつふ べつぷ わかれふ',
  太平洋: 'だいへいよう たいびょうよう たいへいうみ', 日本海: 'にほんうみ にほんがい ひもとかい', 東シナ海: 'とうしなかい ひがししなうみ ひがししながい', 瀬戸内海: 'せとうちかい せとないうみ せといりうみ', 津軽海峡: 'つけいかいきょう つかるかいきょう しんけいかいきょう', 関門海峡: 'せきもんかいきょう かんかどかいきょう せきかどかいきょう', 鳴門海峡: 'なきとかいきょう めいもんかいきょう なりもんかいきょう', 豊後水道: 'ほうごすいどう とよごすいどう ぶんごみずみち',
  陸奥湾: 'りくおくわん むつおくわん りくおうわん', 駿河湾: 'しゅんがわん するかわん しゅんかわん', 伊勢湾: 'いぜわん いせいわん いきおいわん', 富山湾: 'とみやまわん ふざんわん とみさんわん', 大阪湾: 'おおはんわん だいさかわん おさかわん', 東京湾: 'ひがしきょうわん とうきょわん とうけわん', 鹿児島湾: 'しかこじまわん かごとうわん かごじまわん', 有明海: 'ゆうめいかい ありあけうみ あるあけかい',
  石狩川: 'いしがりがわ せきしゅがわ いわかりがわ', 北上川: 'ほくじょうがわ きたうえがわ きたじょうがわ', 最上川: 'さいじょうがわ もうえがわ さいかみがわ', 利根川: 'りこんがわ りねがわ としねがわ', 信濃川: 'しんのうがわ のぶのがわ しんなのがわ', 木曽川: 'もくそがわ きぞがわ こそがわ', 淀川: 'よとがわ でんがわ よどみがわ', 吉野川: 'きちのがわ よしやがわ きつのがわ', 四万十川: 'よんまんとがわ しまんじゅうがわ しまんじっがわ', 筑後川: 'ちくあとがわ つくごがわ ちくのちがわ',
  十和田湖: 'じゅうわだこ とわたこ とおわだこ', 田沢湖: 'たさわこ でんざわこ たざわみずうみ', 猪苗代湖: 'いなえしろこ いのなえだいこ ちょなわしろこ', 霞ヶ浦: 'かすみけうら かすみがほ かすがうら', 浜名湖: 'はまめいこ ひんなこ はまなみずうみ', 琵琶湖: 'ひわこ びはこ びわみずうみ',
  大雪山: 'おおゆきやま だいゆきさん たいせつやま', 鳥海山: 'とりうみやま ちょうかいやま とりかいさん', 立山: 'たてさん りつざん たちさん', 浅間山: 'あさかんやま あさあいだやま せんまやま', 富士山: 'とみしさん ふしさん ふじざん', 大山: 'だいさん おおさん だいざん', 石鎚山: 'いしつちさん せきついさん いわづちさん', 阿蘇山: 'あそやま あすさん あそせん', 桜島: 'おうとう さくらとう さくしま', 奥羽山脈: 'おくはさんみゃく おくうさんみゃく おうはさんみゃく', 飛騨山脈: 'とびださんみゃく ひたんさんみゃく とだんさんみゃく',
  十勝平野: 'じゅうかちへいや とうしょうへいや とおかつへいや', 仙台平野: 'せんたいへいや せんだいひらの せんとへいや', 関東平野: 'せきとうへいや かんひがしへいや せきひがしへいや', 越後平野: 'えつごへいや こしごへいや えちあとへいや', 濃尾平野: 'のうおへいや こいおへいや のうひへいや', 筑紫平野: 'つくしひらの きずしへいや つくむらへいや',
  本州: 'ほんしゅ もとしゅう ほんす', 佐渡島: 'さわたりじま さととう さわたしま', 伊豆大島: 'いずだいとう いとうおおしま いずおおとう', 淡路島: 'たんろじま あわみちしま あわろしま', 小豆島: 'こまめじま しょうまめじま おまめじま', 対馬: 'たいま ついうま たいば', 種子島: 'しゅしとう たねこじま しゅこじま', 屋久島: 'やひさしま おくくしま やきゅうとう', 奄美大島: 'あまみだいとう えんびおおしま あまびおおしま', 宮古島: 'みやふるじま きゅうこじま みやことう', 石垣島: 'せきがきじま いしかべじま いわがきじま',
  知床半島: 'ちとこはんとう しりとこはんとう ちしょうはんとう', 下北半島: 'げほくはんとう したきたはんとう しもほくはんとう', 房総半島: 'ぼうそはんとう ふさそうはんとう ほうそうはんとう', 能登半島: 'のうとはんとう のうとうはんとう のぼりはんとう', 伊豆半島: 'いとうはんとう いまめはんとう いすはんとう', 紀伊半島: 'きのいはんとう こいはんとう きたんはんとう', 薩摩半島: 'さつあさはんとう さつまんはんとう さつばはんとう', 大隅半島: 'だいぐうはんとう おおすまはんとう たいぐうはんとう',
  東北地方: 'ひがしきたちほう とうきたちほう とうほうちほう', 関東地方: 'せきとうちほう かんひがしちほう せきひがしちほう', 中部地方: 'なかぶちほう ちゅうへちほう なかべちほう', 近畿地方: 'きんこちほう ちかきちほう こんきちほう', 中国地方: 'なかくにちほう ちゅうくにちほう なかごくちほう', 四国地方: 'よんこくちほう しくにちほう よんごくちほう', 九州地方: 'くしゅうちほう きゅうすちほう ここのしゅうちほう', 北海道地方: 'ほくかいどうちほう きたかいどうちほう ほっかいみちちほう',
};
// Other readings that are in use, or were, so they never count as wrong. 鳥海山: the national map said ちょうかいざん until 2025. 大雪山: the national park is だいせつざん. 石鎚山: dictionaries list いしづちやま. 大山: おおやま is another mountain. 佐渡島: さど is the official reading in the name of its gold mines.
export const REAL = { 鳥海山: ['ちょうかいざん'], 大雪山: ['だいせつざん', 'たいせつさん'], 石鎚山: ['いしづちやま'], 大山: ['おおやま'], 浅間山: ['あさまさん', 'せんげんやま'], 富士山: ['ふじやま', 'ふじのやま'], 佐渡島: ['さど', 'さどがしま'], 小豆島: ['あずきしま', 'あずきじま'], 立山: ['たちやま'], 日本海: ['にっぽんかい'], 筑紫平野: ['ちくしへいや'], 旭川市: ['あさひがわし'] };
const TAIL = { 県: 'けん', 都: 'と', 府: 'ふ', 市: 'し', 区: 'く' }, ENDS = [[/山$/, ['さん', 'ざん', 'やま', 'せん']], [/川$/, ['がわ', 'かわ', 'せん']], [/島$/, ['しま', 'じま', 'とう']]];
const SAME = { しま: 'じま', じま: 'しま' }; // people say both for some islands, so one never counts as wrong for the other
const nearly = p => { const end = ['pref', 'city'].includes(p.type) && p.word !== '北海道' ? p.word.at(-1) : '', stem = end ? p.word.slice(0, -1) : p.word; return (NEAR[stem] || '').split(' ').filter(Boolean).map(k => k + (TAIL[end] || '')); };
export function misread(p) {
  const out = [], e = !p.word.endsWith('半島') && ENDS.find(x => x[0].test(p.word))?.[1] || [], mine = [...e].sort((a, b) => b.length - a.length).find(x => p.kana.endsWith(x)); if (mine) for (const x of e) if (x !== mine && SAME[mine] !== x) out.push(p.kana.slice(0, -mine.length) + x);
  const tail = p.kana.slice(-2), like = o => (o.kana.slice(-2) === tail ? 0 : 3) + Math.abs(o.kana.length - p.kana.length), bar = [p.kana, ...(REAL[p.word] || [])]; return [...new Set([...shuffle(nearly(p)), ...shuffle(out), ...shuffle(places(p.type)).filter(o => o !== p && hasKanji(o.word)).sort((a, b) => like(a) - like(b)).map(o => o.kana)])].filter(k => !bar.includes(k));
}
// For the lesson player: how often each kind of question suits this place. s is how well it's known, 0 to 3.
export const placeForms = (p, s) => [[alone(p) || s > 0 ? 4 : 2, 'placeFind'], [4, 'placeName'], [p.clues.length ? 2 + s : 0, 'placeClue'], [p.type === 'climate' ? 0 : 1 + s, 'placeRead'], [onlyJa() ? 0 : s > 1 ? .5 : 2, 'placeMean'], [silent() ? 0 : 2, 'placeHear'], [p.type === 'pref' ? s : 0, 'placeCapital'], [p.type === 'pref' ? s : 0, 'placeNear']].filter(x => x[0] > 0).map(([w, k]) => [w, k, () => G[k](p)]);
export { ASKED, LEVEL, LEVELS, asked, marked, VIEWS, regionOf, neighbours, silhouette, spotOf, clueQ, ask };
