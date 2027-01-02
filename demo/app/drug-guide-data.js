// What to look for when something common goes wrong on a trip: the words on the signs, and the names of ingredients as they're printed.
// It's a guide to reading, not to choosing. No brands, no amounts, and nothing that says which medicine to take. Each caution comes from an official source.
import { j } from './outing-talk.js';
const ON = '2027-01-01';
export const GUIDE_SOURCES = {
  text: ['厚生労働省 試験問題の作成に関する手引き（令和7年4月）', 'https://www.mhlw.go.jp/content/001478035.pdf'], first: ['厚生労働省 第一類医薬品の一覧', 'https://www.mhlw.go.jp/content/001025495.pdf'],
  flu: ['厚生労働省 急性呼吸器感染症に関するQ&A（令和8年度）', 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/infulenza/QA2026.html'], heat: ['厚生労働省 熱中症が疑われる人を見かけたら', 'https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/kenkou/nettyuu/nettyuu_taisaku/happen.html'],
  chart: ['厚生労働省 熱中症の救急処置（現場での応急処置）', 'https://www.mhlw.go.jp/bunya/roudoukijun/anzeneisei33/dl/05.pdf'],
  pads: ['日本衛生材料工業連合会 ナプキン', 'https://www.jhpia.or.jp/product/napkin/napkin3.html'], tampon: ['日本衛生材料工業連合会 タンポン', 'https://www.jhpia.or.jp/product/tampon/tampon3.html'],
};
export const GUIDE_ON = ON;
// Who can help in English, from official pages.
export const GUIDE_HELP = [
  [j('具合[ぐあい]が 悪[わる]い 時[とき]の ガイド（英語[えいご]）'), 'When you\'re feeling sick: a guide, with a clinic search, in English', '日本政府観光局', 'https://www.jnto.go.jp/emergency/eng/mi_guide.html'],
  [j('旅行者[りょこうしゃ]の 電話[でんわ] 相談[そうだん]、24時間[じかん]：050-3816-2787'), 'Japan Visitor Hotline, 24 hours: 050-3816-2787', '日本政府観光局', 'https://www.japan.travel/en/plan/hotline/'],
  [j('救急車[きゅうきゅうしゃ]の 呼[よ]び方[かた]（英語[えいご]）'), 'How to call an ambulance, in English', '消防庁', 'https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_english.pdf'],
];
const p = (ja, en) => [j(ja), en], x = (id, title, say, signs, names, care, doctor, src) => ({ id, title: p(...title), say: p(...say), signs: signs.map(a => p(...a)), names: names.map(a => p(...a)), care: care.map(a => p(...a)), doctor: p(...doctor), src });
const sleepy = ['眠[ねむ]く なる ことが あります。飲[の]んだら 運転[うんてん]しません。', 'It can make you sleepy, so no driving after taking it.'];
const urine = ['緑内障[りょくないしょう]の 人[ひと]や、おしっこが 出[で]にくい 人[ひと]は、先[さき]に 聞[き]きます。', 'Ask first if you have glaucoma or trouble passing urine.'];
const asthma = ['痛[いた]み止[ど]めや かぜ薬[ぐすり]で ぜんそくが 出[で]た 人[ひと]、妊娠中[にんしんちゅう]の 人[ひと]、胃[い]が 弱[よわ]い 人[ひと]は、先[さき]に 聞[き]きます。', 'Ask first if a painkiller or cold medicine has ever set off asthma, if you\'re pregnant, or if you have stomach trouble.'];
const mixing = ['かぜ薬[ぐすり]、痛[いた]み止[ど]め、鼻炎[びえん]の 薬[くすり]、酔[よ]い止[ど]めは、同[おな]じ 成分[せいぶん]が 入[はい]って いる ことが あります。一緒[いっしょ]に 飲[の]む 前[まえ]に 聞[き]きます。', 'Cold, pain, allergy and motion sickness medicines often share ingredients. Ask before taking two together.'];
const twoWeeks = ['二週間[にしゅうかん]ぐらい 使[つか]っても よく ならない 時[とき]、爪[つめ]が 白[しろ]く 厚[あつ]く なった 時[とき]は、皮膚科[ひふか]へ 行[い]きます。', 'See a skin doctor (皮膚科) if it\'s no better after about two weeks, or if a nail has turned thick and white.'];
export const TROUBLES = [
  x('head', ['頭[あたま]が 痛[いた]い・熱[ねつ]が ある', 'Headache or fever'], ['頭[あたま]が 痛[いた]いんですが、薬[くすり]は ありますか。', 'I have a headache. Do you have anything for it?'],
    [['解熱[げねつ] 鎮痛薬[ちんつうやく]', 'Fever and pain relief'], ['頭痛[ずつう]', 'Headache'], ['発熱[はつねつ]', 'Fever']],
    [['アセトアミノフェン', 'Acetaminophen, also called paracetamol'], ['イブプロフェン', 'Ibuprofen'], ['アスピリン', 'Aspirin, also called acetylsalicylic acid'], ['ロキソプロフェン', 'Loxoprofen. Ask the pharmacist about the tablets']],
    [asthma, ['アスピリンは、子供[こども]に 使[つか]いません。子供[こども]の 薬[くすり]は 必[かなら]ず 聞[き]きます。', 'Aspirin isn\'t for children. Always ask about medicine for a child.']],
    ['急[きゅう]に 今[いま]までに ない 頭痛[ずつう]が した 時[とき]、手足[てあし]が しびれる 時[とき]、意識[いしき]が おかしい 時[とき]は、すぐ 119です。熱[ねつ]が 続[つづ]く 時[とき]は 医者[いしゃ]に 行[い]きます。', 'A sudden headache unlike any before, numbness or confusion: call 119 at once. See a doctor for a fever that won\'t go away.'], ['text', 'first']),
  x('cold', ['かぜを ひいた', 'A cold'], ['かぜを ひいたみたいです。どれが いいか、相談[そうだん]できますか。', 'I think I have a cold. Could you help me choose?'],
    [['かぜ薬[ぐすり]', 'Cold medicine'], ['総合[そうごう] 感冒薬[かんぼうやく]', 'The formal name for all-in-one cold medicine'], ['鼻水[はなみず]・くしゃみ・寒気[さむけ]', 'Runny nose, sneezing, chills']],
    [['アセトアミノフェン', 'Acetaminophen, also called paracetamol, for fever and pain'], ['クロルフェニラミンマレイン酸塩[さんえん]', 'Chlorpheniramine, also called chlorphenamine, for a runny nose'], ['デキストロメトルファン', 'Dextromethorphan, for a cough'], ['トラネキサム酸[さん]', 'Tranexamic acid, for a sore throat']],
    [mixing, sleepy], ['しばらく 薬[くすり]を 飲[の]んでも よく ならない 時[とき]や、高[たか]い 熱[ねつ]、ひどい 喉[のど]の 痛[いた]みが ある 時[とき]は、医者[いしゃ]に 行[い]きます。かぜでは ないかもしれません。', 'See a doctor if medicine hasn\'t helped after a while, or if you have a high fever or a very sore throat. It may not be a cold.'], ['text']),
  x('flu', ['インフルエンザかもしれない', 'It might be the flu'], ['急[きゅう]に 高[たか]い 熱[ねつ]が 出[で]ました。インフルエンザかもしれません。', 'I suddenly have a high fever. It might be the flu.'],
    [['インフルエンザ', 'Influenza'], ['高熱[こうねつ]', 'High fever'], ['関節痛[かんせつつう]', 'Aching joints'], ['発熱[はつねつ] 外来[がいらい]', 'Fever clinic, a sign at hospitals']],
    [['アセトアミノフェン', 'Acetaminophen (paracetamol). In flu season, the handbook for shops says to suggest products with only this one or herbal ingredients for fever']],
    [['自分[じぶん]で 痛[いた]み止[ど]めを 選[えら]ぶ 前[まえ]に、薬剤師[やくざいし]か 医者[いしゃ]に 聞[き]きます。インフルエンザの 時[とき]、子供[こども]に 使[つか]えない 成分[せいぶん]が あります。', 'Ask a pharmacist or doctor before choosing a painkiller. Some ingredients mustn\'t be given to children who have the flu.'], ['ウイルスの 薬[くすり]は、医者[いしゃ]が 必要[ひつよう]か 決[き]めます。四十八時間[よんじゅうはちじかん] 以内[いない]に 始[はじ]めるのが いいので、早[はや]めに 電話[でんわ]します。', 'Whether you need antiviral medicine is the doctor\'s decision. It works best started within 48 hours, so call a clinic early.']],
    ['高[たか]い 熱[ねつ]が 続[つづ]く 時[とき]は、早[はや]めに 医者[いしゃ]に 行[い]きます。息[いき]が 苦[くる]しい、意識[いしき]が おかしい 時[とき]は 119です。', 'See a doctor soon if a high fever goes on. Trouble breathing or confusion: call 119.'], ['flu', 'text']),
  x('throat', ['喉[のど]が 痛[いた]い・せきが 出[で]る', 'Sore throat or cough'], ['喉[のど]が 痛[いた]くて、せきも 出[で]ます。', 'My throat hurts, and I have a cough, too.'],
    [['せき止[ど]め', 'Cough medicine'], ['鎮咳[ちんがい] 去痰薬[きょたんやく]', 'The formal name for cough and phlegm medicine'], ['うがい薬[ぐすり]', 'Gargle'], ['トローチ', 'Throat lozenges']],
    [['デキストロメトルファン', 'Dextromethorphan, for a cough'], ['ジヒドロコデイン', 'Dihydrocodeine, for a cough'], ['セチルピリジニウム', 'Cetylpyridinium, in lozenges and gargles'], ['ポビドンヨード', 'Povidone-iodine, in gargles']],
    [sleepy, ['十二歳[じゅうにさい] 未満[みまん]の 子供[こども]には、ジヒドロコデインの 入[はい]った 薬[くすり]を 使[つか]いません。', 'Medicine with dihydrocodeine isn\'t for children under 12.'], ['ヨードの アレルギーが ある 人[ひと]は、ポビドンヨードを 使[つか]いません。', 'Don\'t use povidone-iodine if you\'re allergic to iodine.'], ['せき止[ど]めは、買[か]う 時[とき]に 年齢[ねんれい]などを 聞[き]かれる ことが あります。', 'You may be asked your age and a few other things when you buy cough medicine.']],
    ['飲[の]み込[こ]めないほど 痛[いた]い 時[とき]、せきが 長[なが]く 続[つづ]く 時[とき]、ぜんそくの 人[ひと]は、医者[いしゃ]に 行[い]きます。息[いき]が 苦[くる]しい 時[とき]は 119です。', 'See a doctor if it hurts badly to swallow, if the cough drags on, or if you have asthma. Trouble breathing: call 119.'], ['text']),
  x('allergy', ['花粉症[かふんしょう]・鼻水[はなみず]', 'Hay fever and allergies'], ['花粉症[かふんしょう]で、鼻水[はなみず]が 止[と]まりません。', 'I have hay fever, and my nose won\'t stop running.'],
    [['アレルギー用薬[ようやく]', 'Allergy medicine'], ['鼻炎用[びえんよう]', 'For a runny or blocked nose'], ['鼻[はな]づまり', 'Blocked nose']],
    [['フェキソフェナジン', 'Fexofenadine'], ['ロラタジン', 'Loratadine'], ['セチリジン', 'Cetirizine'], ['ジフェンヒドラミン', 'Diphenhydramine']],
    [sleepy, urine],
    ['高[たか]い 熱[ねつ]も ある 時[とき]や、五日[いつか]ぐらいで よく ならない 時[とき]は、医者[いしゃ]に 行[い]きます。', 'See a doctor if you have a high fever as well, or if it\'s no better after five days or so.'], ['text']),
  x('tummy', ['胃[い]が もたれる・胸[むね]やけ', 'Upset stomach or heartburn'], ['食[た]べすぎて、胃[い]が もたれて います。', 'I ate too much, and my stomach feels heavy.'],
    [['胃腸薬[いちょうやく]', 'Stomach medicine'], ['胃[い]もたれ', 'A heavy stomach'], ['胸[むね]やけ', 'Heartburn'], ['食[た]べすぎ・飲[の]みすぎ', 'Too much food or drink']],
    [['炭酸[たんさん] 水素[すいそ]ナトリウム', 'Sodium bicarbonate, an antacid'], ['酸化[さんか]マグネシウム', 'Magnesium oxide, an antacid'], ['ファモチジン', 'Famotidine, an acid reducer. Sold only by a pharmacist']],
    [['腎臓[じんぞう]の 病気[びょうき]が ある 人[ひと]は、先[さき]に 聞[き]きます。', 'Ask first if you have kidney disease.']],
    ['胸[むね]が とても 痛[いた]い 時[とき]は、胃[い]では ないかもしれません。すぐ 119です。何度[なんど]も くり返[かえ]す 時[とき]は 医者[いしゃ]に 行[い]きます。', 'Severe chest pain may not be your stomach at all: call 119 at once. See a doctor if the trouble keeps coming back.'], ['text', 'first']),
  x('loose', ['下痢[げり]・食[しょく]あたり', 'Diarrhea or food poisoning'], ['昨日[きのう]から 下痢[げり]を して います。', 'I\'ve had diarrhea since yesterday.'],
    [['整腸薬[せいちょうやく]', 'Medicine for a healthy gut'], ['下痢止[げりど]め', 'Diarrhea medicine'], ['止瀉薬[ししゃやく]', 'The formal name for diarrhea medicine'], ['経口[けいこう] 補水液[ほすいえき]', 'Oral rehydration drink']],
    [['ビフィズス菌[きん]', 'Bifidobacteria'], ['乳酸菌[にゅうさんきん]', 'Lactic acid bacteria'], ['ロペラミド', 'Loperamide, which stops diarrhea']],
    [sleepy, ['十五歳[じゅうごさい] 未満[みまん]の 子供[こども]には、ロペラミドを 使[つか]いません。', 'Loperamide isn\'t for children under 15.'], ['食[しょく]あたりの 時[とき]は、ロペラミドで 止[と]める 物[もの]では ありません。先[さき]に 薬剤師[やくざいし]に 聞[き]きます。', 'Loperamide isn\'t meant for food poisoning. Talk to the pharmacist first.'], ['腎臓[じんぞう]や 心臓[しんぞう]の 病気[びょうき]が ある 人[ひと]は、経口[けいこう] 補水液[ほすいえき]の ことも 医者[いしゃ]に 聞[き]きます。', 'If you have kidney or heart disease, ask your doctor about rehydration drinks, too.']],
    ['熱[ねつ]が ある 時[とき]、血[ち]が 出[で]た 時[とき]、水[みず]も 飲[の]めない 時[とき]は、薬[くすり]で 止[と]めないで、早[はや]く 医者[いしゃ]に 行[い]きます。', 'With a fever, blood, or if you can\'t keep water down, don\'t try to stop it with medicine. See a doctor soon.'], ['text']),
  x('stuck', ['便秘[べんぴ]', 'Constipation'], ['旅行[りょこう]を 始[はじ]めてから、便秘[べんぴ]です。', 'I\'ve been constipated since I started my trip.'],
    [['便秘薬[べんぴやく]', 'Constipation medicine'], ['便秘[べんぴ]', 'Constipation']],
    [['酸化[さんか]マグネシウム', 'Magnesium oxide'], ['ビサコジル', 'Bisacodyl'], ['センノシド', 'Sennosides, also called senna']],
    [['妊娠中[にんしんちゅう]の 人[ひと]と、腎臓[じんぞう]の 病気[びょうき]が ある 人[ひと]は、先[さき]に 聞[き]きます。長[なが]く 続[つづ]けて 使[つか]いません。', 'Ask first if you\'re pregnant or have kidney disease. It isn\'t for long use.']],
    ['お腹[なか]が とても 痛[いた]い 時[とき]や、吐[は]いた 時[とき]は、便秘薬[べんぴやく]を 飲[の]まないで 医者[いしゃ]に 行[い]きます。', 'With severe stomach pain or vomiting, don\'t take a laxative. See a doctor.'], ['text']),
  x('foot', ['水虫[みずむし]', 'Athlete\'s foot'], ['足[あし]の 指[ゆび]の 間[あいだ]が かゆいです。水虫[みずむし]かもしれません。', 'It itches between my toes. It might be athlete\'s foot.'],
    [['水虫[みずむし]', 'Athlete\'s foot. The word says "water insect"'], ['みずむし・たむし用薬[ようやく]', 'Medicine for athlete\'s foot and ringworm'], ['かゆみ', 'Itching']],
    [['テルビナフィン', 'Terbinafine'], ['ブテナフィン', 'Butenafine'], ['ミコナゾール', 'Miconazole'], ['クロトリマゾール', 'Clotrimazole']],
    [['湿疹[しっしん]かもしれない 時[とき]は 使[つか]いません。もっと ひどく なる ことが あります。足[あし]を 見[み]せて 聞[き]いても いいです。', 'Don\'t use it if it could be eczema, which it can make worse. It\'s fine to ask the pharmacist what they think.']],
    twoWeeks, ['text']),
  x('itch', ['虫[むし]さされ・かゆみ', 'Insect bites and itching'], ['虫[むし]に 刺[さ]されて、かゆいです。', 'An insect bit me, and it itches.'],
    [['虫[むし]さされ', 'Insect bites'], ['かゆみ止[ど]め', 'Itch relief'], ['湿疹[しっしん]', 'Eczema or rash'], ['じんましん', 'Hives']],
    [['ジフェンヒドラミン', 'Diphenhydramine'], ['リドカイン', 'Lidocaine, also called lignocaine'], ['プレドニゾロン', 'Prednisolone, a steroid']],
    [['ステロイドは、広[ひろ]い 所[ところ]や 水虫[みずむし]に 使[つか]いません。長[なが]く 続[つづ]けません。', 'Steroid creams aren\'t for large areas, athlete\'s foot or long use.']],
    ['じんましんが 出[で]て、息[いき]が 苦[くる]しい 時[とき]や ふらふらする 時[とき]は、すぐ 119です。広[ひろ]がる 時[とき]や、五日[いつか]ぐらい 続[つづ]く 時[とき]は、医者[いしゃ]に 行[い]きます。', 'Hives with trouble breathing or feeling faint: call 119 at once. See a doctor if it spreads or lasts past five days or so.'], ['text']),
  x('cut', ['切[き]り傷[きず]・靴[くつ]ずれ', 'Cuts and blisters'], ['たくさん 歩[ある]いて、靴[くつ]ずれが できました。', 'I walked a lot, and my shoes gave me a blister.'],
    [['ばんそうこう', 'Adhesive bandages'], ['殺菌[さっきん] 消毒薬[しょうどくやく]', 'Antiseptic'], ['切[き]り傷[きず]・すり傷[きず]', 'Cuts and scrapes'], ['靴[くつ]ずれ', 'Sores from shoes']],
    [['ポビドンヨード', 'Povidone-iodine'], ['アクリノール', 'Acrinol, also called ethacridine lactate']],
    [['ヨードの アレルギーが ある 人[ひと]は、ポビドンヨードを 使[つか]いません。', 'Don\'t use povidone-iodine if you\'re allergic to iodine.']],
    ['深[ふか]い 傷[きず]、汚[よご]れた 傷[きず]、動物[どうぶつ]に かまれた 傷[きず]、血[ち]が 止[と]まらない 傷[きず]は、医者[いしゃ]に 行[い]きます。', 'See a doctor for a deep or dirty wound, an animal bite, or bleeding that won\'t stop.'], ['text']),
  x('motion', ['乗[の]り物[もの] 酔[よ]い', 'Motion sickness'], ['バスに 乗[の]ると、気持[きも]ちが 悪[わる]く なります。', 'I feel sick when I ride a bus.'],
    [['酔[よ]い止[ど]め', 'Motion sickness medicine'], ['乗[の]り物[もの] 酔[よ]い', 'Motion sickness'], ['めまい', 'Dizziness']],
    [['メクリジン', 'Meclizine, also called meclozine'], ['ジメンヒドリナート', 'Dimenhydrinate'], ['スコポラミン', 'Scopolamine, also called hyoscine']],
    [sleepy, mixing, urine], ['乗[の]り物[もの]に 乗[の]って いないのに、何度[なんど]も めまいが する 時[とき]は、医者[いしゃ]に 行[い]きます。', 'See a doctor if you keep getting dizzy when you aren\'t traveling.'], ['text']),
  x('sore', ['筋肉痛[きんにくつう]・腰[こし]が 痛[いた]い', 'Sore muscles or back'], ['歩[ある]きすぎて、足[あし]が 筋肉痛[きんにくつう]です。', 'I walked too much, and my legs are sore.'],
    [['湿布[しっぷ]', 'Pain relief patch'], ['筋肉痛[きんにくつう]', 'Sore muscles'], ['肩[かた]こり', 'Stiff shoulders'], ['腰痛[ようつう]', 'Back pain']],
    [['フェルビナク', 'Felbinac'], ['インドメタシン', 'Indomethacin'], ['ケトプロフェン', 'Ketoprofen'], ['ジクロフェナク', 'Diclofenac']],
    [asthma, ['ケトプロフェンを 貼[は]った 所[ところ]は、はがした 後[あと]も 日[ひ]に 当[あ]てません。', 'Keep skin out of the sun where you used ketoprofen, even after you take the patch off.']],
    ['とても 痛[いた]い 時[とき]、腫[は]れて いる 時[とき]、骨[ほね]が 心配[しんぱい]な 時[とき]は、整形外科[せいけいげか]へ 行[い]きます。', 'If it\'s very painful or swollen, or you\'re worried about a bone, go to orthopedics (整形外科).'], ['text']),
  x('eyes', ['目[め]が 疲[つか]れた・乾[かわ]く', 'Tired or dry eyes'], ['目[め]が 乾[かわ]いて、赤[あか]いです。', 'My eyes are dry and red.'],
    [['目薬[めぐすり]', 'Eye drops'], ['人工[じんこう] 涙液[るいえき]', 'Artificial tears'], ['疲[つか]れ目[め]', 'Tired eyes'], ['充血[じゅうけつ]', 'Red eyes']],
    [['クロモグリク酸[さん]ナトリウム', 'Sodium cromoglicate, also called cromolyn sodium, for allergies'], ['ナファゾリン', 'Naphazoline, for redness']],
    [['コンタクトを したまま 使[つか]えるか、箱[はこ]を 見[み]ます。緑内障[りょくないしょう]の 人[ひと]は 先[さき]に 聞[き]きます。', 'Check the box to see if you can use it with contact lenses in. Ask first if you have glaucoma.']],
    ['目[め]が とても 痛[いた]い 時[とき]や、急[きゅう]に 見[み]えにくく なった 時[とき]は、すぐ 眼科[がんか]へ 行[い]きます。', 'Severe eye pain or a sudden change in your sight: go to an eye doctor (眼科) right away.'], ['text']),
  x('heat', ['暑[あつ]くて 気分[きぶん]が 悪[わる]い', 'Too much heat'], ['暑[あつ]くて 気分[きぶん]が 悪[わる]いです。涼[すず]しい 所[ところ]は ありますか。', 'I feel sick from the heat. Is there somewhere cool?'],
    [['熱中症[ねっちゅうしょう]', 'Heat illness'], ['経口[けいこう] 補水液[ほすいえき]', 'Oral rehydration drink'], ['日焼[ひや]け止[ど]め', 'Sunscreen'], ['冷却[れいきゃく]シート', 'Cooling sheets']],
    [], [['薬[くすり]で 治[なお]す ものでは ありません。涼[すず]しい 所[ところ]へ 行[い]って、体[からだ]を 冷[ひ]やして、水分[すいぶん]を 取[と]ります。', 'This isn\'t something medicine fixes. Get somewhere cool, cool your body down and drink.']],
    ['自分[じぶん]で 水[みず]が 飲[の]めない 人[ひと]、返事[へんじ]が おかしい 人[ひと]が いたら、すぐ 119です。休[やす]んでも よく ならない 時[とき]は、病院[びょういん]へ 行[い]きます。', 'If someone can\'t drink by themselves or isn\'t answering normally, call 119 at once. If resting doesn\'t help, go to a hospital.'], ['heat', 'chart']),
  x('period', ['生理[せいり] 用品[ようひん]・生理痛[せいりつう]', 'Period products and period pain'], ['生理[せいり] 用品[ようひん]は どこに ありますか。', 'Where are the period products?'],
    [['ナプキン', 'Pads'], ['昼用[ひるよう]・普通[ふつう]の 日用[ひよう]', 'Daytime, regular flow'], ['夜用[よるよう]・多[おお]い 日用[ひよう]', 'Overnight or heavy flow. These are longer'], ['羽[はね]つき・羽[はね]なし', 'With wings, without wings'], ['おりものシート', 'Panty liners'], ['タンポン', 'Tampons'], ['生理痛[せいりつう]', 'Period pain, printed on painkillers']],
    [['イブプロフェン', 'Ibuprofen'], ['アセトアミノフェン', 'Acetaminophen, also called paracetamol']],
    [['必要[ひつよう]な 人[ひと]なら、だれでも 買[か]えます。ほかの 人[ひと]の ために 買[か]っても 大丈夫[だいじょうぶ]です。', 'They\'re an everyday purchase, for anyone who needs them or is shopping for someone else.'], ['レジで 中[なか]の 見[み]えない 袋[ふくろ]に 入[い]れて くれる 店[みせ]も あります。要[い]らない 時[とき]は「そのままで いいです」と 言[い]います。', 'Some shops put them in a bag you can\'t see through. If you don\'t need one, say そのままでいいです.'], asthma],
    ['タンポンを 使[つか]って いて、急[きゅう]に 高[たか]い 熱[ねつ]や 発疹[はっしん]が 出[で]たら、外[はず]して すぐ 医者[いしゃ]に 行[い]きます。痛[いた]みが だんだん ひどく なる 時[とき]も 相談[そうだん]します。', 'If you get a sudden high fever or a rash while using a tampon, take it out and see a doctor at once. See one, too, if the pain gets worse over time.'], ['pads', 'tampon', 'text']),
];
export const GUIDE_NOTE = { ja: j('これは 医学的[いがくてき]な アドバイスでは ありません。言葉[ことば]の ガイドです。本当[ほんとう]に ある 成分[せいぶん]の 名前[なまえ]が 出[で]ますが、どの 薬[くすり]を 飲[の]むか、どのくらい 飲[の]むかは 書[か]いて いません。買[か]う 前[まえ]に、薬剤師[やくざいし]か 医者[いしゃ]に 聞[き]いて ください。'), en: 'This is not medical advice. It\'s a guide to the words. The ingredient names are real, but nothing here tells you which medicine to take or how much. Ask a pharmacist or doctor before you buy or take anything.' };
// Practice: which sign to look for, then which ingredient name is which, then when it's no longer a job for the shop.
// The easy levels look for the everyday word and the hard ones for the formal name: FACE says which of a trouble's signs that is. NEAR gives the signs that are easy to mix up with it.
export const FACE = { NEW: { head: 1 }, N5: {}, N4: {}, N3: {}, N2: { throat: 1, loose: 2 }, N1: { cold: 1, head: 0, loose: 2 } };
export const NEAR = { head: [['sore', 3], ['period', 6]], cold: [['allergy', 0], ['throat', 0]], throat: [['motion', 0], ['loose', 1]], allergy: [['itch', 1], ['eyes', 0]], tummy: [['loose', 0], ['stuck', 0]], loose: [['tummy', 0], ['stuck', 0]], stuck: [['loose', 0], ['tummy', 0]], foot: [['itch', 0], ['cut', 3]], itch: [['foot', 0], ['cut', 2]], cut: [['itch', 0], ['foot', 0]], motion: [['throat', 0], ['loose', 1]], sore: [['cut', 0], ['head', 1]], eyes: [['itch', 1], ['allergy', 0]], formal: [['cold', 1], ['throat', 1], ['head', 0], ['loose', 2]] };
// Things people do ask about in the shop. They're the other answers to "when is it a job for a doctor or 119?", so each one is a real question for the staff or the pharmacist.
export const SHOP_ASKS = {
  flu: [[p('箱[はこ]の 漢字[かんじ]が 難[むずか]しくて、飲[の]み方[かた]が 読[よ]めない 時[とき]です。', 'When the kanji on the box are hard, and you can\'t read how to take it.'), p('店[みせ]の 人[ひと]に、一緒[いっしょ]に 読[よ]んで もらいましょう。', 'Ask the staff to read it with you.')], [p('熱[ねつ]の 薬[くすり]が 二[ふた]つ あって、何[なに]が 違[ちが]うか 知[し]りたい 時[とき]です。', 'When there are two fever medicines, and you want to know how they differ.'), p('それは 薬剤師[やくざいし]に 聞[き]けます。', 'That\'s a question for the pharmacist.')]],
  loose: [[p('整腸薬[せいちょうやく]と 下痢止[げりど]めは、何[なに]が 違[ちが]うか 知[し]りたい 時[とき]です。', 'When you want to know how gut medicine and diarrhea medicine differ.'), p('それは 薬剤師[やくざいし]に 聞[き]けます。', 'That\'s a question for the pharmacist.')], [p('経口[けいこう] 補水液[ほすいえき]が どの 棚[たな]に あるか、探[さが]しても 分[わ]からない 時[とき]です。', 'When you\'ve looked for the rehydration drinks and can\'t find the shelf.'), p('店[みせ]の 人[ひと]に 場所[ばしょ]を 聞[き]きましょう。', 'Ask the staff where they are.')]],
  heat: [[p('日焼[ひや]け止[ど]めと 冷却[れいきゃく]シートが、どの 棚[たな]に あるか 分[わ]からない 時[とき]です。', 'When you can\'t tell which shelf has the sunscreen and cooling sheets.'), p('店[みせ]の 人[ひと]に 場所[ばしょ]を 聞[き]きましょう。', 'Ask the staff where they are.')], [p('旅行[りょこう]の 前[まえ]に、暑[あつ]い 日[ひ]の 準備[じゅんび]に ついて 聞[き]きたい 時[とき]です。', 'When you want advice on getting ready for hot days, before a trip.'), p('今[いま] 具合[ぐあい]が 悪[わる]くないなら、店[みせ]で 相談[そうだん]できます。', 'If nobody feels sick right now, you can ask in the shop.')]],
  head: [[p('今[いま] 飲[の]んで いる 薬[くすり]と、一緒[いっしょ]に 飲[の]めるか 知[し]りたい 時[とき]です。', 'When you want to know if it goes with medicine you already take.'), p('買[か]う 前[まえ]に、薬剤師[やくざいし]に 聞[き]きましょう。', 'Ask the pharmacist before you buy.')], [p('箱[はこ]に 書[か]いて ある 成分[せいぶん]の 名前[なまえ]が、読[よ]めない 時[とき]です。', 'When you can\'t read the ingredient names on the box.'), p('店[みせ]の 人[ひと]に、一緒[いっしょ]に 読[よ]んで もらいましょう。', 'Ask the staff to read it with you.')]],
  foot: [[p('水虫[みずむし]の 薬[くすり]を、一日[いちにち]に 何回[なんかい] 塗[ぬ]るか 分[わ]からない 時[とき]です。', 'When you don\'t know how many times a day to put it on.'), p('箱[はこ]の 説明[せつめい]を 見[み]るか、薬剤師[やくざいし]に 聞[き]きましょう。', 'Check the package or ask the pharmacist.')], [p('クリームと スプレーは、何[なに]が 違[ちが]うか 知[し]りたい 時[とき]です。', 'When you want to know how a cream and a spray differ.'), p('それは 薬剤師[やくざいし]に 聞[き]けます。', 'That\'s a question for the pharmacist.')]],
  tummy: [[p('食前[しょくぜん]に 飲[の]むのか、食後[しょくご]に 飲[の]むのか 分[わ]からない 時[とき]です。', 'When you can\'t tell if it\'s taken before or after meals.'), p('箱[はこ]の 説明[せつめい]を 見[み]るか、薬剤師[やくざいし]に 聞[き]きましょう。', 'Check the package or ask the pharmacist.')], [p('粉[こな]の 薬[くすり]が 苦手[にがて]で、錠剤[じょうざい]が あるか 知[し]りたい 時[とき]です。', 'When you don\'t like powders and want to know if it comes as tablets.'), p('それは 店[みせ]の 人[ひと]に 聞[き]けます。', 'You can ask the staff that.')]],
  period: [[p('昼用[ひるよう]と 夜用[よるよう]の どちらが 長[なが]いか、袋[ふくろ]を 見[み]ても 分[わ]からない 時[とき]です。', 'When you can\'t tell from the package whether the daytime or overnight kind is longer.'), p('店[みせ]の 人[ひと]に 聞[き]いても 大丈夫[だいじょうぶ]です。', 'It\'s fine to ask the staff.')], [p('生理痛[せいりつう]の 薬[くすり]を、ほかの 薬[くすり]と 一緒[いっしょ]に 飲[の]めるか 知[し]りたい 時[とき]です。', 'When you want to know if period pain medicine goes with other medicine you take.'), p('買[か]う 前[まえ]に、薬剤師[やくざいし]に 聞[き]きましょう。', 'Ask the pharmacist before you buy.')]],
};
export const LOOKS = { NEW: { signs: ['head', 'tummy', 'foot', 'period'], names: ['head'], doctor: [] }, N5: { signs: ['cold', 'itch', 'cut', 'period'], names: ['head'], doctor: ['flu'] }, N4: { signs: ['motion', 'loose', 'sore', 'eyes'], names: ['allergy', 'foot'], doctor: ['flu'] }, N3: { signs: ['throat', 'allergy', 'foot'], names: ['cold', 'sore'], doctor: ['loose', 'heat'] }, N2: { signs: ['throat', 'stuck', 'loose'], names: ['tummy', 'itch'], doctor: ['head', 'foot'] }, N1: { signs: ['cold', 'head', 'loose'], names: ['motion', 'cut'], doctor: ['tummy', 'period'] } };
// Shown before anything else, whoever is looking. It never needs a connection, and never a PIN.
export const GUIDE_URGENT = { title: p('すぐ 119に 電話[でんわ]する 時[とき]', 'Call 119 right away'), list: [p('息[いき]が 苦[くる]しい', 'Trouble breathing'), p('急[きゅう]に 胸[むね]や 頭[あたま]が とても 痛[いた]い', 'Sudden, severe chest pain or headache'), p('意識[いしき]が おかしい、返事[へんじ]が ない', 'Confusion, or not responding'), p('急[きゅう]に 手足[てあし]が 動[うご]かない、うまく 話[はな]せない', 'Sudden weakness in an arm or leg, or trouble speaking')], src: '消防庁 救急車利用ガイド（英語版）', url: 'https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_english.pdf' };
// Who should talk to somebody before buying, as the handbook for medicine sellers lists them.
export const GUIDE_FIRST = { title: p('先[さき]に 薬剤師[やくざいし]か 医者[いしゃ]に 聞[き]く 人[ひと]', 'Ask a pharmacist or doctor first if it\'s for'), list: [p('子供[こども]、お年寄[としよ]り', 'A child or an older person'), p('妊娠中[にんしんちゅう]、または 妊娠[にんしん]して いるかもしれない 人[ひと]', 'Anyone who is or might be pregnant'), p('授乳中[じゅにゅうちゅう]の 人[ひと]', 'Anyone breastfeeding'), p('薬[くすり]や 食[た]べ物[もの]で アレルギーが 出[で]た ことが ある 人[ひと]', 'Anyone who has had an allergic reaction to medicine or food'), p('病気[びょうき]が ある 人[ひと]、医者[いしゃ]に かかって いる 人[ひと]', 'Anyone with an illness or seeing a doctor'), p('ほかの 薬[くすり]を 飲[の]んで いる 人[ひと]', 'Anyone taking other medicine')] };
// On every entry.
export const GUIDE_SHORT = p('医学的[いがくてき]な アドバイスでは ありません。使[つか]い方[かた]は、箱[はこ]の 説明[せつめい]と 薬剤師[やくざいし]の 話[はなし]に 従[したが]います。', 'Not medical advice. Follow the package and what the pharmacist tells you.');
