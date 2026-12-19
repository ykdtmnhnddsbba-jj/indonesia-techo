/* 月下図書室 〜Perpustakaan Bulan〜 教材データ
   file:// でも動くように JSON ではなく JS で window.LESSON_DATA に入れる。
   形式は README.md を参照。 */
window.LESSON_DATA = {
  "_readme": {
    "chapters": "章（本棚1段）。lessons はレッスンIDの並び。ready:false の章はまだ準備中",
    "lessons.words": "w=インドネシア語 / yomi=カタカナ読み（目安）/ ja=意味 / ex=例文 / exJa=例文の訳 / note=ひとこと（任意）",
    "lessons.sentences": "並べかえ問題。tokens を正しい順に並べる。ja は日本語訳",
    "lessons.talk": "Bulan のひとこと（レッスン冒頭の説明。1要素=1ふきだし）",
    "lessons.grammar": "文法メモ。id=苦手チェック用ID / title / body=説明 / ex=[{id:例文, ja:訳}]",
    "lessons.gq": "文法の問題（選択式）。g=文法メモのID / q=問題文 / a=正解 / wrong=まちがいの選択肢（7つで8択）",
    "sentences.g": "並べかえ問題がどの文法メモに関係するか（任意）",
    "version": 2
  },
  "chapters": [
    { "id": 1, "title": "はじめまして", "sub": "Perkenalan", "lessons": ["1-1", "1-2", "1-3"], "ready": true },
    { "id": 2, "title": "数字と時間", "sub": "Angka dan Waktu", "lessons": [], "ready": false },
    { "id": 3, "title": "わたしのまわり", "sub": "Di Sekitar Saya", "lessons": [], "ready": false },
    { "id": 4, "title": "文のしくみ", "sub": "Struktur Kalimat", "lessons": [], "ready": false },
    { "id": 5, "title": "毎日の動詞", "sub": "Kata Kerja", "lessons": [], "ready": false },
    { "id": 6, "title": "会話してみよう", "sub": "Ayo Bercakap", "lessons": [], "ready": false }
  ],
  "lessons": [
    {
      "id": "1-1",
      "title": "文字と発音",
      "sub": "Huruf dan Bunyi",
      "talk": [
        "……いらっしゃい。ここは月下図書室。わたしは司書の Bulan。",
        "インドネシア語は、ローマ字とほとんど同じに読めばいい。だから、はじめての人にもやさしい言葉。",
        "ただ、ちょっとだけクセがある。c は「チャ行」、j は「ジャ行」、ny は「ニャ」、r は巻き舌。",
        "e には「エ」と、口を軽くあけた「ウ」に近い音の2つがある。……ゆっくりでいいよ。"
      ],
      "words": [
        { "w": "apa", "yomi": "アパ", "ja": "何", "ex": "Apa ini?", "exJa": "これは何？", "note": "ローマ字どおり" },
        { "w": "kopi", "yomi": "コピ", "ja": "コーヒー", "ex": "Saya suka kopi.", "exJa": "わたしはコーヒーが好き。" },
        { "w": "cari", "yomi": "チャリ", "ja": "探す", "ex": "Saya cari buku.", "exJa": "わたしは本を探している。", "note": "c は「チャ行」" },
        { "w": "jalan", "yomi": "ジャラン", "ja": "道／歩く", "ex": "Jalan ini panjang.", "exJa": "この道は長い。", "note": "j は「ジャ行」" },
        { "w": "nyanyi", "yomi": "ニャニ", "ja": "歌う", "ex": "Dia suka nyanyi.", "exJa": "あの子は歌うのが好き。", "note": "ny は「ニャ行」" },
        { "w": "bunga", "yomi": "ブンガ", "ja": "花", "ex": "Bunga ini cantik.", "exJa": "この花はきれい。", "note": "ng は鼻にぬける音" },
        { "w": "rumah", "yomi": "ルマ(ー)", "ja": "家", "ex": "Rumah saya kecil.", "exJa": "わたしの家は小さい。", "note": "r は巻き舌。最後の h は息だけ" },
        { "w": "enam", "yomi": "ウナム", "ja": "6", "ex": "Enam buku.", "exJa": "6冊の本。", "note": "この e は弱い「ウ」に近い音" }
      ],
      "grammar": [
        { "id": "g1-1a", "title": "ローマ字とちがう文字", "body": "c は「チャ・チ・チュ・チェ・チョ」、j は「ジャ行」、y は「ヤ行」、ny は「ニャ行」。ca は「カ」ではなく「チャ」と読む。", "ex": [{ "id": "cari（チャリ）", "ja": "探す" }, { "id": "jalan（ジャラン）", "ja": "道" }, { "id": "nyanyi（ニャニ）", "ja": "歌う" }] },
        { "id": "g1-1b", "title": "e の2つの音と、言葉の終わりの音", "body": "e は「エ」と、口を軽くあけた弱い「ウ」の2通り。どちらになるかは単語ごとに覚える。言葉の終わりの k・t・p は、ほとんど聞こえないくらい軽く止める。", "ex": [{ "id": "meja（メジャ）", "ja": "机（エの音）" }, { "id": "enam（ウナム）", "ja": "6（ウに近い音）" }] }
      ],
      "gq": [
        { "g": "g1-1a", "q": "cari の読み方は？", "a": "チャリ", "wrong": ["カリ", "サリ", "シャリ", "キャリ", "ツァリ", "ジャリ", "セリ"] },
        { "g": "g1-1a", "q": "「ニャ」と読むつづりは？", "a": "nya", "wrong": ["na", "nia", "nja", "ña", "gna", "nyi", "ya"] },
        { "g": "g1-1b", "q": "enam（6）の読み方に近いのは？", "a": "ウナム", "wrong": ["エナム", "イナム", "エーナム", "アナム", "エナン", "オナム", "ユナム"] }
      ],
      "sentences": []
    },
    {
      "id": "1-2",
      "title": "あいさつ",
      "sub": "Salam",
      "talk": [
        "あいさつは、時間で言い方が変わる。……めんどう？ でも、覚えると便利。",
        "Selamat は「よい〜を」くらいの意味。うしろに時間の言葉をつける。",
        "pagi は朝（だいたい11時ごろまで）、siang は昼（15時ごろまで）、sore は夕方（18時ごろまで）、malam は夜。",
        "時間は目安。地域や人によって少しちがうみたい。"
      ],
      "words": [
        { "w": "Selamat pagi", "yomi": "スラマッ パギ", "ja": "おはよう", "ex": "Selamat pagi, Bu.", "exJa": "おはようございます、先生（女性）。", "note": "Bu は年上の女性へのていねいな呼びかけ" },
        { "w": "Selamat siang", "yomi": "スラマッ シアン", "ja": "こんにちは（昼）", "ex": "Selamat siang, semua.", "exJa": "みなさん、こんにちは。" },
        { "w": "Selamat sore", "yomi": "スラマッ ソレ", "ja": "こんにちは（夕方）", "ex": "Selamat sore, Pak.", "exJa": "こんにちは（男性へ、ていねいに）。", "note": "Pak は年上の男性へのていねいな呼びかけ" },
        { "w": "Selamat malam", "yomi": "スラマッ マラム", "ja": "こんばんは", "ex": "Selamat malam, Bulan.", "exJa": "こんばんは、Bulan。" },
        { "w": "Halo", "yomi": "ハロ", "ja": "やあ／こんにちは", "ex": "Halo, apa kabar?", "exJa": "やあ、元気？", "note": "時間に関係なく使える" },
        { "w": "Apa kabar?", "yomi": "アパ カバル", "ja": "元気？／お元気ですか", "ex": "Apa kabar hari ini?", "exJa": "今日は元気？" },
        { "w": "Baik", "yomi": "バイッ", "ja": "元気です／よい", "ex": "Baik, terima kasih.", "exJa": "元気だよ、ありがとう。", "note": "最後の k はほとんど聞こえない" },
        { "w": "Sampai jumpa", "yomi": "サンパイ ジュンパ", "ja": "またね", "ex": "Sampai jumpa besok!", "exJa": "また明日ね！" }
      ],
      "sentences": [
        { "ja": "やあ、元気？", "tokens": ["Halo,", "apa", "kabar?"] },
        { "ja": "元気だよ、ありがとう。", "tokens": ["Baik,", "terima", "kasih."] },
        { "ja": "また明日ね！", "tokens": ["Sampai", "jumpa", "besok!"] }
      ],
      "grammar": [
        { "id": "g1-2a", "title": "Selamat ＋ 時間の言葉", "body": "Selamat（スラマッ）は「よい〜を」くらいの意味。うしろの言葉で時間帯が決まる。pagi＝朝（〜11時ごろ）、siang＝昼（〜15時ごろ）、sore＝夕方（〜18時ごろ）、malam＝夜。時間はあくまで目安。", "ex": [{ "id": "Selamat pagi.", "ja": "おはよう。" }, { "id": "Selamat malam.", "ja": "こんばんは。" }] },
        { "id": "g1-2b", "title": "Bu と Pak（ていねいな呼びかけ）", "body": "目上の女性には Bu（ブ）、目上の男性には Pak（パッ）をつけると、ていねいになる。先生やお店の人にも使える。", "ex": [{ "id": "Selamat pagi, Bu.", "ja": "おはようございます（女性に）。" }, { "id": "Terima kasih, Pak.", "ja": "ありがとうございます（男性に）。" }] }
      ],
      "gq": [
        { "g": "g1-2a", "q": "夕方（16時ごろ）のあいさつは？", "a": "Selamat sore", "wrong": ["Selamat pagi", "Selamat siang", "Selamat malam", "Selamat tidur", "Selamat jalan", "Selamat datang", "Selamat makan"] },
        { "g": "g1-2a", "q": "朝8時。先生に会ったら？", "a": "Selamat pagi, Bu.", "wrong": ["Selamat malam, Bu.", "Selamat sore, Bu.", "Selamat siang, Bu.", "Sampai jumpa, Bu.", "Selamat tidur, Bu.", "Baik, Bu.", "Sama-sama, Bu."] },
        { "g": "g1-2b", "q": "年上の男性にていねいに「こんばんは」は？", "a": "Selamat malam, Pak.", "wrong": ["Selamat malam, Bu.", "Selamat pagi, Pak.", "Halo, kamu.", "Selamat malam, kamu.", "Pak, malam selamat.", "Selamat sore, Bu.", "Malam selamat, Pak."] }
      ]
    },
    {
      "id": "1-3",
      "title": "自己紹介",
      "sub": "Memperkenalkan Diri",
      "talk": [
        "次は自己紹介。……わたしもやる。Nama saya Bulan.（わたしの名前は Bulan。）",
        "インドネシア語は「名前・わたしの」の順番。日本語と逆になることが多い。覚えておいて。",
        "Anda は「あなた」のていねいな言い方。友だちには kamu でいい。"
      ],
      "words": [
        { "w": "saya", "yomi": "サヤ", "ja": "わたし", "ex": "Saya Bulan.", "exJa": "わたしは Bulan。" },
        { "w": "nama", "yomi": "ナマ", "ja": "名前", "ex": "Nama saya Bulan.", "exJa": "わたしの名前は Bulan。", "note": "「名前＋わたし」で「わたしの名前」" },
        { "w": "Anda", "yomi": "アンダ", "ja": "あなた（ていねい）", "ex": "Siapa nama Anda?", "exJa": "あなたのお名前は？" },
        { "w": "kamu", "yomi": "カム", "ja": "きみ（くだけた）", "ex": "Siapa nama kamu?", "exJa": "きみの名前は？", "note": "くだけた言い方。友だちに使う" },
        { "w": "siapa", "yomi": "シアパ", "ja": "だれ", "ex": "Siapa dia?", "exJa": "あの人はだれ？" },
        { "w": "orang Jepang", "yomi": "オラン ジュパン", "ja": "日本人", "ex": "Saya orang Jepang.", "exJa": "わたしは日本人です。", "note": "orang＝人、Jepang＝日本" },
        { "w": "pelajar", "yomi": "プラジャル", "ja": "生徒・学生", "ex": "Saya pelajar SMP.", "exJa": "わたしは中学生です。", "note": "SMP（エスエムペー）＝中学校" },
        { "w": "Senang bertemu dengan Anda", "yomi": "スナン ブルトゥム ドゥンガン アンダ", "ja": "お会いできてうれしいです", "ex": "Senang bertemu dengan Anda.", "exJa": "お会いできてうれしいです。", "note": "友だちには Senang bertemu denganmu でも" }
      ],
      "sentences": [
        { "ja": "わたしの名前は Bulan です。", "tokens": ["Nama", "saya", "Bulan."], "g": "g1-3a" },
        { "ja": "わたしは日本人です。", "tokens": ["Saya", "orang", "Jepang."], "g": "g1-3a" },
        { "ja": "あなたのお名前は？", "tokens": ["Siapa", "nama", "Anda?"], "g": "g1-3b" },
        { "ja": "お会いできてうれしいです。", "tokens": ["Senang", "bertemu", "dengan", "Anda."] }
      ],
      "grammar": [
        { "id": "g1-3a", "title": "「〜の」は うしろにつける", "body": "インドネシア語では、くわしく説明する言葉が うしろに来る。「わたしの名前」は nama saya（名前＋わたし）。「日本人」も orang Jepang（人＋日本）。日本語と逆の順番。", "ex": [{ "id": "nama saya", "ja": "わたしの名前" }, { "id": "orang Jepang", "ja": "日本人" }] },
        { "id": "g1-3b", "title": "Anda と kamu", "body": "どちらも「あなた」。Anda は ていねい（初めての人・目上の人）、kamu は くだけた言い方（友だち・年下）。Anda は文の中でも A を大文字で書く。", "ex": [{ "id": "Siapa nama Anda?", "ja": "お名前は何ですか？" }, { "id": "Siapa nama kamu?", "ja": "名前なんていうの？" }] }
      ],
      "gq": [
        { "g": "g1-3a", "q": "「わたしの名前」は？", "a": "nama saya", "wrong": ["saya nama", "nama Anda", "nama kamu", "siapa nama", "saya Bulan", "orang saya", "nama siapa"] },
        { "g": "g1-3a", "q": "「日本人」は？", "a": "orang Jepang", "wrong": ["Jepang orang", "orang Jepun", "Jepang saya", "nama Jepang", "orang Japan", "saya Jepang", "Jepang Anda"] },
        { "g": "g1-3b", "q": "先生にていねいに「お名前は？」と聞くなら？", "a": "Siapa nama Anda?", "wrong": ["Siapa nama kamu?", "Siapa Anda nama?", "Siapa saya nama?", "Nama saya Anda?", "Siapa nama saya?", "Apa kabar Anda?", "Senang nama Anda?"] }
      ]
    }
  ]
};
