// Emergencies: 119, 110, helping someone in the street, and when to call which number.
import { quest, yes, hmm, no } from './abroad-kit.js';
const PLACES = [['駅前[えきまえ] の 公園[こうえん]', 'the park in front of the station'], ['ねこやま 図書館[としょかん] の 前[まえ]', 'outside Nekoyama Library'], ['ねこやま ホテル の 三階[さんがい]', 'the third floor of the Nekoyama Hotel']];
const SICK = [['胸[むね] が 痛[いた]い', 'chest pain', '胸[むね]', ['足[あし]', '靴[くつ]'], '胸 is the chest.'], ['頭[あたま] を 打[う]って 、 動[うご]けない', 'a hit to the head, and they can\'t move', '頭[あたま]', ['手[て]', '傘[かさ]'], '頭 is the head.'], ['息[いき] が 苦[くる]しい', 'trouble breathing', '息[いき]', ['耳[みみ]', '家[いえ]'], '息が苦しい is to have trouble breathing. 苦しそう is how it looks to you.']];
const AGES = [['二十代[にじゅうだい]', 'in their twenties'], ['五十代[ごじゅうだい]', 'in their fifties'], ['七十代[ななじゅうだい]', 'in their seventies']];
export const HELP_QUESTS = [quest('v-emergency', '助', 'もしもの時[とき]', 'In an emergency', 'Practice only. Nothing here makes a real call.', {
  ambulance: { about: 'Call 119 for an ambulance', level: 'N5', room: 'sos', npc: 'bear', scene: 'Someone near you has suddenly become ill. You call 119. This is only practice, and no call is made. Please never call the real number to practice.', how: 'Practiced a 119 call for an ambulance', art: ['phone', '119', 'heart'], end: ['落ち着いて言えた', 'Help is on the way', 'proud', 'You said what was wrong and where. That\'s what gets an ambulance moving.'],
    async play(s) {
      const [p, pEn] = s.vary('v-place', PLACES), [, sEn, part, wrong, why] = s.vary('v-sick', SICK), [a, aEn] = s.pick(AGES);
      await s.say('電話', '１１９番[ひゃくじゅうきゅうばん] です 。 火事[かじ] です か 、 救急[きゅうきゅう] です か 。', 'This is 119. Is it a fire, or do you need an ambulance?');
      await s.blank('Someone is ill. What do you need?', '＿＿ です 。', ['救急[きゅうきゅう]', '火事[かじ]', '電車[でんしゃ]'], '救急[きゅうきゅう]', 'I need an ambulance.|救急 is medical help. 火事 is a fire. The same number covers both.');
      await s.say('電話', '住所[じゅうしょ] を 教[おし]えて=教える ください 。', 'What\'s the address?');
      await s.choose('You\'re visiting, and you don\'t know the address.', [yes(`${p} です 。`, `I'm at ${pEn}.`), hmm('住所[じゅうしょ] は 分[わ]かりません=分かる 。 大[おお]きい 駅[えき] の 前[まえ] です 。', 'I don\'t know the address. It\'s in front of a big station.', 'Read out a name if you can: the station, a shop, a sign.'), no('日本[にほん] です 。', 'I\'m in Japan.', 'They need somewhere an ambulance can find. A building, a shop or a crossing all work.')]);
      await s.say('電話', 'どう しました=する か 。', 'What\'s happened?');
      await s.blank(`Tell them: ${sEn}.`, sEn === 'chest pain' ? 'その 人[ひと] は ＿＿ が 痛[いた]い と 言[い]って=言う います 。' : sEn === 'trouble breathing' ? 'その 人[ひと] は ＿＿ が 苦[くる]しそう です 。' : 'その 人[ひと] は ＿＿ を 打[う]って=打つ 、 動[うご]けません=動ける 。', [part, ...wrong], part, `${sEn === 'chest pain' ? 'They say their chest hurts' : sEn === 'trouble breathing' ? 'They seem to be struggling to breathe' : 'They hit their head, and they can\'t move'}.|${why}`);
      await s.say('電話', 'その 人[ひと] は 何歳[なんさい]=:how old ぐらい です か 。', 'About how old are they?');
      await s.blank(`They look ${aEn}.`, '＿＿ です 。', AGES.map(x => x[0]), a, `They're ${aEn}.|代 after a number means "in their …ties". A guess is fine.`);
      await s.say('電話', 'お名前[なまえ] と 電話番号[でんわばんごう] を お願[ねが]いします 。', 'Your name and phone number, please.');
      await s.choose('You\'ve told them. What next?', [yes('はい 。 ここ で 待[ま]ちます=待つ 。', 'OK. I\'ll wait here.'), no('では 、 さようなら 。', 'Well then, goodbye.', 'Don\'t hang up first. They may have more questions, or tell you how to help.')]);
      await s.say('電話', '救急車[きゅうきゅうしゃ] が 向[む]かって います 。', 'An ambulance is on its way.');
    } },
  fire: { about: 'Call 119 about a fire', level: 'N5', room: 'blaze', npc: 'bear', scene: 'You see smoke coming from a building. You\'re outside and safe, and you call 119. This is only practice, and no call is made. Please never call the real number to practice.', how: 'Practiced reporting a fire', art: ['phone', '火', 'burst:火事'], end: ['消防車が来た', 'The fire engine is coming', 'cheer', 'You got out first and called second. That\'s the right way around.'],
    async play(s) {
      await s.steps({ prompt: 'A fire starts in your building. Put these in order.', steps: [['「 火事[かじ] だ ！ 」 と 大[おお]きい 声[こえ] で 言[い]う', 'Shout "Fire!"'], ['外[そと] に 逃[に]げる', 'Get outside'], ['１１９番[ひゃくじゅうきゅうばん] に 電話[でんわ] する', 'Call 119'], ['消防車[しょうぼうしゃ] を 外[そと] で 待[ま]つ', 'Wait outside for the fire engine']], why: 'Warn people, get out, then call. Never go back in.' });
      await s.say('電話', '１１９番[ひゃくじゅうきゅうばん] です 。 火事[かじ] です か 、 救急[きゅうきゅう] です か 。', 'This is 119. Is it a fire, or do you need an ambulance?');
      await s.choose('What do you say?', [yes('火事[かじ] です 。', 'It\'s a fire.'), no('救急[きゅうきゅう] です 。', 'I need an ambulance.', 'That sends an ambulance. For smoke or flames, say 火事です.'), no('暑[あつ]い です 。', 'It\'s hot today.', '暑い is for weather.')]);
      await s.say('電話', '何[なに] が 燃[も]えて います か 。', 'What\'s burning?');
      const [x, xEn] = s.pick([['ビル の 二階[にかい]', 'the second floor of a building'], ['台所[だいどころ]', 'the kitchen'], ['車[くるま]', 'a car']]);
      await s.blank(`It's ${xEn}.`, `${x} が ＿＿ います 。`, ['燃[も]えて', '食[た]べて', '寝[ね]て'], '燃[も]えて', `${xEn[0].toUpperCase() + xEn.slice(1)} is on fire.|燃える is to burn. You\'ll also see it on trash bags: 燃えるごみ.`);
      await s.say('電話', '逃[に]げ遅[おく]れた=逃げ遅れる 人[ひと] は います か 。', 'Is there anyone who hasn\'t got out?');
      await s.choose('You\'re not sure.', [yes('分[わ]かりません=分かる 。', 'I don\'t know.'), yes('中[なか] に 人[ひと] が いる かも しれません 。', 'There might be someone inside.'), no('はい 、 私[わたし] が 見[み]て きます=来る 。', 'Yes, I\'ll go and look.', 'Please don\'t go back in. Say what you know, and leave the rest to them.')]);
    } },
  street: { about: 'Someone has collapsed in front of you', level: 'N5', room: 'fallen', scene: 'You\'re walking past a station. A person in front of you sits down, then falls over.', how: 'Got help for a stranger', art: ['mike', 'heart', 'sign:AED'], end: ['みんなで助けた', 'You didn\'t do it alone', 'love', 'You asked people by pointing, one job each. A crowd turned into a team.'],
    async play(s) {
      await s.choose('You crouch beside them. What do you say?', [yes('大丈夫[だいじょうぶ] です か 。', 'Are you OK?'), no('お元気[げんき] です か 。', 'How have you been?', 'お元気ですか is for catching up with people. In trouble, say 大丈夫ですか.')]);
      await s.blank('They don\'t answer. Shout for help.', '誰[だれ]か ＿＿ ！ 人[ひと] が 倒[たお]れて います ！', ['来[き]て', '食[た]べて', '書[か]いて'], '来[き]て', 'Somebody, come here! Someone has collapsed!|If you can\'t tell whether they\'re responding, shout anyway.');
      await s.blank('People come over. Point at someone in a red coat.', 'すみません 、 救急車[きゅうきゅうしゃ] を ＿＿ 。', ['呼[よ]んでください=呼ぶ', '買[か]ってください=買う', '待[ま]ってください=待つ'], '呼[よ]んでください=呼ぶ', 'Excuse me, please call an ambulance.|呼ぶ is to call for someone. Asking one person works better than asking everyone.');
      await s.blank('Now ask someone else for the AED.', 'AED を ＿＿ きてください=来る 。', ['持[も]って', '飲[の]んで', '着[き]て'], '持[も]って', 'Please bring an AED.|持ってくる is to bring. Say the letters one by one: エーイーディー.');
      await s.steps({ prompt: 'While they\'re gone, what comes next?', steps: [['息[いき] を して いる か 見[み]る', 'Look for normal breathing, for 10 seconds at most'], ['胸[むね] の 真[ま]ん中[なか] を 強[つよ]く 押[お]す', 'If there isn\'t any, or you can\'t tell, press hard on the middle of the chest'], ['AED の 電源[でんげん] を 入[い]れる', 'When the AED arrives, turn it on'], ['AED の 声[こえ] の とおり に する', 'Do what the AED\'s voice says']], why: 'Keep pressing until the crew takes over. Whoever called 119 can put the phone on speaker, and the operator will guide you. This teaches the words. For the real skill, take a first-aid class.' });
      await s.say('隣の人', '英語[えいご] で 大丈夫[だいじょうぶ] です よ 。 一緒[いっしょ] に やりましょう=やる 。', 'English is fine. Let\'s do this together.');
      await s.choose('The ambulance crew arrives. What do you tell them?', [yes('急[きゅう] に 倒[たお]れました=倒れる 。', 'They collapsed suddenly.'), yes('五分[ごふん] ぐらい 前[まえ] です 。', 'It was about five minutes ago.'), no('よく 寝[ね]ました=寝る 。', 'They slept well.', 'That sounds like a good night\'s rest. Say 倒れました: they collapsed.')]);
    } },
  police: { about: 'Call 110 after an accident', level: 'N4', room: 'police', npc: 'shiba', scene: 'A bicycle and a car have bumped into each other, and you saw it. You call 110. This is only practice, and no call is made. Please never call the real number to practice.', how: 'Practiced a 110 call', art: ['phone', '110', 'tick'], end: ['見たままを話した', 'You told them what you saw', 'proud', 'What, where, when. You kept it short, and that was enough.'],
    async play(s) {
      await s.say('電話', '１１０番[ひゃくとおばん] です 。 事件[じけん] です か 、 事故[じこ] です か 。', 'This is 110. Is it a crime or an accident?');
      await s.blank('Nobody did it on purpose.', '＿＿ です 。', ['事故[じこ]', '事件[じけん]', '地震[じしん]'], '事故[じこ]', 'It\'s an accident.|事故 is an accident. 事件 is a crime, such as a theft.');
      await s.say('電話', 'いつ 、 どこ で ありました=ある か 。', 'When and where did it happen?');
      await s.choose('Answer both questions.', [yes('今[いま] 、 駅前[えきまえ] の 交差点[こうさてん] です 。', 'Just now, at the crossing in front of the station.'), hmm('さっき です 。', 'A little while ago.', 'That\'s when. They also need to know where.'), no('青[あお]い です 。', 'It\'s blue.', 'They asked いつ (when) and どこ (where).')]);
      await s.say('電話', 'けが を した 人[ひと] は います か 。', 'Is anyone hurt?');
      await s.blank('The cyclist has hurt their leg.', '自転車[じてんしゃ] の 人[ひと] が 足[あし] に ＿＿ しました=する 。', ['けが を', '電話[でんわ] を', '料理[りょうり] を'], 'けが を', 'The cyclist has hurt their leg.|けがをする is to be injured.');
      await s.say('電話', '車[くるま] の ナンバー は 分[わ]かります=分かる か 。', 'Do you know the car\'s license plate?');
      await s.choose('You didn\'t see it.', [yes('すみません 、 見[み]て いません 。', 'Sorry, I didn\'t see it.'), yes('番号[ばんごう] は 分[わ]かりません=分かる が 、 白[しろ]い 車[くるま] です 。', 'I don\'t know the number, but it\'s a white car.'), no('たぶん 、 ７７７７ です 。', 'It\'s probably 7777.', 'A guess can send them after the wrong car. 分かりません is a good answer.')]);
      await s.say('電話', '警察官[けいさつかん] が 行[い]きます=行く 。 そこ で 待[ま]って いて ください 。', 'Officers are on their way. Please wait there.');
    } },
  number: { about: 'Which number for which problem?', level: 'N4', room: 'home', npc: 'rabbit', scene: 'Your neighbor is making a list of numbers for the fridge door. They ask you which is which.', how: 'Learned which number to call for what', art: ['paper', '？', 'phone'], end: ['冷蔵庫に貼った', 'Up on the fridge', 'happy', 'A few numbers, one magnet. You hope you never need them.'],
    async play(s) {
      const N = [['１１９番[ひゃくじゅうきゅうばん]', 'fire and ambulance'], ['１１０番[ひゃくとおばん]', 'police'], ['１１８番[ひゃくじゅうはちばん]', 'coast guard'], ['＃７１１９[しゃーぷなないちいちきゅう]', 'medical advice, in many areas'], ['＃９１１０[しゃーぷきゅういちいちぜろ]', 'police advice, not urgent']];
      const call = async (say, en, n, why) => { await s.say('隣の人', say, en); const o = s.shuffle(N.filter((_, i) => i !== n)).slice(0, 2); await s.choose('Which number?', [yes(`${N[n][0]} です 。`, N[n][1]), ...o.map(x => no(`${x[0]} です 。`, x[1], why))]); };
      await call('家[いえ] に 泥棒[どろぼう] が 入[はい]りました=入る 。', 'Someone has broken into my house.', 1, '１１０ is for crimes and accidents happening now.');
      await call('夜[よる] 、 熱[ねつ] が 出[で]ました=出る 。 病院[びょういん] へ 行[い]く か 、 迷[まよ]って います 。', 'I\'ve got a fever, and it\'s late. I can\'t decide whether to go to the hospital.', 3, '＃７１１９ is for when you\'re not sure. If someone\'s life may be in danger, don\'t wait: call １１９.');
      await call('海[うみ] で 船[ふね] が 沈[しず]みそう です 。', 'There\'s a boat about to sink at sea.', 2, '１１８ is the coast guard.');
      await call('最近[さいきん] 、 知[し]らない 人[ひと] に よく 後[あと] を つけられます=つける 。 今[いま] は 大丈夫[だいじょうぶ] です 。', 'Lately a stranger keeps following me. I\'m safe right now.', 4, '＃９１１０ is for worries that aren\'t urgent. If it\'s happening now, call １１０.');
    } },
  leaflet: { about: 'Read a leaflet from the fire station', level: 'N2', room: 'home', scene: 'A leaflet from the fire station has come through your door.', how: 'Read the fire station\'s leaflet', art: ['letter', '119', 'tick'], end: ['迷ったら電話', 'When in doubt, ask', 'think', 'Some things can\'t wait. For the rest, there\'s someone to ask.'],
    async play(s) {
      await s.letter({ kind: 'notice', from: ['ねこやま市[し] 消防署[しょうぼうしょ]', 'Nekoyama City Fire Station (made up)'], title: ['救急車[きゅうきゅうしゃ] を 呼[よ]ぶ か 迷[まよ]ったら=迷う', 'If you can\'t decide whether to call an ambulance'], lines: [
        ['次[つぎ] の ような 症状[しょうじょう] が ある 場合[ばあい] は 、 ためらわず=ためらう １１９番[ひゃくじゅうきゅうばん] に 通報[つうほう] して ください 。', 'If you have any of these symptoms, call 119 without hesitating.'],
        ['・ 突然[とつぜん] の 激[はげ]しい 頭痛[ずつう] や 胸[むね] の 痛[いた]み', '· A sudden, severe headache or chest pain'], ['・ 急[きゅう] な 息切[いきぎ]れ 、 呼吸[こきゅう] 困難[こんなん]', '· Sudden shortness of breath, difficulty breathing'], ['・ 片方[かたほう] の 手足[てあし] に 力[ちから] が 入[はい]らない', '· Weakness in the arm and leg on one side'],
        ['判断[はんだん] に 迷[まよ]う とき は 、 救急[きゅうきゅう] 安心[あんしん] センター （ ＃７１１９[しゃーぷなないちいちきゅう] ） へ ご相談[そうだん] ください 。 看護師[かんごし] など が 対応[たいおう] します=する 。', 'If you aren\'t sure, call the emergency advice center (#7119). A nurse or other specialist will answer.'], ['※ 実施[じっし] して いない 地域[ちいき] も あります=ある 。', '※ Some areas don\'t have this service.']],
      asks: [['Your friend suddenly can\'t lift their left arm or leg. What does the leaflet say to do?', [['Call 119 right away'], ['Call #7119 and ask a nurse'], ['Wait and see how it is in the morning']], '片方の手足に力が入らない is on the list for 119. ためらわず means "without hesitating".'], ['What should you keep in mind about #7119?', [['It isn\'t available everywhere'], ['It\'s only for fires'], ['You need an appointment']], '実施していない地域もあります: some areas don\'t run it.']] });
    } },
  first: { about: 'Three words that bring help', level: 'NEW', room: 'street', npc: 'rabbit', scene: 'You only know a few words. In an emergency, one is enough.', how: 'Learned three words that bring help', art: ['say:助けて', 'heart', 'phone'], end: ['ひとことで伝わる', 'One word is enough', 'cheer', 'Short, loud and clear. Nobody will mind about the grammar.'],
    async play(s) {
      await s.choose('You\'re in danger. What do you shout?', [yes('助[たす]けて ！', 'Help!'), no('おはよう ！', 'Good morning!', 'That\'s good morning. Shout たすけて: help!'), no('おいしい ！', 'Delicious!', 'That\'s "delicious". Shout たすけて: help!')]);
      await s.choose('Someone is very ill. What do you ask for?', [yes('救急車[きゅうきゅうしゃ] ！', 'An ambulance!'), no('電車[でんしゃ] ！', 'A train!', 'でんしゃ is a train. An ambulance is きゅうきゅうしゃ.'), no('自転車[じてんしゃ] ！', 'A bicycle!', 'じてんしゃ is a bicycle. An ambulance is きゅうきゅうしゃ.')]);
      await s.choose('You see flames. What do you shout?', [yes('火事[かじ] ！', 'Fire!'), no('水[みず] ！', 'Water!', 'みず is water. People know to run when they hear かじ: fire.'), no('花[はな] ！', 'A flower!', 'はな is a flower. Fire is かじ.')]);
      await s.number({ prompt: 'You ask for the number for fire and ambulance. Type what you hear.', line: ['隣の人', 'ひゃくじゅうきゅうばん です 。', 'It was 119, said like a whole number: one hundred and nineteen. Then ばん, which means "number".'], answer: 119 });
      await s.number({ prompt: 'And the police?', line: ['隣の人', 'ひゃくとおばん です 。', 'It was 110, which has its own way of being said: hundred, ten, number. You won\'t hear it as ひゃくじゅうばん.'], answer: 110 });
    } },
  crew: { about: 'Answer the ambulance crew', level: 'N3', room: 'crew', npc: 'bear', scene: 'The ambulance is here. Your friend Sam is awake but in pain, and doesn\'t speak Japanese. You answer for them.', how: 'Answered the ambulance crew for a friend', art: ['heart', 'paper', 'tick'], end: ['そばにいてくれた', 'You stayed with them', 'love', 'When it started, what they take, what they\'re allergic to. That\'s what the crew needed.'],
    async play(s) {
      const [when, whenEn] = s.pick([['三十分[さんじゅっぷん] ほど 前[まえ]', 'about half an hour ago'], ['昼[ひる]ご飯[はん] の あと', 'after lunch'], ['今朝[けさ] 起[お]きて から', 'this morning, after getting up']]);
      await s.say('救急隊員', '痛[いた]み が 出[で]た の は 、 いつごろ です か 。', 'About when did the pain start?');
      await s.choose(`It started ${whenEn}.`, [yes(`${when} です 。`, `${whenEn[0].toUpperCase() + whenEn.slice(1)}.`), hmm('だいぶ 前[まえ] です 。', 'Quite a while ago.', 'True, but a time helps the crew more. A rough one is fine.'), no('病院[びょういん] の 前[まえ] です 。', 'In front of the hospital.', '前 can be a place or a time. They asked when.')]);
      await s.say('救急隊員', '持病[じびょう] や 、 普段[ふだん] 飲[の]んで いる 薬[くすり] は あります=ある か 。', 'Any ongoing conditions, or medicine they usually take?');
      await s.blank('Sam has asthma.', '＿＿ が あって 、 毎日[まいにち] 薬[くすり] を 使[つか]って います 。', ['喘息[ぜんそく]', '遠足[えんそく]', '約束[やくそく]'], '喘息[ぜんそく]', 'Sam has asthma, and uses medicine every day.|持病 is a condition someone lives with for a long time.');
      await s.say('救急隊員', '薬[くすり] や 食[た]べ物[もの] の アレルギー は どう です か 。', 'What about allergies to medicine or food?');
      await s.choose('You don\'t know.', [yes('本人[ほんにん] に 聞[き]いて みます=みる 。', 'I\'ll ask them.'), yes('分[わ]かりません=分かる 。 本人[ほんにん] は 英語[えいご] なら 話[はな]せます=話せる 。', 'I don\'t know. They can speak English.'), no('たぶん ない と 思[おも]います=思う 。', 'I don\'t think they have any.', 'A guess could be dangerous here. Say you don\'t know, or ask them.')]);
      await s.say('救急隊員', '今[いま] 、 受[う]け入[い]れ先[さき] の 病院[びょういん] を 探[さが]して います 。 もう 少[すこ]し お待[ま]ち ください 。', 'We\'re finding a hospital that can take them. Please wait a little longer.');
      await s.choose('The ambulance hasn\'t moved yet. Why not?', [yes('病院[びょういん] が まだ 決[き]まって いない から 。', 'Because they don\'t have a hospital yet.'), no('道[みち] が 混[こ]んで いる から 。', 'Because the roads are busy.', '受け入れ先 is a place that can take the patient. They\'re still finding one.'), no('お金[かね] を 払[はら]って いない から 。', 'Because nobody has paid.', 'The ambulance ride is free. The hospital isn\'t. 受け入れ先 is a place that can take the patient.')]);
    } },
  guide: { about: 'Read the fire station\'s first-aid guide', level: 'N1', room: 'table', scene: 'A first-aid guide came with the town newsletter. It\'s short, and every word counts.', how: 'Read a first-aid guide to the end', art: ['paper', 'sign:AED', 'heart'], end: ['ためらわず手を出す', 'Ready to step in', 'proud', 'The guide kept saying the same thing: if you aren\'t sure, start.'],
    async play(s) {
      await s.letter({ kind: 'notice', from: ['ねこやま市[し] 消防署[しょうぼうしょ]', 'Nekoyama City Fire Station (made up)'], title: ['倒[たお]れて いる 人[ひと] を 見[み]つけたら=見つける', 'If you find someone who has collapsed'], lines: [
        ['一[いち] 、 反応[はんのう] が ない 、 または 判断[はんだん] に 迷[まよ]う 場合[ばあい] は 、 大声[おおごえ] で 応援[おうえん] を 呼[よ]び=呼ぶ 、 １１９番[ひゃくじゅうきゅうばん] 通報[つうほう] と AED の 手配[てはい] を 依頼[いらい] する 。', '1. If they don\'t respond, or you can\'t tell, shout for help, and ask people to call 119 and fetch an AED.'],
        ['二[に] 、 呼吸[こきゅう] の 確認[かくにん] は 十秒[じゅうびょう] 以内[いない] に とどめる 。 普段[ふだん] どおり か 否[いな]か 迷[まよ]う 場合[ばあい] も 、 直[ただ]ちに 胸骨[きょうこつ] 圧迫[あっぱく] を 開始[かいし] する 。', '2. Take no more than ten seconds to check breathing. If you can\'t tell whether it\'s normal, start chest compressions at once.'],
        ['三[さん] 、 AED の 音声[おんせい] が 「 ショック は 不要[ふよう] です 」 と 告[つ]げた=告げる 場合[ばあい] も 、 直[ただ]ちに 胸骨[きょうこつ] 圧迫[あっぱく] を 再開[さいかい] する 。', '3. If the AED says "no shock needed", go straight back to chest compressions.'],
        ['四[よん] 、 救急隊[きゅうきゅうたい] に 引[ひ]き継[つ]ぐ まで 、 または 普段[ふだん] どおり の 呼吸[こきゅう] や 目的[もくてき] の ある 動[うご]き が 認[みと]められる まで 継続[けいぞく] する 。', '4. Keep going until the ambulance crew takes over, or until they breathe normally or start moving on purpose.']],
      asks: [['You can\'t tell whether the person is breathing normally. What does the guide say?', [['Start chest compressions'], ['Keep watching for another minute'], ['Wait for the ambulance crew']], '迷う場合も、直ちに: even if you can\'t tell, right away.'], ['The AED says 「ショックは不要です」. What now?', [['Go straight back to compressions'], ['Stop, because they\'re fine'], ['Switch the AED off']], '不要 means no shock is needed. It doesn\'t mean they\'ve recovered. 再開する is to start again.'], ['Which line tells you when you can stop?', [['四[よん]', 'Line four'], ['二[に]', 'Line two'], ['三[さん]', 'Line three']], '引き継ぐ is to hand over, here to the ambulance crew.']] });
    } },
})];
