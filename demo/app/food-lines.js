// Every sentence "My food card" can show. Each one is whole and was written and checked by hand as it stands: nothing is ever put together from parts.
// It imports nothing and saves nothing, so every possible card can be tested.
//   no    foods this line rules out     yes   foods this line says are fine. It's left out whenever another line rules one of them out.
//   gone  this line says nothing new, or would be wrong, next to any of these
//   covers  single allergies this line may stand in for. Only ones its own sentence names: a cook may not think of pistachios when a card says "nuts".
//   note  something to know before ticking it
const A = (id, ja, en, line, lineEn, no = [id], more = {}) => ({ id: 'a-' + id, group: 'allergy', name: [ja, en], line: [line, lineEn], no, ...more });
const N = (group, id, ja, en, line, lineEn, more = {}) => ({ id, group, name: [ja, en], line: [line, lineEn], ...more });

export const GROUPS = [
  ['allergy', 'アレルギー', 'Allergies'], ['serious', 'アレルギーの とき 、 伝[つた]える こと', 'If you have an allergy'], ['faith', '宗教[しゅうきょう]と 食事[しょくじ]', 'Faith'], ['plants', '肉[にく] 、 魚[さかな] 、 卵[たまご] 、 乳製品[にゅうせいひん]など', 'Meat, fish, eggs, milk and more'],
  ['drink', 'お酒[さけ]', 'Alcohol'], ['health', '体[からだ]の こと', 'Health'], ['taste', '苦手[にがて]な もの', 'Things you just don\'t like'], ['fine', '食[た]べられる もの', 'What you can eat'], ['ask', 'お願[ねが]い', 'Requests'],
];
export const WHO = {
  me: ['私[わたし]', 'Me', '食事[しょくじ]の ことで 、 お願[ねが]いが あります 。', 'I have a request about food.'],
  child: ['子[こ]ども', 'My child', 'この 子[こ]の 食事[しょくじ]の ことで 、 お願[ねが]いが あります 。', 'I have a request about this child\'s food.'],
  friend: ['友[とも]だち', 'A friend', '友[とも]だちの 食事[しょくじ]の ことで 、 お願[ねが]いが あります 。', 'I have a request about my friend\'s food.'],
};
export const LINES = [
  // The nine that have to be on a label in Japan, then the twenty that are only recommended, in the official order, then others people often have.
  A('shrimp', 'えび', 'Shrimp, prawns', 'えびの アレルギーが あります 。', 'I\'m allergic to shrimp and prawns.'), A('cashew', 'カシューナッツ', 'Cashew nut', 'カシューナッツの アレルギーが あります 。', 'I\'m allergic to cashew nuts.'), A('crab', 'かに', 'Crab', 'かにの アレルギーが あります 。', 'I\'m allergic to crab.'),
  A('walnut', 'くるみ', 'Walnut', 'くるみの アレルギーが あります 。', 'I\'m allergic to walnuts.'), A('wheat', '小麦[こむぎ]', 'Wheat', '小麦[こむぎ]の アレルギーが あります 。', 'I\'m allergic to wheat.'), A('soba', 'そば', 'Buckwheat (soba)', 'そばの アレルギーが あります 。 そば粉[こ]も 食[た]べられません 。', 'I\'m allergic to buckwheat (soba). I can\'t have buckwheat flour either.'),
  A('egg', '卵[たまご]', 'Egg', '卵[たまご]の アレルギーが あります 。', 'I\'m allergic to egg.'), A('milk', '牛乳[ぎゅうにゅう] ・ 乳製品[にゅうせいひん]', 'Milk and dairy', '牛乳[ぎゅうにゅう]と 乳製品[にゅうせいひん]の アレルギーが あります 。', 'I\'m allergic to milk and dairy products.'), A('peanut', '落花生[らっかせい]（ピーナッツ）', 'Peanut (groundnut)', 'ピーナッツ（落花生[らっかせい]）の アレルギーが あります 。', 'I\'m allergic to peanuts (groundnuts).'),
  A('almond', 'アーモンド', 'Almond', 'アーモンドの アレルギーが あります 。', 'I\'m allergic to almonds.'), A('abalone', 'あわび', 'Abalone (paua)', 'あわびの アレルギーが あります 。', 'I\'m allergic to abalone (paua).'), A('squid', 'いか', 'Squid, calamari', 'いかの アレルギーが あります 。', 'I\'m allergic to squid (calamari).'), A('roe', 'いくら', 'Salmon roe (ikura)', 'いくらの アレルギーが あります 。', 'I\'m allergic to salmon roe.'),
  A('orange', 'オレンジ', 'Orange', 'オレンジの アレルギーが あります 。', 'I\'m allergic to oranges.'), A('kiwi', 'キウイフルーツ', 'Kiwi fruit', 'キウイフルーツの アレルギーが あります 。', 'I\'m allergic to kiwi fruit.'), A('beef', '牛肉[ぎゅうにく]', 'Beef', '牛肉[ぎゅうにく]の アレルギーが あります 。', 'I\'m allergic to beef.'), A('sesame', 'ごま', 'Sesame', 'ごまの アレルギーが あります 。 ごま油[あぶら]も 食[た]べられません 。', 'I\'m allergic to sesame. I can\'t have sesame oil either.'),
  A('salmon', 'さけ', 'Salmon', '魚[さかな]の 鮭[さけ]（サーモン）の アレルギーが あります 。', 'I\'m allergic to salmon, the fish.'), A('mackerel', 'さば', 'Mackerel', 'さばの アレルギーが あります 。', 'I\'m allergic to mackerel.'), A('soy', '大豆[だいず]', 'Soybean (soy, soya)', '大豆[だいず]の アレルギーが あります 。', 'I\'m allergic to soybeans (soya).'), A('chicken', '鶏肉[とりにく]', 'Chicken', '鶏肉[とりにく]の アレルギーが あります 。', 'I\'m allergic to chicken.'),
  A('banana', 'バナナ', 'Banana', 'バナナの アレルギーが あります 。', 'I\'m allergic to bananas.'), A('pistachio', 'ピスタチオ', 'Pistachio', 'ピスタチオの アレルギーが あります 。', 'I\'m allergic to pistachios.'), A('pork', '豚肉[ぶたにく]', 'Pork', '豚肉[ぶたにく]の アレルギーが あります 。', 'I\'m allergic to pork.'), A('macadamia', 'マカダミアナッツ', 'Macadamia nut', 'マカダミアナッツの アレルギーが あります 。', 'I\'m allergic to macadamia nuts.'),
  A('peach', 'もも', 'Peach', '桃[もも]の アレルギーが あります 。', 'I\'m allergic to peaches.'), A('yam', 'やまいも', 'Japanese yam (yamaimo, nagaimo)', '山芋[やまいも]の アレルギーが あります 。 長芋[ながいも]も 食[た]べられません 。', 'I\'m allergic to Japanese yam. I can\'t have nagaimo either.'), A('apple', 'りんご', 'Apple', 'りんごの アレルギーが あります 。', 'I\'m allergic to apples.'), A('gelatin', 'ゼラチン', 'Gelatin', 'ゼラチンの アレルギーが あります 。', 'I\'m allergic to gelatin.'),
  A('nuts', 'ナッツ 全部[ぜんぶ]', 'All tree nuts', 'ナッツ類[るい]の アレルギーが あります 。 くるみ 、 カシューナッツ 、 アーモンド 、 ピスタチオ 、 マカダミアナッツなど 、 木[き]の 実[み]は 全部[ぜんぶ] 食[た]べられません 。', 'I\'m allergic to tree nuts. I can\'t have any of them: walnuts, cashews, almonds, pistachios, macadamias and so on.', ['nuts', 'walnut', 'cashew', 'almond', 'pistachio', 'macadamia'], { covers: ['walnut', 'cashew', 'almond', 'pistachio', 'macadamia'] }),
  A('fish', '魚[さかな] 全部[ぜんぶ]', 'All fish', '魚[さかな]の アレルギーが あります 。 魚[さかな]の だしも 食[た]べられません 。', 'I\'m allergic to fish. I can\'t have fish stock either.', ['fish', 'salmon', 'mackerel', 'fishstock']),
  A('shellfish', '貝[かい]（あさり 、 かき 、 ほたてなど）', 'Shellfish: clams, oysters, scallops and so on', '貝[かい]（あさり 、 かき 、 ほたてなど）の アレルギーが あります 。', 'I\'m allergic to shellfish such as clams, oysters and scallops.', ['shellfish', 'abalone'],
    { note: ['This doesn\'t include shrimp, prawns, crab, squid or octopus. They have boxes of their own, so tick those too if you need them.', 'えび 、 かに 、 いか 、 たこは 入[はい]って いません 。 別[べつ]の 項目[こうもく]なので 、 必要[ひつよう]なら そちらも 選[えら]んで ください 。'] }), A('octopus', 'たこ', 'Octopus', 'たこの アレルギーが あります 。', 'I\'m allergic to octopus.'),
  A('mustard', 'からし（マスタード）', 'Mustard', 'からし（マスタード）の アレルギーが あります 。', 'I\'m allergic to mustard.'), A('celery', 'セロリ', 'Celery', 'セロリの アレルギーが あります 。', 'I\'m allergic to celery.'), A('tomato', 'トマト', 'Tomato', 'トマトの アレルギーが あります 。', 'I\'m allergic to tomatoes.'), A('mango', 'マンゴー', 'Mango', 'マンゴーの アレルギーが あります 。', 'I\'m allergic to mangoes.'),

  N('serious', 's-life', '命[いのち]に かかわる', 'It can be life-threatening', '少[すこ]しでも 食[た]べると 、 命[いのち]に かかわる ことが あります 。', 'Even a little can be life-threatening.', { needs: 'a-' }),
  N('serious', 's-pen', 'エピペンが ある', 'I carry an adrenaline injector', 'エピペン（アドレナリン自己注射薬[じこちゅうしゃやく]）を 持[も]って います 。', 'I have an EpiPen (adrenaline auto-injector) with me.', { needs: 'a-' }),
  N('serious', 's-119', '119番[ばん]を 頼[たの]む', 'Call 119 if I get ill', '食[た]べた あと 、 具合[ぐあい]が 悪[わる]く なったら 、 すぐに 119番[ばん]に 電話[でんわ]して ください 。', 'If I become unwell after eating, please call 119 right away.', { needs: 'a-' }),

  N('faith', 'f-reason', '宗教[しゅうきょう]の 決[き]まり', 'It\'s for my faith', '宗教[しゅうきょう]の 決[き]まりで 、 食[た]べない ものが あります 。', 'There are foods I don\'t eat because of my faith.'),
  N('faith', 'f-halalmeat', '肉[にく]は ハラールだけ', 'Only halal meat', '肉[にく]は 、 ハラールの 肉[にく]だけ 食[た]べます 。', 'The only meat I eat is halal meat.', { no: ['anymeat'], gone: ['p-meat'] }),
  N('faith', 'f-kosher', 'コーシャだけ', 'Only kosher food', 'コーシャの 食[た]べ物[もの]だけ 食[た]べます 。 ユダヤ教[きょう]の 食事[しょくじ]の 決[き]まりに 合[あ]った 食[た]べ物[もの]です 。', 'I only eat kosher food. That\'s food that follows Jewish dietary law.', { no: ['anymeat'] }),
  N('faith', 'f-koshermark', 'コーシャの 認証[にんしょう]', 'Certified kosher', 'コーシャの 認証[にんしょう]マークが ある ものを 探[さが]して います 。', 'I\'m looking for food with a kosher certification mark.'),
  N('faith', 'f-sealed', '袋[ふくろ]を 開[あ]けない', 'Leave packets sealed', '袋[ふくろ]や ふたは 、 開[あ]けないで ください 。 自分[じぶん]で 開[あ]けます 。', 'Please don\'t open the packets or lids. I\'ll open them myself.'),
  N('faith', 'f-apart', '肉[にく]と 乳製品[にゅうせいひん]を 別[べつ]に', 'Meat and dairy apart', '肉[にく]と 乳製品[にゅうせいひん]は 、 いっしょに 食[た]べません 。', 'I don\'t eat meat and dairy together.', { gone: ['p-meat', 'p-milk', 'a-milk'] }),
  N('faith', 'f-fast', '断食[だんじき]', 'Fasting', '今日[きょう]は 断食[だんじき]を して います 。 日[ひ]が 沈[しず]むまで 、 食[た]べたり 飲[の]んだり しません 。', 'I\'m fasting today. I don\'t eat or drink until sunset.'),

  N('plants', 'p-meat', '肉[にく]', 'Meat', '肉[にく]は 食[た]べません 。 牛肉[ぎゅうにく]も 、 豚肉[ぶたにく]も 、 鶏肉[とりにく]も 食[た]べません 。', 'I don\'t eat meat: no beef, pork or chicken.', { no: ['anymeat', 'pork', 'beef', 'chicken'] }),
  N('plants', 'p-stockmeat', '肉[にく]の スープや 脂[あぶら]', 'Meat broth and fat', '肉[にく]の スープや エキス 、 ラードを 使[つか]った 料理[りょうり]も 食[た]べません 。', 'I don\'t eat food made with meat broth, meat extract or lard either.', { no: ['lard'] }),
  N('plants', 'p-pork', '豚肉[ぶたにく]', 'Pork', '豚肉[ぶたにく]は 食[た]べません 。 ハムや ベーコン 、 ラードも 食[た]べません 。', 'I don\'t eat pork. That includes ham, bacon and lard.', { no: ['pork', 'lard'] }),
  N('plants', 'p-beef', '牛肉[ぎゅうにく]', 'Beef', '牛肉[ぎゅうにく]は 食[た]べません 。 牛肉[ぎゅうにく]の スープや 牛[うし]の 脂[あぶら]も 食[た]べません 。', 'I don\'t eat beef. That includes beef broth and beef fat.', { no: ['beef'] }),
  N('plants', 'p-fish', '魚[さかな]', 'Fish', '魚[さかな]は 食[た]べません 。', 'I don\'t eat fish.', { no: ['fish', 'salmon', 'mackerel'], gone: ['a-fish'] }),
  N('plants', 'p-dashi', '魚[さかな]の だし', 'Fish stock', 'かつおだしや 煮干[にぼ]しの だしなど 、 魚[さかな]の だしを 使[つか]った 料理[りょうり]も 食[た]べません 。', 'I don\'t eat food made with fish stock either, such as bonito or dried sardine dashi.', { no: ['fishstock'], gone: ['a-fish'] }),
  N('plants', 'p-shell', 'えび 、 かに 、 貝[かい] 、 いか 、 たこ', 'Shrimp, prawns, crab, shellfish, squid, octopus', 'えび 、 かに 、 貝[かい] 、 いか 、 たこは 食[た]べません 。', 'I don\'t eat shrimp, prawns, crab, shellfish, squid or octopus.', { no: ['shrimp', 'crab', 'shellfish', 'squid', 'octopus', 'abalone'] }),
  N('plants', 'p-egg', '卵[たまご]', 'Eggs', '卵[たまご]は 食[た]べません 。', 'I don\'t eat eggs.', { no: ['egg'], gone: ['a-egg'] }), N('plants', 'p-milk', '乳製品[にゅうせいひん]', 'Dairy', '牛乳[ぎゅうにゅう] 、 バター 、 チーズなどの 乳製品[にゅうせいひん]は 食[た]べません 。', 'I don\'t have dairy, such as milk, butter or cheese.', { no: ['milk'], gone: ['a-milk'] }),
  N('plants', 'p-honey', 'はちみつ', 'Honey', 'はちみつは 食[た]べません 。', 'I don\'t eat honey.', { no: ['honey'] }), N('plants', 'p-gelatin', 'ゼラチン', 'Gelatin', 'ゼラチンは 食[た]べません 。', 'I don\'t eat gelatin.', { no: ['gelatin'], gone: ['a-gelatin'] }),
  N('plants', 'p-onion', 'ねぎや にんにく', 'Onion and garlic', 'ねぎ 、 玉[たま]ねぎ 、 にら 、 にんにくは 食[た]べません 。', 'I don\'t eat green onions, onions, garlic chives or garlic.', { no: ['onion'] }), N('plants', 'p-root', '根菜[こんさい]', 'Root vegetables', 'じゃがいもや にんじんなど 、 土[つち]の 中[なか]で 育[そだ]つ 野菜[やさい]は 食[た]べません 。', 'I don\'t eat vegetables that grow underground, such as potatoes and carrots.', { no: ['root'] }),

  N('drink', 'd-drink', '飲[の]まない', 'I don\'t drink', 'お酒[さけ]は 飲[の]みません 。', 'I don\'t drink alcohol.', { no: ['alcohol'] }), N('drink', 'd-cook', '料理[りょうり]の お酒[さけ]も だめ', 'None in cooking', '料理酒[りょうりしゅ]や みりんなど 、 お酒[さけ]を 使[つか]った 料理[りょうり]も 食[た]べません 。', 'I don\'t eat food cooked with alcohol either, including cooking sake and mirin.', { no: ['alcohol'] }),

  N('health', 'h-gluten', 'グルテン', 'Gluten', 'グルテンが 食[た]べられません 。 小麦[こむぎ] 、 大麦[おおむぎ] 、 ライ麦[むぎ]が 入[はい]った ものは 食[た]べられません 。', 'I can\'t eat gluten. I can\'t have anything with wheat, barley or rye in it.', { no: ['wheat', 'barley', 'rye'] }),
  N('health', 'h-soysauce', 'しょうゆや 麦茶[むぎちゃ]も だめ', 'Soy sauce and barley tea too', '小麦[こむぎ]の 入[はい]った しょうゆや 、 麦茶[むぎちゃ]も だめです 。', 'Soy sauce made with wheat and barley tea are out too.', { with: 'h-gluten' }),
  N('health', 'h-celiac', 'セリアック病[びょう]', 'Celiac disease', 'セリアック病[びょう]と いう 病気[びょうき]です 。 少[すこ]しの グルテンでも 、 体[からだ]に 害[がい]が あります 。', 'I have celiac disease. Even a little gluten harms my body.', { with: 'h-gluten' }),
  N('health', 'h-lactose', '乳糖不耐症[にゅうとうふたいしょう]', 'Lactose intolerance', '乳糖不耐症[にゅうとうふたいしょう]です 。 牛乳[ぎゅうにゅう]を 飲[の]むと 、 おなかの 調子[ちょうし]が 悪[わる]く なります 。', 'I\'m lactose intolerant. Milk upsets my stomach.', { no: ['milk'], gone: ['a-milk', 'p-milk'] }),
  N('health', 'h-sugar', '糖尿病[とうにょうびょう]', 'Diabetes', '糖尿病[とうにょうびょう]です 。 砂糖[さとう]が たくさん 入[はい]って いる 料理[りょうり]は 、 教[おし]えて ください 。', 'I have diabetes. Please tell me which dishes have a lot of sugar in them.'),
  N('health', 'h-salt', '塩分[えんぶん]', 'Salt', '塩分[えんぶん]を 控[ひか]えて います 。 しょうゆや ソースは 、 別[べつ]の お皿[さら]に 入[い]れて ください 。', 'I\'m cutting down on salt. Please put soy sauce and other sauces in a separate dish.'),
  N('health', 'h-baby', '妊娠中[にんしんちゅう]', 'Pregnancy', '妊娠中[にんしんちゅう]です 。 生[なま]の 肉[にく]や 魚[さかな] 、 お酒[さけ]は とりません 。', 'I\'m pregnant. I don\'t have raw meat, raw fish or alcohol.', { no: ['alcohol', 'raw'] }),
  N('health', 'h-soft', '柔[やわ]らかい もの', 'Soft food', 'かんだり 、 飲[の]み込[こ]んだり する ことが 難[むずか]しいです 。 柔[やわ]らかい 料理[りょうり]が あったら 、 教[おし]えて ください 。', 'I have trouble chewing and swallowing. Please tell me if you have anything soft.'),
  N('health', 'h-grapefruit', '薬[くすり]と グレープフルーツ', 'Medicine and grapefruit', '薬[くすり]を 飲[の]んで いるので 、 グレープフルーツは 食[た]べられません 。 ジュースも だめです 。', 'Because of my medicine, I can\'t have grapefruit or grapefruit juice.', { no: ['grapefruit'] }),
  N('health', 'h-natto', '薬[くすり]と 納豆[なっとう]', 'Medicine and natto', '薬[くすり]を 飲[の]んで いるので 、 納豆[なっとう]は 食[た]べられません 。', 'Because of my medicine, I can\'t have natto.', { no: ['natto'] }),

  N('taste', 't-raw', '生[なま]の 魚[さかな]', 'Raw fish', '生[なま]の 魚[さかな]は 苦手[にがて]です 。 アレルギーでは ありません 。', 'I\'m not keen on raw fish. It isn\'t an allergy.', { no: ['raw'], gone: ['a-fish', 'p-fish', 'a-salmon', 'a-mackerel', 'h-baby'] }), N('taste', 't-hot', '辛[から]い もの', 'Spicy food', '辛[から]い ものは 苦手[にがて]です 。', 'I\'m not good with spicy food.'),
  N('taste', 't-wasabi', 'わさび', 'Wasabi', 'わさびを 入[い]れないで ください 。', 'No wasabi, please.'), N('taste', 't-herb', 'パクチー', 'Cilantro (coriander)', 'パクチーは 苦手[にがて]です 。 アレルギーでは ありません 。', 'I don\'t like cilantro. It isn\'t an allergy.'),

  N('fine', 'y-fish', '魚[さかな]', 'Fish', '魚[さかな]は 食[た]べられます 。', 'I can eat fish.', { yes: ['fish', 'salmon', 'mackerel', 'fishstock'] }), N('fine', 'y-egg', '卵[たまご]', 'Eggs', '卵[たまご]は 食[た]べられます 。', 'I can eat eggs.', { yes: ['egg'] }), N('fine', 'y-milk', '乳製品[にゅうせいひん]', 'Dairy', '牛乳[ぎゅうにゅう]や 乳製品[にゅうせいひん]は 食[た]べられます 。', 'I can have milk and dairy.', { yes: ['milk'] }),
  N('fine', 'y-kombu', '昆布[こんぶ]だし', 'Kelp stock', '昆布[こんぶ]だけの だしなら 、 食[た]べられます 。', 'I can have stock made only from kelp.', { yes: ['kelp'] }),

  N('ask', 'q-check', '調味料[ちょうみりょう]も 確認[かくにん]', 'Check the seasonings', 'だし 、 ソース 、 調味料[ちょうみりょう] 、 揚[あ]げ油[あぶら]も 、 確認[かくにん]して ください 。', 'Please check the stock, sauces, seasonings and frying oil too.'),
  N('ask', 'q-trace', '同[おな]じ 油[あぶら]や 道具[どうぐ]も だめ', 'Shared oil and utensils matter', '同[おな]じ 油[あぶら]や 調理器具[ちょうりきぐ]を 使[つか]った 料理[りょうり]も 食[た]べられません 。', 'I can\'t eat food made with the same oil or utensils either.'),
  N('ask', 'q-dish', '料理[りょうり]を 聞[き]く', 'Ask what there is', '私[わたし]に 出[だ]せる 料理[りょうり]は ありますか 。', 'Is there anything you could serve me?', { who: 'me' }), N('ask', 'q-unsure', '分[わ]からない とき', 'If you\'re not sure', '分[わ]からない ときは 、 「分[わ]からない」と 教[おし]えて ください 。', 'If you\'re not sure, please just tell me so.'),
  N('ask', 'q-chef', '料理[りょうり]する 人[ひと]に 見[み]せる', 'Show the kitchen', 'この カードを 、 料理[りょうり]を 作[つく]る 人[ひと]に 見[み]せて ください 。', 'Please show this card to whoever does the cooking.'),
];
const BY = new Map(LINES.map(l => [l.id, l]));
// Starting points. People follow these in different ways, so each only ticks boxes, and every box can be changed.
export const STARTS = [
  ['halal', 'ハラール', 'Halal', ['f-reason', 'f-halalmeat', 'p-pork', 'p-gelatin', 'd-drink', 'd-cook', 'q-check', 'q-unsure']], ['kosher', 'コーシャ', 'Kosher', ['f-kosher', 'f-koshermark', 'f-sealed', 'f-apart', 'p-pork', 'p-shell', 'q-unsure']],
  ['vegan', 'ヴィーガン', 'Vegan', ['p-meat', 'p-stockmeat', 'p-fish', 'p-shell', 'p-dashi', 'p-egg', 'p-milk', 'p-honey', 'p-gelatin', 'y-kombu', 'q-unsure']], ['vegetarian', 'ベジタリアン', 'Vegetarian', ['p-meat', 'p-stockmeat', 'p-fish', 'p-shell', 'p-dashi', 'p-gelatin', 'y-egg', 'y-milk', 'y-kombu', 'q-unsure']],
  ['pescatarian', 'ペスカタリアン', 'Pescatarian', ['p-meat', 'p-stockmeat', 'y-fish', 'q-unsure']], ['gluten', 'グルテンフリー', 'Gluten free', ['h-gluten', 'h-soysauce', 'q-check', 'q-unsure']],
];
/** Offered beside an allergy, never ticked for anyone. */
export const BESIDE = ['s-life', 's-pen', 's-119', 'q-trace', 'q-unsure'];
/** The English under a line, turned round when the card is for somebody else. Japanese leaves the person out, so those sentences never change. */
export const englishFor = (text, who = 'me') => (who === 'me' ? text : text.replace(/\bwith me\b/g, 'with them').replace(/\bI'm\b/g, 'they\'re').replace(/\bI'll\b/g, 'they\'ll').replace(/\bI\b/g, 'they').replace(/\bmyself\b/g, 'themselves').replace(/\bmy\b/g, 'their').replace(/\bMy\b/g, 'Their').replace(/(^|[.!?] )they/g, (_, a) => a + 'They'));
const clean = picks => [...new Set(Array.isArray(picks) ? picks : [])].filter(id => BY.has(id));
/** The sentences for these choices, always in the same order. */
export function cardLines(picks, who = 'me') {
  const on = clean(picks), has = new Set(on), anAllergy = on.some(id => id.startsWith('a-'));
  let list = LINES.filter(l => has.has(l.id)).filter(l => !(l.needs && !anAllergy) && !(l.with && !has.has(l.with)) && !(l.who && l.who !== who) && !(l.gone || []).some(x => has.has(x)));
  // One nut said on its own adds nothing to "all tree nuts", which names it. Anything a wider line doesn't name keeps its own.
  const covered = new Set(list.flatMap(l => (l.covers || []).map(x => 'a-' + x))); list = list.filter(l => !covered.has(l.id));
  const no = new Set(list.flatMap(l => l.no || [])); return list.filter(l => !(l.yes || []).some(x => no.has(x)));
}
/** A card as it's kept: only ids from the list above, whatever was in storage. */
export const tidyCard = c => ({ v: 1, who: Object.hasOwn(WHO, c?.who) ? c.who : 'me', picks: clean(c?.picks), en: c?.en !== false });
