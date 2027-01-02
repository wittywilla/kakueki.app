// Which pictures go on which stamp. The first list is chosen by hand; anything that isn't on it, such as an owner's or a brand-new lesson, is matched by its words.
// "sign=駅" puts writing on a part that holds some, and "mike:love" gives a face its mood.
const split = s => Object.fromEntries(s.trim().split('\n').map(l => l.split(' | ').map(x => x.trim())));
export const PICKS = split(`
m-purin | pudding clock
m-doko | mike:hmm box
m-atsui | sun melon
m-ame | umbrella kitten
m-chikai | pin shoe
m-konbini | rice bread
m-nichiyo | tv zzz
m-purezento | gift mike:love
m-diet | cake mike:hmm
m-wasure | umbrella car
m-ryori | pot heart
m-shashin | camera mike:joy
m-kaze | bed drops
m-nebou | alarm mike:gasp
m-shiken | book moon
m-mayotta | pin mike:hmm
m-shuden | train moon
m-henji | phone=… clock
m-osusume | ramen bubble=？
m-daijobu | bubble=OK pup:hmm
m-katazuke | box books
m-karita | book kitten:gasp
m-hitotsu | dango bear:joy
m-aji | brush cup
m-shakojirei | bubble=今度 glass
m-osaki | bag moon
m-mute | mic laptop
m-kaigi | board=会議 zzz
m-tsumaranai | gift bubble=…
m-golf | flag bubble=…
m-shinchoku | chart mike:gasp
m-nijikai | glass lamp
m-tetsugaku | mike:hmm moon
m-kitan | bubble=忌 bear:hmm
m-ikku | brush maple
m-keigo | bubble=敬語 rails
m-gyokan | paper lens
m-ketsumatsu | book burst=完
m-kanpai | glass crown
m-hihyo | pencil mike:nap
m-l-asa | rice fish
m-l-nanji | clock kitten:hmm
m-l-memo | paper bag
m-l-rusuban | mike:nap sofa
m-l-densha | car rain
m-l-kagi | key bubble=？
m-l-tanjobi | cake balloon
m-l-tokyo | sign=東京 mike:gasp
m-l-samui | snow door
m-l-kusuri | pill cup
m-l-diy | hammer books
m-l-shashin | camera pup:joy
m-l-inu | pup:cry pin
m-l-curry | curry apple
m-l-hikkoshi | box house
m-l-sugu | phone shoe
m-l-sale | burst=七割 bag
m-l-diet | scales cake
m-l-nimotsu | box ghost
m-l-densetsu | vending snow
m-l-yuki | train snow
m-l-kentou | bubble=検討 clock
m-l-tsugide | tea sofa
m-l-kaigi | board=減 chart
m-l-shinise | pot scroll
m-l-nessie | waves train
m-l-gyokan | book bubble=…
m-l-zange | mic drops
m-l-ikebana | plum scissors
m-l-bunkazai | castle bubble=？
m-l-rakugo | lamp mask
m-n5-kutsushita | sock sock
m-n5-nankai | building bubble=何階
m-n5-obake | ghost moon
m-n5-ramen | ramen bear:joy
m-n5-onaka | pup:cry pill
m-n5-yukidaruma | snowman snow
m-n5-basu | bus bubble=？
m-n5-robotto | robot heart
m-n5-tenki | cloud sun
m-n5-kotatsu | kotatsu snow
m-n5-denwa | phone bubble=はい
m-n5-jitensha | bike flower
m-n5-kazoku | camera granny:joy
m-n5-eigo | letter pencil
m-n4-megane | glasses lens
m-n4-amaotoko | umbrella sun
m-n4-kami | scissors bear:gasp
m-n4-ueki | plant bubble=♪
m-n4-kushami | wind bubble=ハ
m-n4-mezamashi | alarm alarm alarm
m-n4-taiju | scales pudding
m-n4-omiyage | gift plane
m-n4-omikuji | torii paper=凶
m-n4-seki | bench granny:joy
m-n4-shakkuri | cup kitten:gasp
m-n4-saihaitatsu | box door
m-n4-gitaa | guitar house
m-n4-bijutsukan | mask tick
m-n4-chizu | pin bubble=右
m-n3-serufu | vending pup:hmm
m-n3-pasuwado | laptop key
m-n3-jimu | weights zzz
m-n3-uranai | star coin=吉
m-n3-saifu | coin heart
m-n3-onaka | books rice
m-n3-yamabiko | hill bubble=ヤ
m-n3-supika | radio bubble=？
m-n3-soba | ramen door
m-n3-tekiryo | spoon bubble=？
m-n3-taimu | letter clock
m-n3-takushi | taxi wind
m-n3-hinan | bell shoe
m-n3-chikoku | clock bubble=…
m-n3-yume | cloud rocket
m-n3-kaidan | candle ghost
m-n2-yukyu | paper=休 waves
m-n2-osewa | letter granny:love
m-n2-meishi | card=名刺 card
m-n2-erebeta | door building
m-n2-kaigian | bulb board=案
m-n2-mensetsu | case mike:ok
m-n2-kujo | phone bolt
m-n2-shazai | scroll brush
m-n2-harigami | paper tape
m-n2-furuhon | book leaf
m-n2-kuchikomi | star bowl
m-n2-kenshin | glass scales
m-n2-eakon | chime snow
m-n2-kekko | bubble=結構 tea
m-n2-warikan | coin=1 scissors
m-n2-hosho | tv scroll
m-n2-ofisu | robot bubble=空気
m-n1-kintsugi | teabowl star
m-n1-zensho | scroll mic
m-n1-shogi | shogi=王 shogi=歩
m-n1-yuigon | scroll mike:ok
m-n1-suiko | pencil paper
m-n1-otemae | tea flower
m-n1-yojijukugo | board=四字 flag
m-n1-kotowaza | scroll shogi=矛
m-n1-kigo | maple sakura
m-n1-bonsai | tree scissors
m-n1-jiganjisan | vacuum rays
m-n1-keiyaku | scroll ghost
m-n1-todai | lighthouse waves
m-n1-tantei | lens hat
m-n1-jisho | books heart
m-n1-sorobun | letter key
m-n1-hakubutsukan | gear bubble=？
j:s2-kutsu | shoe pup:love
j:s2-tori | bird hat
j:s2-curry | curry bear:joy
j:s2-yuki | snowman door
j:s2-ekicho | kitten:joy signal
j:s2-ringo | apple wind
j:s2-obake | ghost rice
j:s2-wasuremono | umbrella moon
j:s3-nezu1 | kitten:ok city
j:s3-nezu2 | pail steam
j:s3-kasajizo | kasa snow
j:s3-lunch | bento bubble=？
j:s3-penguin | penguin sun
j:s3-tofu | box pail
j:s3-nezu3 | paper pail
j:s3-nezu4 | note pail
j:s3-tsuru | crane dress
j:s3-walk | shoe moon
j:s3-robot | robot suitcase
j:s3-tonari | curry door
j:s3-nezu5 | wind house
j:s3-mujina | lamp ghost
j:s3-library | book pup:ok
j:s3-jihanki | vending bubble=♪
j:s3-boxes | box moon
j:s3-neko | kitten:hmm board=会議
j:s3-dengon | board=伝 train
j:s3-kissa | tea books
j:mike | mike:ok heart
j:kuma | bear:hmm rice
j:kasa | umbrella rain
j:usagi | bunny:joy moon
j:momo | pup:joy flag
j:last | train star
r-n5-1 | radio flower
r-n5-2 | umbrella radio
r-n5-3 | snow radio
r-n5-4 | bread sun
r-n5-5 | bento bubble=誰
r-n5-6 | kitten:joy paper=名
r-n4-1 | train clock
r-n4-2 | letter leaf
r-n4-3 | door lamp
r-n4-4 | phone bubble=♪
r-n4-5 | fireworks radio
r-n4-6 | house key
r-n3-1 | kitten:ok lens
r-n3-2 | moon train
r-n3-3 | bubble=ごめん heart
r-n3-4 | alarm sun
r-n3-5 | rails suitcase
r-n3-6 | rain door
r-n3-7 | signal bubble=？
r-n3-8 | curry key
r-n3-9 | ball flag
r-n2-1 | piano train
r-n2-2 | house building
r-n2-3 | suitcase bubble=？
r-n2-4 | books ghost
r-n2-5 | bowl coin
r-n2-6 | bell trophy
r-n2-7 | laptop bubble=…
r-n2-8 | bubble=なまり heart
r-n1-1 | signal note
r-n1-2 | house bulb
r-n1-3 | bread scroll
r-n1-4 | house hill
r-n1-5 | pencil lens
r-n1-6 | vending scales
r-n1-7 | kitten:hmm hat
r-n1-8 | mic clock
n5-birthday | cake balloon
n5-class | board=？ bubble=…
n5-doctor | pill bubble=？
n5-lostbag | bag lens
n5-likes | heart bubble=？
n5-weather | umbrella sun
n5-hobby | guitar ball
n5-window | wind bubble=？
n5-goingout | door shoe
n5-tickets | ticket bubble=二
n5-dates | paper=日 tick
n5-present | box heart
n5-quiet | heart bubble=…
n5-directions | books pin
n4-plans | paper=日 tick
n4-cheerup | pup:hmm heart
n4-forgot | train umbrella
n4-visit | bed flower
n4-photoapp | pencil paper
n4-moving | sofa pin
n4-hike | hill leaf
n4-checkup | pill bubble=…
n4-size | shirt tick
n4-fireworks | fireworks star
n4-extension | bubble=？ paper=日
n3-favour | bubble=… gift
n3-thanks | trophy heart
n3-opinion | scales bubble=！
n3-reunion | glass bubble=！
n3-coincidence | mike:gasp star
n3-comeback | flag star
n3-wrongplace | phone clock
n3-howwasit | tv star
n3-whatever | bear:hmm star
n3-breaker | ice drops
n3-transfer | books bubble=？
n3-lie | mask bubble=！
n3-whattrue | lens scroll
n3-roommate | house bin
n3-dream | moon star
n3-recipe | pan steam
n3-leftovers | bento pot
n3-commute | shoe train
n3-studygroup | pencil book
n3-wallet | coin tick
n3-match | ball bear:hmm
n3-bigbox | box bubble=？
n3-whereis | books pin
n3-partydress | shirt bubble=？
n3-mansion | building bubble=？
n2-nuance | cloud bubble=？
n2-rumour | bird bubble=？
n2-witness | lens bubble=！
n2-election | paper=票 box
n2-household | house coin
n2-transferorder | suitcase building
n2-village | house tree
n2-checkupresult | paper heart
n2-warming | sun globe
n2-stew | pot steam
n2-handover | case key
n2-overlook | lens pencil
n2-mixedup | rails bubble=？
n2-dropby | bulb door
n2-undecided | scales bubble=…
n2-semifinal | ball flag
n2-jobhunt | case shoe
n2-strengths | scales star
n2-urgent | bolt bubble=！
n2-serious | scales bubble=？
n2-diy | hammer pencil
n2-teamcaptain | crown ball
n2-clutter | bin sock
n2-hangon | umbrella star
n2-parking | building pin
n1-evidence | lens books
n1-citizens | mic building
n1-workshop | brush lens
n1-retiring | case rose
n1-debate | chart bubble=！
n1-settle | lens mask
n1-pressroom | mic bubble=？
n1-negotiation | scales city
n1-markets | chart coin
n1-merger | building coin
n1-stalled | gear zzz
n1-goodperson | letter star
n1-rude | bag bolt
n1-mixedfeelings | suitcase heart
n1-heartbreak | door heart
n1-apology | bubble=ごめん letter
n1-turnaround | cake bubble=！
n1-scolding | heart bubble=…
n1-slip | bubble=あっ drops
n1-hospitalwords | bed zzz
n1-lonelytown | lamp heart
n1-feedback | pencil bubble=！
n1-delaymail | letter bolt
n1-threedays | board=三 zzz
n1-heartoheart | tea bubble=！
n1-saveface | mask heart
n1-figures | chart lens
n4-name | paper=名 heart
n5-hello | pup:joy bubble=やあ
n5-toilet | sign=？ door
n5-hat | hat flower
n5-firsttime | torii coin
n5-newyear | mochi sun
n5-museum | train mask
n5-table | spoon sign=三
n5-from | globe bubble=どこ
n4-quake | house bolt
n4-view | fuji car
n4-busy | bench heart
n4-gossip | bubble=？ hat
n3-baby | bear:nap heart
n3-yoga | wind leaf
n3-staring | glasses bubble=ちがう
n3-ki | heart tea
n3-yard | rose torii
n2-nest | bird house
n2-museum | mask lens
n1-riverwalk | bridge waves
n1-sunrise | hill sun
n1-marathon | shoe medal
n1-eulogy | candle kiku
n1-philosophy | torii bulb
n1-verdict | hammer scales
n1-artist | brush cup
First words | bubble=はい flower
This and that | box tick
Numbers | board=三 coin
Places | house pin
Body and care | heart pill
Out in nature | tree hill
Health and the body | pill leaf
At home | house tea
Where things are | kitten:ok box
Calendar | paper=日 pencil
Every day | alarm sun
Food and drink | rice tea
At the table | bowl spoon
Describing things | apple lens
People and feelings | pup:love heart
Family | granny:joy house
Getting around | train pin
In class | board=あ pencil
Body and health | tooth heart
Clothes and colours | shirt flower
Weather and nature | cloud sun
Free time | guitar note
Useful verbs | shoe wind
Linking it together | rails tick
This, that and which | gift bubble=？
Greetings for every moment | mike:joy bubble=やあ
Counting things | dango coin=3
Counters | books paper
Days of the month | moon paper=日
Months and holidays | sakura balloon
Telling the time | clock alarm
More things to do | bike tree
Adjectives and colours | balloon flower
At the café | cup cake
Things around you | umbrella key
School and hobbies | ball book
People and countries | globe flag
Around the block | city pin
Little words | bubble=は letter
Plans and promises | paper=予 tick
Daily life | house alarm
World and society | globe city
Making it precise | lens star
Polite speech | bubble=です flower
Doing it, or it happens | door key
More verb pairs | gear hammer
Pairs you meet every day | glasses hill
Two verbs in one | rails gear
Begin, finish, overdo | pan flag
Respectful speech | crown bubble=敬
Humble and set phrases | tea bubble=敬
House and furniture | sofa lamp
Around the house | pail bin
School life | books medal
Food in detail | spoon fish
Shops and clothes | dress bag
On the move | bus plane
Fun and events | fireworks mask
Everyday actions | key shoe
What is it like? | cloud lens
How and when | clock bubble=？
Joining and measuring | tape scales
Being yourself | mike:love star
Relationships | pup:joy kitten:joy
Thought and change | bulb butterfly
Subtle feelings | leaf heart
Shades of meaning | moon cloud
Compound verbs: out and in | door bag
Compound verbs: each other and again | bubble=あう gear
Compound verbs: movement and contact | wind ball
Sound words: feelings | heart bolt
Sound words: how it is done | shoe zzz
Sound words: how it looks | bubbles star
Adverbs: time and order | clock flag
Adverbs: degree | chart star
Adverbs: attitude and guess | bear:hmm bubble=？
Pairs: it happens, you do it | bulb door
Easily confused: same sound | bell bubble=同
Easily confused: similar meaning | apple flower
Abstract nouns: the mind | cloud bulb
Abstract nouns: how things stand | scales rails
Personality | mask star
Feelings in action | bear:cry heart
Life and family | tree house
Body and movement | weights wind
At the doctor's | pill bed
In the kitchen | pan egg
Food and taste | curry spoon
House and home | house key
Money and shopping | coin bag
Weather, land and water | hill waves
Plants, creatures and farms | plant butterfly
City and transport | city bus
Going places | suitcase plane
Study and knowledge | book lens
Talking and media | radio bubble=！
Work and duties | case clock
Society and rules | scales scroll
Sport and winning | ball trophy
Shape, size and amount | box scales
Where exactly | pin lens
Clothes and appearance | hat glasses
Loanwords with a twist | bubble=ア globe
Set phrases with ki and the body | heart bubble=気
Describing: finer adjectives | brush star
Business | case chart
Nuance | moon bubble=…
Society | city scales
Actions | hammer wind
In the news | tv paper
Police and courts | hammer scales
Politics | building mic
Between nations | globe ship
The economy | chart coin
Money matters | coin scroll
Inside the company | building case
Getting work done | laptop tick
Selling and serving | bag bell
People and places | bridge house
Health care and support | heart bed
Education and learning | board=学 medal
Research | flask lens
Matter and energy | bolt gear
Living things | butterfly leaf
Earth and climate | globe sun
When disaster strikes | wind bell
Industry | gear building
Screens and data | laptop chart
Compound verbs: 込む | box bubble=込
Compound verbs: 取り・引き | bubble=取 coin
Compound verbs: 見・打ち | glasses hammer
Compound verbs: back, over, across | bridge shoe
More compound verbs | gear bubble=＋
Prefixes: 再・未・不・非・無 | shogi=不 tick
Prefixes: size and rank | crown shogi=最
Suffixes: 的・性・化 | shogi=的 gear
Suffixes on nouns | shogi=力 chart
Near-synonyms: nouns | books apple
Near-synonyms: verbs | shoe bubble=≒
Near-synonyms: adverbs | wind bubble=≒
Linking formal text | rails scroll
Character | hat mask
Judging things | scales lens
Mind and heart | heart bulb
Arts and heritage | mask torii
Traffic and transport | taxi signal
Verbs of change | butterfly plant
Verbs for hands and tools | hammer scissors
People dealing with people | card=名刺 tea
Work and contracts | scroll pencil
Sound and feeling words | bell heart
Set phrases with 気 and the body | cloud bubble=気
Adverbs of attitude | bubble=！ flag
Shape, position and amount | box pin
Equal rights | scales heart
Argument | bubble=！ bubble=？
Institutions | building scroll
Fine distinctions | lens leaf
Making a case | scroll bulb
Thinking it over | bulb tea
Courts and crime | hammer scroll
Rules and rights | scroll scales
Government | castle flag
Diplomacy and conflict | globe shogi=和
Inside a company | building chart
Projects | chart flag
Rise and fall | chart wind
Literature | book brush
Arts and mastery | mask brush
Good qualities | medal=良 flower
Bad qualities | cloud bolt
Complicated feelings | mask cloud
Movements of the heart | heart waves
Graceful motion | crane wind
Taking responsibility | case medal
Causing an effect | dango bolt
Ways of telling | lamp scroll
Statements | mic paper
Illness and care | bed heart
A life and a family | tree granny:joy
Problems in society | city bulb
Planet and science | globe flask
Light and weather | sun cloud
Judging quality | star lens
Vivid adjectives | fireworks sunflower
Literary adverbs: degree | brush chart
Literary adverbs: manner | brush wind
Literary adverbs: time | brush clock
Idioms: numbers | board=千 coin=三
Idioms: effort | weights medal
Idioms: people | shogi=人 mask
Idioms: situations | shogi=機 bolt
The body in phrases | tooth bubble=口
Phrases adults use | glass bubble=一杯
Courtesy and ceremony | torii dress
Extent and measure | scales hill
Learning and belief | torii book
Konbini | rice vending
Supermarket | bag apple
Station | signal train
Bus | bus sign=バス
Eating out | spoon ramen
Clinic and pharmacy | pill tooth
Shrinking words | scissors bubble=じゃ
Reacting like a local | bubble=へえ mike:gasp
Making plans | phone pin
Softening | cloud bubble=かも
Work talk | case bubble=了解
Around Tokyo | tower city
Food | bowl
Trains | train
Seasons | sakura
Animals | pup:joy
Work | case
Technology | laptop
Our town | city
Language | bubble=言
`);
// Words that name a picture. The first ones to match win, and the earlier in the list the better.
const WORDS = [[/birthday/, 'cake'], [/\bphoto|camera/, 'camera'], [/umbrella/, 'umbrella'], [/\brain|storm|typhoon/, 'rain'], [/snow|cold/, 'snow'], [/curry|spicy/, 'curry'], [/breakfast|bakery|\bloa(f|ves)/, 'bread'], [/caf[eé]|coffee/, 'cup'], [/tea\b/, 'tea'], [/stew|simmer|cook|recipe|kitchen/, 'pot'], [/ice cream|melt/, 'ice'], [/dinner|lunch|leftover/, 'bento'], [/restaurant|taste|flavour|food|\beat/, 'spoon'], [/piano/, 'piano'], [/picnic|hike|mountain/, 'hill'], [/fireworks/, 'fireworks'], [/hometown|home town|going home|leave home/, 'suitcase'], [/luggage|flight|hotel|trip|travel/, 'suitcase'], [/last train|train|commute/, 'train'], [/station|missed/, 'signal'], [/bus\b/, 'bus'], [/lost|find|found|where|direction|\bmap/, 'pin'], [/wallet|money|price|budget|how much|market/, 'coin'], [/ticket/, 'ticket'], [/bag\b|shop|buy|customer|return/, 'bag'], [/clothes|\bcoat|\bwear|\bdress|try .* on|wardrobe/, 'shirt'], [/\bhats?\b/, 'hat'], [/doctor|hurt|cough|injury|check-?up|sick|\bill(ness)?\b|recovery|treatment/, 'pill'], [/\bparty|farewell|toast/, 'glass'], [/gift|present|favour/, 'gift'], [/interview|job|boss|company|client|work|colleague|team/, 'case'], [/contract|form\b|sign up|terms|notice/, 'scroll'], [/computer|screen|email|locked/, 'laptop'], [/\bphone|\bcall/, 'phone'], [/deadline|\btime|\blate\b|hurry|\bhours|\bwhen\b/, 'clock'], [/\bdates?\b|\bplan(s|ning)?\b|new year|holiday/, 'paper=日'], [/study|\btest|\bexam|class|homework|learn/, 'book'], [/novel|book|\bread|librar/, 'books'], [/experiment|science|theory/, 'flask'], [/factory|machine|repair|fault|broken/, 'gear'], [/shelf|build|diy|tool/, 'hammer'], [/figures|results/, 'chart'], [/idea|proposal|think|philosoph/, 'bulb'], [/news|press|tv|film/, 'tv'], [/speech|debate|argument/, 'mic'], [/rumour|secret|truth|vague|mean/, 'bubble=？'], [/climate|summer|sun|weather|forecast/, 'sun'], [/season|flower|garden|grow|allotment/, 'plant'], [/town|street|building|village|parking/, 'city'], [/world|countr|language/, 'globe'], [/police|witness|\bcourt|\blaw/, 'scales'], [/match|semi|sport|captain|lead/, 'ball'], [/sofa|furniture|moving|move/, 'sofa'], [/rubbish|clutter|mess|tidy/, 'bin'], [/door|window/, 'door'], [/noise|sound|listen/, 'bell'], [/sleep|dream|tired|get up/, 'moon'], [/neighbour|flat|house|home|room|landlord/, 'house'], [/apolog|sorry|mistake/, 'bubble=ごめん'], [/thank|praise|kind|love|feel|heart|friend|worr/, 'heart'], [/describe|explain|tell/, 'bubble=…'], [/talk|say|speak/, 'bubble=！'], [/cat\b/, 'kitten:joy'], [/dog\b/, 'pup:joy'], [/family|grand/, 'granny:joy'], [/number|how many|count/, 'board=三'], [/box|parcel|size|measure/, 'box'], [/music|song/, 'note'], [/choose|which|question|ask/, 'bubble=？'], [/future|hope|progress|star/, 'star']];
const ROOM = { 'home-room': 'house', 'diner-room': 'bowl', 'street-room': 'city', 'park-room': 'bench', 'office-room': 'building', 'shrine-room': 'torii', 'hall-room': 'scroll', 'clinic-room': 'pill', 'pharmacy-room': 'pill', 'post-room': 'letter', 'koban-room': 'lamp', 'copier-room': 'copier', 'konbini-in': 'rice', 'konbini-till': 'bag', 'supa-in': 'apple', 'supa-till': 'bag', 'station-till': 'ticket', 'station-gate': 'gate', 'station-platform': 'train', 'train-in': 'car' };
const MORE = ['star', 'flower', 'heart', 'leaf', 'tick', 'moon', 'bubble=！', 'note', 'flag', 'mike:joy'];
// Two pictures for something: chosen by hand, then by its words, then by the room it happens in.
export function picturesFor(key, text = '', scene = '', n = 0) {
  if (Object.hasOwn(PICKS, key) && PICKS[key]) return PICKS[key].split(' '); const low = text.toLowerCase(), hits = [...new Set(WORDS.filter(([r]) => r.test(low)).map(x => x[1]))].slice(0, 2), room = ROOM[scene];
  if (hits.length < 2 && room && !hits.includes(room)) hits.push(room); if (hits.length < 2) hits.push(MORE.find((m, i) => i >= n % MORE.length && !hits.includes(m)) || 'star'); return hits;
}
