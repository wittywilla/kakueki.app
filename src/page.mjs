// The words and layout of the site. Change a sentence here and run: node build.mjs --preview
import { voiceKey } from '../demo/voice-key.js';
import { nextStopText } from '../demo/app/announce.js';
import { ENGINE, TERMS, namesOf } from '../demo/app/voice-terms.js';
import * as A from './art.mjs';
import { platforms } from './downloads.mjs';
// Scenery for very wide screens: a park in blossom either side of the page. There's no train here, so nothing competes with the one in the middle.
const side = (cls, who) => `<div class="side ${cls}" aria-hidden="true">${cls === 'l' ? '<i class="sun"></i>' : ''}${A.cloud('c1')}${A.cloud('c2')}${A.hills}${A.town}<div class="lawn"></div>${A.blossom}${A.blossom}<div class="late">${A.stars}</div>${A.lantern}${A.lantern}${A.picnic(...who)}${'<i class="petal"></i>'.repeat(6)}</div>`;
const sides = side('l', ['rabbit', 'penguin']) + side('r', ['shiba', 'bear', 'tanuki']);
const GH = 'https://github.com/wittywilla/Kakueki', ja = t => `<span lang="ja">${t}</span>`, rb = (k, r) => `<ruby>${k}<rt>${r}</rt></ruby>`;
export const STOPS = [['hajime', 'はじめ', 'Hajime', 'The beginning'], ['tamesu', 'ためす', 'Tamesu', 'Try it'], ['rosen', 'ろせん', 'Rosen', 'The lines'], ['yorimichi', 'よりみち', 'Yorimichi', 'Side trips'], ['nyapass', 'ニャパス', 'Nyapasu', 'Your card'], ['wagaya', 'わがや', 'Wagaya', 'Home'], ['shuuten', 'しゅうてん', 'Shūten', 'Last stop']];
const sign = i => {
  const [, jp, ro, en] = STOPS[i], p = STOPS[i - 1], n = STOPS[i + 1];
  return `<div class="sign" aria-hidden="true"><span class="sign-jp" lang="ja">${jp}</span><span class="sign-ro">${ro} · ${en}</span><span class="sign-bar"><b>KK<i>${String(i + 1).padStart(2, '0')}</i></b></span><span class="sign-near"><span lang="ja">${p ? '‹ ' + p[1] : ''}</span><span lang="ja">${n ? n[1] + ' ›' : ''}</span></span></div>`;
};
const LINES = [['KANA', 'かな', 'Kana Line', 'Hiragana and katakana, from zero', '#B8540F'], ['N5', 'N5', 'N5 Line', 'First words and sentences', '#0A77A8'], ['N4', 'N4', 'N4 Line', 'Everyday conversation', '#1B7F4B'], ['N3', 'N3', 'N3 Line', 'Opinions and feelings', '#7A4FB0'], ['N2', 'N2', 'N2 Line', 'News and work', '#B0336B'], ['N1', 'N1', 'N1 Line', 'Full nuance', '#A3271F'], ['EK', '駅前', 'Ekimae Line', 'Konbini, supermarket, station and bus', '#00776A'], ['TK', '東京', 'Tokyo Line', 'How people in Tokyo really talk', '#3D4FB5'], ['VI', '旅', 'Travel Line', 'What to say on a trip to Japan', '#96570A'], ['LV', '暮', 'Living Line', 'Settling in, and everyday paperwork', '#5B6B1E']];
const shot = (f, alt) => `<img src="/images/shots/${f}.webp" width="780" height="1688" loading="lazy" decoding="async" alt="${alt}">`;
const pic = (alt, svg) => `<div role="img" aria-label="${alt}">${svg}</div>`;
const BOGIE = '<span class="bogie" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const close = (f, alt, who) => `<img src="/images/shots/car-${f}.webp" width="640" height="514" loading="lazy" decoding="async" alt="${alt}">${who ? A.friend(who, 'peek') : ''}`;
// Each car: name, what's inside, its window, its color, and what's on the roof.
const CARS = [
  ['Anime', 'Short cartoon series for every level, from complete beginner to N1. They have voices, subtitles that suit your level, and endings that depend on you.', pic('A moment from an anime: Mike and a robot called Ponkotsu say hello on a station platform', A.toon('platform', [['mike', 112, 'happy', {}], ['ponkotsu', 222, 'happy', { a: 'up up' }]])), '#0A77A8', 'dish'],
  ['Life in Japan', 'Sort your trash, use a vending machine, sing karaoke, or visit a shrine. Learn what to say, what to do and what not to.', pic('The inside of a supermarket in the app', A.scene('supa-till')), '#B8540F', 'fan'],
  ['Side quests', 'Pop into a konbini, beat the supermarket rush, or visit the police box. What you say changes the ending. There are more than 140 to find.', pic('Mike’s local konbini, with a green sign and automatic doors', A.scene('konbini-out')), '#1B7F4B', 'fan'],
  ['Manga', 'More than 150 short manga, from first words to N1. Tap a speech bubble to hear it.', close('manga', 'A manga in the app, where two people share a lift'), '#B0336B', 'arm'],
  ['Stories', '%stories% stories that light up word by word as they’re read to you.', close('story', 'The first line of a story in the app: “This is a cat.”', 'bear'), '#7A4FB0', 'fan'],
  ['Conversations', '%talks% chats with the people in town. Listen, answer, and say your part out loud.', close('talk', 'Mike meeting someone new in the park'), '#B8540F', 'flag'],
  ['Ekimae Radio', '%radio% shows from the station’s own studio, with jokes, dedications and train news.', close('radio', 'Two animal hosts on air in a radio studio'), '#A3271F', 'dish'],
  ['The town paper', '%news% articles about Ekimae and the people who live there. Tap any word you don’t know.', close('news', 'An article in the town paper about a new bakery'), '#3D4FB5', 'fan'],
  ['Games', 'Catch falling kana, sort colors, or couple words into a sentence. Or ride around Japan and fill in the map. It all counts as practice.', close('games', 'The list of games in the app', 'tanuki'), '#00776A', 'arm'],
  ['Writing', 'Draw kana and kanji stroke by stroke, with a gentle nudge when one goes the wrong way.', close('write', 'Writing practice in the app', 'shiba'), '#1C67A6', 'fan'],
  ['Practice tests', 'Try questions laid out like the JLPT, from N5 to N1. Anything you miss comes back in your reviews.', close('tests', 'The list of tests in the app', 'penguin'), '#7A4FB0', 'flag'],
  ['Riding along', 'Buy a ticket, find your platform, and give up your seat to a rabbit. All in Japanese.', pic('A rabbit sitting on a train while the town goes by outside', A.scene('train-in', { who: 'rabbit' })), '#1B7F4B', 'arm'],
];

// The friends waiting at the crossing. Penda and Ponkotsu poke fun at famous card mascots, so they never name one, or a card.
const FRIENDS = [
  { id: 'mike', en: 'Mike', jp: 'ミケ', art: A.mike('wave'), about: `The face of Kakueki, and your guide at every stop. It’s said “mee-keh”, not like the English name. ${ja('三毛')} (mike) means “three furs”, which is what a calico cat is called in Japanese.`, says: `いっしょに${rb('行', 'い')}こう！ゆっくりでいいよ。`, means: 'Let’s go together! There’s no rush.', job: 'Cheering you on, from あ to N1'.replace('あ', ja('あ')), loves: 'Trains, snacks, and you coming back' },
  { id: 'ponkotsu', en: 'Ponkotsu No. 3', jp: 'ポンコツ3号', art: A.mascot('ponkotsu'), about: 'Other robots star on shiny travel cards. Ponkotsu was built in a shed, has one big eye and one small one, and still spits out paper tickets. They’re crunchier, it says. Its name means “heap of junk”.', says: `カードは${rb('持', 'も')}っていません。でも、${rb('口', 'くち')}からきっぷが${rb('出', 'で')}ます。`, means: 'I don’t have a card. But tickets come out of my mouth.', job: 'Ticket gate, on a trial since the Shōwa era', loves: 'The right beep, both times it’s happened' },
  { id: 'mimi', en: 'Mimi', jp: 'ミミ', art: A.friend('rabbit'), about: 'Mimi works at the post office, the pharmacy and the station shop, sometimes on the same day. The name sounds just like 耳 (mimi), the word for “ear”.'.replace('耳', ja('耳')), says: `${rb('電車', 'でんしゃ')}の${rb('音', 'おと')}が${rb('大好', 'だいす')}きです。`, means: 'I love the sound of trains.', job: 'Whoever needs a hand today', loves: 'Hearing the train before anyone else' },
  { id: 'penda', en: 'Section Chief Penda', jp: 'ペン田 係長', art: A.mascot('penda'), about: 'No, not that penguin. The famous one got the card, the posters and the plushies. Penda got the paperwork. Penda also gets the fan mail by mistake, and answers every letter.', says: `カードのペンギンじゃないです。${rb('事務', 'じむ')}のペンギンです。`, means: 'I’m not the penguin on the card. I’m the penguin in the office.', job: 'Section chief, back office. No autographs', loves: 'Coffee, and going home on time' },
  { id: 'kumada', en: 'Kumada', jp: 'くまだ 部長', art: A.friend('bear'), about: 'Your boss in the office side quests. Kumada looks serious, but is kind to anyone who phones ahead when they’re running late. Kuma means “bear”.', says: `はちみつは、${rb('仕事', 'しごと')}のあとで${rb('食', 'た')}べます。`, means: 'I eat my honey after work.', job: 'Department manager', loves: 'Honey, and a good nap in winter' },
  { id: 'maimai', en: 'Maimai', jp: 'マイマイ', art: A.mascot('maimai'), about: 'A snail who’s devoted to express trains and wears the word 急行 (kyūkō, “express”) with pride. Maimai is always in a hurry. It just doesn’t show.'.replace('急行', ja('急行')), says: `${rb('急', 'いそ')}いで${rb('来', 'き')}ました。${rb('三日', 'みっか')}かかりました。`, means: 'I came in a hurry. It took three days.', job: 'The express train’s biggest fan', loves: 'Skipping stations' },
];
export function page({ facts, release, docs, origin }) {
  const c = facts.counts, n = x => x.toLocaleString('en-US'), guide = (f, t) => `<li><a href="${docs}/${f}">${t}</a></li>`;
  const get = release ? `<a class="btn big" href="/download/">Download Kakueki</a>` : `<a class="btn big" href="${GH}">Follow along on GitHub</a>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kakueki: learn Japanese one stop at a time</title>
<meta name="description" content="A free, open-source app for learning Japanese, with lessons, stories, manga and games. Every feature is free: no subscription, no ads, no tracking.">
<meta name="theme-color" content="#FFFBF5">
<link rel="canonical" href="${origin}/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:title" content="Kakueki: learn Japanese one stop at a time"><meta property="og:description" content="Actually free, open source, and looked after by a cat. Try it in your browser."><meta property="og:url" content="${origin}/"><meta property="og:image" content="${origin}/images/share.png"><meta property="og:image:alt" content="A train with a cat’s face at a platform, with Mike the stationmaster waving"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/site.css">
<script src="/early.js" data-doors="always"></script>
</head>
<body>
${sides}
<a class="skip" href="#main">Skip to the page</a>
<div class="curtain" aria-hidden="true"><i></i><i></i></div>
<header class="top">
  <a class="logo" href="#hajime" aria-label="Kakueki, back to the top"><img src="/favicon.svg" width="40" height="40" alt=""><span class="names"><b lang="ja">各駅</b><span>Kakueki</span></span></a>
  <nav class="stops" aria-label="Stops on this page">${STOPS.slice(1).map(([id, jp, , en]) => `<a href="#${id}" data-say="${voiceKey(nextStopText(jp))}">${en}</a>`).join('')}</nav>
  <div class="tools"><button id="motion" class="tool js" type="button" aria-pressed="false" aria-label="Pause animations"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M8.500 5.500v13M15.500 5.500v13"/><path class="i-play" d="M8 5l11 7-11 7z"/></svg></button><button id="sound" class="tool js" type="button" aria-pressed="false" aria-label="Train sounds"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 9.500v5h3.500L11.500 18.500v-13L7 9.500z"/><path class="i-on" d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/><path class="i-off" d="M15.500 9.500l5 5M20.500 9.500l-5 5"/></svg></button><a class="tool words" href="/open/">Open mine</a>${release ? '<a class="btn small pale get" href="/download/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/></svg><span>Download</span></a>' : ''}<a class="btn small" href="/demo/" data-doors>Demo</a></div>
  <nav class="line" aria-label="Where you are on this page"><i aria-hidden="true"></i>${STOPS.map(([id, jp, , en], i) => `<a href="#${id}" style="left:${(i / (STOPS.length - 1) * 100).toFixed(2)}%" aria-label="${en}"${i ? ` data-say="${voiceKey(nextStopText(jp))}"` : ''}><b></b><span aria-hidden="true">${en}</span></a>`).join('')}<span class="line-train" aria-hidden="true">${A.tiny}</span></nav>
</header>
<main id="main" tabindex="-1">

<section class="hero" id="hajime" data-stop aria-labelledby="t0">
  <div class="sun" aria-hidden="true"></div>${A.cloud('c1')}${A.cloud('c2')}${A.cloud('c3')}
  <div class="hero-text"><h1 id="t0">Learn Japanese, one stop at a time</h1>
  <p>Hop on a friendly local train from your first ${ja('あ')} all the way to N1. It’s open source and actually free: no subscription, no ads, nothing locked.</p>
  <p class="acts"><a class="btn big" href="/demo/" data-doors>Play the demo</a><a class="btn big pale" href="${release ? '/download/' : '#shuuten'}">Get the app</a></p><p class="hero-give"><a href="https://github.com/sponsors/wittywilla"><span aria-hidden="true">♥ </span>Support Kakueki</a></p></div>
  <div class="stage">${A.hills}${A.town}
    <div class="track">${A.rails}<div class="slot" id="hero-train">${A.train('arrive')}</div></div>
    <div class="platform"><button class="btn toot js" id="toot" type="button">Send the train off</button>
      <div class="waiting">${A.friend('shiba')}${A.friend('penguin', 'late')}</div>
      <div class="greeter"><p class="bubble" id="mike-says" role="status">${ja('いらっしゃい！')}<small>Welcome!</small></p><button class="cat" id="mike" type="button" aria-haspopup="dialog" aria-label="Meet Mike" data-bio="mike"><span id="mike-mood">${A.mike('wave')}</span></button></div></div>
  </div>
</section>

<section class="band sunny" id="tamesu" data-stop aria-labelledby="t1">
  ${sign(1)}
  <div class="two">
    <div><h2 id="t1">Your first stop takes a minute</h2>
      <p class="lead">Answer three questions with Mike, right here. You don’t need to know any Japanese.</p>
      <div class="quiz js" id="quiz"><div class="q-bar" aria-hidden="true"><i></i><span>${A.tiny}</span></div><div id="q-body"></div><p class="vh" role="status" id="q-status"></p></div>
      <noscript><p>The questions and the demo need JavaScript.</p></noscript></div>
    <div class="ticket"><h3>Then ride the real thing</h3><p>The demo is a sample of the actual app: the kana and N5 lines, five anime series, and a mix of stories, manga, side quests and games. There’s nothing to install and no account to make. You can save your progress as a file, and carry on in the full app from version 0.2.0.</p>
      <div class="gate" id="gate" aria-hidden="true"><div class="reader"><i></i><i></i><i></i></div><b class="flap l"></b><b class="flap r"></b><b class="post"></b><div class="mini-card">NyaPass</div></div>
      <p><a class="btn big" href="/demo/" data-doors data-gate>Tap in to the demo</a></p></div>
  </div>
</section>

<section class="band rail" id="rosen" data-stop aria-labelledby="t2">
  ${sign(2)}
  <h2 id="t2">Ten lines, ${n(c.stops)} stops</h2>
  <p class="lead">Five lines follow the levels of the JLPT, the standard Japanese test. The other five teach kana, daily life, how Tokyo talks, and what to say when you visit Japan or move there.</p>
  <div class="board"><div class="board-top" aria-hidden="true"><b lang="ja">発車案内</b><span>Departures</span><time id="clock"></time></div>
    <table><caption class="vh">The ten lines, what each one teaches, and how many stops it has</caption><thead><tr><th scope="col"><span class="vh">Line</span></th><th scope="col"><span class="vh">What you’ll learn</span></th><th scope="col"><span class="vh">Stops</span></th></tr></thead><tbody>${LINES.map(([id, jp, en, what, col]) => `<tr><th scope="row"><span class="plate" style="--c:${col}" lang="ja" aria-hidden="true">${jp}</span><span class="flip">${en}</span></th><td>${what}</td><td><span class="flip num">${facts.lines[id]}</span> <span>stops</span></td></tr>`).join('')}</tbody></table>
    <p class="ticker" aria-hidden="true"><span lang="ja">まもなく、電車がまいります。黄色い線の内側でお待ちください。</span></p></div>
  <dl class="figures"><div><dt>words</dt><dd>${n(c.words)}</dd></div><div><dt>kanji</dt><dd>${n(c.kanji)}</dd></div><div><dt>grammar points</dt><dd>${n(c.grammar)}</dd></div><div><dt>practice test questions</dt><dd>${n(c.questions)}</dd></div></dl>
  <div class="ways"><div><h3>Reviews arrive on time</h3><p>Kakueki works out when you’re about to forget a word, and brings it back just before you do.</p></div><div><h3>You can see what stuck</h3><p>For every level, it shows how much you’ve learned and how much you’d still remember today.</p></div>
    <div class="fade"><h3>Help steps back as you improve</h3><p class="sample" id="sample" data-step="0" lang="ja">${rb('電車', 'でんしゃ')}で${rb('学校', 'がっこう')}へ${rb('行', 'い')}きます。</p><p id="sample-en">I go to school by train.</p><label class="js"><span>New to me</span><input type="range" min="0" max="3" value="0" id="fade" aria-label="How well you know these words" aria-valuetext="New: readings and English shown"><span>I know it</span></label></div></div>
</section>

<div class="crossing" data-ride><div aria-hidden="true">${A.town}${A.signal('l')}<div class="track">${A.rails}<div class="slot">${A.train('ride')}</div></div>${A.signal('r')}<div class="barrier l"></div></div><p class="hello js" id="hello">Pick a friend to say hello</p><div class="road" role="group" aria-labelledby="hello">${FRIENDS.slice(1).map(f => `<button type="button" aria-haspopup="dialog" aria-label="Meet ${f.en}" data-bio="${f.id}">${f.art}</button>`).join('')}</div></div>
<dialog class="bio" id="bio" aria-labelledby="bio-name"><button class="bio-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div id="bio-body"></div><p class="bio-acts"><button class="btn small" id="bio-next" type="button">Meet the next one</button></p></dialog>
${FRIENDS.map(f => `<template id="bio-${f.id}"><div class="bio-art">${f.art}</div><div class="bio-words"><div class="bio-head"><h2 id="bio-name" tabindex="-1">${f.en}<span lang="ja">${f.jp}</span></h2><button class="hear" type="button" data-hear="${f.id}" aria-label="Hear the name in Japanese"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 9.500v5h3.500L11.500 18.500v-13L7 9.500zM15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/></svg></button></div><p>${f.about}</p><blockquote><div><p lang="ja">${f.says}</p><p>“${f.means}”</p></div><button class="hear" type="button" data-hear="quote-${f.id}" aria-label="Hear this in Japanese"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 9.500v5h3.500L11.500 18.500v-13L7 9.500zM15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/></svg></button></blockquote><dl><div><dt>Job</dt><dd>${f.job}</dd></div><div><dt>Loves</dt><dd>${f.loves}</dd></div></dl></div></template>`).join('\n')}

<section class="band sakura" id="yorimichi" data-stop aria-labelledby="t3">
  <div class="scenic"><div class="scenic-in">
  ${sign(3)}
  <h2 id="t3">Take the scenic route</h2>
  <p class="lead">Between lessons, get off anywhere that looks fun. Everything you do there counts.</p>
  <div class="consist" tabindex="0" role="region" aria-label="Things to do between lessons. Scrolls sideways."><ul class="couple"><li class="engine" aria-hidden="true">${A.engine}<span class="carno" lang="ja">各駅停車</span>${BOGIE}</li>${CARS.map(([t, d, art, color, roof], i) => `<li class="coach" style="--livery:${color}">${A.roof(roof)}<div class="view">${art}</div><div class="inside"><h3>${t}</h3><p>${d.replace(/%(\w+)%/g, (_, k) => n(c[k]))}</p></div><span class="carno" lang="ja" aria-hidden="true">${i + 1}号車</span>${BOGIE}</li>`).join('')}<li class="caboose" aria-hidden="true">${A.tail}</li></ul></div>
  <p class="carcount" aria-hidden="true"><span>Car <b>1</b> of ${CARS.length}</span><i></i></p>
  </div></div>
</section>

<section class="band coral" id="nyapass" data-stop aria-labelledby="t4">
  ${sign(4)}
  <div class="two mid">
    <div><h2 id="t4">Missed a day? Call it a transfer</h2><p class="lead">Your streak counts the days you studied, and never the days you didn’t. Take a week off, and it waits on the platform for you.</p>
      <ul class="stamps"><li><b>+1</b> for every answer, right or wrong</li><li><b>+10</b> for tapping in each day</li><li><b>0</b> hearts to lose or things to buy</li></ul>
      <p>Spend your points on card designs and hats. You earn points by studying, and they’re never for sale. Mike looks good in all of them.</p></div>
    <div class="pass"><div class="scan js" id="scan"><div class="scan-screen"><span id="scan-says">Hold your card here</span><b id="scan-pts">+10</b></div><div class="scan-pad" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 8.500a5 5 0 0 1 0 7M11 5.500a9.500 9.500 0 0 1 0 13M15 2.500a14 14 0 0 1 0 19" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></div></div><div class="ic" id="ic"><svg viewBox="0 0 340 214" aria-hidden="true"><g fill="none" stroke-width="13">${['#0F83BF', '#2C9FD8', '#7CCBEE', '#FFC95C', '#EAF7FD', '#2C9FD8', '#0F83BF'].map((k, i) => `<path d="M${318 - i * 21}-10V${36 + i * 4}Q${318 - i * 21} ${92 + i * 10} 380 ${92 + i * 10}" stroke="${k}"/>`).join('')}</g></svg><span class="ic-name"><b>NyaPass</b>${ja('ニャパス')}</span><span class="ic-low"><small>Points</small><b id="points">120 pt</b></span><span id="hat">${A.mike('happy')}</span></div>
      <p class="js scan-hint" id="scan-hint">Drag the card up to the reader, or just tap it.</p><p class="js acts"><button class="btn pale" id="hats" type="button">Try a hat</button></p><p class="vh" role="status" id="ic-status"></p></div>
  </div>
</section>

<div class="viaduct" data-ride aria-hidden="true">${A.bridge}<div class="track"><div class="slot">${A.train('ride')}</div></div>${A.arches}</div>

<section class="band dusk" id="wagaya" data-stop aria-labelledby="t5">
  ${sign(5)}
  <div class="two mid"><div>${A.home}</div>
    <div><h2 id="t5">It runs at your place</h2><p class="lead">Kakueki has everything inside, so you can study with no internet and no account. To use it on several devices, or share it with family, run the Kakueki server on a computer you own.</p>
      <ul class="ticks"><li>No server needed on a computer or Android</li><li>Connect to a server any time</li>${release ? '<li>On iPhone and iPad, <a href="/download/#ios">use your browser</a> for now</li>' : ''}<li>The server runs on Mac, Windows, Linux or Docker</li><li>Your password never leaves your device</li><li>No ads, no tracking and no subscription</li></ul><p class="acts"><a class="btn big" href="/open/">Open my Kakueki</a></p></div></div>
  <figure class="screen"><img src="/images/shots/server-overview.webp" width="2560" height="1720" loading="lazy" decoding="async" alt="Kakueki’s server page, with its status, updates and backups"><figcaption>One page looks after it all: updates, backups, people and lessons.</figcaption></figure>
</section>

<section class="night" id="shuuten" data-stop data-ride aria-labelledby="t6">
  ${A.stars}<div class="moon" aria-hidden="true"></div>
  <div class="sky-train" aria-hidden="true">${A.train('fly', false)}</div>
  <div class="band">${sign(6)}
    <h2 id="t6">${release ? 'The doors are open' : 'The first train leaves soon'}</h2>
    <p class="lead">${release ? 'This is an early test version, so keep backups and tell us what breaks.' : 'The first test version is almost ready. The demo is open now, and the download will appear here.'}</p>
    <p class="acts">${get}<a class="btn big pale" href="/demo/" data-doors>Play the demo</a></p>
    ${FARE}
    <div class="give"><h3>Keep the train running</h3><p>If you’d like to help pay for Kakueki’s development, you can give once or support it monthly. It’s completely optional.</p><p class="acts"><a class="btn give-btn" href="https://github.com/sponsors/wittywilla?frequency=one-time"><span aria-hidden="true">♥ </span>Give once</a><a class="btn give-btn" href="https://github.com/sponsors/wittywilla?frequency=recurring"><span aria-hidden="true">♥ </span>Support monthly</a></p></div>
    <div class="last"><div class="guides"><h3>Guidebooks</h3><ul>${guide('GUIDE.md', 'Using the app')}${guide('INSTALL.md', 'Setting it up')}${guide('SERVER.md', 'Running a server')}${guide('SECURITY.md', 'Accounts and security')}${guide('CONTENT.md', 'Writing lessons')}<li><a href="${GH}">Source code</a></li></ul><p class="mine"><a href="/open/">Already have a server? Open my Kakueki</a></p></div>
    <div class="sleepy">${A.mike('sleepy')}<p>${ja('おやすみなさい。')}<small>Good night.</small></p></div></div>
  </div>
</section>
</main>
<footer class="foot"><section class="maker" aria-labelledby="plate-h"><p class="maker-top">${ja('製造銘板')}<span>Builder’s plate</span></p><h2 id="plate-h">Built with heavy use of AI</h2><p>AI wrote most of Kakueki’s code, lessons and stories, and this website too. It drew most of the pictures, and the Japanese voices are computer-generated.</p><p>No native speaker has checked the lessons yet. They’re still good practice, but from N2 up, work with a tutor as well. If something sounds odd, <a href="${GH}/issues">please tell us</a>.</p></section><p>Kakueki (${ja('各駅')}) means “every station”, like the local train that stops at them all.</p><p class="js"><a href="#motion-help" id="motion-link">Is nothing moving?</a></p><p>Code: <a href="https://mozilla.org/MPL/2.0/">MPL 2.0</a>. Lessons and art: <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="/credits/">Credits</a></p>${release ? '<p><a href="/download/">Download Kakueki</a></p>' : ''}<p><a href="https://github.com/sponsors/wittywilla"><span aria-hidden="true">♥ </span>Support Kakueki on GitHub Sponsors</a></p><p>Kakueki isn’t connected with the JLPT’s organizers or any railway. This site sets no cookies and tracks nobody.</p></footer>
${['happy', 'cheer', 'love', 'surprised', 'proud', 'think', 'oops', 'conductor', 'wave'].map(m => `<template id="m-${m}">${A.mike(m)}</template>`).join('')}
${['bow', 'sakura', 'onigiri', 'phones', 'crown', 'kabuto', 'scarf', 'cap'].map(h => `<template id="h-${h}">${A.mike(h === 'cap' ? 'happy' : 'proud', h)}</template>`).join('')}
${motionHelp}<script type="module" src="/site.js"></script><script type="module" src="/motion.js"></script>
</body>
</html>`;
}

export const open = ({ connect }) => plain('Open my Kakueki', `<p><a href="/">‹ Back to kakueki.app</a></p>
<div id="departing" class="departing" hidden><p role="status">Next stop: <b id="departing-to"></b></p><button class="btn" id="stay" type="button">Stay here</button></div>
<div class="kiosk"><div class="kiosk-head"><div class="kiosk-mike" aria-hidden="true">${A.mike('conductor')}</div><div><h1>Open my Kakueki</h1><p class="lead">Type the address of your own server, and this machine will take you there.</p></div></div>
<noscript><p><strong>This machine needs JavaScript.</strong> You can also type your server’s address into your browser’s address bar.</p></noscript>
<form id="machine" class="js" novalidate><label for="server">Your server’s address</label><p id="server-hint" class="hint">At home, try kakueki.local, or a number like 192.168.1.20</p>
<input id="server" type="text" inputmode="url" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-describedby="server-hint server-error"><p id="server-error" class="err" role="alert" hidden></p>
<label class="check"><input type="checkbox" id="remember" checked><span>Remember it on this device</span></label><button class="btn big" type="submit">Take me there</button></form>
<div id="saved" hidden><h2>Your tickets</h2><ul id="tickets" class="tickets"></ul></div><p class="vh" role="status" id="open-status"></p></div>
<h2>Even easier: scan a code</h2><p>On the server computer, open Kakueki and go to <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>. Point your phone’s camera at the code there, and there’s nothing to type.</p><p><a class="btn" href="${connect}">Guides to https and remote access</a></p>
<h2>Put it on your home screen</h2><p>Open your own server first, then add that page. You get Kakueki full screen, with its own icon.</p>
<ul class="how"><li><b>iPhone and iPad:</b> in Safari, choose Share, then <b>Add to Home Screen</b>, and turn on <b>Open as Web App</b>.</li><li><b>Android:</b> in Chrome, open the ⋮ menu and choose <b>Add to Home screen</b>. For a full install, your server needs an https address.</li><li><b>Computers:</b> in Chrome or Edge, click the install icon in the address bar.</li></ul>
<p>No https yet? Add <em>this</em> page to your home screen instead. It opens the last server you visited.</p><p><button class="btn pale" id="install" type="button" hidden>Install this shortcut</button></p>
<h2>If your server doesn’t open</h2><ul class="how"><li>Check that Kakueki is running, and that this device is on the same Wi-Fi as it.</li><li>At first, only the computer it runs on can open it. On that computer, go to <b>Settings</b>, <b>Manage this server</b>, <b>Connect</b>, and let your home network in.</li><li>Your address is in the window where you started Kakueki.</li></ul>
<p class="hint">The address stays in this browser. It’s never sent to kakueki.app.</p>`, '<link rel="manifest" href="/open/app.webmanifest"><script src="/early.js"></script><script type="module" src="/open.js"></script>');
const FARE = `<div class="fare"><div class="fare-yen"><span>${ja('きっぷ')} Ticket</span><b>¥0</b><span>All stops, N5 to N1</span></div><div><h3>Free. Actually free.</h3><p>Every lesson, story, game and test is included for everyone. There’s no paid version, and no feature sits behind a subscription.</p><p>If you ever see something to buy in one of our apps, it’s only an optional way to support the developers. It won’t unlock anything.</p></div></div>`;
export const download = ({ release, docs, connect }) => { const p = platforms(release, docs, connect); return plain('Download Kakueki', `<p><a href="/">‹ Back to kakueki.app</a></p>
<div class="kiosk dl-kiosk"><div class="kiosk-head"><div class="kiosk-mike" aria-hidden="true">${A.mike('wave')}</div><div><h1>Download Kakueki</h1><p class="lead">One app with everything inside. It’s free, and nothing is locked.</p><p class="dl-ver">Version ${release.name.replace(/^v/, '')}${release.date ? `, ${release.date}` : ''}. Early test version, so keep backups.</p></div></div>
<section id="yours" class="dl-yours" aria-labelledby="yours-h" hidden><h2 id="yours-h">For this device</h2><div class="dl-slot"></div><p class="dl-tip"></p><p><a class="dl-help" href="#mac">See how to set it up</a></p></section></div>
<section aria-labelledby="which-h"><h2 id="which-h">Which one is for me?</h2><ul class="tks">${p.tickets}</ul></section>
<section id="devices" aria-labelledby="dev-h"><h2 id="dev-h" tabindex="-1">Get it and set it up</h2><p>Choose where you’ll study. Each stop is one thing to do.</p>
<nav class="dl-nav" aria-label="Devices">${p.nav}</nav>
${p.body}</section>
${FARE}
<h2>Good to know</h2><ul class="how"><li><b>Look around first.</b> <a href="/demo/">Play the demo</a> in your browser. You can take your progress with you later.</li><li><b>Keep a copy of your progress.</b> Choose <b>Export my data</b> in Settings, and save the file somewhere else.</li><li><b>Updating.</b> The apps never update themselves. Get the new version here and install it over the old one.</li>${release.sums ? `<li><b>Check a file.</b> Compare it with our <a href="${release.sums.url}">list of checksums</a>.</li>` : ''}<li><b>Versions.</b> <a href="${release.url}">What’s new in this one</a>, and <a href="${GH}/releases">every older one</a>, are on GitHub.</li><li><b>Stuck?</b> <a href="${GH}/issues">Tell us what happened</a>.</li></ul>`, `<meta name="description" content="Download Kakueki for Mac, Windows, Linux or Android, and set it up one step at a time. Free, with no subscription, no ads and nothing locked."><link rel="canonical" href="https://kakueki.app/download/"><script type="module" src="/download.js"></script>`); };
const plain = (title, body, more = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site.css">${more}</head><body class="plain">${sides}<main class="band">${body}</main></body></html>`;
// How to turn animations back on, by system. Each was checked against the maker's help pages or source code on 1 January 2027.
const MOTION = [
  ['mac', 'Mac', ['Open the Apple menu and choose <b>System Settings</b>.', 'Choose <b>Accessibility</b>, then <b>Motion</b>. On macOS 15 and earlier, choose <b>Display</b> instead.', 'Turn off <b>Reduce motion</b>.']],
  ['windows', 'Windows', ['Open <b>Settings</b>, then <b>Accessibility</b>, then <b>Visual effects</b>.', 'Turn on <b>Animation effects</b>.'], 'On Windows 10, open <b>Settings</b>, <b>Ease of Access</b>, <b>Display</b>, and turn on <b>Show animations in Windows</b>.'],
  ['ios', 'iPhone and iPad', ['Open <b>Settings</b>, then <b>Accessibility</b>, then <b>Motion</b>.', 'Turn off <b>Reduce Motion</b>.']],
  ['android', 'Android', ['Open <b>Settings</b>, then <b>Accessibility</b>.', 'Choose <b>Color and motion</b>. On a Samsung, choose <b>Vision enhancements</b>.', 'Turn off <b>Remove animations</b>. Some phones call it <b>Reduce animations</b>.']],
  ['linux', 'Linux', ['<b>GNOME:</b> open <b>Settings</b>, <b>Accessibility</b>, <b>Seeing</b>, and turn off <b>Reduced Motion</b>. In some versions, you turn on <b>Animation Effects</b> instead.', '<b>KDE Plasma:</b> open <b>System Settings</b>, <b>Animations</b>, and move the animation speed away from <b>Instant</b>.'], '', 'ul'],
];
const motionHelp = `<dialog class="bio mo" id="motion-help" aria-labelledby="mo-h"><button class="bio-x" type="button" aria-label="Close" data-close><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<h2 id="mo-h" tabindex="-1">Everyone’s holding still</h2><div class="mo-on"><p>Kakueki normally moves: trains roll in and the passengers wander about. Your device has a setting on that asks for less motion, so we’ve kept everything still.</p><p>If you like it this way, there’s nothing to do. If you didn’t know it was on, here’s how to change it:</p></div><p class="mo-off" hidden>Motion is allowed on this device, so things should be moving. If everything’s still, press the play button at the top of the page. This is where your device’s own setting is:</p>
<div class="mo-yours"></div><details class="mo-more"><summary>Other devices</summary>${MOTION.map(([id, name, steps, note, tag = 'ol']) => `<details data-os="${id}"><summary>${name}</summary><${tag}>${steps.map(s => `<li>${s}</li>`).join('')}</${tag}>${note ? `<p>${note}</p>` : ''}</details>`).join('')}</details>
<p class="bio-acts"><button class="btn small" type="button" data-close>Got it</button></p></dialog>`;
export const missing = () => plain('Wrong platform · Kakueki', `<div class="lost">${A.mike('oops')}</div><h1>Wrong platform</h1><p class="lead">There’s no page at this address. It’s easily done in a big station.</p><p class="acts"><a class="btn big" href="/">Back to the first stop</a></p>`);
export const credits = () => plain('Credits · Kakueki', `<p><a href="/">‹ Back to kakueki.app</a></p><h1>Credits</h1>
<h2>Sounds</h2><p>The moving train is a real one: a 201 series train on Tokyo’s Chūō line, between Ochanomizu and Yotsuya. Toshinori baba <a href="https://commons.wikimedia.org/wiki/File:Sound_of_a_MoHa_201_series_electric_multiple_unit_train_on_the_Ch%C5%AB%C5%8D_Main_Line_(Ochanomizu%E2%80%93Yotsuya),_Tokyo,_Japan_-_20101010.ogg">recorded it</a> on October 10, 2010 and released it into the public domain, with permission for any use in places where that isn’t possible. We use three short parts, with no announcements or melodies in them.</p><p>Our own code makes the crossing bell, the doors and the soft chimes. None of them copies a railway’s melody.</p>
<h2 id="voices">Voices</h2><p>The Japanese voices in the demo, the announcements and the characters’ names are recordings made with <a href="https://voicevox.hiroshiba.jp/">VOICEVOX</a>, a free Japanese speech program. Thank you to the makers of every voice.</p>
<p><strong>The recordings aren’t under this site’s licenses.</strong> Each one stays under the terms of its voice, and <a href="${ENGINE.page}">VOICEVOX’s terms</a>. If you reuse one, give its credit, follow its terms, and pass them on.</p>
<ul>${TERMS.map(t => `<li>${namesOf(t).map(n => `<span lang="ja">VOICEVOX:${n}</span>`).join(', ')}: ${t.pages.map((u, i) => `<a href="${u}">terms${t.pages.length > 1 ? ' ' + (i + 1) : ''}<span class="vh"> for ${namesOf(t).join(', ')}</span></a>`).join(', ')}. ${t.says[0]}</li>`).join('')}</ul>
<h2>Listening to your pronunciation</h2><p>The demo and the app can check your speech sound by sound, on your own device. That uses <a href="https://huggingface.co/prj-beatrice/japanese-hubert-base-phoneme-ctc">japanese-hubert-base-phoneme-ctc</a> by prj-beatrice, which builds on rinna's Japanese HuBERT (Apache 2.0), and <a href="https://github.com/microsoft/onnxruntime">ONNX Runtime Web</a> by Microsoft (MIT).</p><h2>Pictures and lessons</h2><p>The drawings, stories and lessons are by the Kakueki contributors, under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. The code is under the <a href="https://mozilla.org/MPL/2.0/">Mozilla Public License 2.0</a>. The source of <a href="https://github.com/wittywilla/kakueki.app">this site</a> and <a href="${GH}">the app</a> is on GitHub.</p><p>Stroke order in the demo comes from <a href="https://kanjivg.tagaini.net">KanjiVG</a>, © Ulrich Apel, under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. We extracted the stroke paths from its files.</p>
<h2>Made with AI</h2><p>AI wrote most of Kakueki’s code, lessons and stories, and drew most of its pictures. The Japanese voices are computer-generated too. It built this website as well. AI can get things wrong, so please <a href="https://github.com/wittywilla/Kakueki/issues">tell us about a mistake</a> if you spot one. The train recording and the work by other people listed in our credits are not AI-made.</p>
<h2>Names</h2><p>NyaPass is a made-up card in our app, not a real ticket. Kakueki isn’t connected with any railway, any card company, or the organizers of the JLPT.</p>`);
