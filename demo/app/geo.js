// Around Japan: the page with the map that fills in, the train journey, the lessons, and the list of every place.
import { h, fill, go, S, sheet } from './core.js';
import { play, summary } from './learn.js';
import { pickForm } from './drills.js';
import { mike } from './mascot.js';
import { japan, nameSpot, neighbours } from './japan-art.js';
import { G, LEVEL, LEVELS, W, describe, describeJa, langPicks, level, marked, met, numOf, onlyJa, places, prefOf, prefs, regionOf, say, setLevel, setPrefs, show, teachPlace } from './geo-ask.js';
import { MODES } from './geo-play.js';

const at = id => S.items.get('pl:' + id);
// The line runs from Hokkaido to Okinawa. Each leg is one short lesson, and a region is introduced when the train gets there.
const LINE = [['hokkaido', [1]], ['tohoku', [2, 3, 5], [6, 4, 7]], ['kanto', [8, 9, 10, 11], [12, 13, 14]], ['chubu', [22, 19, 20], [15, 16, 17, 18], [21, 23]], ['kansai', [24, 25, 26], [29, 30, 27, 28]], ['chugoku', [31, 32, 35], [34, 33]], ['shikoku', [37, 36, 39, 38]], ['kyushu', [44, 40, 41, 42], [43, 45, 46, 47]]];
export const legs = () => LINE.flatMap(([r, ...ls]) => ls.map((ns, i) => ({ region: r, items: [!i && at('r-' + r), ...ns.map(prefOf), ns[0] === 1 && at('sapporo')].filter(Boolean) })));
const ROUTE = LINE.flatMap(([, ...ls]) => ls.flat());
const SETS = [['capitals', 'Prefecture capitals', '県庁所在地', () => places('city').filter(p => p.capital)], ['cities', 'More cities', '市', () => places('city').filter(p => !p.capital)], ['seas', 'Seas, straits and bays', '海', () => places(['sea', 'strait', 'bay'])], ['water', 'Rivers and lakes', '川', () => places(['river', 'lake'])], ['land', 'Mountains and plains', '山', () => places(['mountain', 'plain'])], ['islands', 'Islands and peninsulas', '島', () => places(['island', 'peninsula'])], ['climate', 'Climate', '天', () => places('climate')]];

// Everything is shown before it's asked about: two at a time, then all of them again in another way.
export function lessonSteps(items) {
  const steps = [{ goal: [mike('cheer', 110), h('h1', W('On this leg', 'これから 行[い]く ところ')), h('ul.gleg', items.map(p => h('li', h('span', { lang: 'ja' }, p.word), h('span.muted', W(p.en, p.kana)))))] }], first = [];
  for (let i = 0; i < items.length; i += 2) { const two = items.slice(i, i + 2); steps.push(...two.map(teach => ({ teach }))); first.push(...two); steps.push(...two.map(p => ({ item: p, make: () => ({ ...(G.placeFind(p) || G.placeName(p)), kind: 'placeFind' }) }))); }
  return [...steps, ...first.map(p => ({ item: p, make: c => pickForm(p, 'check', c) }))];
}
function lesson(items, title, jaTitle, jpTitle, more) { play({ title, words: W, steps: lessonSteps(items), back: '#/places', source: 'lesson', onDone: list => summary({ title: W(title, jaTitle), jpTitle, words: W, list, back: '#/places', more: [more?.()] }) }); }
export const nextLeg = () => legs().findIndex(l => l.items.some(p => !met(p)));
export function journey() {
  const n = nextLeg(); if (n < 0) return go('#/places'); const l = legs()[n], left = l.items.filter(p => !met(p));
  lesson(left, `Leg ${n + 1} of ${legs().length}`, `${legs().length} 区間[くかん] の ${n + 1} 番目[ばんめ]`, left.at(-1).word, () => (nextLeg() < 0 ? null : h('button.btn.main.wide', { onclick: journey }, W('Ride the next leg', '次[つぎ] の 区間[くかん] へ'))));
}
const SETJA = { capitals: '県庁所在地[けんちょうしょざいち]', cities: 'ほか の まち', seas: '海[うみ] と 海峡[かいきょう] と 湾[わん]', water: '川[かわ] と 湖[みずうみ]', land: '山[やま] と 平野[へいや]', islands: '島[しま] と 半島[はんとう]', climate: '気候[きこう]' };
const SIZE = 4, nextOf = set => set[3]().filter(p => !met(p)).slice(0, SIZE);
function study(set) { const next = nextOf(set), again = () => nextOf(set).length > 0 && h('button.btn.main.wide', { onclick: () => study(set) }, W('Learn the next ones', '次[つぎ] を 見[み]る')); if (next.length) return lesson(next, set[1], SETJA[set[0]], set[2], again); go('#/places/all'); }

const seen = list => list.filter(met).length, count = (list, what) => `${seen(list)} of ${list.length} ${what}`, countJa = list => `${list.length} の うち ${seen(list)}`;
// The level, as buttons. It's shared with the other activities.
function levels() { const box = h('div'), draw = () => { const now = level(); fill(box, h('div.glvls', { role: 'group', 'aria-label': say('Level', 'レベル') }, LEVELS.map(k => h('button', { type: 'button', 'aria-pressed': String(k === now), onclick: () => { setLevel(k); draw(); box.querySelector('[aria-pressed=true]').focus({ preventScroll: true }); box.dispatchEvent(new Event('level')); } }, h('b', { lang: 'ja' }, LEVEL[k].name[0]), h('small', W(LEVEL[k].name[1], ''))))), h('p.muted', { role: 'status' }, W(LEVEL[now].en, LEVEL[now].ja))); }; draw(); return box; }
// Where the line goes, with the train at the last stop that's been reached.
function track() {
  const k = ROUTE.map(nameSpot), done = ROUTE.filter(n => met(prefOf(n))).length, d = p => p.map((q, i) => (i ? 'L' : 'M') + q.map(v => v.toFixed(1)).join(' ')).join(''), here = k[Math.max(0, done - 1)];
  return `<path class="jroute" d="${d(k)}"/>${done > 1 ? `<path class="jroute done" d="${d(k.slice(0, done))}"/>` : ''}<g transform="translate(${here.map(v => v.toFixed(1)).join(' ')})"><circle class="jtrainback" r="19"/><path class="jtrain" d="M-9-9Q0-13 9-9V5Q9 8 6 8H-6Q-9 8-9 5zM-6-6V0H6V-6zM-6 11L-3 8M6 11L3 8"/></g>`;
}
const learned = n => (met(prefOf(n)) ? 'got' : 'dim');
export function placesPage(page, tab) {
  show(); if (tab === 'all') return atlasPage(page); if (tab) return placePage(page, at(tab));
  const pick = h('div'), redraw = () => pick.replaceChildren(lv, ...langPicks(() => placesPage(page))), lv = levels(); lv.addEventListener('level', redraw); redraw();
  const all = places('pref'), n = nextLeg(), l = legs(), pr = prefs(), pic = h('div.jboard.jhome'); pic.innerHTML = japan({ names: onlyJa() ? 'ja' : 'en', say: say(`Map of Japan. ${count(all, 'prefectures')} are colored in.`, `日本[にほん] の 地図[ちず] 。 県[けん] は ${countJa(all)} 、 色[いろ] が ついて います 。`), paint: learned, water: false, over: track(), hills: [[568, 722, 1.2]] }); // fixed markup only
  const tile = (m, on) => h('button.tile', { onclick: on }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, m.jp), h('span', h('strong', W(m.title, m.ja[0])), h('small', W(m.text, m.ja[1]))));
  fill(page, h('header.phero', h('div', h('h1', W('Around Japan', '日本[にほん] めぐり')), h('p.muted', W('Ride the length of the country and get to know it. The map fills in as you go.', '電車[でんしゃ] で 日本[にほん] を 回[まわ]りましょう 。 行[い]った ところ は 、 地図[ちず] に 色[いろ] が つきます 。'))), mike('cheer', 104)),
    h('div.ghome', h('section.panel.gmap', { 'aria-label': say('Your map', 'あなた の 地図[ちず]') }, pic, h('p.gcount', h('strong', W(count(all, 'prefectures'), `都道府県[とどうふけん]： ${countJa(all)}`)), h('span.muted', W(` ${seen(places())} of ${places().length} places in all`, ` 全部[ぜんぶ] の 場所[ばしょ]： ${countJa(places())}`))),
        h('p.muted.gfar', W('The islands in the boxes are really much farther away, the way the arrows point. Those on the left start southwest of Kyushu: the line shows where Kagoshima ends and Okinawa begins. Ogasawara is part of Tokyo, about 1,000 km to the south.', '点線[てんせん] の 中[なか] の 島[しま] は 、 本当[ほんとう] は もっと 遠[とお]い です 。 矢印[やじるし] の ほう に あります 。 左[ひだり] の 島[しま] は 九州[きゅうしゅう] の 南西[なんせい] で 、 線[せん] の 右[みぎ] が 鹿児島県[かごしまけん] 、 左[ひだり] が 沖縄県[おきなわけん] です 。 小笠原[おがさわら] は 東京都[とうきょうと] で 、 約[やく] 1000 キロ 南[みなみ] です 。'))),
      h('div.gside', h('section.panel', h('h2', W('The long way down', '北[きた] から 南[みなみ] へ')), n < 0 ? h('p', W('You\'ve been to all 47 prefectures!', '47 の 都道府県[とどうふけん] を 全部[ぜんぶ] 回[まわ]りました ！')) : h('p', W(`${n ? 'Next' : 'First'} stops: ${l[n].items.filter(p => !met(p)).map(p => p.en).join(', ')}.`, `次[つぎ] は 、 ${l[n].items.filter(p => !met(p)).map(marked).join(' 、 ')} です 。`)), n >= 0 && h('button.btn.main.wide', { onclick: journey }, W(n ? `Ride leg ${n + 1} of ${l.length}` : 'Start the journey', n ? `${n + 1} 番目[ばんめ] の 区間[くかん] へ` : '出発[しゅっぱつ]する')), h('a.btn.quiet.wide', { href: '#/places/all' }, W('See every place', '全部[ぜんぶ] の 場所[ばしょ] を 見[み]る'))),
        h('section.panel.glangs', h('h2', W('Level and language', 'レベル と ことば')), pick))),
    h('section', h('h2', W('Play', '遊[あそ]ぶ')), h('p.muted', W('Games only use places you\'ve met. If one slips, it comes back for review.', 'もう 見[み]た 場所[ばしょ] だけ が 出[で]ます 。 忘[わす]れた もの は 、 また 復習[ふくしゅう] で 出[で]ます 。')), h('div.tiles', MODES.map(m => tile(m, () => start(m)))), h('label.switch.panel', h('input', { type: 'checkbox', checked: pr.timed, onchange: e => setPrefs({ timed: e.target.checked }) }), h('span', h('strong', W('Time the quick round', '「 さくっと 」 の 時間[じかん] を 計[はか]る')), h('small', W('Shows how long you took. There\'s no limit, and "Take your time" turns it off.', 'かかった 時間[じかん] を 見[み]せます 。 時間[じかん] の 制限[せいげん] は ありません 。'))))),
    h('section', h('h2', W('Learn more places', 'もっと 見[み]る')), h('div.tiles', SETS.map(s => tile({ jp: s[2][0], title: s[1], text: seen(s[3]()) === s[3]().length ? 'All met. Look through them' : count(s[3](), 'met'), ja: [SETJA[s[0]], countJa(s[3]())] }, () => study(s))))),
    h('section', h('h2', W('Kanji in place names', '地名[ちめい] の 漢字[かんじ]')), h('div.panel', kanjiTable())),
    h('p.credit.muted', W('Map, simplified for Kakueki: coasts and borders from "National Land Numerical Information (Administrative Areas, 2026)" by Japan\'s Ministry of Land, Infrastructure, Transport and Tourism, and rivers and lakes from "Global Map Japan" by the Geospatial Information Authority of Japan. Both are used under CC BY 4.0. Facts were checked against official sources, but no native speaker has looked over the Japanese yet. ', '地図[ちず] は 、 国土交通省[こくどこうつうしょう] 「 国土数値情報[こくどすうちじょうほう]（ 行政区域[ぎょうせいくいき] データ ）」 と 国土地理院[こくどちりいん] 「 地球地図日本[ちきゅうちずにほん] 」 を 加工[かこう]して 作[つく]りました 。 ライセンス は CC BY 4.0 です 。 日本語[にほんご] は 、 まだ 母語話者[ぼごわしゃ] が 確認[かくにん]して いません 。 '),
      [['https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html', 'Coasts and borders', '海岸線[かいがんせん] と 県境[けんざかい]'], ['https://www.gsi.go.jp/kankyochiri/gm_jpn.html', 'Rivers and lakes', '川[かわ] と 湖[みずうみ]'], ['https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0 license', 'CC BY 4.0']].map(([href, en, ja], i) => [i ? ' · ' : '', h('a', { href, target: '_blank', rel: 'noopener' }, W(en, ja))])));
}
function start(m) {
  const have = places(m.types).filter(met).length; if (have >= m.need) return m.play();
  const close = sheet(say(m.title, m.ja[0]), mike('wave', 96), h('h2', W(m.title, m.ja[0])), h('p', W(`This one needs ${m.need} ${m.what} you've met, and you've met ${have || 'none'} so far.`, `見[み]た 場所[ばしょ] が ${m.need} 以上[いじょう] 必要[ひつよう] です 。 今[いま] は ${have} です 。`)), h('button.btn.main.wide', { onclick: () => { close(); journey(); } }, W('Meet some now', '見[み]に 行[い]く')));
}
// The characters that say what kind of place it is, and the different ways each is read.
const KANJI = [['都', 'と', 'metropolis, only 東京都', '東京都'], ['道', 'どう', 'only 北海道', '北海道'], ['府', 'ふ', 'urban prefecture: 大阪 and 京都', '京都府'], ['県', 'けん', 'prefecture, the other 43', '青森県'], ['市', 'し', 'city', '札幌市'], ['区', 'く', 'ward', '新宿区'], ['町', 'まち, ちょう', 'town, and parts of cities'], ['海', 'うみ, かい', 'sea', '瀬戸内海'], ['川', 'かわ, がわ', 'river', '石狩川'], ['山', 'やま, さん, ざん, せん', 'mountain', '大山'], ['島', 'しま, じま, とう', 'island', '宮古島'], ['湖', 'みずうみ, こ', 'lake', '琵琶湖'], ['湾', 'わん', 'bay', '東京湾'], ['半島', 'はんとう', 'peninsula', '能登半島']];
const kanjiTable = () => [h('dl.gkanji', KANJI.map(([k, r, en, eg]) => { const p = eg && places().find(x => x.word === eg); return h('div', h('dt', { lang: 'ja' }, k), h('dd', h('b', { lang: 'ja' }, r), ' ', h('span', W(en, '')), p && h('small', { lang: 'ja' }, `${p.word}（${p.kana}）`))); })), h('p.muted', W('Place names often keep old readings, so nobody can be sure of a new one from its kanji. Learn each name with its sound.', '地名[ちめい] には 昔[むかし] の 読[よ]み方[かた] が 多[おお]い です 。 漢字[かんじ] と 音[おと] を 一緒[いっしょ]に 覚[おぼ]えましょう 。'))];

// ---- every place, in words ----
const row = p => h('li', h('button', { onclick: () => sheet(say(p.en, marked(p)), teachPlace(p), h('a.btn.quiet.wide', { href: '#/places/' + p.id.slice(3) }, W('Open its own page', 'この 場所[ばしょ] の ページ'))) }, h('span', { lang: 'ja' }, p.word), h('span.muted', W(p.en, p.kana)), h('span.gmet', met(p) ? ['✓', W(' Met', '')] : '')));
function atlasPage(page) {
  const box = (title, list, note) => h('details.panel.gbook', h('summary', h('strong', W(...title)), h('span.muted', W(count(list, 'met'), countJa(list)))), note && h('p.muted', W(...note)), h('ul.items', list.map(row)));
  fill(page, h('header.phero', h('div', h('h1', W('Every place', '全部[ぜんぶ] の 場所[ばしょ]')), h('p.muted', W('Everything on the map, as a list. Open one to read about it and see where it is.', '地図[ちず] の 場所[ばしょ] の リスト です 。 押[お]す と 、 説明[せつめい] と 地図[ちず] が 出[で]ます 。'))), mike('read', 104)), h('h2', W('Prefectures by region', '地方[ちほう] と 都道府県[とどうふけん]')),
    places('region').map(r => box([r.en, marked(r)], [r, ...r.in.map(prefOf)], [`${describe(r, 'all')}.`, `${describeJa(r, 'all')} です 。`])), h('h2', W('Everything else', 'そのほか')), SETS.map(s => box([s[1], SETJA[s[0]]], s[3]())), h('a.btn.wide', { href: '#/places' }, W('Back to the map', '地図[ちず] に 戻[もど]る')));
}
// One place by itself, at #/places/<id>, so other pages can link to it.
function placePage(page, p) {
  const back = h('a.btn.wide', { href: '#/places' }, W('Back to the map', '地図[ちず] に 戻[もど]る')); if (!p) return fill(page, h('h1', W('That place isn\'t on the map', 'その 場所[ばしょ] は 地図[ちず] に ありません')), h('a.btn.main.wide', { href: '#/places/all' }, W('See every place', '全部[ぜんぶ] の 場所[ばしょ] を 見[み]る')), back);
  const link = o => o && h('a.btn.quiet', { href: '#/places/' + o.id.slice(3) }, W(o.en, marked(o))), home = p.type === 'pref' ? [at('r-' + regionOf(numOf(p))), at(p.capital?.replace?.('pl:', '')), ...neighbours(numOf(p)).map(prefOf)] : p.type === 'region' ? p.in.map(prefOf) : p.in.length < 9 ? p.in.map(prefOf) : [];
  fill(page, h('h1.vh', W(p.en, marked(p))), h('section.panel.gplace', teachPlace(p)), home.some(Boolean) && h('section', h('h2', W('Nearby', '近[ちか]く')), h('div.gnear', home.map(link))), back);
}
