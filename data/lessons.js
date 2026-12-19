/* 月下図書室 〜Perpustakaan Bulan〜 教材データ
   file:// でも動くように JSON ではなく JS で window.LESSON_DATA に入れる。
   形式は README.md を参照。 */
window.LESSON_DATA = {
  "_readme": {
    "chapters": "章（本棚1段）。lessons はレッスンIDの並び。ready:false の章はまだ準備中",
    "lessons.words": "w=インドネシア語 / yomi=カタカナ読み（目安）/ ja=意味 / ex=例文 / exJa=例文の訳 / note=ひとこと（任意）",
    "lessons.sentences": "並べかえ問題。tokens を正しい順に並べる。ja は日本語訳",
    "lessons.talk": "Bulan のひとこと（レッスン冒頭の説明。1要素=1ふきだし）",
    "version": 1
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
        { "ja": "わたしの名前は Bulan です。", "tokens": ["Nama", "saya", "Bulan."] },
        { "ja": "わたしは日本人です。", "tokens": ["Saya", "orang", "Jepang."] },
        { "ja": "あなたのお名前は？", "tokens": ["Siapa", "nama", "Anda?"] },
        { "ja": "お会いできてうれしいです。", "tokens": ["Senang", "bertemu", "dengan", "Anda."] }
      ]
    }
  ]
};
