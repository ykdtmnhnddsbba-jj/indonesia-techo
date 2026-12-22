/* 月下図書室：会話用の辞書・その2（data/chat-dict.js に足す）
   会話モードが「知ってる言葉」として扱い、意味の表示・つづりの直し・Bulan の返事に使う。標準インドネシア語だけ。迷う語は入れない。 */
window.CHAT_DICT = window.CHAT_DICT || [];
window.CHAT_DICT.push(
  /* 食べ物 */
  ["nasi goreng", "ナシゴレン（焼きめし）"], ["nasi putih", "白いごはん"], ["mi goreng", "ミーゴレン（焼きそば）"], ["ayam goreng", "フライドチキン"], ["pisang goreng", "揚げバナナ"], ["kentang goreng", "フライドポテト"], ["roti bakar", "トースト"],
  ["bakso", "バクソ（肉だんごスープ）"], ["sate", "サテ（くし焼き）"], ["rendang", "ルンダン（牛肉の煮こみ）"], ["tempe", "テンペ（大豆の発酵食品）"], ["tahu", "とうふ"], ["gado-gado", "ガドガド（温野菜サラダ）"], ["sambal", "サンバル（辛いソース）"], ["kerupuk", "えびせんべい"], ["martabak", "マルタバ（おやき）"], ["bubur", "おかゆ"],
  ["sushi", "すし"], ["ramen", "ラーメン"], ["kari", "カレー"], ["udon", "うどん"], ["onigiri", "おにぎり"], ["mochi", "もち"], ["dango", "だんご"], ["sosis", "ソーセージ"], ["keju", "チーズ"], ["pizza", "ピザ"], ["hamburger", "ハンバーガー"], ["nugget", "ナゲット"], ["salad", "サラダ"],
  ["jagung", "とうもろこし"], ["wortel", "にんじん"], ["bayam", "ほうれんそう"], ["kacang", "豆・ピーナッツ"], ["udang", "えび"], ["cumi", "いか"], ["cokelat", "チョコレート・茶色"], ["puding", "プリン"], ["donat", "ドーナツ"], ["biskuit", "ビスケット"], ["madu", "はちみつ"], ["kue keju", "チーズケーキ"],
  ["stroberi", "いちご"], ["anggur", "ぶどう"], ["nanas", "パイナップル"], ["melon", "メロン"], ["pepaya", "パパイヤ"], ["durian", "ドリアン"], ["rambutan", "ランブータン"], ["kelapa", "ココナッツ"], ["pir", "なし（洋なし）"], ["persik", "もも"], ["ceri", "さくらんぼ"], ["lemon", "レモン"],
  ["teh manis", "あまいお茶"], ["teh hijau", "緑茶"], ["jus", "ジュース"], ["air putih", "水"], ["susu cokelat", "ココア・チョコミルク"], ["soda", "炭酸飲料"], ["es teh", "アイスティー"], ["kopi susu", "カフェオレ"], ["teh tawar", "あまくないお茶"],
  ["lauk", "おかず"], ["kuah", "スープ・汁"], ["bumbu", "味つけ・スパイス"], ["mata sapi", "目玉焼き（telur mata sapi）"], ["rebus", "ゆでた"], ["bakar", "焼いた"], ["panggang", "焼いた（オーブン）"], ["gosong", "こげた"], ["renyah", "サクサクした"], ["lembut", "やわらかい"], ["pahit", "にがい"], ["tawar", "味のない・あまくない"], ["meleleh", "とける"],
  ["tulang", "骨"], ["tulangnya", "その骨"], ["biji", "種"], ["bijinya", "その種"], ["rasa", "味"], ["rasanya", "その味"], ["bau", "におい"], ["baunya", "そのにおい"], ["dimakan", "食べられる"], ["dimasak", "料理される"], ["kopinya", "そのコーヒー"], ["kacangnya", "その豆"],
  /* 動物 */
  ["panda", "パンダ"], ["beruang", "クマ"], ["singa", "ライオン"], ["jerapah", "キリン"], ["kuda", "ウマ"], ["sapi", "ウシ"], ["babi", "ブタ"], ["bebek", "アヒル"], ["tikus", "ネズミ"], ["hamster", "ハムスター"], ["ular", "ヘビ"], ["kura-kura", "カメ"], ["lumba-lumba", "イルカ"], ["paus", "クジラ"], ["penguin", "ペンギン"],
  ["rubah", "キツネ"], ["serigala", "オオカミ"], ["katak", "カエル"], ["kupu-kupu", "チョウ"], ["semut", "アリ"], ["lebah", "ハチ"], ["burung hantu", "フクロウ"], ["komodo", "コモドドラゴン"], ["orangutan", "オランウータン"], ["kambing", "ヤギ"], ["domba", "ヒツジ"], ["ikan mas", "金魚"], ["hewan peliharaan", "ペット"], ["kucingnya", "その猫"],
  /* 色 */
  ["emas", "金色・金"], ["perak", "銀色・銀"], ["biru muda", "水色"], ["biru tua", "紺色"], ["krem", "クリーム色"], ["warnanya", "その色"],
  /* すること */
  ["berolahraga", "運動する"], ["bermain game", "ゲームをする"], ["main game", "ゲームをする"], ["menonton film", "映画を見る"], ["menonton anime", "アニメを見る"], ["menonton tv", "テレビを見る"], ["bermain piano", "ピアノをひく"], ["bermain gitar", "ギターをひく"], ["main piano", "ピアノをひく"], ["main gitar", "ギターをひく"],
  ["bermain sepak bola", "サッカーをする"], ["bersepeda", "自転車に乗る"], ["naik sepeda", "自転車に乗る"], ["memotret", "写真をとる"], ["berkemah", "キャンプする"], ["mendaki gunung", "山に登る"], ["menjahit", "ぬいものをする"], ["membuat kue", "おかしを作る"], ["berkebun", "庭いじりをする"], ["bermain kartu", "トランプをする"], ["bermain catur", "チェスをする"],
  ["mengerjakan pr", "宿題をする"], ["merapikan", "片づける"], ["menendang", "ける"], ["mencuri", "ぬすむ"], ["menemani", "そばにいる"], ["membuat", "作る"], ["lihat", "見る"], ["pilih", "選ぶ"], ["ajak", "さそう"], ["bilang", "言う"], ["doakan", "いのる"], ["tarik napas", "息をすう（深呼吸）"], ["tarik", "引く"], ["napas", "息"], ["bergadang", "夜ふかしする"], ["kalah", "負ける"], ["hilang", "なくなる"], ["mekar", "咲く"], ["terbit", "（日が）のぼる"],
  ["ceritakan", "話して"], ["ceritanya", "そのお話"], ["kerja", "仕事・はたらく"], ["eksperimen", "実験"], ["karaoke", "カラオケ"], ["tarian", "おどり"],
  /* 見るもの・聞くもの */
  ["komik", "マンガ"], ["manga", "マンガ"], ["novel", "小説"], ["drama", "ドラマ"], ["youtube", "YouTube"], ["video game", "テレビゲーム"], ["kartun", "アニメ・まんが映画"], ["majalah", "雑誌"], ["buku cerita", "物語の本"], ["buku harian", "日記"], ["buku-buku", "本たち"], ["bukunya", "その本"], ["piano", "ピアノ"], ["gitar", "ギター"], ["suara", "声・音"], ["suaranya", "その声・音"],
  /* スポーツ */
  ["basket", "バスケットボール"], ["voli", "バレーボール"], ["renang", "水泳"], ["tenis", "テニス"], ["tenis meja", "卓球"], ["bisbol", "野球"], ["lari", "かけっこ・ランニング"], ["senam", "体操"], ["judo", "柔道"], ["karate", "空手"], ["ski", "スキー"], ["nasional", "国の"],
  /* 自然・季節 */
  ["bintang", "星"], ["berangin", "風が強い"], ["pelangi", "にじ"], ["sakura", "桜"], ["senja", "夕ぐれ"], ["purnama", "満月"], ["bulan purnama", "満月"], ["matahari terbenam", "夕日"], ["berapi", "火の（gunung berapi = 火山）"], ["gunung berapi", "火山"],
  ["musim dingin", "冬"], ["musim panas", "夏"], ["musim semi", "春"], ["musim gugur", "秋"], ["musim hujan", "雨季"], ["musim kemarau", "乾季"], ["gugur", "落ちる（musim gugur = 秋）"], ["tahun baru", "新年"], ["natal", "クリスマス"], ["dirgahayu", "（記念日を祝って）ばんざい"],
  /* 場所 */
  ["taman hiburan", "遊園地"], ["akuarium", "水族館"], ["kamar saya", "わたしの部屋"], ["rumah nenek", "おばあちゃんの家"], ["jakarta", "ジャカルタ"], ["kyoto", "京都"], ["nagoya", "名古屋"], ["hokkaido", "北海道"], ["okinawa", "沖縄"], ["sumatra", "スマトラ"], ["lantai", "階・床"], ["rak", "棚"], ["rak buku", "本棚"], ["sofa", "ソファ"], ["tempat", "場所"], ["luar negeri", "外国"], ["negeri", "国"],
  /* 教科・学校 */
  ["matematika", "数学"], ["ipa", "理科"], ["ips", "社会"], ["sejarah", "歴史"], ["seni", "美術"], ["bahasa jepang", "日本語（国語）"], ["bahasa indonesia", "インドネシア語"], ["pendidikan jasmani", "体育"], ["geografi", "地理"], ["biologi", "生物"], ["fisika", "物理"], ["kimia", "化学"], ["tata boga", "家庭科（料理）"], ["pelajaran musik", "音楽の授業"], ["kanji", "漢字"], ["gurunya", "その先生"], ["membosankan", "退屈な"],
  /* 人 */
  ["sahabat", "親友"], ["orangnya", "その人"], ["penjaga", "番人・司書"], ["siapa-siapa", "だれにも"], ["pacar", "恋人"],
  /* 服・もの */
  ["baju hangat", "セーター"], ["kaus", "Tシャツ"], ["syal", "マフラー"], ["piyama", "パジャマ"], ["shinkansen", "新幹線"], ["boneka", "人形・ぬいぐるみ"], ["lilin", "ろうそく"], ["obat", "薬"],
  /* 気持ち・ようす */
  ["menarik", "おもしろい・興味深い"], ["lumayan", "まあまあ"], ["asyik", "楽しい・いいな"], ["sempurna", "完ぺき"], ["syukurlah", "よかった"], ["cocok", "合う・ぴったり"], ["setia", "忠実な"], ["bersemangat", "元気いっぱいの"], ["iri", "うらやましい"], ["nakal", "いたずらな"], ["berani", "勇気のある"], ["ceria", "明るい・陽気な"], ["basah", "ぬれた"], ["bebas", "自由な"], ["mirip", "似ている"], ["silau", "まぶしい"], ["nyenyak", "ぐっすり"], ["menenangkan", "落ちつかせる"], ["terkenal", "有名な"], ["merepotkan", "めんどうな"], ["berguna", "役に立つ"], ["susah", "むずかしい・大変な"], ["hati-hati", "気をつけて"], ["hati", "心"], ["pelan", "ゆっくり・静か"],
  /* つなぎの言葉など */
  ["omong-omong", "ところで"], ["sejak", "〜から（いつから）"], ["biasa", "ふつうの"], ["biasa saja", "ふつう"], ["pokoknya", "とにかく"], ["beda", "ちがう"], ["segitu", "それくらい"], ["cukup", "じゅうぶん・わりと"], ["apalagi", "まして・とくに"], ["mana-mana", "どこでも"], ["di mana-mana", "どこにでも"], ["pagi-pagi", "朝早く"], ["saat", "〜のとき"], ["katanya", "〜らしい・〜だって"], ["kelihatan", "見える"], ["pasti", "きっと"], ["terutama", "とくに"], ["jenis", "種類"], ["pas", "ぴったり"], ["sebelum", "〜の前に"], ["kan", "〜でしょ"], ["hampir", "ほとんど"], ["suatu hari", "いつか"], ["suatu", "ある"], ["kadang", "ときどき"], ["lain", "ほかの"], ["rencana", "予定"], ["alasan", "理由"], ["dong", "〜よ（強め）"], ["larut", "（夜が）ふけた"], ["larut malam", "夜おそく"], ["dua-duanya", "どちらも"], ["lama-lama", "長いあいだ"], ["diam-diam", "こっそり"], ["harian", "毎日の"], ["natal", "クリスマス"], ["gambar", "絵・写真"], ["gambarnya", "その絵・写真"], ["bendera", "旗"], ["hantu", "おばけ"], ["robot", "ロボット"], ["sebenarnya", "本当は"], ["kegiatan", "活動"], ["ngapain", "なにしてる（くだけた言い方）"], ["kangen", "会いたい・さみしい（くだけた言い方）"], ["terlambat", "おくれる"], ["menunggu", "待つ"], ["silakan", "どうぞ"], ["sendirian", "ひとりで"], ["tidur siang", "昼寝"]
);
