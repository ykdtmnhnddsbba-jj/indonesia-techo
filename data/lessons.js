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
    "version": 2,
    "genres": "単語のジャンル。words[].gen がこの id を指す（単語帳の絞りこみ用）"
  },
  "chapters": [
    {
      "id": 1,
      "title": "はじめまして",
      "sub": "Perkenalan",
      "lessons": [
        "1-1",
        "1-2",
        "1-3",
        "1-4",
        "1-5",
        "1-6",
        "1-7"
      ],
      "ready": true
    },
    {
      "id": 2,
      "title": "数字と時間",
      "sub": "Angka dan Waktu",
      "lessons": [
        "2-1",
        "2-2",
        "2-3",
        "2-4",
        "2-5",
        "2-6",
        "2-7"
      ],
      "ready": true
    },
    {
      "id": 3,
      "title": "わたしのまわり",
      "sub": "Di Sekitar Saya",
      "lessons": [
        "3-1",
        "3-2",
        "3-3",
        "3-4",
        "3-5",
        "3-6",
        "3-7",
        "3-8"
      ],
      "ready": true
    },
    {
      "id": 4,
      "title": "文のしくみ",
      "sub": "Struktur Kalimat",
      "lessons": [
        "4-1",
        "4-2",
        "4-3",
        "4-4",
        "4-5",
        "4-6",
        "4-7",
        "4-8",
        "4-9"
      ],
      "ready": true
    },
    {
      "id": 5,
      "title": "毎日の動詞",
      "sub": "Kata Kerja",
      "lessons": [
        "5-1",
        "5-2",
        "5-3",
        "5-4",
        "5-5",
        "5-6",
        "5-7",
        "5-8"
      ],
      "ready": true
    },
    {
      "id": 6,
      "title": "会話してみよう",
      "sub": "Ayo Bercakap",
      "lessons": [
        "6-1",
        "6-2",
        "6-3",
        "6-4",
        "6-5",
        "6-6",
        "6-7",
        "6-8"
      ],
      "ready": true
    }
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
        {
          "w": "apa",
          "yomi": "アパ",
          "ja": "何",
          "ex": "Apa ini?",
          "exJa": "これは何？",
          "note": "ローマ字どおり",
          "gen": "question"
        },
        {
          "w": "kopi",
          "yomi": "コピ",
          "ja": "コーヒー",
          "ex": "Saya suka kopi.",
          "exJa": "わたしはコーヒーが好き。",
          "gen": "food"
        },
        {
          "w": "cari",
          "yomi": "チャリ",
          "ja": "探す",
          "ex": "Saya cari buku.",
          "exJa": "わたしは本を探している。",
          "note": "c は「チャ行」",
          "gen": "verb"
        },
        {
          "w": "jalan",
          "yomi": "ジャラン",
          "ja": "道／歩く",
          "ex": "Jalan ini panjang.",
          "exJa": "この道は長い。",
          "note": "j は「ジャ行」",
          "gen": "road"
        },
        {
          "w": "nyanyi",
          "yomi": "ニャニ",
          "ja": "歌う",
          "ex": "Dia suka nyanyi.",
          "exJa": "あの子は歌うのが好き。",
          "note": "ny は「ニャ行」",
          "gen": "verb"
        },
        {
          "w": "bunga",
          "yomi": "ブンガ",
          "ja": "花",
          "ex": "Bunga ini cantik.",
          "exJa": "この花はきれい。",
          "note": "ng は鼻にぬける音",
          "gen": "nature"
        },
        {
          "w": "rumah",
          "yomi": "ルマ(ー)",
          "ja": "家",
          "ex": "Rumah saya kecil.",
          "exJa": "わたしの家は小さい。",
          "note": "r は巻き舌。最後の h は息だけ",
          "gen": "place"
        },
        {
          "w": "enam",
          "yomi": "ウナム",
          "ja": "6",
          "ex": "Enam buku.",
          "exJa": "6冊の本。",
          "note": "この e は弱い「ウ」に近い音",
          "gen": "num"
        }
      ],
      "grammar": [
        {
          "id": "g1-1a",
          "title": "ローマ字とちがう文字",
          "body": "c は「チャ・チ・チュ・チェ・チョ」、j は「ジャ行」、y は「ヤ行」、ny は「ニャ行」。ca は「カ」ではなく「チャ」と読む。",
          "ex": [
            {
              "id": "cari（チャリ）",
              "ja": "探す"
            },
            {
              "id": "jalan（ジャラン）",
              "ja": "道"
            },
            {
              "id": "nyanyi（ニャニ）",
              "ja": "歌う"
            }
          ]
        },
        {
          "id": "g1-1b",
          "title": "e の2つの音と、言葉の終わりの音",
          "body": "e は「エ」と、口を軽くあけた弱い「ウ」の2通り。どちらになるかは単語ごとに覚える。言葉の終わりの k・t・p は、ほとんど聞こえないくらい軽く止める。",
          "ex": [
            {
              "id": "meja（メジャ）",
              "ja": "机（エの音）"
            },
            {
              "id": "enam（ウナム）",
              "ja": "6（ウに近い音）"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-1a",
          "q": "cari の読み方は？",
          "a": "チャリ",
          "wrong": [
            "カリ",
            "サリ",
            "シャリ",
            "キャリ",
            "ツァリ",
            "ジャリ",
            "セリ"
          ]
        },
        {
          "g": "g1-1a",
          "q": "「ニャ」と読むつづりは？",
          "a": "nya",
          "wrong": [
            "na",
            "nia",
            "nja",
            "ña",
            "gna",
            "nyi",
            "ya"
          ]
        },
        {
          "g": "g1-1b",
          "q": "enam（6）の読み方に近いのは？",
          "a": "ウナム",
          "wrong": [
            "エナム",
            "イナム",
            "エーナム",
            "アナム",
            "エナン",
            "オナム",
            "ユナム"
          ]
        }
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
        {
          "w": "Selamat pagi",
          "yomi": "スラマッ パギ",
          "ja": "おはよう",
          "ex": "Selamat pagi, Bu.",
          "exJa": "おはようございます、先生（女性）。",
          "note": "Bu は年上の女性へのていねいな呼びかけ",
          "gen": "greet"
        },
        {
          "w": "Selamat siang",
          "yomi": "スラマッ シアン",
          "ja": "こんにちは（昼）",
          "ex": "Selamat siang, semua.",
          "exJa": "みなさん、こんにちは。",
          "gen": "greet"
        },
        {
          "w": "Selamat sore",
          "yomi": "スラマッ ソレ",
          "ja": "こんにちは（夕方）",
          "ex": "Selamat sore, Pak.",
          "exJa": "こんにちは（男性へ、ていねいに）。",
          "note": "Pak は年上の男性へのていねいな呼びかけ",
          "gen": "greet"
        },
        {
          "w": "Selamat malam",
          "yomi": "スラマッ マラム",
          "ja": "こんばんは",
          "ex": "Selamat malam, Bulan.",
          "exJa": "こんばんは、Bulan。",
          "gen": "greet"
        },
        {
          "w": "Halo",
          "yomi": "ハロ",
          "ja": "やあ／こんにちは",
          "ex": "Halo, apa kabar?",
          "exJa": "やあ、元気？",
          "note": "時間に関係なく使える",
          "gen": "greet"
        },
        {
          "w": "Apa kabar?",
          "yomi": "アパ カバル",
          "ja": "元気？／お元気ですか",
          "ex": "Apa kabar hari ini?",
          "exJa": "今日は元気？",
          "gen": "greet"
        },
        {
          "w": "Baik",
          "yomi": "バイッ",
          "ja": "元気です／よい",
          "ex": "Baik, terima kasih.",
          "exJa": "元気だよ、ありがとう。",
          "note": "最後の k はほとんど聞こえない",
          "gen": "greet"
        },
        {
          "w": "Sampai jumpa",
          "yomi": "サンパイ ジュンパ",
          "ja": "またね",
          "ex": "Sampai jumpa besok!",
          "exJa": "また明日ね！",
          "gen": "greet"
        }
      ],
      "sentences": [
        {
          "ja": "やあ、元気？",
          "tokens": [
            "Halo,",
            "apa",
            "kabar?"
          ]
        },
        {
          "ja": "元気だよ、ありがとう。",
          "tokens": [
            "Baik,",
            "terima",
            "kasih."
          ]
        },
        {
          "ja": "また明日ね！",
          "tokens": [
            "Sampai",
            "jumpa",
            "besok!"
          ]
        }
      ],
      "grammar": [
        {
          "id": "g1-2a",
          "title": "Selamat ＋ 時間の言葉",
          "body": "Selamat（スラマッ）は「よい〜を」くらいの意味。うしろの言葉で時間帯が決まる。pagi＝朝（〜11時ごろ）、siang＝昼（〜15時ごろ）、sore＝夕方（〜18時ごろ）、malam＝夜。時間はあくまで目安。",
          "ex": [
            {
              "id": "Selamat pagi.",
              "ja": "おはよう。"
            },
            {
              "id": "Selamat malam.",
              "ja": "こんばんは。"
            }
          ]
        },
        {
          "id": "g1-2b",
          "title": "Bu と Pak（ていねいな呼びかけ）",
          "body": "目上の女性には Bu（ブ）、目上の男性には Pak（パッ）をつけると、ていねいになる。先生やお店の人にも使える。",
          "ex": [
            {
              "id": "Selamat pagi, Bu.",
              "ja": "おはようございます（女性に）。"
            },
            {
              "id": "Terima kasih, Pak.",
              "ja": "ありがとうございます（男性に）。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-2a",
          "q": "夕方（16時ごろ）のあいさつは？",
          "a": "Selamat sore",
          "wrong": [
            "Selamat pagi",
            "Selamat siang",
            "Selamat malam",
            "Selamat tidur",
            "Selamat jalan",
            "Selamat datang",
            "Selamat makan"
          ]
        },
        {
          "g": "g1-2a",
          "q": "朝8時。先生に会ったら？",
          "a": "Selamat pagi, Bu.",
          "wrong": [
            "Selamat malam, Bu.",
            "Selamat sore, Bu.",
            "Selamat siang, Bu.",
            "Sampai jumpa, Bu.",
            "Selamat tidur, Bu.",
            "Baik, Bu.",
            "Sama-sama, Bu."
          ]
        },
        {
          "g": "g1-2b",
          "q": "年上の男性にていねいに「こんばんは」は？",
          "a": "Selamat malam, Pak.",
          "wrong": [
            "Selamat malam, Bu.",
            "Selamat pagi, Pak.",
            "Halo, kamu.",
            "Selamat malam, kamu.",
            "Pak, malam selamat.",
            "Selamat sore, Bu.",
            "Malam selamat, Pak."
          ]
        }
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
        {
          "w": "saya",
          "yomi": "サヤ",
          "ja": "わたし",
          "ex": "Saya Bulan.",
          "exJa": "わたしは Bulan。",
          "gen": "people"
        },
        {
          "w": "nama",
          "yomi": "ナマ",
          "ja": "名前",
          "ex": "Nama saya Bulan.",
          "exJa": "わたしの名前は Bulan。",
          "note": "「名前＋わたし」で「わたしの名前」",
          "gen": "people"
        },
        {
          "w": "Anda",
          "yomi": "アンダ",
          "ja": "あなた（ていねい）",
          "ex": "Siapa nama Anda?",
          "exJa": "あなたのお名前は？",
          "gen": "people"
        },
        {
          "w": "kamu",
          "yomi": "カム",
          "ja": "きみ（くだけた）",
          "ex": "Siapa nama kamu?",
          "exJa": "きみの名前は？",
          "note": "くだけた言い方。友だちに使う",
          "gen": "people"
        },
        {
          "w": "siapa",
          "yomi": "シアパ",
          "ja": "だれ",
          "ex": "Siapa dia?",
          "exJa": "あの人はだれ？",
          "gen": "question"
        },
        {
          "w": "orang Jepang",
          "yomi": "オラン ジュパン",
          "ja": "日本人",
          "ex": "Saya orang Jepang.",
          "exJa": "わたしは日本人です。",
          "note": "orang＝人、Jepang＝日本",
          "gen": "people"
        },
        {
          "w": "pelajar",
          "yomi": "プラジャル",
          "ja": "生徒・学生",
          "ex": "Saya pelajar SMP.",
          "exJa": "わたしは中学生です。",
          "note": "SMP（エスエムペー）＝中学校",
          "gen": "people"
        },
        {
          "w": "Senang bertemu dengan Anda",
          "yomi": "スナン ブルトゥム ドゥンガン アンダ",
          "ja": "お会いできてうれしいです",
          "ex": "Senang bertemu dengan Anda.",
          "exJa": "お会いできてうれしいです。",
          "note": "友だちには Senang bertemu denganmu でも",
          "gen": "greet"
        }
      ],
      "sentences": [
        {
          "ja": "わたしの名前は Bulan です。",
          "tokens": [
            "Nama",
            "saya",
            "Bulan."
          ],
          "g": "g1-3a"
        },
        {
          "ja": "わたしは日本人です。",
          "tokens": [
            "Saya",
            "orang",
            "Jepang."
          ],
          "g": "g1-3a"
        },
        {
          "ja": "あなたのお名前は？",
          "tokens": [
            "Siapa",
            "nama",
            "Anda?"
          ],
          "g": "g1-3b"
        },
        {
          "ja": "お会いできてうれしいです。",
          "tokens": [
            "Senang",
            "bertemu",
            "dengan",
            "Anda."
          ]
        }
      ],
      "grammar": [
        {
          "id": "g1-3a",
          "title": "「〜の」は うしろにつける",
          "body": "インドネシア語では、くわしく説明する言葉が うしろに来る。「わたしの名前」は nama saya（名前＋わたし）。「日本人」も orang Jepang（人＋日本）。日本語と逆の順番。",
          "ex": [
            {
              "id": "nama saya",
              "ja": "わたしの名前"
            },
            {
              "id": "orang Jepang",
              "ja": "日本人"
            }
          ]
        },
        {
          "id": "g1-3b",
          "title": "Anda と kamu",
          "body": "どちらも「あなた」。Anda は ていねい（初めての人・目上の人）、kamu は くだけた言い方（友だち・年下）。Anda は文の中でも A を大文字で書く。",
          "ex": [
            {
              "id": "Siapa nama Anda?",
              "ja": "お名前は何ですか？"
            },
            {
              "id": "Siapa nama kamu?",
              "ja": "名前なんていうの？"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-3a",
          "q": "「わたしの名前」は？",
          "a": "nama saya",
          "wrong": [
            "saya nama",
            "nama Anda",
            "nama kamu",
            "siapa nama",
            "saya Bulan",
            "orang saya",
            "nama siapa"
          ]
        },
        {
          "g": "g1-3a",
          "q": "「日本人」は？",
          "a": "orang Jepang",
          "wrong": [
            "Jepang orang",
            "orang Jepun",
            "Jepang saya",
            "nama Jepang",
            "orang Japan",
            "saya Jepang",
            "Jepang Anda"
          ]
        },
        {
          "g": "g1-3b",
          "q": "先生にていねいに「お名前は？」と聞くなら？",
          "a": "Siapa nama Anda?",
          "wrong": [
            "Siapa nama kamu?",
            "Siapa Anda nama?",
            "Siapa saya nama?",
            "Nama saya Anda?",
            "Siapa nama saya?",
            "Apa kabar Anda?",
            "Senang nama Anda?"
          ]
        }
      ]
    },
    {
      "id": "1-4",
      "title": "ありがとう・ごめんね",
      "sub": "Terima Kasih dan Maaf",
      "talk": [
        "……お礼とおわびの言葉。これが言えると、だいたい何とかなる。",
        "Permisi は「ちょっと失礼」。人の前を通るときや、声をかけるときに使う。",
        "Silakan は「どうぞ」。相手にすすめるときの言葉。"
      ],
      "words": [
        {
          "w": "Terima kasih",
          "yomi": "トゥリマ カシ",
          "ja": "ありがとう",
          "ex": "Terima kasih, Bu.",
          "exJa": "ありがとうございます（女性に）。",
          "note": "kasih の h は息だけ",
          "gen": "greet"
        },
        {
          "w": "Sama-sama",
          "yomi": "サマサマ",
          "ja": "どういたしまして",
          "ex": "Sama-sama, Bulan.",
          "exJa": "どういたしまして、Bulan。",
          "gen": "greet"
        },
        {
          "w": "Maaf",
          "yomi": "マアフ",
          "ja": "ごめんなさい",
          "ex": "Maaf, saya terlambat.",
          "exJa": "ごめんなさい、遅れました。",
          "gen": "greet"
        },
        {
          "w": "Permisi",
          "yomi": "プルミシ",
          "ja": "すみません・失礼します",
          "ex": "Permisi, Pak.",
          "exJa": "すみません（男性に）。",
          "note": "前を通るとき・声をかけるとき",
          "gen": "greet"
        },
        {
          "w": "Tidak apa-apa",
          "yomi": "ティダッ アパアパ",
          "ja": "大丈夫・気にしないで",
          "ex": "Tidak apa-apa, kok.",
          "exJa": "大丈夫だよ。",
          "note": "kok は「～だよ」くらいの軽い言葉",
          "gen": "greet"
        },
        {
          "w": "Tolong",
          "yomi": "トロン",
          "ja": "お願い（～してください）",
          "ex": "Tolong bantu saya.",
          "exJa": "手伝ってください。",
          "gen": "greet"
        },
        {
          "w": "Silakan",
          "yomi": "シラカン",
          "ja": "どうぞ",
          "ex": "Silakan masuk.",
          "exJa": "どうぞ入ってください。",
          "gen": "greet"
        },
        {
          "w": "duduk",
          "yomi": "ドゥドゥッ",
          "ja": "すわる",
          "ex": "Silakan duduk.",
          "exJa": "どうぞすわってください。",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g1-4a",
          "title": "Maaf と Permisi",
          "body": "Maaf は「ごめんなさい」（あやまる）。Permisi は「ちょっと失礼します」（人の前を通る・話しかける・その場を離れる）。どちらも「すみません」と訳せるけど、使う場面がちがう。",
          "ex": [
            {
              "id": "Maaf, saya salah.",
              "ja": "ごめんなさい、わたしがまちがえました。"
            },
            {
              "id": "Permisi, saya mau lewat.",
              "ja": "すみません、通ります。"
            }
          ]
        },
        {
          "id": "g1-4b",
          "title": "Tolong と Silakan",
          "body": "Tolong は自分のために相手に「～してください」とたのむ言葉。Silakan は相手のために「どうぞ～してください」とすすめる言葉。",
          "ex": [
            {
              "id": "Tolong tunggu.",
              "ja": "待ってください（たのむ）。"
            },
            {
              "id": "Silakan makan.",
              "ja": "どうぞ食べてください（すすめる）。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-4a",
          "q": "人の前を通るとき、なんと言う？",
          "a": "Permisi",
          "wrong": [
            "Terima kasih",
            "Sama-sama",
            "Silakan",
            "Tolong",
            "Selamat pagi",
            "Sampai jumpa",
            "Apa kabar?"
          ]
        },
        {
          "g": "g1-4b",
          "q": "お客さんに「どうぞすわってください」",
          "a": "Silakan duduk.",
          "wrong": [
            "Maaf duduk.",
            "Permisi duduk.",
            "Sama-sama duduk.",
            "Duduk silakan.",
            "Silakan makan.",
            "Silakan tidur.",
            "Selamat duduk."
          ]
        },
        {
          "g": "g1-4a",
          "q": "「ありがとう」と言われたら？",
          "a": "Sama-sama",
          "wrong": [
            "Terima kasih",
            "Maaf",
            "Permisi",
            "Tolong",
            "Silakan",
            "Selamat malam",
            "Apa kabar?"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "どうぞすわってください。",
          "tokens": [
            "Silakan",
            "duduk."
          ],
          "g": "g1-4b"
        },
        {
          "ja": "どうもありがとう。",
          "tokens": [
            "Terima",
            "kasih",
            "banyak."
          ]
        },
        {
          "ja": "大丈夫、気にしないで。",
          "tokens": [
            "Tidak",
            "apa-apa."
          ]
        }
      ]
    },
    {
      "id": "1-5",
      "title": "あなたとわたし",
      "sub": "Saya, Kamu, Kita",
      "talk": [
        "……人をさす言葉。「わたしたち」が2種類あるのが、インドネシア語のおもしろいところ。",
        "話している相手も入れるなら kita、入れないなら kami。",
        "dia は「彼」も「彼女」も同じ。男女で分けないんだって。"
      ],
      "words": [
        {
          "w": "aku",
          "yomi": "アク",
          "ja": "わたし・ぼく（くだけた）",
          "ex": "Aku suka kopi.",
          "exJa": "わたしはコーヒーが好き。",
          "note": "友だちや家族に使う",
          "gen": "people"
        },
        {
          "w": "dia",
          "yomi": "ディア",
          "ja": "彼・彼女",
          "ex": "Dia teman saya.",
          "exJa": "あの人はわたしの友だち。",
          "note": "男女どちらにも使う",
          "gen": "people"
        },
        {
          "w": "kami",
          "yomi": "カミ",
          "ja": "わたしたち（相手をふくまない）",
          "ex": "Kami orang Jepang.",
          "exJa": "わたしたちは日本人です。",
          "gen": "people"
        },
        {
          "w": "kita",
          "yomi": "キタ",
          "ja": "わたしたち（相手もふくむ）",
          "ex": "Kita teman.",
          "exJa": "わたしたちは友だちだよ。",
          "gen": "people"
        },
        {
          "w": "mereka",
          "yomi": "ムレカ",
          "ja": "彼ら・彼女たち",
          "ex": "Mereka pelajar.",
          "exJa": "あの人たちは生徒です。",
          "gen": "people"
        },
        {
          "w": "kalian",
          "yomi": "カリアン",
          "ja": "きみたち・あなたたち",
          "ex": "Kalian dari mana?",
          "exJa": "きみたちはどこから来たの？",
          "gen": "people"
        },
        {
          "w": "teman",
          "yomi": "トゥマン",
          "ja": "友だち",
          "ex": "Dia teman sekolah saya.",
          "exJa": "あの子は学校の友だち。",
          "gen": "people"
        }
      ],
      "grammar": [
        {
          "id": "g1-5a",
          "title": "kami と kita",
          "body": "どちらも「わたしたち」。話している相手をふくむなら kita、ふくまないなら kami。お店の人に「わたしたち（家族）は日本人です」なら kami。友だちに「わたしたち友だちだよね」なら kita。",
          "ex": [
            {
              "id": "Kami dari Jepang.",
              "ja": "わたしたち（相手はふくまない）は日本から来ました。"
            },
            {
              "id": "Ayo, kita makan.",
              "ja": "さあ、（いっしょに）食べよう。"
            }
          ]
        },
        {
          "id": "g1-5b",
          "title": "saya と aku・dia",
          "body": "saya はていねい、aku は くだけた「わたし」。先生には saya、友だちには aku でOK。dia は「彼」「彼女」の区別がない。",
          "ex": [
            {
              "id": "Saya Bulan.",
              "ja": "わたしは Bulan です（ていねい）。"
            },
            {
              "id": "Dia guru saya.",
              "ja": "あの人はわたしの先生です。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-5a",
          "q": "（話している相手もふくめて）「わたしたち」",
          "a": "kita",
          "wrong": [
            "kami",
            "mereka",
            "kalian",
            "dia",
            "saya",
            "aku",
            "kamu"
          ]
        },
        {
          "g": "g1-5b",
          "q": "「彼女」",
          "a": "dia",
          "wrong": [
            "kami",
            "kita",
            "mereka",
            "kalian",
            "saya",
            "aku",
            "Anda"
          ]
        },
        {
          "g": "g1-5b",
          "q": "友だちに使う、くだけた「わたし」",
          "a": "aku",
          "wrong": [
            "kamu",
            "dia",
            "kami",
            "kita",
            "mereka",
            "kalian",
            "Anda"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "あの人はわたしの友だち。",
          "tokens": [
            "Dia",
            "teman",
            "saya."
          ]
        },
        {
          "ja": "わたしたちは日本人です。",
          "tokens": [
            "Kami",
            "orang",
            "Jepang."
          ],
          "g": "g1-5a"
        },
        {
          "ja": "あの人たちは生徒です。",
          "tokens": [
            "Mereka",
            "pelajar."
          ]
        }
      ]
    },
    {
      "id": "1-6",
      "title": "はい・いいえ",
      "sub": "Ya dan Tidak",
      "talk": [
        "「はい」は ya。かんたん。「いいえ」は……ちょっとややこしい。",
        "名詞を打ち消すときは bukan、それ以外（動詞・形容詞）は tidak。",
        "質問するときは、文の終わりを上げるだけでいい。……ねむい？ わたしはねむい。"
      ],
      "words": [
        {
          "w": "ya",
          "yomi": "ヤ",
          "ja": "はい",
          "ex": "Ya, saya pelajar.",
          "exJa": "はい、わたしは生徒です。",
          "gen": "grammar"
        },
        {
          "w": "tidak",
          "yomi": "ティダッ",
          "ja": "いいえ・～ない",
          "ex": "Saya tidak mengantuk.",
          "exJa": "わたしはねむくない。",
          "note": "動詞・形容詞を打ち消す",
          "gen": "grammar"
        },
        {
          "w": "bukan",
          "yomi": "ブカン",
          "ja": "～ではない",
          "ex": "Saya bukan guru.",
          "exJa": "わたしは先生ではありません。",
          "note": "名詞を打ち消す",
          "gen": "grammar"
        },
        {
          "w": "guru",
          "yomi": "グル",
          "ja": "先生",
          "ex": "Dia guru saya.",
          "exJa": "あの人はわたしの先生です。",
          "gen": "people"
        },
        {
          "w": "mengantuk",
          "yomi": "ムンガントゥッ",
          "ja": "ねむい",
          "ex": "Saya mengantuk sekali.",
          "exJa": "とてもねむい。",
          "gen": "adj"
        },
        {
          "w": "betul",
          "yomi": "ブトゥル",
          "ja": "そのとおり・正しい",
          "ex": "Ya, betul.",
          "exJa": "うん、そのとおり。",
          "gen": "adj"
        },
        {
          "w": "mungkin",
          "yomi": "ムンキン",
          "ja": "たぶん",
          "ex": "Mungkin besok.",
          "exJa": "たぶん明日。",
          "gen": "grammar"
        },
        {
          "w": "juga",
          "yomi": "ジュガ",
          "ja": "～も",
          "ex": "Saya juga orang Jepang.",
          "exJa": "わたしも日本人です。",
          "note": "言葉のうしろにつける",
          "gen": "grammar"
        }
      ],
      "grammar": [
        {
          "id": "g1-6a",
          "title": "tidak と bukan",
          "body": "「～ない」は2種類。名詞（人・もの）を打ち消すときは bukan、動詞・形容詞を打ち消すときは tidak。",
          "ex": [
            {
              "id": "Saya bukan guru.",
              "ja": "わたしは先生ではない（名詞）。"
            },
            {
              "id": "Saya tidak mengantuk.",
              "ja": "わたしはねむくない（形容詞）。"
            }
          ]
        },
        {
          "id": "g1-6b",
          "title": "質問のしかた",
          "body": "ふつうの文の終わりを上げて言えば質問になる。ていねいに聞くときは文の頭に Apakah をつける。答えは Ya（はい）か、Tidak / Bukan（いいえ）。",
          "ex": [
            {
              "id": "Kamu pelajar?",
              "ja": "きみは生徒？"
            },
            {
              "id": "Apakah Anda guru?",
              "ja": "あなたは先生ですか？"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-6a",
          "q": "「わたしは先生ではありません」",
          "a": "Saya bukan guru.",
          "wrong": [
            "Saya tidak guru.",
            "Saya guru bukan.",
            "Saya tidak bukan guru.",
            "Tidak saya guru.",
            "Saya guru tidak.",
            "Saya ya guru.",
            "Bukan guru saya saya."
          ]
        },
        {
          "g": "g1-6a",
          "q": "「わたしはねむくない」",
          "a": "Saya tidak mengantuk.",
          "wrong": [
            "Saya bukan mengantuk.",
            "Saya mengantuk tidak.",
            "Tidak saya mengantuk.",
            "Saya ya mengantuk.",
            "Saya mengantuk bukan bukan.",
            "Bukan mengantuk saya.",
            "Saya tidak bukan mengantuk."
          ]
        },
        {
          "g": "g1-6b",
          "q": "「あなたは生徒ですか？」「はい」と答えるなら？",
          "a": "Ya",
          "wrong": [
            "Tidak",
            "Bukan",
            "Mungkin",
            "Juga",
            "Sama-sama",
            "Maaf",
            "Permisi"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは先生ではありません。",
          "tokens": [
            "Saya",
            "bukan",
            "guru."
          ],
          "g": "g1-6a"
        },
        {
          "ja": "わたしはねむくない。",
          "tokens": [
            "Saya",
            "tidak",
            "mengantuk."
          ],
          "g": "g1-6a"
        },
        {
          "ja": "わたしも日本人です。",
          "tokens": [
            "Saya",
            "juga",
            "orang",
            "Jepang."
          ]
        }
      ]
    },
    {
      "id": "1-7",
      "title": "第1章のまとめ会話",
      "sub": "Percakapan Pertama",
      "talk": [
        "……ここまでの言葉で、もう初めての人とお話しできる。",
        "名前、出身、住んでいるところ。この3つが言えたら、自己紹介はばっちり。",
        "dari は「～から」、di は「～に・で」。場所の前につける。"
      ],
      "words": [
        {
          "w": "Kenalkan",
          "yomi": "クナルカン",
          "ja": "紹介します・はじめまして",
          "ex": "Kenalkan, nama saya Bulan.",
          "exJa": "はじめまして、Bulan です。",
          "note": "自己紹介の最初に言う",
          "gen": "greet"
        },
        {
          "w": "dari",
          "yomi": "ダリ",
          "ja": "～から",
          "ex": "Saya dari Jepang.",
          "exJa": "わたしは日本から来ました（日本出身です）。",
          "gen": "grammar"
        },
        {
          "w": "dari mana",
          "yomi": "ダリ マナ",
          "ja": "どこから",
          "ex": "Kamu dari mana?",
          "exJa": "どこから来たの？（出身は？）",
          "gen": "question"
        },
        {
          "w": "tinggal",
          "yomi": "ティンガル",
          "ja": "住む",
          "ex": "Saya tinggal di Tokyo.",
          "exJa": "わたしは東京に住んでいます。",
          "gen": "verb"
        },
        {
          "w": "di",
          "yomi": "ディ",
          "ja": "～に・～で（場所）",
          "ex": "Saya di sekolah.",
          "exJa": "わたしは学校にいます。",
          "gen": "grammar"
        },
        {
          "w": "Indonesia",
          "yomi": "インドネシア",
          "ja": "インドネシア",
          "ex": "Dia dari Indonesia.",
          "exJa": "あの人はインドネシア出身です。",
          "gen": "place"
        },
        {
          "w": "Jepang",
          "yomi": "ジュパン",
          "ja": "日本",
          "ex": "Saya tinggal di Jepang.",
          "exJa": "わたしは日本に住んでいます。",
          "gen": "place"
        },
        {
          "w": "sekolah",
          "yomi": "スコラ",
          "ja": "学校",
          "ex": "Saya di sekolah.",
          "exJa": "わたしは学校にいます。",
          "gen": "place"
        }
      ],
      "grammar": [
        {
          "id": "g1-7a",
          "title": "出身のたずね方",
          "body": "「どこから？」は dari mana。Kamu dari mana?（きみはどこから？）と聞かれたら Saya dari ～（わたしは～から）と答える。出身地をたずねる決まり文句。",
          "ex": [
            {
              "id": "Anda dari mana?",
              "ja": "どちらのご出身ですか？"
            },
            {
              "id": "Saya dari Jepang.",
              "ja": "日本からです。"
            }
          ]
        },
        {
          "id": "g1-7b",
          "title": "di ＋ 場所",
          "body": "di は「～に・～で」。場所の前につける。tinggal di ～ で「～に住んでいる」。",
          "ex": [
            {
              "id": "Saya tinggal di Osaka.",
              "ja": "わたしは大阪に住んでいます。"
            },
            {
              "id": "Dia di rumah.",
              "ja": "あの人は家にいます。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g1-7a",
          "q": "「どこの出身？」",
          "a": "Kamu dari mana?",
          "wrong": [
            "Kamu di mana?",
            "Kamu ke mana?",
            "Dari mana kamu nama?",
            "Kamu siapa?",
            "Mana kamu dari?",
            "Kamu apa kabar?",
            "Kamu dari siapa?"
          ]
        },
        {
          "g": "g1-7b",
          "q": "「東京に住んでいます」",
          "a": "Saya tinggal di Tokyo.",
          "wrong": [
            "Saya tinggal ke Tokyo.",
            "Saya tinggal dari Tokyo.",
            "Saya di tinggal Tokyo.",
            "Tokyo tinggal saya.",
            "Saya Tokyo tinggal.",
            "Tinggal saya di Tokyo.",
            "Saya tinggal Tokyo di."
          ]
        },
        {
          "g": "g1-7a",
          "q": "「日本出身です」",
          "a": "Saya dari Jepang.",
          "wrong": [
            "Saya di Jepang dari.",
            "Saya ke Jepang.",
            "Jepang dari saya.",
            "Saya dari Indonesia.",
            "Saya Jepang dari.",
            "Dari saya Jepang.",
            "Saya orang dari."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは日本出身です。",
          "tokens": [
            "Saya",
            "dari",
            "Jepang."
          ],
          "g": "g1-7a"
        },
        {
          "ja": "わたしは東京に住んでいます。",
          "tokens": [
            "Saya",
            "tinggal",
            "di",
            "Tokyo."
          ],
          "g": "g1-7b"
        },
        {
          "ja": "はじめまして、わたしの名前は Bulan です。",
          "tokens": [
            "Kenalkan,",
            "nama",
            "saya",
            "Bulan."
          ]
        }
      ]
    },
    {
      "id": "2-1",
      "title": "1〜10",
      "sub": "Satu sampai Sepuluh",
      "talk": [
        "……数字。お店でも、時間でも、年齢でも使う。毎日使う。",
        "数のあとに名詞をつければ「～つの○○」。複数でも名詞の形は変わらないから楽。"
      ],
      "words": [
        {
          "w": "satu",
          "yomi": "サトゥ",
          "ja": "1",
          "ex": "Satu kopi, ya.",
          "exJa": "コーヒーを1つね。",
          "gen": "num"
        },
        {
          "w": "dua",
          "yomi": "ドゥア",
          "ja": "2",
          "ex": "Dua buku.",
          "exJa": "本2冊。",
          "gen": "num"
        },
        {
          "w": "tiga",
          "yomi": "ティガ",
          "ja": "3",
          "ex": "Tiga teman.",
          "exJa": "友だち3人。",
          "gen": "num"
        },
        {
          "w": "empat",
          "yomi": "ウンパッ",
          "ja": "4",
          "ex": "Empat orang.",
          "exJa": "4人。",
          "gen": "num"
        },
        {
          "w": "lima",
          "yomi": "リマ",
          "ja": "5",
          "ex": "Lima menit.",
          "exJa": "5分。",
          "gen": "num"
        },
        {
          "w": "tujuh",
          "yomi": "トゥジュ",
          "ja": "7",
          "ex": "Tujuh hari.",
          "exJa": "7日間。",
          "gen": "num"
        },
        {
          "w": "delapan",
          "yomi": "ドゥラパン",
          "ja": "8",
          "ex": "Delapan jam.",
          "exJa": "8時間。",
          "gen": "num"
        },
        {
          "w": "sembilan",
          "yomi": "スンビラン",
          "ja": "9",
          "ex": "Sembilan kucing.",
          "exJa": "ネコ9匹。",
          "gen": "num"
        },
        {
          "w": "sepuluh",
          "yomi": "スプル",
          "ja": "10",
          "ex": "Sepuluh ribu.",
          "exJa": "1万（10千）。",
          "gen": "num"
        }
      ],
      "grammar": [
        {
          "id": "g2-1a",
          "title": "数 ＋ 名詞",
          "body": "数字を名詞の前に置くだけで「～つの○○」になる。2つ以上でも名詞の形は変わらない（英語みたいに s をつけない）。6 は enam（1-1 で出たね）。",
          "ex": [
            {
              "id": "dua buku",
              "ja": "本2冊"
            },
            {
              "id": "tiga orang",
              "ja": "3人"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-1a",
          "q": "3",
          "a": "tiga",
          "wrong": [
            "dua",
            "empat",
            "lima",
            "tujuh",
            "delapan",
            "satu",
            "sembilan"
          ]
        },
        {
          "g": "g2-1a",
          "q": "8",
          "a": "delapan",
          "wrong": [
            "sembilan",
            "tujuh",
            "enam",
            "empat",
            "lima",
            "dua",
            "tiga"
          ]
        },
        {
          "g": "g2-1a",
          "q": "「本2冊」",
          "a": "dua buku",
          "wrong": [
            "buku dua",
            "dua bukus",
            "buku-buku dua",
            "dua-dua buku",
            "satu buku",
            "tiga buku",
            "dua buku-buku buku"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "コーヒー2つ。",
          "tokens": [
            "Dua",
            "kopi."
          ],
          "g": "g2-1a"
        },
        {
          "ja": "1、2、3。",
          "tokens": [
            "Satu,",
            "dua,",
            "tiga."
          ]
        }
      ]
    },
    {
      "id": "2-2",
      "title": "11〜100",
      "sub": "Belas dan Puluh",
      "talk": [
        "10より大きい数は、組み合わせで作る。覚えることは少ない。",
        "11〜19 は belas、20、30… は puluh。100 は seratus。"
      ],
      "words": [
        {
          "w": "sebelas",
          "yomi": "スブラス",
          "ja": "11",
          "ex": "Sebelas orang.",
          "exJa": "11人。",
          "note": "11 だけ特別な形",
          "gen": "num"
        },
        {
          "w": "dua belas",
          "yomi": "ドゥア ブラス",
          "ja": "12",
          "ex": "Bulan Desember bulan dua belas.",
          "exJa": "12月は12番目の月。",
          "gen": "num"
        },
        {
          "w": "lima belas",
          "yomi": "リマ ブラス",
          "ja": "15",
          "ex": "Lima belas menit.",
          "exJa": "15分。",
          "gen": "num"
        },
        {
          "w": "dua puluh",
          "yomi": "ドゥア プル",
          "ja": "20",
          "ex": "Dua puluh tahun.",
          "exJa": "20年（20歳）。",
          "gen": "num"
        },
        {
          "w": "dua puluh lima",
          "yomi": "ドゥア プル リマ",
          "ja": "25",
          "ex": "Tanggal dua puluh lima.",
          "exJa": "25日。",
          "gen": "num"
        },
        {
          "w": "tiga puluh",
          "yomi": "ティガ プル",
          "ja": "30",
          "ex": "Tiga puluh menit.",
          "exJa": "30分。",
          "gen": "num"
        },
        {
          "w": "sembilan puluh sembilan",
          "yomi": "スンビラン プル スンビラン",
          "ja": "99",
          "ex": "Sembilan puluh sembilan buku.",
          "exJa": "本99冊。",
          "gen": "num"
        },
        {
          "w": "seratus",
          "yomi": "スラトゥス",
          "ja": "100",
          "ex": "Seratus orang.",
          "exJa": "100人。",
          "gen": "num"
        }
      ],
      "grammar": [
        {
          "id": "g2-2a",
          "title": "belas（11〜19）",
          "body": "11〜19 は「数＋belas」。12 = dua belas、19 = sembilan belas。ただし 11 だけは sebelas（se = 1）。",
          "ex": [
            {
              "id": "tiga belas",
              "ja": "13"
            },
            {
              "id": "sebelas",
              "ja": "11"
            }
          ]
        },
        {
          "id": "g2-2b",
          "title": "puluh（×10）と seratus",
          "body": "20、30… は「数＋puluh」。そのあとに1けた目を続ける：25 = dua puluh lima。10 は sepuluh、100 は seratus（se = 1）。",
          "ex": [
            {
              "id": "empat puluh",
              "ja": "40"
            },
            {
              "id": "seratus",
              "ja": "100"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-2a",
          "q": "13",
          "a": "tiga belas",
          "wrong": [
            "tiga puluh",
            "sebelas",
            "tiga ratus",
            "dua belas",
            "tiga satu",
            "satu tiga",
            "empat belas"
          ]
        },
        {
          "g": "g2-2b",
          "q": "40",
          "a": "empat puluh",
          "wrong": [
            "empat belas",
            "empat ratus",
            "sepuluh empat",
            "empat sepuluh",
            "lima puluh",
            "tiga puluh",
            "puluh empat"
          ]
        },
        {
          "g": "g2-2b",
          "q": "100",
          "a": "seratus",
          "wrong": [
            "satu ratus",
            "sepuluh puluh",
            "seribu",
            "sepuluh",
            "sebelas",
            "satu puluh",
            "dua ratus"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "21",
          "tokens": [
            "dua",
            "puluh",
            "satu"
          ],
          "g": "g2-2b"
        },
        {
          "ja": "15",
          "tokens": [
            "lima",
            "belas"
          ],
          "g": "g2-2a"
        }
      ]
    },
    {
      "id": "2-3",
      "title": "年齢と電話番号",
      "sub": "Umur dan Nomor",
      "talk": [
        "年齢を聞くときは berapa。「いくつ？」「いくら？」の両方に使える便利な言葉。",
        "電話番号は数字を1つずつ読む。0 は nol か kosong。"
      ],
      "words": [
        {
          "w": "umur",
          "yomi": "ウムル",
          "ja": "年齢",
          "ex": "Umur saya empat belas tahun.",
          "exJa": "わたしは14歳です。",
          "gen": "people"
        },
        {
          "w": "tahun",
          "yomi": "タフン",
          "ja": "年・～歳",
          "ex": "Umur dia lima tahun.",
          "exJa": "あの子は5歳です。",
          "gen": "time"
        },
        {
          "w": "berapa",
          "yomi": "ブラパ",
          "ja": "いくつ・いくら",
          "ex": "Berapa umur kamu?",
          "exJa": "きみは何歳？",
          "gen": "question"
        },
        {
          "w": "nomor telepon",
          "yomi": "ノモル テレポン",
          "ja": "電話番号",
          "ex": "Berapa nomor telepon kamu?",
          "exJa": "電話番号は何番？",
          "gen": "things"
        },
        {
          "w": "HP",
          "yomi": "ハーペー",
          "ja": "携帯電話・スマホ",
          "ex": "Ini HP saya.",
          "exJa": "これはわたしのスマホです。",
          "note": "handphone の略",
          "gen": "things"
        },
        {
          "w": "nol",
          "yomi": "ノル",
          "ja": "0",
          "ex": "Nol delapan satu.",
          "exJa": "0、8、1。",
          "gen": "num"
        },
        {
          "w": "kosong",
          "yomi": "コソン",
          "ja": "0（電話番号で）・からっぽ",
          "ex": "Kosong delapan satu dua.",
          "exJa": "0、8、1、2。",
          "note": "「からっぽ」という意味も",
          "gen": "num"
        }
      ],
      "grammar": [
        {
          "id": "g2-3a",
          "title": "年齢の言い方",
          "body": "「Umur saya ～ tahun.」で「わたしは～歳です」。聞くときは「Berapa umur kamu?」。berapa は数や量をたずねる言葉。",
          "ex": [
            {
              "id": "Berapa umur kamu?",
              "ja": "きみは何歳？"
            },
            {
              "id": "Umur saya empat belas tahun.",
              "ja": "14歳です。"
            }
          ]
        },
        {
          "id": "g2-3b",
          "title": "電話番号の読み方",
          "body": "電話番号は数字を1つずつ読む。0 は nol でも kosong でもいい。",
          "ex": [
            {
              "id": "kosong delapan satu",
              "ja": "081"
            },
            {
              "id": "nol sembilan",
              "ja": "09"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-3a",
          "q": "「何歳？」",
          "a": "Berapa umur kamu?",
          "wrong": [
            "Siapa umur kamu?",
            "Berapa nama kamu?",
            "Umur berapa kamu nama?",
            "Kamu berapa tahun nama?",
            "Dari mana umur kamu?",
            "Berapa kabar kamu?",
            "Kapan umur kamu?"
          ]
        },
        {
          "g": "g2-3a",
          "q": "「わたしは14歳です」",
          "a": "Umur saya empat belas tahun.",
          "wrong": [
            "Umur saya empat puluh tahun.",
            "Umur saya empat tahun.",
            "Saya umur empat belas.",
            "Tahun saya empat belas umur.",
            "Umur saya sebelas tahun.",
            "Umur saya tiga belas tahun.",
            "Empat belas umur saya tahun."
          ]
        },
        {
          "g": "g2-3b",
          "q": "電話番号の「0」の言い方（もう1つは nol）",
          "a": "kosong",
          "wrong": [
            "satu",
            "sepuluh",
            "seratus",
            "sebelas",
            "nomor",
            "telepon",
            "tahun"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは14歳です。",
          "tokens": [
            "Umur",
            "saya",
            "empat",
            "belas",
            "tahun."
          ],
          "g": "g2-3a"
        },
        {
          "ja": "きみの電話番号は何番？",
          "tokens": [
            "Berapa",
            "nomor",
            "telepon",
            "kamu?"
          ]
        }
      ]
    },
    {
      "id": "2-4",
      "title": "曜日",
      "sub": "Hari",
      "talk": [
        "曜日。月曜日から順番に覚えよう。",
        "Minggu は「日曜日」と「週」の2つの意味がある。……ちょっとまぎらわしい。"
      ],
      "words": [
        {
          "w": "Senin",
          "yomi": "スニン",
          "ja": "月曜日",
          "ex": "Hari ini hari Senin.",
          "exJa": "今日は月曜日。",
          "gen": "time"
        },
        {
          "w": "Selasa",
          "yomi": "スラサ",
          "ja": "火曜日",
          "ex": "Besok hari Selasa.",
          "exJa": "明日は火曜日。",
          "gen": "time"
        },
        {
          "w": "Rabu",
          "yomi": "ラブ",
          "ja": "水曜日",
          "ex": "Hari Rabu saya sibuk.",
          "exJa": "水曜日は忙しい。",
          "gen": "time"
        },
        {
          "w": "Kamis",
          "yomi": "カミス",
          "ja": "木曜日",
          "ex": "Hari Kamis ada ujian.",
          "exJa": "木曜日はテストがある。",
          "gen": "time"
        },
        {
          "w": "Jumat",
          "yomi": "ジュマッ",
          "ja": "金曜日",
          "ex": "Hari Jumat saya senang.",
          "exJa": "金曜日はうれしい。",
          "gen": "time"
        },
        {
          "w": "Sabtu",
          "yomi": "サブトゥ",
          "ja": "土曜日",
          "ex": "Sabtu saya libur.",
          "exJa": "土曜日は休み。",
          "gen": "time"
        },
        {
          "w": "Minggu",
          "yomi": "ミング",
          "ja": "日曜日・週",
          "ex": "Hari Minggu saya tidur.",
          "exJa": "日曜日は寝ている。",
          "gen": "time"
        },
        {
          "w": "hari ini",
          "yomi": "ハリ イニ",
          "ja": "今日",
          "ex": "Hari ini hari apa?",
          "exJa": "今日は何曜日？",
          "gen": "time"
        },
        {
          "w": "besok",
          "yomi": "ベソッ",
          "ja": "明日",
          "ex": "Sampai jumpa besok!",
          "exJa": "また明日！",
          "gen": "time"
        }
      ],
      "grammar": [
        {
          "id": "g2-4a",
          "title": "「hari ＋ 曜日」と「何曜日？」",
          "body": "曜日の前に hari（日）をつけることが多い：hari Senin（月曜日）。「今日は何曜日？」は Hari ini hari apa?",
          "ex": [
            {
              "id": "Hari ini hari apa?",
              "ja": "今日は何曜日？"
            },
            {
              "id": "Hari ini hari Jumat.",
              "ja": "今日は金曜日。"
            }
          ]
        },
        {
          "id": "g2-4b",
          "title": "Minggu の2つの意味",
          "body": "Minggu は「日曜日」と「週」。hari Minggu なら日曜日、minggu ini なら「今週」。",
          "ex": [
            {
              "id": "hari Minggu",
              "ja": "日曜日"
            },
            {
              "id": "minggu ini",
              "ja": "今週"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-4a",
          "q": "金曜日",
          "a": "Jumat",
          "wrong": [
            "Kamis",
            "Sabtu",
            "Rabu",
            "Selasa",
            "Senin",
            "Minggu",
            "Jumpa"
          ]
        },
        {
          "g": "g2-4a",
          "q": "「今日は何曜日？」",
          "a": "Hari ini hari apa?",
          "wrong": [
            "Hari ini apa kabar?",
            "Apa hari ini hari?",
            "Hari apa ini hari?",
            "Besok hari apa?",
            "Hari ini jam berapa?",
            "Hari ini siapa?",
            "Kemarin hari apa?"
          ]
        },
        {
          "g": "g2-4b",
          "q": "月曜日の次の日",
          "a": "Selasa",
          "wrong": [
            "Senin",
            "Rabu",
            "Kamis",
            "Jumat",
            "Sabtu",
            "Minggu",
            "Selamat"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "今日は月曜日。",
          "tokens": [
            "Hari",
            "ini",
            "hari",
            "Senin."
          ],
          "g": "g2-4a"
        },
        {
          "ja": "明日は土曜日。",
          "tokens": [
            "Besok",
            "hari",
            "Sabtu."
          ]
        }
      ]
    },
    {
      "id": "2-5",
      "title": "時刻",
      "sub": "Jam Berapa?",
      "talk": [
        "時間の言い方。jam のあとに数字をつけるだけ。",
        "……ひとつだけ注意。setengah（半分）は「次の時刻の半分前」。setengah tujuh は 6時半。7時半じゃない。"
      ],
      "words": [
        {
          "w": "jam",
          "yomi": "ジャム",
          "ja": "～時・時計・時間",
          "ex": "Sekarang jam tujuh.",
          "exJa": "今7時です。",
          "gen": "time"
        },
        {
          "w": "menit",
          "yomi": "ムニッ",
          "ja": "～分",
          "ex": "Sepuluh menit lagi.",
          "exJa": "あと10分。",
          "gen": "time"
        },
        {
          "w": "sekarang",
          "yomi": "スカラン",
          "ja": "今",
          "ex": "Jam berapa sekarang?",
          "exJa": "今何時？",
          "gen": "time"
        },
        {
          "w": "setengah",
          "yomi": "ストゥンガ",
          "ja": "半分",
          "ex": "Sekarang setengah tujuh.",
          "exJa": "今6時半です。",
          "note": "次の時刻の「半分前」",
          "gen": "time"
        },
        {
          "w": "lewat",
          "yomi": "レワッ",
          "ja": "～過ぎ",
          "ex": "Jam tiga lewat sepuluh.",
          "exJa": "3時10分。",
          "gen": "time"
        },
        {
          "w": "kurang",
          "yomi": "クラン",
          "ja": "～前・足りない",
          "ex": "Jam lima kurang lima.",
          "exJa": "5時5分前（4時55分）。",
          "gen": "time"
        },
        {
          "w": "pagi",
          "yomi": "パギ",
          "ja": "朝",
          "ex": "Jam enam pagi.",
          "exJa": "朝6時。",
          "gen": "time"
        },
        {
          "w": "malam",
          "yomi": "マラム",
          "ja": "夜",
          "ex": "Jam sembilan malam.",
          "exJa": "夜9時。",
          "gen": "time"
        }
      ],
      "grammar": [
        {
          "id": "g2-5a",
          "title": "jam ＋ 数",
          "body": "「jam ＋数」で「～時」。「今何時？」は Jam berapa sekarang?。Berapa jam? だと「何時間？」になるので注意。",
          "ex": [
            {
              "id": "Jam berapa sekarang?",
              "ja": "今何時？"
            },
            {
              "id": "Berapa jam?",
              "ja": "何時間？"
            }
          ]
        },
        {
          "id": "g2-5b",
          "title": "setengah・lewat・kurang",
          "body": "setengah ＋次の時刻＝半（setengah tujuh＝6:30）。lewat＝～分過ぎ（jam tiga lewat sepuluh＝3:10）。kurang＝～分前（jam lima kurang lima＝4:55）。",
          "ex": [
            {
              "id": "setengah delapan",
              "ja": "7時半"
            },
            {
              "id": "jam dua lewat lima belas",
              "ja": "2時15分"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-5b",
          "q": "6時半",
          "a": "setengah tujuh",
          "wrong": [
            "setengah enam",
            "enam setengah",
            "jam enam",
            "jam tujuh",
            "tujuh setengah",
            "lewat enam",
            "kurang tujuh"
          ]
        },
        {
          "g": "g2-5a",
          "q": "「今何時？」",
          "a": "Jam berapa sekarang?",
          "wrong": [
            "Berapa jam sekarang?",
            "Sekarang hari apa?",
            "Jam apa sekarang?",
            "Berapa umur sekarang?",
            "Sekarang jam siapa?",
            "Di mana jam sekarang?",
            "Jam sekarang dari mana?"
          ]
        },
        {
          "g": "g2-5b",
          "q": "3時10分",
          "a": "jam tiga lewat sepuluh",
          "wrong": [
            "jam tiga kurang sepuluh",
            "jam sepuluh lewat tiga",
            "setengah tiga",
            "jam tiga setengah",
            "jam tiga sepuluh lewat",
            "lewat tiga jam sepuluh",
            "jam tiga belas"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "今7時です。",
          "tokens": [
            "Sekarang",
            "jam",
            "tujuh."
          ],
          "g": "g2-5a"
        },
        {
          "ja": "今何時？",
          "tokens": [
            "Jam",
            "berapa",
            "sekarang?"
          ],
          "g": "g2-5a"
        }
      ]
    },
    {
      "id": "2-6",
      "title": "月と日付",
      "sub": "Bulan dan Tanggal",
      "talk": [
        "……bulan は「月」。空の月も、カレンダーの月も bulan。わたしの名前と同じ。",
        "日付は「日・月・年」の順番。日本と逆。"
      ],
      "words": [
        {
          "w": "bulan",
          "yomi": "ブラン",
          "ja": "月（空の月・暦の月）",
          "ex": "Bulan ini bulan Desember.",
          "exJa": "今月は12月。",
          "gen": "nature"
        },
        {
          "w": "tanggal",
          "yomi": "タンガル",
          "ja": "日付・～日",
          "ex": "Hari ini tanggal berapa?",
          "exJa": "今日は何日？",
          "gen": "time"
        },
        {
          "w": "ulang tahun",
          "yomi": "ウラン タフン",
          "ja": "誕生日",
          "ex": "Selamat ulang tahun!",
          "exJa": "お誕生日おめでとう！",
          "gen": "time"
        },
        {
          "w": "kapan",
          "yomi": "カパン",
          "ja": "いつ",
          "ex": "Kapan ulang tahun kamu?",
          "exJa": "誕生日はいつ？",
          "gen": "question"
        },
        {
          "w": "Januari",
          "yomi": "ジャヌアリ",
          "ja": "1月",
          "ex": "Bulan Januari dingin.",
          "exJa": "1月は寒い。",
          "gen": "time"
        },
        {
          "w": "Maret",
          "yomi": "マルッ",
          "ja": "3月",
          "ex": "Ulang tahun saya bulan Maret.",
          "exJa": "わたしの誕生日は3月。",
          "gen": "time"
        },
        {
          "w": "Agustus",
          "yomi": "アグストゥス",
          "ja": "8月",
          "ex": "Tanggal tujuh belas Agustus.",
          "exJa": "8月17日（インドネシアの独立記念日）。",
          "gen": "time"
        },
        {
          "w": "Desember",
          "yomi": "デセンブル",
          "ja": "12月",
          "ex": "Tanggal dua puluh lima Desember.",
          "exJa": "12月25日。",
          "gen": "time"
        }
      ],
      "grammar": [
        {
          "id": "g2-6a",
          "title": "日付は「日・月・年」",
          "body": "日付は tanggal ＋日 ＋月 ＋年の順。12月25日は tanggal dua puluh lima Desember。月の名前は英語に似ている（Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember）。",
          "ex": [
            {
              "id": "tanggal satu Januari",
              "ja": "1月1日"
            },
            {
              "id": "tanggal tujuh belas Agustus",
              "ja": "8月17日"
            }
          ]
        },
        {
          "id": "g2-6b",
          "title": "bulan の2つの意味",
          "body": "bulan は空の「月」と、カレンダーの「月」。bulan ini＝今月、bulan depan＝来月。",
          "ex": [
            {
              "id": "Bulan itu indah.",
              "ja": "あの月はきれい。"
            },
            {
              "id": "bulan depan",
              "ja": "来月"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-6a",
          "q": "12月25日",
          "a": "tanggal dua puluh lima Desember",
          "wrong": [
            "tanggal dua puluh lima Oktober",
            "tanggal dua belas Mei",
            "bulan dua puluh lima Desember",
            "tanggal lima puluh dua Desember",
            "tanggal dua puluh Desember",
            "tanggal dua puluh lima November",
            "tanggal lima Desember"
          ]
        },
        {
          "g": "g2-6a",
          "q": "「誕生日はいつ？」",
          "a": "Kapan ulang tahun kamu?",
          "wrong": [
            "Berapa ulang tahun kamu?",
            "Siapa ulang tahun kamu?",
            "Kapan umur kamu?",
            "Ulang kapan tahun kamu?",
            "Hari apa umur kamu?",
            "Dari mana ulang tahun kamu?",
            "Kapan kamu tahun ulang?"
          ]
        },
        {
          "g": "g2-6a",
          "q": "8月",
          "a": "Agustus",
          "wrong": [
            "Oktober",
            "Juli",
            "Juni",
            "April",
            "Maret",
            "Mei",
            "Januari"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "誕生日はいつ？",
          "tokens": [
            "Kapan",
            "ulang",
            "tahun",
            "kamu?"
          ],
          "g": "g2-6a"
        },
        {
          "ja": "わたしの誕生日は3月。",
          "tokens": [
            "Ulang",
            "tahun",
            "saya",
            "bulan",
            "Maret."
          ]
        }
      ]
    },
    {
      "id": "2-7",
      "title": "第2章のまとめ会話",
      "sub": "Kapan Kamu Libur?",
      "talk": [
        "予定の話をしてみよう。「いつひま？」「来週の土曜日」みたいな会話。",
        "時をあらわす言葉は、文の最初か最後に置けばいい。"
      ],
      "words": [
        {
          "w": "lusa",
          "yomi": "ルサ",
          "ja": "あさって",
          "ex": "Lusa saya libur.",
          "exJa": "あさっては休み。",
          "gen": "time"
        },
        {
          "w": "kemarin",
          "yomi": "クマリン",
          "ja": "昨日",
          "ex": "Kemarin hari Minggu.",
          "exJa": "昨日は日曜日だった。",
          "gen": "time"
        },
        {
          "w": "minggu depan",
          "yomi": "ミング ドゥパン",
          "ja": "来週",
          "ex": "Minggu depan ada ujian.",
          "exJa": "来週テストがある。",
          "gen": "time"
        },
        {
          "w": "akhir pekan",
          "yomi": "アヒル プカン",
          "ja": "週末",
          "ex": "Akhir pekan kamu sibuk?",
          "exJa": "週末は忙しい？",
          "gen": "time"
        },
        {
          "w": "libur",
          "yomi": "リブル",
          "ja": "休み",
          "ex": "Besok saya libur.",
          "exJa": "明日は休み。",
          "gen": "time"
        },
        {
          "w": "sibuk",
          "yomi": "シブッ",
          "ja": "忙しい",
          "ex": "Hari ini saya sibuk.",
          "exJa": "今日は忙しい。",
          "gen": "adj"
        },
        {
          "w": "nanti",
          "yomi": "ナンティ",
          "ja": "あとで",
          "ex": "Sampai nanti!",
          "exJa": "またあとでね！",
          "gen": "time"
        }
      ],
      "grammar": [
        {
          "id": "g2-7a",
          "title": "時の言葉の置き場所",
          "body": "「明日」「来週」などは文の最初か最後に置く。動詞の形は変わらない。",
          "ex": [
            {
              "id": "Besok saya sibuk.",
              "ja": "明日、わたしは忙しい。"
            },
            {
              "id": "Saya libur hari Sabtu.",
              "ja": "わたしは土曜日休み。"
            }
          ]
        },
        {
          "id": "g2-7b",
          "title": "～の次・～の前",
          "body": "depan は「前・次の」、lalu は「この前の」。minggu depan＝来週、minggu lalu＝先週、bulan depan＝来月。",
          "ex": [
            {
              "id": "minggu depan",
              "ja": "来週"
            },
            {
              "id": "bulan lalu",
              "ja": "先月"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g2-7b",
          "q": "「来週の土曜日」",
          "a": "hari Sabtu minggu depan",
          "wrong": [
            "minggu depan Sabtu hari",
            "hari Sabtu minggu lalu",
            "hari Senin minggu depan",
            "depan minggu hari Sabtu",
            "hari Minggu depan Sabtu",
            "Sabtu hari depan minggu",
            "besok hari Sabtu"
          ]
        },
        {
          "g": "g2-7a",
          "q": "あさって",
          "a": "lusa",
          "wrong": [
            "besok",
            "kemarin",
            "hari ini",
            "nanti",
            "sekarang",
            "minggu",
            "tahun"
          ]
        },
        {
          "g": "g2-7a",
          "q": "忙しい",
          "a": "sibuk",
          "wrong": [
            "libur",
            "mengantuk",
            "baik",
            "senang",
            "besok",
            "nanti",
            "betul"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "明日、わたしは忙しい。",
          "tokens": [
            "Besok",
            "saya",
            "sibuk."
          ],
          "g": "g2-7a"
        },
        {
          "ja": "またあとでね。",
          "tokens": [
            "Sampai",
            "nanti."
          ]
        }
      ]
    },
    {
      "id": "3-1",
      "title": "家族",
      "sub": "Keluarga",
      "talk": [
        "家族の言葉。kakak（年上）と adik（年下）は、男女で同じ言葉を使う。",
        "「わたしの母」は ibu saya。もう覚えてるよね、説明する言葉はうしろ。"
      ],
      "words": [
        {
          "w": "keluarga",
          "yomi": "クルアルガ",
          "ja": "家族",
          "ex": "Ini keluarga saya.",
          "exJa": "これはわたしの家族です。",
          "gen": "people"
        },
        {
          "w": "ayah",
          "yomi": "アヤ",
          "ja": "父・お父さん",
          "ex": "Ayah saya guru.",
          "exJa": "わたしの父は先生です。",
          "gen": "people"
        },
        {
          "w": "ibu",
          "yomi": "イブ",
          "ja": "母・お母さん",
          "ex": "Ibu saya baik.",
          "exJa": "わたしの母はやさしい。",
          "note": "年上の女性への呼びかけ Bu もここから",
          "gen": "people"
        },
        {
          "w": "kakak",
          "yomi": "カカッ",
          "ja": "兄・姉",
          "ex": "Kakak saya pelajar SMA.",
          "exJa": "わたしの兄（姉）は高校生です。",
          "note": "年上のきょうだい（男女同じ）",
          "gen": "people"
        },
        {
          "w": "adik",
          "yomi": "アディッ",
          "ja": "弟・妹",
          "ex": "Adik saya lucu.",
          "exJa": "わたしの弟（妹）はかわいい。",
          "note": "年下のきょうだい（男女同じ）",
          "gen": "people"
        },
        {
          "w": "kakek",
          "yomi": "カケッ",
          "ja": "おじいさん",
          "ex": "Kakek saya tinggal di Osaka.",
          "exJa": "わたしのおじいさんは大阪に住んでいます。",
          "gen": "people"
        },
        {
          "w": "nenek",
          "yomi": "ネネッ",
          "ja": "おばあさん",
          "ex": "Nenek saya suka teh.",
          "exJa": "わたしのおばあさんはお茶が好き。",
          "gen": "people"
        },
        {
          "w": "anak",
          "yomi": "アナッ",
          "ja": "子ども",
          "ex": "Dia anak saya.",
          "exJa": "この子はわたしの子どもです。",
          "gen": "people"
        }
      ],
      "grammar": [
        {
          "id": "g3-1a",
          "title": "男女を分けたいとき",
          "body": "kakak・adik・anak は男女どちらにも使う。分けたいときは laki-laki（男）、perempuan（女）をうしろにつける。adik perempuan＝妹、kakak laki-laki＝兄。",
          "ex": [
            {
              "id": "adik perempuan",
              "ja": "妹"
            },
            {
              "id": "kakak laki-laki",
              "ja": "兄"
            }
          ]
        },
        {
          "id": "g3-1b",
          "title": "「わたしの○○」",
          "body": "持ち主はうしろにつける。ibu saya＝わたしの母、ayah kamu＝きみのお父さん。",
          "ex": [
            {
              "id": "ibu saya",
              "ja": "わたしの母"
            },
            {
              "id": "adik dia",
              "ja": "あの人の弟（妹）"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-1b",
          "q": "「わたしの母」",
          "a": "ibu saya",
          "wrong": [
            "saya ibu",
            "ibu Anda",
            "ayah saya",
            "nenek saya",
            "ibu kamu",
            "anak saya",
            "saya-ibu"
          ]
        },
        {
          "g": "g3-1a",
          "q": "妹",
          "a": "adik perempuan",
          "wrong": [
            "kakak perempuan",
            "adik laki-laki",
            "kakak laki-laki",
            "nenek",
            "ibu",
            "anak laki-laki",
            "perempuan adik"
          ]
        },
        {
          "g": "g3-1a",
          "q": "おじいさん",
          "a": "kakek",
          "wrong": [
            "nenek",
            "ayah",
            "kakak",
            "adik",
            "anak",
            "ibu",
            "keluarga"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしの父は先生です。",
          "tokens": [
            "Ayah",
            "saya",
            "guru."
          ],
          "g": "g3-1b"
        },
        {
          "ja": "これはわたしの家族です。",
          "tokens": [
            "Ini",
            "keluarga",
            "saya."
          ]
        }
      ]
    },
    {
      "id": "3-2",
      "title": "学校",
      "sub": "Sekolah",
      "talk": [
        "学校の言葉。……わたしは図書室にしかいないけど。",
        "「～語」は bahasa ＋国の名前。bahasa Indonesia＝インドネシア語。"
      ],
      "words": [
        {
          "w": "kelas",
          "yomi": "クラス",
          "ja": "クラス・教室・～年生",
          "ex": "Saya kelas dua SMP.",
          "exJa": "わたしは中学2年生です。",
          "gen": "school"
        },
        {
          "w": "murid",
          "yomi": "ムリッ",
          "ja": "生徒・児童",
          "ex": "Dia murid baru.",
          "exJa": "あの子は転校生です。",
          "gen": "school"
        },
        {
          "w": "buku",
          "yomi": "ブク",
          "ja": "本",
          "ex": "Ini buku saya.",
          "exJa": "これはわたしの本です。",
          "gen": "things"
        },
        {
          "w": "pensil",
          "yomi": "ペンシル",
          "ja": "えんぴつ",
          "ex": "Saya punya dua pensil.",
          "exJa": "えんぴつを2本持っている。",
          "gen": "things"
        },
        {
          "w": "tas",
          "yomi": "タス",
          "ja": "かばん",
          "ex": "Tas saya hitam.",
          "exJa": "わたしのかばんは黒い。",
          "gen": "things"
        },
        {
          "w": "pelajaran",
          "yomi": "プラジャラン",
          "ja": "授業・科目",
          "ex": "Pelajaran apa hari ini?",
          "exJa": "今日は何の授業？",
          "gen": "school"
        },
        {
          "w": "bahasa Inggris",
          "yomi": "バハサ イングリス",
          "ja": "英語",
          "ex": "Saya suka bahasa Inggris.",
          "exJa": "英語が好き。",
          "gen": "school"
        },
        {
          "w": "perpustakaan",
          "yomi": "プルプスタカアン",
          "ja": "図書館・図書室",
          "ex": "Bulan ada di perpustakaan.",
          "exJa": "Bulan は図書室にいる。",
          "note": "このサイトの名前にも入っている",
          "gen": "place"
        }
      ],
      "grammar": [
        {
          "id": "g3-2a",
          "title": "bahasa ＋ 国名 ＝ ～語",
          "body": "bahasa は「言語」。bahasa Indonesia（インドネシア語）、bahasa Jepang（日本語）、bahasa Inggris（英語）。",
          "ex": [
            {
              "id": "bahasa Jepang",
              "ja": "日本語"
            },
            {
              "id": "bahasa Indonesia",
              "ja": "インドネシア語"
            }
          ]
        },
        {
          "id": "g3-2b",
          "title": "学校の種類",
          "body": "SD（エスデー）＝小学校、SMP（エスエムペー）＝中学校、SMA（エスエムアー）＝高校。kelas dua SMP＝中学2年。",
          "ex": [
            {
              "id": "Saya kelas dua SMP.",
              "ja": "わたしは中学2年生です。"
            },
            {
              "id": "Kakak saya murid SMA.",
              "ja": "兄（姉）は高校生です。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-2a",
          "q": "日本語",
          "a": "bahasa Jepang",
          "wrong": [
            "Jepang bahasa",
            "orang Jepang",
            "bahasa Inggris",
            "bahasa Indonesia",
            "bahasa Jepun",
            "bahasa Japan",
            "Jepang orang"
          ]
        },
        {
          "g": "g3-2b",
          "q": "高校",
          "a": "SMA",
          "wrong": [
            "SMP",
            "SD",
            "TK",
            "kelas",
            "sekolah",
            "guru",
            "murid"
          ]
        },
        {
          "g": "g3-2b",
          "q": "「わたしは中学2年生です」",
          "a": "Saya kelas dua SMP.",
          "wrong": [
            "Saya kelas dua SMA.",
            "Saya kelas tiga SMP.",
            "Saya SMP dua kelas.",
            "Saya kelas dua SD.",
            "Saya dua kelas SMP.",
            "Kelas saya SMP dua dua.",
            "Saya kelas dua belas SMP."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは中学生です。",
          "tokens": [
            "Saya",
            "murid",
            "SMP."
          ],
          "g": "g3-2b"
        },
        {
          "ja": "これはわたしの本です。",
          "tokens": [
            "Ini",
            "buku",
            "saya."
          ]
        }
      ]
    },
    {
      "id": "3-3",
      "title": "食べ物と飲み物",
      "sub": "Makanan dan Minuman",
      "talk": [
        "食べ物の話。インドネシアの料理は、ご飯と鶏肉が多いんだって。",
        "nasi goreng は「ご飯・炒めた」。説明する言葉がうしろに来るの、もう慣れた？"
      ],
      "words": [
        {
          "w": "nasi",
          "yomi": "ナシ",
          "ja": "ご飯",
          "ex": "Saya suka nasi goreng.",
          "exJa": "ナシゴレン（焼き飯）が好き。",
          "gen": "food"
        },
        {
          "w": "roti",
          "yomi": "ロティ",
          "ja": "パン",
          "ex": "Saya makan roti.",
          "exJa": "わたしはパンを食べる。",
          "gen": "food"
        },
        {
          "w": "air",
          "yomi": "アイル",
          "ja": "水",
          "ex": "Minta air, ya.",
          "exJa": "お水ください。",
          "gen": "food"
        },
        {
          "w": "teh",
          "yomi": "テ",
          "ja": "お茶・紅茶",
          "ex": "Teh ini manis.",
          "exJa": "このお茶は甘い。",
          "gen": "food"
        },
        {
          "w": "ayam",
          "yomi": "アヤム",
          "ja": "鶏肉・ニワトリ",
          "ex": "Ayam goreng enak.",
          "exJa": "フライドチキンはおいしい。",
          "gen": "food"
        },
        {
          "w": "ikan",
          "yomi": "イカン",
          "ja": "魚",
          "ex": "Saya suka ikan.",
          "exJa": "魚が好き。",
          "gen": "food"
        },
        {
          "w": "buah",
          "yomi": "ブア",
          "ja": "果物",
          "ex": "Buah ini manis.",
          "exJa": "この果物は甘い。",
          "gen": "food"
        },
        {
          "w": "enak",
          "yomi": "エナッ",
          "ja": "おいしい",
          "ex": "Enak sekali!",
          "exJa": "すごくおいしい！",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g3-3a",
          "title": "料理名も「名詞＋説明」",
          "body": "goreng は「炒めた・揚げた」。nasi goreng＝ご飯＋炒めた＝焼き飯、ayam goreng＝鶏＋揚げた＝フライドチキン、mi goreng＝焼きそば。",
          "ex": [
            {
              "id": "nasi goreng",
              "ja": "焼き飯"
            },
            {
              "id": "ayam goreng",
              "ja": "フライドチキン"
            }
          ]
        },
        {
          "id": "g3-3b",
          "title": "形容詞だけで文になる",
          "body": "「おいしい！」は Enak! だけでOK。「この～はおいしい」は「名詞＋ini＋enak」。「です」にあたる言葉はいらない。",
          "ex": [
            {
              "id": "Enak!",
              "ja": "おいしい！"
            },
            {
              "id": "Ikan ini enak.",
              "ja": "この魚はおいしい。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-3a",
          "q": "フライドチキン",
          "a": "ayam goreng",
          "wrong": [
            "goreng ayam",
            "nasi goreng",
            "ikan goreng",
            "ayam ikan",
            "goreng nasi",
            "roti ayam",
            "ayam teh"
          ]
        },
        {
          "g": "g3-3b",
          "q": "「このご飯、おいしい！」",
          "a": "Nasi ini enak!",
          "wrong": [
            "Nasi itu tidak enak!",
            "Roti ini enak!",
            "Ikan ini enak!",
            "Nasi ini bukan enak!",
            "Ini enak nasi saya!",
            "Enak ini nasi nasi!",
            "Nasi ini mengantuk!"
          ]
        },
        {
          "g": "g3-3a",
          "q": "水",
          "a": "air",
          "wrong": [
            "teh",
            "kopi",
            "nasi",
            "roti",
            "ikan",
            "ayam",
            "buah"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "このご飯はおいしい。",
          "tokens": [
            "Nasi",
            "ini",
            "enak."
          ],
          "g": "g3-3b"
        },
        {
          "ja": "わたしは魚が好き。",
          "tokens": [
            "Saya",
            "suka",
            "ikan."
          ]
        }
      ]
    },
    {
      "id": "3-4",
      "title": "色",
      "sub": "Warna",
      "talk": [
        "色の言葉。……わたしの好きな色は ungu（むらさき）。",
        "色も、名詞のうしろにつける。tas hitam＝黒いかばん。"
      ],
      "words": [
        {
          "w": "warna",
          "yomi": "ワルナ",
          "ja": "色",
          "ex": "Warna apa?",
          "exJa": "何色？",
          "gen": "color"
        },
        {
          "w": "merah",
          "yomi": "メラ",
          "ja": "赤",
          "ex": "Apel ini merah.",
          "exJa": "このりんごは赤い。",
          "gen": "color"
        },
        {
          "w": "putih",
          "yomi": "プティ",
          "ja": "白",
          "ex": "Bulan putih.",
          "exJa": "月は白い。",
          "gen": "color"
        },
        {
          "w": "hitam",
          "yomi": "ヒタム",
          "ja": "黒",
          "ex": "Kucing saya hitam.",
          "exJa": "わたしのネコは黒い。",
          "gen": "color"
        },
        {
          "w": "biru",
          "yomi": "ビル",
          "ja": "青",
          "ex": "Langit biru.",
          "exJa": "空は青い。",
          "gen": "color"
        },
        {
          "w": "hijau",
          "yomi": "ヒジャウ",
          "ja": "緑",
          "ex": "Daun hijau.",
          "exJa": "葉っぱは緑。",
          "gen": "color"
        },
        {
          "w": "kuning",
          "yomi": "クニン",
          "ja": "黄色",
          "ex": "Pisang kuning.",
          "exJa": "バナナは黄色。",
          "gen": "color"
        },
        {
          "w": "ungu",
          "yomi": "ウング",
          "ja": "むらさき",
          "ex": "Saya suka warna ungu.",
          "exJa": "むらさき色が好き。",
          "gen": "color"
        }
      ],
      "grammar": [
        {
          "id": "g3-4a",
          "title": "色は名詞のうしろ",
          "body": "「黒いかばん」は tas hitam（かばん＋黒）。「かばんは黒い」も Tas itu hitam. で、語順で見分ける。",
          "ex": [
            {
              "id": "tas hitam",
              "ja": "黒いかばん"
            },
            {
              "id": "Tas itu hitam.",
              "ja": "そのかばんは黒い。"
            }
          ]
        },
        {
          "id": "g3-4b",
          "title": "「何色？」",
          "body": "色をたずねるときは Warna apa?（色・何）。答えは色の名前だけでOK。",
          "ex": [
            {
              "id": "Warna apa?",
              "ja": "何色？"
            },
            {
              "id": "Merah.",
              "ja": "赤。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-4a",
          "q": "黒いかばん",
          "a": "tas hitam",
          "wrong": [
            "hitam tas",
            "tas putih",
            "tas merah",
            "tas ungu",
            "hitam-hitam tas",
            "warna tas",
            "tas biru"
          ]
        },
        {
          "g": "g3-4a",
          "q": "むらさき",
          "a": "ungu",
          "wrong": [
            "merah",
            "biru",
            "hijau",
            "kuning",
            "putih",
            "hitam",
            "abu-abu"
          ]
        },
        {
          "g": "g3-4b",
          "q": "「何色？」",
          "a": "Warna apa?",
          "wrong": [
            "Apa kabar?",
            "Berapa warna?",
            "Warna siapa?",
            "Di mana warna?",
            "Kapan warna?",
            "Warna berapa?",
            "Siapa warna?"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしのかばんは黒い。",
          "tokens": [
            "Tas",
            "saya",
            "hitam."
          ],
          "g": "g3-4a"
        },
        {
          "ja": "月は白い。",
          "tokens": [
            "Bulan",
            "putih."
          ]
        }
      ]
    },
    {
      "id": "3-5",
      "title": "動物",
      "sub": "Hewan",
      "talk": [
        "動物の言葉。ネコは kucing。……かわいい。",
        "動物を数えるときは ekor（しっぽ）を使う。dua ekor kucing＝ネコ2匹。"
      ],
      "words": [
        {
          "w": "hewan",
          "yomi": "ヘワン",
          "ja": "動物",
          "ex": "Saya suka hewan.",
          "exJa": "動物が好き。",
          "gen": "animal"
        },
        {
          "w": "kucing",
          "yomi": "クチン",
          "ja": "ネコ",
          "ex": "Kucing itu lucu.",
          "exJa": "あのネコはかわいい。",
          "gen": "animal"
        },
        {
          "w": "anjing",
          "yomi": "アンジン",
          "ja": "イヌ",
          "ex": "Anjing saya besar.",
          "exJa": "うちのイヌは大きい。",
          "gen": "animal"
        },
        {
          "w": "burung",
          "yomi": "ブルン",
          "ja": "鳥",
          "ex": "Burung itu biru.",
          "exJa": "あの鳥は青い。",
          "gen": "animal"
        },
        {
          "w": "kelinci",
          "yomi": "クリンチ",
          "ja": "ウサギ",
          "ex": "Kelinci makan wortel.",
          "exJa": "ウサギはニンジンを食べる。",
          "gen": "animal"
        },
        {
          "w": "gajah",
          "yomi": "ガジャ",
          "ja": "ゾウ",
          "ex": "Gajah sangat besar.",
          "exJa": "ゾウはとても大きい。",
          "gen": "animal"
        },
        {
          "w": "monyet",
          "yomi": "モニェッ",
          "ja": "サル",
          "ex": "Monyet suka pisang.",
          "exJa": "サルはバナナが好き。",
          "gen": "animal"
        },
        {
          "w": "harimau",
          "yomi": "ハリマウ",
          "ja": "トラ",
          "ex": "Harimau Sumatra.",
          "exJa": "スマトラトラ。",
          "gen": "animal"
        }
      ],
      "grammar": [
        {
          "id": "g3-5a",
          "title": "くり返すと「たくさん」",
          "body": "名詞を2回くり返すと「いろいろな～・たくさんの～」。burung-burung＝鳥たち。数が書いてあるときは、くり返さない。",
          "ex": [
            {
              "id": "burung-burung",
              "ja": "鳥たち"
            },
            {
              "id": "tiga burung",
              "ja": "鳥3羽（くり返さない）"
            }
          ]
        },
        {
          "id": "g3-5b",
          "title": "動物の数え方 ekor",
          "body": "動物は「数＋ekor＋動物」で数える。ekor は「しっぽ」の意味。",
          "ex": [
            {
              "id": "dua ekor kucing",
              "ja": "ネコ2匹"
            },
            {
              "id": "seekor anjing",
              "ja": "イヌ1匹（1 は se-）"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-5b",
          "q": "ネコ2匹",
          "a": "dua ekor kucing",
          "wrong": [
            "dua kucing ekor",
            "dua ekor kucing-kucing",
            "dua orang kucing",
            "ekor dua kucing",
            "dua buah kucing",
            "tiga ekor kucing",
            "dua ekor anjing"
          ]
        },
        {
          "g": "g3-5a",
          "q": "ゾウ",
          "a": "gajah",
          "wrong": [
            "harimau",
            "monyet",
            "kelinci",
            "burung",
            "kucing",
            "anjing",
            "ikan"
          ]
        },
        {
          "g": "g3-5a",
          "q": "鳥たち（くり返しの形）",
          "a": "burung-burung",
          "wrong": [
            "burung burung burung",
            "burungs",
            "kucing-kucing",
            "burung-kucing",
            "bur-burung",
            "dua burung-burung",
            "ekor-ekor"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはネコが好き。",
          "tokens": [
            "Saya",
            "suka",
            "kucing."
          ]
        },
        {
          "ja": "ネコが2匹。",
          "tokens": [
            "Dua",
            "ekor",
            "kucing."
          ],
          "g": "g3-5b"
        }
      ]
    },
    {
      "id": "3-6",
      "title": "体",
      "sub": "Badan",
      "talk": [
        "体の言葉。具合が悪いときに使えると安心。",
        "「～が痛い」は「体の部分＋saya＋sakit」。sakit は「痛い」「病気」。"
      ],
      "words": [
        {
          "w": "kepala",
          "yomi": "クパラ",
          "ja": "頭",
          "ex": "Kepala saya sakit.",
          "exJa": "頭が痛い。",
          "gen": "body"
        },
        {
          "w": "mata",
          "yomi": "マタ",
          "ja": "目",
          "ex": "Mata kucing itu biru.",
          "exJa": "あのネコの目は青い。",
          "gen": "body"
        },
        {
          "w": "telinga",
          "yomi": "トゥリンガ",
          "ja": "耳",
          "ex": "Telinga kelinci panjang.",
          "exJa": "ウサギの耳は長い。",
          "gen": "body"
        },
        {
          "w": "hidung",
          "yomi": "ヒドゥン",
          "ja": "鼻",
          "ex": "Hidung saya merah.",
          "exJa": "鼻が赤い。",
          "gen": "body"
        },
        {
          "w": "mulut",
          "yomi": "ムルッ",
          "ja": "口",
          "ex": "Mulut saya kecil.",
          "exJa": "わたしの口は小さい。",
          "gen": "body"
        },
        {
          "w": "tangan",
          "yomi": "タンガン",
          "ja": "手",
          "ex": "Tangan saya dingin.",
          "exJa": "手が冷たい。",
          "gen": "body"
        },
        {
          "w": "kaki",
          "yomi": "カキ",
          "ja": "足",
          "ex": "Kaki saya sakit.",
          "exJa": "足が痛い。",
          "gen": "body"
        },
        {
          "w": "sakit",
          "yomi": "サキッ",
          "ja": "痛い・病気",
          "ex": "Saya sakit.",
          "exJa": "わたしは体調が悪い。",
          "gen": "body"
        }
      ],
      "grammar": [
        {
          "id": "g3-6a",
          "title": "「～が痛い」",
          "body": "「体の部分＋持ち主＋sakit」。Kepala saya sakit.＝（わたしの）頭が痛い。",
          "ex": [
            {
              "id": "Perut saya sakit.",
              "ja": "おなかが痛い。"
            },
            {
              "id": "Gigi saya sakit.",
              "ja": "歯が痛い。"
            }
          ]
        },
        {
          "id": "g3-6b",
          "title": "sakit のいろいろ",
          "body": "Saya sakit. だけだと「具合が悪い・病気」。rumah sakit（家＋病気）＝病院。",
          "ex": [
            {
              "id": "Saya sakit.",
              "ja": "具合が悪いです。"
            },
            {
              "id": "rumah sakit",
              "ja": "病院"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-6a",
          "q": "「頭が痛い」",
          "a": "Kepala saya sakit.",
          "wrong": [
            "Kaki saya sakit.",
            "Mata saya sakit.",
            "Kepala saya enak.",
            "Kepala saya bukan sakit.",
            "Saya kepala sakit.",
            "Kepala sakit saya saya.",
            "Tangan saya sakit."
          ]
        },
        {
          "g": "g3-6a",
          "q": "耳",
          "a": "telinga",
          "wrong": [
            "mata",
            "hidung",
            "mulut",
            "kepala",
            "tangan",
            "kaki",
            "rambut"
          ]
        },
        {
          "g": "g3-6b",
          "q": "病院",
          "a": "rumah sakit",
          "wrong": [
            "sakit rumah",
            "rumah kecil",
            "rumah saya",
            "sekolah sakit",
            "rumah makan",
            "kamar sakit",
            "sakit kepala"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは足が痛い。",
          "tokens": [
            "Kaki",
            "saya",
            "sakit."
          ],
          "g": "g3-6a"
        },
        {
          "ja": "あのネコの目は青い。",
          "tokens": [
            "Mata",
            "kucing",
            "itu",
            "biru."
          ]
        }
      ]
    },
    {
      "id": "3-7",
      "title": "天気",
      "sub": "Cuaca",
      "talk": [
        "天気の言葉。インドネシアには冬がない。そのかわり「雨の季節」と「かわいた季節」がある。",
        "「今日は暑い」は Hari ini panas.。形容詞だけで文になる。"
      ],
      "words": [
        {
          "w": "cuaca",
          "yomi": "チュアチャ",
          "ja": "天気",
          "ex": "Cuaca hari ini bagus.",
          "exJa": "今日はいい天気。",
          "gen": "nature"
        },
        {
          "w": "panas",
          "yomi": "パナス",
          "ja": "暑い・熱い",
          "ex": "Hari ini panas sekali.",
          "exJa": "今日はとても暑い。",
          "gen": "nature"
        },
        {
          "w": "dingin",
          "yomi": "ディンギン",
          "ja": "寒い・冷たい",
          "ex": "Air ini dingin.",
          "exJa": "この水は冷たい。",
          "gen": "nature"
        },
        {
          "w": "sejuk",
          "yomi": "スジュッ",
          "ja": "涼しい",
          "ex": "Pagi ini sejuk.",
          "exJa": "今朝は涼しい。",
          "gen": "nature"
        },
        {
          "w": "hujan",
          "yomi": "フジャン",
          "ja": "雨",
          "ex": "Hari ini hujan.",
          "exJa": "今日は雨。",
          "gen": "nature"
        },
        {
          "w": "cerah",
          "yomi": "チュラ",
          "ja": "晴れ",
          "ex": "Besok cerah.",
          "exJa": "明日は晴れ。",
          "gen": "nature"
        },
        {
          "w": "mendung",
          "yomi": "ムンドゥン",
          "ja": "くもり",
          "ex": "Langit mendung.",
          "exJa": "空がくもっている。",
          "gen": "nature"
        },
        {
          "w": "angin",
          "yomi": "アンギン",
          "ja": "風",
          "ex": "Anginnya kencang.",
          "exJa": "風が強い。",
          "gen": "nature"
        }
      ],
      "grammar": [
        {
          "id": "g3-7a",
          "title": "季節 musim",
          "body": "musim は「季節」。インドネシアには musim hujan（雨季）と musim kemarau（乾季）がある。日本の夏は musim panas、冬は musim dingin。",
          "ex": [
            {
              "id": "musim hujan",
              "ja": "雨季"
            },
            {
              "id": "musim panas",
              "ja": "夏"
            }
          ]
        },
        {
          "id": "g3-7b",
          "title": "天気の文",
          "body": "「今日は暑い」は Hari ini panas.。「です」にあたる言葉はいらない。adalah は形容詞の前には使わない。",
          "ex": [
            {
              "id": "Hari ini hujan.",
              "ja": "今日は雨。"
            },
            {
              "id": "Besok dingin.",
              "ja": "明日は寒い。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-7b",
          "q": "「今日は暑い」",
          "a": "Hari ini panas.",
          "wrong": [
            "Hari ini adalah panas.",
            "Panas ini hari.",
            "Hari ini dingin.",
            "Hari ini hujan.",
            "Hari ini cerah dingin.",
            "Hari ini sejuk.",
            "Hari ini tidak panas."
          ]
        },
        {
          "g": "g3-7a",
          "q": "雨季",
          "a": "musim hujan",
          "wrong": [
            "hujan musim",
            "musim panas",
            "musim dingin",
            "musim kemarau",
            "musim cerah",
            "hari hujan",
            "musim angin"
          ]
        },
        {
          "g": "g3-7a",
          "q": "寒い",
          "a": "dingin",
          "wrong": [
            "panas",
            "sejuk",
            "hujan",
            "cerah",
            "mendung",
            "angin",
            "sakit"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "今日は雨。",
          "tokens": [
            "Hari",
            "ini",
            "hujan."
          ],
          "g": "g3-7b"
        },
        {
          "ja": "明日は晴れ。",
          "tokens": [
            "Besok",
            "cerah."
          ],
          "g": "g3-7b"
        }
      ]
    },
    {
      "id": "3-8",
      "title": "第3章のまとめ会話",
      "sub": "Kesukaan Saya",
      "talk": [
        "好きなものの話をしよう。suka＝好き、paling suka＝いちばん好き。",
        "理由を言うときは karena（なぜなら）。"
      ],
      "words": [
        {
          "w": "suka",
          "yomi": "スカ",
          "ja": "好き",
          "ex": "Saya suka kucing.",
          "exJa": "ネコが好き。",
          "gen": "verb"
        },
        {
          "w": "paling",
          "yomi": "パリン",
          "ja": "いちばん・もっとも",
          "ex": "Saya paling suka ungu.",
          "exJa": "むらさきがいちばん好き。",
          "gen": "grammar"
        },
        {
          "w": "favorit",
          "yomi": "ファフォリッ",
          "ja": "お気に入り",
          "ex": "Warna favorit saya ungu.",
          "exJa": "わたしのお気に入りの色はむらさき。",
          "gen": "hobby"
        },
        {
          "w": "karena",
          "yomi": "カルナ",
          "ja": "なぜなら・～だから",
          "ex": "Saya suka kucing karena lucu.",
          "exJa": "ネコが好き、かわいいから。",
          "gen": "grammar"
        },
        {
          "w": "lucu",
          "yomi": "ルチュ",
          "ja": "かわいい・おもしろい",
          "ex": "Adik saya lucu.",
          "exJa": "弟（妹）はかわいい。",
          "gen": "adj"
        },
        {
          "w": "cantik",
          "yomi": "チャンティッ",
          "ja": "きれい・美人",
          "ex": "Bunga ini cantik.",
          "exJa": "この花はきれい。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g3-8a",
          "title": "好きなもの",
          "body": "Saya suka ～.＝～が好き。Saya paling suka ～.＝～がいちばん好き。聞くときは Kamu suka apa?（何が好き？）。",
          "ex": [
            {
              "id": "Kamu suka apa?",
              "ja": "何が好き？"
            },
            {
              "id": "Saya paling suka kucing.",
              "ja": "ネコがいちばん好き。"
            }
          ]
        },
        {
          "id": "g3-8b",
          "title": "karena で理由",
          "body": "karena は「なぜなら・～だから」。文のあとに karena ＋理由をつける。",
          "ex": [
            {
              "id": "Saya suka musim hujan karena sejuk.",
              "ja": "雨季が好き、涼しいから。"
            },
            {
              "id": "Saya tidur karena mengantuk.",
              "ja": "ねむいから寝る。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g3-8a",
          "q": "「いちばん好きな色は何？」",
          "a": "Warna favorit kamu apa?",
          "wrong": [
            "Kamu favorit warna apa?",
            "Apa kamu warna favorit?",
            "Warna kamu favorit siapa?",
            "Favorit warna apa kamu?",
            "Kapan warna favorit kamu?",
            "Berapa warna favorit kamu?",
            "Warna favorit kamu di mana?"
          ]
        },
        {
          "g": "g3-8b",
          "q": "「ネコが好き、かわいいから」",
          "a": "Saya suka kucing karena lucu.",
          "wrong": [
            "Saya suka kucing karena sakit.",
            "Saya lucu kucing karena suka.",
            "Saya tidak suka kucing karena lucu.",
            "Saya suka anjing karena lucu.",
            "Kucing suka saya karena lucu.",
            "Karena kucing saya suka lucu.",
            "Saya suka kucing lucu karena karena."
          ]
        },
        {
          "g": "g3-8a",
          "q": "いちばん",
          "a": "paling",
          "wrong": [
            "suka",
            "favorit",
            "karena",
            "juga",
            "sekali",
            "lucu",
            "cantik"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはむらさきがいちばん好き。",
          "tokens": [
            "Saya",
            "paling",
            "suka",
            "ungu."
          ],
          "g": "g3-8a"
        },
        {
          "ja": "ネコが好き、かわいいから。",
          "tokens": [
            "Saya",
            "suka",
            "kucing",
            "karena",
            "lucu."
          ],
          "g": "g3-8b"
        }
      ]
    },
    {
      "id": "4-1",
      "title": "これ・それ",
      "sub": "Ini dan Itu",
      "talk": [
        "ここから「文のしくみ」。まずは ini（これ）と itu（それ・あれ）。",
        "日本語は「これ・それ・あれ」の3つだけど、インドネシア語は2つだけ。近いか、遠いか。"
      ],
      "words": [
        {
          "w": "ini",
          "yomi": "イニ",
          "ja": "これ・この",
          "ex": "Ini buku saya.",
          "exJa": "これはわたしの本です。",
          "gen": "grammar"
        },
        {
          "w": "itu",
          "yomi": "イトゥ",
          "ja": "それ・あれ・その・あの",
          "ex": "Itu meja guru.",
          "exJa": "あれは先生の机です。",
          "gen": "grammar"
        },
        {
          "w": "meja",
          "yomi": "メジャ",
          "ja": "机・テーブル",
          "ex": "Meja ini besar.",
          "exJa": "この机は大きい。",
          "gen": "things"
        },
        {
          "w": "kursi",
          "yomi": "クルシ",
          "ja": "いす",
          "ex": "Kursi itu baru.",
          "exJa": "そのいすは新しい。",
          "gen": "things"
        },
        {
          "w": "pintu",
          "yomi": "ピントゥ",
          "ja": "ドア・扉",
          "ex": "Pintu itu tertutup.",
          "exJa": "あのドアは閉まっている。",
          "gen": "things"
        },
        {
          "w": "jendela",
          "yomi": "ジュンデラ",
          "ja": "窓",
          "ex": "Jendela ini besar.",
          "exJa": "この窓は大きい。",
          "gen": "things"
        },
        {
          "w": "lampu",
          "yomi": "ランプ",
          "ja": "電灯・あかり",
          "ex": "Lampu itu terang.",
          "exJa": "あのあかりは明るい。",
          "gen": "things"
        },
        {
          "w": "kamar",
          "yomi": "カマル",
          "ja": "部屋",
          "ex": "Ini kamar saya.",
          "exJa": "ここはわたしの部屋です。",
          "gen": "place"
        }
      ],
      "grammar": [
        {
          "id": "g4-1a",
          "title": "「これは～です」",
          "body": "文の最初の Ini / Itu は「これは / それは」。うしろに名詞を置くだけで「これは～です」になる。「です」にあたる言葉はいらない。",
          "ex": [
            {
              "id": "Ini meja.",
              "ja": "これは机です。"
            },
            {
              "id": "Itu pintu.",
              "ja": "あれはドアです。"
            }
          ]
        },
        {
          "id": "g4-1b",
          "title": "「この～」は名詞のうしろ",
          "body": "「この机」は meja ini、「あの窓」は jendela itu。名詞のうしろにつけると「この・その・あの」になる。",
          "ex": [
            {
              "id": "meja ini",
              "ja": "この机"
            },
            {
              "id": "Kamar itu besar.",
              "ja": "あの部屋は大きい。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-1b",
          "q": "この部屋",
          "a": "kamar ini",
          "wrong": [
            "ini kamar",
            "kamar itu",
            "itu kamar",
            "kamar-kamar ini",
            "kamar saya ini itu",
            "ini-kamar",
            "meja ini"
          ]
        },
        {
          "g": "g4-1a",
          "q": "「これはいすです」",
          "a": "Ini kursi.",
          "wrong": [
            "Kursi ini.",
            "Itu kursi.",
            "Ini meja.",
            "Ini adalah ini kursi.",
            "Kursi itu ini.",
            "Ini kursi itu.",
            "Ini pintu."
          ]
        },
        {
          "g": "g4-1b",
          "q": "「あの窓は大きい」",
          "a": "Jendela itu besar.",
          "wrong": [
            "Itu jendela besar itu.",
            "Jendela ini besar.",
            "Besar itu jendela.",
            "Itu besar jendela.",
            "Jendela itu kecil.",
            "Pintu itu besar.",
            "Jendela besar itu ini."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "これはわたしの部屋です。",
          "tokens": [
            "Ini",
            "kamar",
            "saya."
          ],
          "g": "g4-1a"
        },
        {
          "ja": "この机は大きい。",
          "tokens": [
            "Meja",
            "ini",
            "besar."
          ],
          "g": "g4-1b"
        }
      ]
    },
    {
      "id": "4-2",
      "title": "名詞と形容詞",
      "sub": "Kata Sifat",
      "talk": [
        "形容詞（ようすを表す言葉）は、名詞のうしろ。色と同じだね。",
        "「とても」は sangat。形容詞の前に置く。……わたしは sangat mengantuk（とても眠い）。"
      ],
      "words": [
        {
          "w": "besar",
          "yomi": "ブサル",
          "ja": "大きい",
          "ex": "Rumah itu besar.",
          "exJa": "あの家は大きい。",
          "gen": "adj"
        },
        {
          "w": "kecil",
          "yomi": "クチル",
          "ja": "小さい",
          "ex": "Kucing saya kecil.",
          "exJa": "うちのネコは小さい。",
          "gen": "adj"
        },
        {
          "w": "baru",
          "yomi": "バル",
          "ja": "新しい",
          "ex": "Tas saya baru.",
          "exJa": "わたしのかばんは新しい。",
          "gen": "adj"
        },
        {
          "w": "lama",
          "yomi": "ラマ",
          "ja": "古い・（時間が）長い",
          "ex": "Buku ini lama.",
          "exJa": "この本は古い。",
          "gen": "adj"
        },
        {
          "w": "bagus",
          "yomi": "バグス",
          "ja": "すてき・いい",
          "ex": "Bajunya bagus!",
          "exJa": "その服、すてき！",
          "gen": "adj"
        },
        {
          "w": "murah",
          "yomi": "ムラ",
          "ja": "安い",
          "ex": "Roti ini murah.",
          "exJa": "このパンは安い。",
          "gen": "adj"
        },
        {
          "w": "mahal",
          "yomi": "マハル",
          "ja": "（値段が）高い",
          "ex": "Tas itu mahal.",
          "exJa": "あのかばんは高い。",
          "gen": "adj"
        },
        {
          "w": "sangat",
          "yomi": "サンガッ",
          "ja": "とても",
          "ex": "Ini sangat bagus.",
          "exJa": "これはとてもすてき。",
          "gen": "grammar"
        }
      ],
      "grammar": [
        {
          "id": "g4-2a",
          "title": "名詞＋形容詞＋ini/itu",
          "body": "3つ並ぶときは「名詞→形容詞→ini/itu」の順。buku baru ini＝この新しい本。",
          "ex": [
            {
              "id": "buku baru ini",
              "ja": "この新しい本"
            },
            {
              "id": "tas mahal itu",
              "ja": "あの高いかばん"
            }
          ]
        },
        {
          "id": "g4-2b",
          "title": "とても：sangat と sekali",
          "body": "sangat は形容詞の前、sekali は形容詞のうしろ。どちらも「とても」。",
          "ex": [
            {
              "id": "sangat besar",
              "ja": "とても大きい"
            },
            {
              "id": "besar sekali",
              "ja": "とても大きい"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-2a",
          "q": "この新しい本",
          "a": "buku baru ini",
          "wrong": [
            "buku ini baru ini",
            "baru buku ini",
            "ini baru buku",
            "ini buku baru ini",
            "buku lama ini",
            "baru ini buku",
            "buku baru-baru"
          ]
        },
        {
          "g": "g4-2b",
          "q": "「とても安い」",
          "a": "sangat murah",
          "wrong": [
            "murah sangat",
            "sekali sangat murah",
            "sangat mahal",
            "murah-murah sangat",
            "sekali-sekali murah",
            "mahal sekali",
            "tidak murah"
          ]
        },
        {
          "g": "g4-2b",
          "q": "「とても高い（値段）」",
          "a": "mahal sekali",
          "wrong": [
            "sekali mahal",
            "murah sekali",
            "besar sekali",
            "mahal sangat",
            "sekali-sekali mahal",
            "tinggi mahal",
            "mahal-mahal"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "このかばんはとても高い。",
          "tokens": [
            "Tas",
            "ini",
            "sangat",
            "mahal."
          ],
          "g": "g4-2b"
        },
        {
          "ja": "あの小さいネコ。",
          "tokens": [
            "Kucing",
            "kecil",
            "itu."
          ],
          "g": "g4-2a"
        }
      ]
    },
    {
      "id": "4-3",
      "title": "持っている・ある",
      "sub": "Punya dan Ada",
      "talk": [
        "「持っている」は punya。「ある・いる」は ada。",
        "Ada kucing di perpustakaan.……図書室にネコがいる。ほんとだよ。"
      ],
      "words": [
        {
          "w": "punya",
          "yomi": "プニャ",
          "ja": "持っている",
          "ex": "Saya punya kucing.",
          "exJa": "わたしはネコを飼っている。",
          "gen": "verb"
        },
        {
          "w": "ada",
          "yomi": "アダ",
          "ja": "ある・いる",
          "ex": "Ada buku di meja.",
          "exJa": "机の上に本がある。",
          "gen": "verb"
        },
        {
          "w": "tidak ada",
          "yomi": "ティダッ アダ",
          "ja": "ない・いない",
          "ex": "Tidak ada air.",
          "exJa": "水がない。",
          "gen": "grammar"
        },
        {
          "w": "banyak",
          "yomi": "バニャッ",
          "ja": "たくさん・多い",
          "ex": "Saya punya banyak buku.",
          "exJa": "本をたくさん持っている。",
          "gen": "adj"
        },
        {
          "w": "sedikit",
          "yomi": "スディキッ",
          "ja": "少し・少ない",
          "ex": "Saya bisa sedikit bahasa Indonesia.",
          "exJa": "インドネシア語が少しできる。",
          "gen": "adj"
        },
        {
          "w": "uang",
          "yomi": "ウアン",
          "ja": "お金",
          "ex": "Saya tidak punya uang.",
          "exJa": "お金を持っていない。",
          "gen": "num"
        },
        {
          "w": "waktu",
          "yomi": "ワクトゥ",
          "ja": "時間・ひま",
          "ex": "Kamu punya waktu?",
          "exJa": "時間ある？",
          "gen": "time"
        },
        {
          "w": "di sini",
          "yomi": "ディ シニ",
          "ja": "ここに・ここで",
          "ex": "Ada toilet di sini?",
          "exJa": "ここにトイレはありますか？",
          "gen": "road"
        }
      ],
      "grammar": [
        {
          "id": "g4-3a",
          "title": "「～がある」は Ada ～",
          "body": "存在は「Ada＋もの＋di＋場所」。たずねるときは文の終わりを上げるか、Apa ada ～? にする。",
          "ex": [
            {
              "id": "Ada kucing di sini.",
              "ja": "ここにネコがいる。"
            },
            {
              "id": "Ada waktu?",
              "ja": "時間ある？"
            }
          ]
        },
        {
          "id": "g4-3b",
          "title": "「持っていない」は tidak punya",
          "body": "動詞の否定は tidak。tidak punya＝持っていない、tidak ada＝ない。",
          "ex": [
            {
              "id": "Saya tidak punya adik.",
              "ja": "わたしには弟も妹もいない。"
            },
            {
              "id": "Tidak ada uang.",
              "ja": "お金がない。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-3a",
          "q": "「机の上に本がある」",
          "a": "Ada buku di meja.",
          "wrong": [
            "Buku ada meja di.",
            "Ada meja di buku.",
            "Di buku ada meja.",
            "Punya buku di meja.",
            "Ada buku ke meja.",
            "Tidak ada buku di meja.",
            "Buku di ada meja."
          ]
        },
        {
          "g": "g4-3b",
          "q": "「お金を持っていない」",
          "a": "Saya tidak punya uang.",
          "wrong": [
            "Saya bukan punya uang.",
            "Saya punya tidak uang.",
            "Saya punya uang.",
            "Saya tidak uang punya.",
            "Tidak saya punya uang.",
            "Saya punya banyak uang.",
            "Saya tidak punya waktu."
          ]
        },
        {
          "g": "g4-3a",
          "q": "たくさん",
          "a": "banyak",
          "wrong": [
            "sedikit",
            "sangat",
            "besar",
            "ada",
            "punya",
            "semua",
            "kecil"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはネコを飼っている。",
          "tokens": [
            "Saya",
            "punya",
            "kucing."
          ]
        },
        {
          "ja": "ここにトイレはありますか？",
          "tokens": [
            "Ada",
            "toilet",
            "di",
            "sini?"
          ],
          "g": "g4-3a"
        }
      ]
    },
    {
      "id": "4-4",
      "title": "気持ちと否定",
      "sub": "Perasaan",
      "talk": [
        "今日の気持ちは？　わたしはいつも capek（つかれた）。",
        "形容詞の否定は tidak。名詞の否定は bukan。ここ、テストに出るよ。"
      ],
      "words": [
        {
          "w": "senang",
          "yomi": "スナン",
          "ja": "うれしい・楽しい",
          "ex": "Saya senang sekali.",
          "exJa": "とてもうれしい。",
          "gen": "adj"
        },
        {
          "w": "sedih",
          "yomi": "スディ",
          "ja": "かなしい",
          "ex": "Kenapa kamu sedih?",
          "exJa": "どうしてかなしいの？",
          "gen": "adj"
        },
        {
          "w": "capek",
          "yomi": "チャペッ",
          "ja": "つかれた",
          "ex": "Saya capek.",
          "exJa": "つかれた。",
          "gen": "adj"
        },
        {
          "w": "lapar",
          "yomi": "ラパル",
          "ja": "おなかがすいた",
          "ex": "Saya lapar.",
          "exJa": "おなかすいた。",
          "gen": "adj"
        },
        {
          "w": "haus",
          "yomi": "ハウス",
          "ja": "のどがかわいた",
          "ex": "Saya haus.",
          "exJa": "のどがかわいた。",
          "gen": "adj"
        },
        {
          "w": "takut",
          "yomi": "タクッ",
          "ja": "こわい",
          "ex": "Saya takut anjing.",
          "exJa": "イヌがこわい。",
          "gen": "adj"
        },
        {
          "w": "marah",
          "yomi": "マラ",
          "ja": "怒っている",
          "ex": "Ibu marah.",
          "exJa": "お母さんが怒っている。",
          "gen": "adj"
        },
        {
          "w": "bosan",
          "yomi": "ボサン",
          "ja": "たいくつ・あきた",
          "ex": "Saya bosan.",
          "exJa": "たいくつ。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g4-4a",
          "title": "tidak と bukan",
          "body": "形容詞と動詞は tidak で否定、名詞は bukan で否定。tidak lapar＝おなかすいてない、bukan guru＝先生じゃない。",
          "ex": [
            {
              "id": "Saya tidak capek.",
              "ja": "つかれていない。"
            },
            {
              "id": "Dia bukan guru.",
              "ja": "あの人は先生じゃない。"
            }
          ]
        },
        {
          "id": "g4-4b",
          "title": "「ちょっと」と「ぜんぜん」",
          "body": "agak は「ちょっと」、sama sekali tidak は「ぜんぜん～ない」。agak lapar＝ちょっとおなかすいた。",
          "ex": [
            {
              "id": "Saya agak capek.",
              "ja": "ちょっとつかれた。"
            },
            {
              "id": "Saya sama sekali tidak takut.",
              "ja": "ぜんぜんこわくない。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-4a",
          "q": "「おなかすいてない」",
          "a": "Saya tidak lapar.",
          "wrong": [
            "Saya bukan lapar.",
            "Saya lapar tidak.",
            "Tidak saya lapar.",
            "Saya tidak haus.",
            "Saya belum bukan lapar.",
            "Saya lapar bukan.",
            "Bukan lapar saya."
          ]
        },
        {
          "g": "g4-4a",
          "q": "「わたしは生徒じゃない」",
          "a": "Saya bukan murid.",
          "wrong": [
            "Saya tidak murid.",
            "Saya murid bukan.",
            "Bukan saya murid bukan.",
            "Saya bukan guru.",
            "Saya murid tidak.",
            "Tidak murid saya.",
            "Saya belum murid."
          ]
        },
        {
          "g": "g4-4b",
          "q": "「ちょっとつかれた」",
          "a": "Saya agak capek.",
          "wrong": [
            "Saya capek agak.",
            "Saya sangat capek.",
            "Agak saya capek capek.",
            "Saya tidak capek.",
            "Saya agak lapar.",
            "Saya capek sekali.",
            "Saya sama sekali capek."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはつかれていない。",
          "tokens": [
            "Saya",
            "tidak",
            "capek."
          ],
          "g": "g4-4a"
        },
        {
          "ja": "とてもうれしい。",
          "tokens": [
            "Saya",
            "senang",
            "sekali."
          ]
        }
      ]
    },
    {
      "id": "4-5",
      "title": "どこ？どれ？",
      "sub": "Di Mana?",
      "talk": [
        "mana は「どこ・どれ」。前につく言葉で意味が変わる。",
        "di mana＝どこに、ke mana＝どこへ、dari mana＝どこから。……図書室は di sini。"
      ],
      "words": [
        {
          "w": "di mana",
          "yomi": "ディ マナ",
          "ja": "どこに・どこで",
          "ex": "Toilet di mana?",
          "exJa": "トイレはどこ？",
          "gen": "question"
        },
        {
          "w": "ke mana",
          "yomi": "ク マナ",
          "ja": "どこへ",
          "ex": "Kamu mau ke mana?",
          "exJa": "どこへ行くの？",
          "gen": "question"
        },
        {
          "w": "yang mana",
          "yomi": "ヤン マナ",
          "ja": "どれ",
          "ex": "Tas kamu yang mana?",
          "exJa": "きみのかばんはどれ？",
          "gen": "question"
        },
        {
          "w": "toilet",
          "yomi": "トイレッ",
          "ja": "トイレ",
          "ex": "Toiletnya di sana.",
          "exJa": "トイレはあそこです。",
          "gen": "place"
        },
        {
          "w": "stasiun",
          "yomi": "スタシウン",
          "ja": "駅",
          "ex": "Stasiun di mana?",
          "exJa": "駅はどこですか？",
          "gen": "place"
        },
        {
          "w": "pasar",
          "yomi": "パサル",
          "ja": "市場",
          "ex": "Ibu pergi ke pasar.",
          "exJa": "お母さんは市場へ行く。",
          "gen": "place"
        },
        {
          "w": "toko",
          "yomi": "トコ",
          "ja": "店",
          "ex": "Toko itu murah.",
          "exJa": "あの店は安い。",
          "gen": "place"
        },
        {
          "w": "di sana",
          "yomi": "ディ サナ",
          "ja": "あそこに・あそこで",
          "ex": "Dia ada di sana.",
          "exJa": "あの人はあそこにいる。",
          "gen": "road"
        }
      ],
      "grammar": [
        {
          "id": "g4-5a",
          "title": "di / ke / dari ＋ mana",
          "body": "di mana＝どこに（場所）、ke mana＝どこへ（行き先）、dari mana＝どこから（出発点・出身）。答えも同じ前置詞を使う。",
          "ex": [
            {
              "id": "Kamu di mana?",
              "ja": "どこにいるの？"
            },
            {
              "id": "Saya ke sekolah.",
              "ja": "学校へ行く。"
            }
          ]
        },
        {
          "id": "g4-5b",
          "title": "ここ・そこ・あそこ",
          "body": "sini＝ここ、situ＝そこ、sana＝あそこ。di・ke・dari と組み合わせる。ke sini＝こっちへ。",
          "ex": [
            {
              "id": "Ayo ke sini!",
              "ja": "こっちにおいで！"
            },
            {
              "id": "Dari sana.",
              "ja": "あそこから。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-5a",
          "q": "「どこへ行くの？」",
          "a": "Kamu mau ke mana?",
          "wrong": [
            "Kamu mau di mana?",
            "Kamu mau dari mana?",
            "Ke mana mau kamu ke?",
            "Kamu mau yang mana?",
            "Kamu mau mana ke?",
            "Kamu mau ke siapa?",
            "Kamu mau ke apa?"
          ]
        },
        {
          "g": "g4-5a",
          "q": "「駅はどこですか？」",
          "a": "Stasiun di mana?",
          "wrong": [
            "Stasiun ke mana?",
            "Stasiun yang mana mana?",
            "Di stasiun mana di?",
            "Stasiun dari mana?",
            "Mana di stasiun?",
            "Stasiun siapa?",
            "Stasiun berapa?"
          ]
        },
        {
          "g": "g4-5b",
          "q": "「こっちにおいで！」",
          "a": "Ayo ke sini!",
          "wrong": [
            "Ayo di sini ke!",
            "Ayo ke sana!",
            "Ayo dari sini!",
            "Sini ayo ke!",
            "Ayo ke situ sini!",
            "Ayo ke mana!",
            "Ayo sini di ke!"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "トイレはどこですか？",
          "tokens": [
            "Toilet",
            "di",
            "mana?"
          ],
          "g": "g4-5a"
        },
        {
          "ja": "お母さんは市場へ行く。",
          "tokens": [
            "Ibu",
            "pergi",
            "ke",
            "pasar."
          ],
          "g": "g4-5a"
        }
      ]
    },
    {
      "id": "4-6",
      "title": "なぜ？どうやって？",
      "sub": "Kenapa?",
      "talk": [
        "「なぜ？」は kenapa。会話でよく使う。mengapa は少しかための言い方。",
        "bagaimana は「どう・どうやって」。Apa kabar? と同じくらい便利。"
      ],
      "words": [
        {
          "w": "kenapa",
          "yomi": "クナパ",
          "ja": "なぜ・どうして",
          "ex": "Kenapa kamu sedih?",
          "exJa": "どうしてかなしいの？",
          "note": "会話でよく使う",
          "gen": "question"
        },
        {
          "w": "mengapa",
          "yomi": "ムンガパ",
          "ja": "なぜ（ややかたい）",
          "ex": "Mengapa dia tidak datang?",
          "exJa": "なぜ彼は来ないのですか？",
          "gen": "question"
        },
        {
          "w": "kalau",
          "yomi": "カラウ",
          "ja": "もし～なら",
          "ex": "Kalau hujan, saya di rumah.",
          "exJa": "雨なら家にいる。",
          "gen": "grammar"
        },
        {
          "w": "bagaimana",
          "yomi": "バガイマナ",
          "ja": "どう・どうやって",
          "ex": "Bagaimana sekolahmu?",
          "exJa": "学校はどう？",
          "gen": "question"
        },
        {
          "w": "harga",
          "yomi": "ハルガ",
          "ja": "値段",
          "ex": "Harganya murah.",
          "exJa": "値段は安い。",
          "gen": "num"
        },
        {
          "w": "Berapa harganya?",
          "yomi": "ブラパ ハルガニャ",
          "ja": "いくらですか？",
          "ex": "Ini berapa harganya?",
          "exJa": "これはいくらですか？",
          "gen": "question"
        },
        {
          "w": "cara",
          "yomi": "チャラ",
          "ja": "方法・やり方",
          "ex": "Bagaimana caranya?",
          "exJa": "どうやるの？",
          "gen": "things"
        },
        {
          "w": "Bagaimana kalau ～?",
          "yomi": "バガイマナ カラウ",
          "ja": "～はどう？（提案）",
          "ex": "Bagaimana kalau kita makan?",
          "exJa": "ご飯にするのはどう？",
          "gen": "question"
        }
      ],
      "grammar": [
        {
          "id": "g4-6a",
          "title": "Kenapa? → Karena ～",
          "body": "「なぜ？」と聞かれたら karena（なぜなら）で答える。Kenapa kamu capek? — Karena saya belajar.",
          "ex": [
            {
              "id": "Kenapa kamu lapar?",
              "ja": "どうしておなかすいてるの？"
            },
            {
              "id": "Karena saya belum makan.",
              "ja": "まだ食べてないから。"
            }
          ]
        },
        {
          "id": "g4-6b",
          "title": "Bagaimana の2つの使い方",
          "body": "「～はどう？」（ようす）と「どうやって？」（方法）。Bagaimana kalau ～? で「～するのはどう？」と提案になる。",
          "ex": [
            {
              "id": "Bagaimana kabarmu?",
              "ja": "元気？（ようす）"
            },
            {
              "id": "Bagaimana kalau besok?",
              "ja": "明日はどう？（提案）"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-6a",
          "q": "「どうしてかなしいの？」",
          "a": "Kenapa kamu sedih?",
          "wrong": [
            "Karena kamu sedih?",
            "Bagaimana kamu sedih?",
            "Kamu sedih kenapa karena?",
            "Kenapa kamu senang?",
            "Di mana kamu sedih?",
            "Kapan kamu sedih kenapa?",
            "Kenapa sedih kamu karena?"
          ]
        },
        {
          "g": "g4-6a",
          "q": "「つかれているから」",
          "a": "Karena saya capek.",
          "wrong": [
            "Kenapa saya capek.",
            "Saya karena capek karena.",
            "Karena saya senang.",
            "Bagaimana saya capek.",
            "Capek karena saya karena.",
            "Karena capek saya kenapa.",
            "Mengapa saya capek."
          ]
        },
        {
          "g": "g4-6b",
          "q": "「これはいくらですか？」",
          "a": "Berapa harganya?",
          "wrong": [
            "Bagaimana harganya?",
            "Kenapa harganya?",
            "Berapa umurnya?",
            "Harganya di mana?",
            "Siapa harganya?",
            "Harga berapa-berapa?",
            "Kapan harganya?"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "どうしてかなしいの？",
          "tokens": [
            "Kenapa",
            "kamu",
            "sedih?"
          ],
          "g": "g4-6a"
        },
        {
          "ja": "これはいくらですか？",
          "tokens": [
            "Ini",
            "berapa",
            "harganya?"
          ]
        }
      ]
    },
    {
      "id": "4-7",
      "title": "もう・まだ・～している",
      "sub": "Sudah dan Belum",
      "talk": [
        "インドネシア語の動詞は、過去でも未来でも形が変わらない。",
        "かわりに sudah（もう）、belum（まだ）、sedang（～している）、akan（～するつもり）を前に置く。らくでしょ。"
      ],
      "words": [
        {
          "w": "sudah",
          "yomi": "スダ",
          "ja": "もう・すでに（～した）",
          "ex": "Saya sudah makan.",
          "exJa": "もう食べた。",
          "gen": "grammar"
        },
        {
          "w": "belum",
          "yomi": "ブルム",
          "ja": "まだ（～していない）",
          "ex": "Saya belum makan.",
          "exJa": "まだ食べていない。",
          "gen": "grammar"
        },
        {
          "w": "sedang",
          "yomi": "スダン",
          "ja": "～している（最中）",
          "ex": "Dia sedang tidur.",
          "exJa": "あの人は寝ているところ。",
          "gen": "grammar"
        },
        {
          "w": "akan",
          "yomi": "アカン",
          "ja": "～するつもり・～だろう",
          "ex": "Saya akan belajar.",
          "exJa": "勉強するつもり。",
          "gen": "grammar"
        },
        {
          "w": "masih",
          "yomi": "マシ",
          "ja": "まだ（続いている）",
          "ex": "Dia masih tidur.",
          "exJa": "あの人はまだ寝ている。",
          "gen": "grammar"
        },
        {
          "w": "tadi",
          "yomi": "タディ",
          "ja": "さっき",
          "ex": "Tadi saya makan roti.",
          "exJa": "さっきパンを食べた。",
          "gen": "time"
        },
        {
          "w": "pernah",
          "yomi": "プルナ",
          "ja": "～したことがある",
          "ex": "Saya pernah ke Bali.",
          "exJa": "バリに行ったことがある。",
          "gen": "grammar"
        },
        {
          "w": "makan",
          "yomi": "マカン",
          "ja": "食べる",
          "ex": "Ayo makan!",
          "exJa": "食べよう！",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g4-7a",
          "title": "Sudah? → Sudah. / Belum.",
          "body": "「もう～した？」は Sudah ～? 。答えは Sudah.（もうした）か Belum.（まだ）。「いいえ」でも tidak ではなく belum を使うのがポイント。",
          "ex": [
            {
              "id": "Sudah makan?",
              "ja": "もう食べた？"
            },
            {
              "id": "Belum.",
              "ja": "まだ。"
            }
          ]
        },
        {
          "id": "g4-7b",
          "title": "時を表す言葉は動詞の前",
          "body": "sedang・akan・masih・pernah も動詞の前に置く。動詞そのものは変わらない。",
          "ex": [
            {
              "id": "Saya sedang belajar.",
              "ja": "勉強しているところ。"
            },
            {
              "id": "Saya akan pergi besok.",
              "ja": "明日行くつもり。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-7a",
          "q": "「まだ食べてない」",
          "a": "Saya belum makan.",
          "wrong": [
            "Saya tidak sudah makan.",
            "Saya makan belum.",
            "Saya sudah makan.",
            "Saya bukan makan.",
            "Belum saya makan belum.",
            "Saya masih belum sudah makan.",
            "Saya akan makan belum."
          ]
        },
        {
          "g": "g4-7b",
          "q": "「勉強しているところ」",
          "a": "Saya sedang belajar.",
          "wrong": [
            "Saya belajar sedang.",
            "Saya sudah belajar.",
            "Saya akan belajar.",
            "Sedang saya belajar sedang.",
            "Saya pernah belajar.",
            "Saya belajar sudah.",
            "Saya belum sedang belajar."
          ]
        },
        {
          "g": "g4-7b",
          "q": "「バリに行ったことがある」",
          "a": "Saya pernah ke Bali.",
          "wrong": [
            "Saya ke Bali pernah.",
            "Saya akan ke Bali.",
            "Saya sedang ke Bali pernah.",
            "Pernah Bali saya ke.",
            "Saya belum pernah ke Bali.",
            "Saya pernah di Bali ke.",
            "Saya masih ke Bali."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはもう食べた。",
          "tokens": [
            "Saya",
            "sudah",
            "makan."
          ],
          "g": "g4-7a"
        },
        {
          "ja": "あの人は寝ているところ。",
          "tokens": [
            "Dia",
            "sedang",
            "tidur."
          ],
          "g": "g4-7b"
        }
      ]
    },
    {
      "id": "4-8",
      "title": "位置",
      "sub": "Di Mana Letaknya?",
      "talk": [
        "「上・下・中・外」は di のうしろに言葉をつけるだけ。",
        "Kucing di atas meja.……机の上にネコ。よくある光景。"
      ],
      "words": [
        {
          "w": "di dalam",
          "yomi": "ディ ダラム",
          "ja": "～の中に",
          "ex": "Buku ada di dalam tas.",
          "exJa": "本はかばんの中にある。",
          "gen": "road"
        },
        {
          "w": "di luar",
          "yomi": "ディ ルアル",
          "ja": "～の外に",
          "ex": "Dia di luar.",
          "exJa": "あの人は外にいる。",
          "gen": "road"
        },
        {
          "w": "di atas",
          "yomi": "ディ アタス",
          "ja": "～の上に",
          "ex": "Kucing di atas meja.",
          "exJa": "ネコが机の上にいる。",
          "gen": "road"
        },
        {
          "w": "di bawah",
          "yomi": "ディ バワ",
          "ja": "～の下に",
          "ex": "Tas di bawah kursi.",
          "exJa": "かばんはいすの下にある。",
          "gen": "road"
        },
        {
          "w": "di depan",
          "yomi": "ディ ドゥパン",
          "ja": "～の前に",
          "ex": "Saya di depan stasiun.",
          "exJa": "駅の前にいるよ。",
          "gen": "road"
        },
        {
          "w": "di belakang",
          "yomi": "ディ ブラカン",
          "ja": "～のうしろに",
          "ex": "Toko itu di belakang sekolah.",
          "exJa": "その店は学校のうしろにある。",
          "gen": "road"
        },
        {
          "w": "di samping",
          "yomi": "ディ サンピン",
          "ja": "～のとなりに・横に",
          "ex": "Duduk di samping saya.",
          "exJa": "わたしのとなりに座って。",
          "gen": "road"
        },
        {
          "w": "di antara",
          "yomi": "ディ アンタラ",
          "ja": "～の間に",
          "ex": "Di antara meja dan pintu.",
          "exJa": "机とドアの間に。",
          "gen": "road"
        }
      ],
      "grammar": [
        {
          "id": "g4-8a",
          "title": "di ＋ 位置 ＋ もの",
          "body": "「机の上に」は di atas meja（に・上・机）。日本語と逆の順番になる。",
          "ex": [
            {
              "id": "di atas meja",
              "ja": "机の上に"
            },
            {
              "id": "di dalam kamar",
              "ja": "部屋の中に"
            }
          ]
        },
        {
          "id": "g4-8b",
          "title": "ke と dari にも使える",
          "body": "ke dalam＝中へ、dari luar＝外から。動きの向きで di・ke・dari を変える。",
          "ex": [
            {
              "id": "Masuk ke dalam.",
              "ja": "中へ入って。"
            },
            {
              "id": "Dari luar.",
              "ja": "外から。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-8a",
          "q": "机の上に",
          "a": "di atas meja",
          "wrong": [
            "meja di atas",
            "di meja atas",
            "atas di meja",
            "di bawah meja",
            "ke atas meja meja",
            "di dalam meja",
            "meja atas di"
          ]
        },
        {
          "g": "g4-8a",
          "q": "「本はかばんの中にある」",
          "a": "Buku ada di dalam tas.",
          "wrong": [
            "Buku ada tas di dalam.",
            "Buku ada di luar tas.",
            "Tas ada di dalam buku.",
            "Buku ada dalam di tas.",
            "Buku ada di atas tas.",
            "Di dalam buku ada tas.",
            "Buku ada ke dalam tas tas."
          ]
        },
        {
          "g": "g4-8b",
          "q": "「中へ入って」",
          "a": "Masuk ke dalam.",
          "wrong": [
            "Masuk di dalam ke.",
            "Masuk ke luar.",
            "Masuk dari dalam.",
            "Dalam ke masuk.",
            "Masuk ke atas.",
            "Keluar ke dalam masuk.",
            "Masuk dalam ke."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "ネコが机の上にいる。",
          "tokens": [
            "Kucing",
            "di",
            "atas",
            "meja."
          ],
          "g": "g4-8a"
        },
        {
          "ja": "わたしのとなりに座って。",
          "tokens": [
            "Duduk",
            "di",
            "samping",
            "saya."
          ]
        }
      ]
    },
    {
      "id": "4-9",
      "title": "第4章のまとめ：道案内",
      "sub": "Tanya Jalan",
      "talk": [
        "4章のまとめ。道をたずねて、答えを聞き取れたら合格。",
        "kiri（左）と kanan（右）、まちがえやすいから気をつけて。……わたしもよくまちがえる。"
      ],
      "words": [
        {
          "w": "kiri",
          "yomi": "キリ",
          "ja": "左",
          "ex": "Belok kiri.",
          "exJa": "左に曲がって。",
          "gen": "road"
        },
        {
          "w": "kanan",
          "yomi": "カナン",
          "ja": "右",
          "ex": "Belok kanan.",
          "exJa": "右に曲がって。",
          "gen": "road"
        },
        {
          "w": "lurus",
          "yomi": "ルルス",
          "ja": "まっすぐ",
          "ex": "Jalan lurus saja.",
          "exJa": "まっすぐ行ってね。",
          "gen": "road"
        },
        {
          "w": "dekat",
          "yomi": "ドゥカッ",
          "ja": "近い",
          "ex": "Stasiun dekat dari sini.",
          "exJa": "駅はここから近い。",
          "gen": "adj"
        },
        {
          "w": "jauh",
          "yomi": "ジャウ",
          "ja": "遠い",
          "ex": "Apakah jauh?",
          "exJa": "遠いですか？",
          "gen": "adj"
        },
        {
          "w": "belok",
          "yomi": "ベロッ",
          "ja": "曲がる",
          "ex": "Belok kiri di sana.",
          "exJa": "あそこで左に曲がって。",
          "gen": "verb"
        },
        {
          "w": "sebelah",
          "yomi": "スブラ",
          "ja": "～側・となり",
          "ex": "Di sebelah kanan.",
          "exJa": "右側に。",
          "gen": "road"
        },
        {
          "w": "sampai",
          "yomi": "サンパイ",
          "ja": "～まで・着く",
          "ex": "Sampai di stasiun.",
          "exJa": "駅に着く。",
          "gen": "road"
        }
      ],
      "grammar": [
        {
          "id": "g4-9a",
          "title": "道のたずね方",
          "body": "「～はどこですか？」は ～ di mana?。ていねいに言うなら Permisi（すみません）を最初につける。",
          "ex": [
            {
              "id": "Permisi, stasiun di mana?",
              "ja": "すみません、駅はどこですか？"
            },
            {
              "id": "Apakah jauh dari sini?",
              "ja": "ここから遠いですか？"
            }
          ]
        },
        {
          "id": "g4-9b",
          "title": "道の教え方",
          "body": "Jalan lurus（まっすぐ行く）、lalu（それから）belok kiri（左に曲がる）。di sebelah kanan＝右側に。",
          "ex": [
            {
              "id": "Jalan lurus, lalu belok kanan.",
              "ja": "まっすぐ行って、それから右に曲がって。"
            },
            {
              "id": "Tokonya di sebelah kiri.",
              "ja": "お店は左側です。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g4-9b",
          "q": "「右に曲がって」",
          "a": "Belok kanan.",
          "wrong": [
            "Belok kiri.",
            "Kanan belok belok.",
            "Jalan lurus.",
            "Belok di kanan ke.",
            "Kanan-kanan.",
            "Lurus kanan.",
            "Belok jauh."
          ]
        },
        {
          "g": "g4-9a",
          "q": "「すみません、駅はどこですか？」",
          "a": "Permisi, stasiun di mana?",
          "wrong": [
            "Maaf, stasiun ke mana?",
            "Permisi, stasiun siapa?",
            "Terima kasih, stasiun di mana?",
            "Permisi, di stasiun mana di?",
            "Permisi, stasiun dari mana?",
            "Permisi, stasiun berapa?",
            "Selamat, stasiun di mana?"
          ]
        },
        {
          "g": "g4-9b",
          "q": "「お店は左側です」",
          "a": "Tokonya di sebelah kiri.",
          "wrong": [
            "Tokonya di sebelah kanan.",
            "Tokonya kiri di sebelah.",
            "Tokonya ke kiri sebelah.",
            "Sebelah tokonya di kiri di.",
            "Tokonya di kiri sebelah.",
            "Tokonya jauh kiri.",
            "Tokonya belok sebelah."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "まっすぐ行って、それから左に曲がって。",
          "tokens": [
            "Jalan",
            "lurus,",
            "lalu",
            "belok",
            "kiri."
          ],
          "g": "g4-9b"
        },
        {
          "ja": "駅はここから近い。",
          "tokens": [
            "Stasiun",
            "dekat",
            "dari",
            "sini."
          ]
        },
        {
          "ja": "すみません、トイレはどこですか？",
          "tokens": [
            "Permisi,",
            "toilet",
            "di",
            "mana?"
          ],
          "g": "g4-9a"
        }
      ]
    },
    {
      "id": "5-1",
      "title": "毎日の動詞",
      "sub": "Kegiatan Sehari-hari",
      "talk": [
        "5章は動詞。毎日することから。",
        "動詞は形が変わらない。主語のうしろに置くだけ。Saya tidur.＝わたしは寝る。……おやすみ。"
      ],
      "words": [
        {
          "w": "minum",
          "yomi": "ミヌム",
          "ja": "飲む",
          "ex": "Saya minum teh.",
          "exJa": "お茶を飲む。",
          "gen": "verb"
        },
        {
          "w": "tidur",
          "yomi": "ティドゥル",
          "ja": "寝る",
          "ex": "Saya tidur jam sepuluh.",
          "exJa": "10時に寝る。",
          "gen": "verb"
        },
        {
          "w": "pergi",
          "yomi": "プルギ",
          "ja": "行く・出かける",
          "ex": "Saya pergi ke sekolah.",
          "exJa": "学校へ行く。",
          "gen": "verb"
        },
        {
          "w": "datang",
          "yomi": "ダタン",
          "ja": "来る",
          "ex": "Dia datang besok.",
          "exJa": "あの人は明日来る。",
          "gen": "verb"
        },
        {
          "w": "pulang",
          "yomi": "プラン",
          "ja": "帰る",
          "ex": "Saya pulang jam empat.",
          "exJa": "4時に帰る。",
          "gen": "verb"
        },
        {
          "w": "mandi",
          "yomi": "マンディ",
          "ja": "水浴びする・お風呂に入る",
          "ex": "Saya mandi pagi.",
          "exJa": "朝、シャワーをあびる。",
          "gen": "verb"
        },
        {
          "w": "bangun",
          "yomi": "バングン",
          "ja": "起きる",
          "ex": "Saya bangun jam enam.",
          "exJa": "6時に起きる。",
          "gen": "verb"
        },
        {
          "w": "berangkat",
          "yomi": "ブランカッ",
          "ja": "出発する・家を出る",
          "ex": "Saya berangkat jam tujuh.",
          "exJa": "7時に家を出る。",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g5-1a",
          "title": "主語＋動詞＋目的語",
          "body": "語順は英語と同じ。Saya minum teh.（わたしは・飲む・お茶）。動詞の形はいつでも同じ。",
          "ex": [
            {
              "id": "Saya minum air.",
              "ja": "わたしは水を飲む。"
            },
            {
              "id": "Dia makan roti.",
              "ja": "あの人はパンを食べる。"
            }
          ]
        },
        {
          "id": "g5-1b",
          "title": "「～時に」は jam ＋数",
          "body": "時刻は動詞のうしろか文の最初に置く。pagi（朝）・malam（夜）もそのまま使える。",
          "ex": [
            {
              "id": "Saya bangun jam enam.",
              "ja": "6時に起きる。"
            },
            {
              "id": "Malam ini saya tidur cepat.",
              "ja": "今夜は早く寝る。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-1a",
          "q": "「わたしはお茶を飲む」",
          "a": "Saya minum teh.",
          "wrong": [
            "Saya teh minum.",
            "Teh saya minum.",
            "Minum saya teh.",
            "Saya makan teh.",
            "Saya minum-minum teh teh.",
            "Saya ke minum teh.",
            "Saya teh-teh."
          ]
        },
        {
          "g": "g5-1b",
          "q": "「6時に起きる」",
          "a": "Saya bangun jam enam.",
          "wrong": [
            "Saya bangun enam jam.",
            "Saya tidur jam enam.",
            "Saya jam bangun enam.",
            "Saya bangun jam tujuh.",
            "Saya bangun enam-enam.",
            "Saya bangun pukul jam enam.",
            "Saya bangun di enam."
          ]
        },
        {
          "g": "g5-1a",
          "q": "帰る",
          "a": "pulang",
          "wrong": [
            "pergi",
            "datang",
            "tidur",
            "mandi",
            "bangun",
            "berangkat",
            "minum"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは学校へ行く。",
          "tokens": [
            "Saya",
            "pergi",
            "ke",
            "sekolah."
          ],
          "g": "g5-1a"
        },
        {
          "ja": "6時に起きる。",
          "tokens": [
            "Saya",
            "bangun",
            "jam",
            "enam."
          ],
          "g": "g5-1b"
        }
      ]
    },
    {
      "id": "5-2",
      "title": "ber- の動詞",
      "sub": "Kata Kerja ber-",
      "talk": [
        "ber- で始まる動詞が多いの、気づいた？",
        "ber- は「～する」の目印。main（遊び）→ bermain（遊ぶ）。辞書では ber- を取った形で引くよ。"
      ],
      "words": [
        {
          "w": "bermain",
          "yomi": "ブルマイン",
          "ja": "遊ぶ・（楽器を）弾く",
          "ex": "Adik bermain di luar.",
          "exJa": "弟（妹）は外で遊んでいる。",
          "gen": "verb"
        },
        {
          "w": "berenang",
          "yomi": "ブルナン",
          "ja": "泳ぐ",
          "ex": "Saya suka berenang.",
          "exJa": "泳ぐのが好き。",
          "gen": "verb"
        },
        {
          "w": "berjalan",
          "yomi": "ブルジャラン",
          "ja": "歩く",
          "ex": "Kami berjalan ke sekolah.",
          "exJa": "わたしたちは歩いて学校へ行く。",
          "gen": "verb"
        },
        {
          "w": "berbicara",
          "yomi": "ブルビチャラ",
          "ja": "話す",
          "ex": "Dia berbicara bahasa Jepang.",
          "exJa": "あの人は日本語を話す。",
          "gen": "verb"
        },
        {
          "w": "bertanya",
          "yomi": "ブルタニャ",
          "ja": "質問する・たずねる",
          "ex": "Boleh saya bertanya?",
          "exJa": "質問してもいいですか？",
          "gen": "verb"
        },
        {
          "w": "berdiri",
          "yomi": "ブルディリ",
          "ja": "立つ",
          "ex": "Silakan berdiri.",
          "exJa": "立ってください。",
          "gen": "verb"
        },
        {
          "w": "belajar",
          "yomi": "ブラジャル",
          "ja": "勉強する・学ぶ",
          "ex": "Saya belajar bahasa Indonesia.",
          "exJa": "インドネシア語を勉強している。",
          "note": "ber- が bel- に変わった形",
          "gen": "verb"
        },
        {
          "w": "bekerja",
          "yomi": "ブクルジャ",
          "ja": "働く",
          "ex": "Ayah bekerja di Tokyo.",
          "exJa": "父は東京で働いている。",
          "note": "ber- が be- に変わった形",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g5-2a",
          "title": "ber- ＋ もとの言葉",
          "body": "ber- は「～する・～を持つ」を作る。main→bermain、jalan→berjalan、tanya→bertanya。",
          "ex": [
            {
              "id": "bermain",
              "ja": "遊ぶ（main＝遊び）"
            },
            {
              "id": "bertanya",
              "ja": "質問する（tanya＝問い）"
            }
          ]
        },
        {
          "id": "g5-2b",
          "title": "ber- は目的語をとらないことが多い",
          "body": "ber- 動詞は「～を」が来ないものが多い。「バドミントンをする」は bermain bulu tangkis のように、うしろに名詞を置くだけ。",
          "ex": [
            {
              "id": "Saya berenang.",
              "ja": "わたしは泳ぐ。"
            },
            {
              "id": "Kami bermain game.",
              "ja": "わたしたちはゲームをする。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-2a",
          "q": "勉強する",
          "a": "belajar",
          "wrong": [
            "berajar",
            "bekerja",
            "berdiri",
            "bermain",
            "berjalan",
            "berlajar",
            "ajar-ajar"
          ]
        },
        {
          "g": "g5-2a",
          "q": "「質問してもいいですか？」",
          "a": "Boleh saya bertanya?",
          "wrong": [
            "Boleh saya tanya-tanya bertanya?",
            "Boleh saya berbicara?",
            "Saya boleh bertanya bertanya?",
            "Boleh bertanya saya tanya?",
            "Boleh saya berdiri?",
            "Boleh saya berjalan?",
            "Bertanya boleh saya?"
          ]
        },
        {
          "g": "g5-2b",
          "q": "「父は東京で働いている」",
          "a": "Ayah bekerja di Tokyo.",
          "wrong": [
            "Ayah bekerja ke Tokyo.",
            "Ayah di Tokyo bekerja di.",
            "Ayah belajar di Tokyo.",
            "Ayah berkerja di Tokyo.",
            "Ayah kerja-kerja Tokyo.",
            "Tokyo bekerja ayah di.",
            "Ayah bekerja dari Tokyo di."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはインドネシア語を勉強している。",
          "tokens": [
            "Saya",
            "belajar",
            "bahasa",
            "Indonesia."
          ]
        },
        {
          "ja": "弟は外で遊んでいる。",
          "tokens": [
            "Adik",
            "bermain",
            "di",
            "luar."
          ],
          "g": "g5-2b"
        }
      ]
    },
    {
      "id": "5-3",
      "title": "me- の動詞",
      "sub": "Kata Kerja me-",
      "talk": [
        "次は me- の動詞。「～を」をとる動詞に多い。",
        "me- のあとは、もとの言葉の最初の音によって形が変わる。全部覚えなくていい、出てきたら慣れよう。"
      ],
      "words": [
        {
          "w": "membaca",
          "yomi": "ムンバチャ",
          "ja": "読む",
          "ex": "Saya membaca buku.",
          "exJa": "本を読む。",
          "note": "もとは baca",
          "gen": "verb"
        },
        {
          "w": "menulis",
          "yomi": "ムヌリス",
          "ja": "書く",
          "ex": "Saya menulis surat.",
          "exJa": "手紙を書く。",
          "note": "もとは tulis",
          "gen": "verb"
        },
        {
          "w": "mendengar",
          "yomi": "ムンドゥンガル",
          "ja": "聞く・聞こえる",
          "ex": "Saya mendengar suara.",
          "exJa": "音が聞こえる。",
          "note": "もとは dengar",
          "gen": "verb"
        },
        {
          "w": "melihat",
          "yomi": "ムリハッ",
          "ja": "見る",
          "ex": "Saya melihat bulan.",
          "exJa": "月を見る。",
          "note": "もとは lihat",
          "gen": "verb"
        },
        {
          "w": "membeli",
          "yomi": "ムンブリ",
          "ja": "買う",
          "ex": "Saya membeli roti.",
          "exJa": "パンを買う。",
          "note": "もとは beli",
          "gen": "verb"
        },
        {
          "w": "memasak",
          "yomi": "ムマサッ",
          "ja": "料理する",
          "ex": "Ibu memasak nasi goreng.",
          "exJa": "母がナシゴレンを作る。",
          "note": "もとは masak",
          "gen": "verb"
        },
        {
          "w": "menonton",
          "yomi": "ムノントン",
          "ja": "（映画・テレビを）見る",
          "ex": "Saya menonton film.",
          "exJa": "映画を見る。",
          "note": "もとは tonton",
          "gen": "verb"
        },
        {
          "w": "mencari",
          "yomi": "ムンチャリ",
          "ja": "さがす",
          "ex": "Saya mencari kucing saya.",
          "exJa": "うちのネコをさがしている。",
          "note": "もとは cari",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g5-3a",
          "title": "me- の形の変わり方",
          "body": "b→mem-（baca→membaca）、t→men-でtが消える（tulis→menulis）、d・c→men-（dengar→mendengar、cari→mencari）、l・m・r・n→me-（lihat→melihat）。",
          "ex": [
            {
              "id": "beli → membeli",
              "ja": "買う"
            },
            {
              "id": "tulis → menulis",
              "ja": "書く（t が消える）"
            }
          ]
        },
        {
          "id": "g5-3b",
          "title": "会話では me- を取ることも",
          "body": "友だちとの会話では、もとの形だけで言うことが多い。Saya baca buku. でも通じる。ただ、文章やテストでは me- つきが正しい形。",
          "ex": [
            {
              "id": "Lagi baca apa?",
              "ja": "何読んでるの？（くだけた形）"
            },
            {
              "id": "Saya sedang membaca buku.",
              "ja": "本を読んでいるところです。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-3a",
          "q": "書く（me- の形）",
          "a": "menulis",
          "wrong": [
            "metulis",
            "mentulis",
            "memtulis",
            "menglis",
            "membaca",
            "menulisi",
            "metlis"
          ]
        },
        {
          "g": "g5-3a",
          "q": "買う（me- の形）",
          "a": "membeli",
          "wrong": [
            "mebeli",
            "menbeli",
            "mengbeli",
            "memeli",
            "membali",
            "mencari",
            "melihat"
          ]
        },
        {
          "g": "g5-3a",
          "q": "「映画を見る」",
          "a": "Saya menonton film.",
          "wrong": [
            "Saya film menonton.",
            "Saya mentonton film.",
            "Saya metonton film.",
            "Saya membaca film.",
            "Film saya menonton.",
            "Saya menonton-nonton film film.",
            "Saya mendengar film."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは本を読む。",
          "tokens": [
            "Saya",
            "membaca",
            "buku."
          ],
          "g": "g5-3a"
        },
        {
          "ja": "お母さんがご飯を作る。",
          "tokens": [
            "Ibu",
            "memasak",
            "nasi."
          ]
        }
      ]
    },
    {
      "id": "5-4",
      "title": "～したい・～してもいい",
      "sub": "Mau dan Boleh",
      "talk": [
        "mau は「～したい」。会話でいちばん使う言葉かも。",
        "jangan は「～しないで」。……Jangan berisik di perpustakaan.（図書室ではお静かに）"
      ],
      "words": [
        {
          "w": "mau",
          "yomi": "マウ",
          "ja": "～したい・ほしい",
          "ex": "Saya mau minum.",
          "exJa": "飲みたい。",
          "gen": "grammar"
        },
        {
          "w": "ingin",
          "yomi": "インギン",
          "ja": "～したい（ややかたい）",
          "ex": "Saya ingin ke Indonesia.",
          "exJa": "インドネシアに行きたい。",
          "gen": "grammar"
        },
        {
          "w": "coba",
          "yomi": "チョバ",
          "ja": "ためす・～してみる",
          "ex": "Coba lagi!",
          "exJa": "もう一回やってみて！",
          "gen": "verb"
        },
        {
          "w": "boleh",
          "yomi": "ボレ",
          "ja": "～してもいい",
          "ex": "Boleh saya masuk?",
          "exJa": "入ってもいいですか？",
          "gen": "grammar"
        },
        {
          "w": "jangan",
          "yomi": "ジャンガン",
          "ja": "～しないで",
          "ex": "Jangan lupa!",
          "exJa": "忘れないで！",
          "gen": "grammar"
        },
        {
          "w": "ayo",
          "yomi": "アヨ",
          "ja": "さあ・～しよう",
          "ex": "Ayo belajar!",
          "exJa": "勉強しよう！",
          "gen": "greet"
        },
        {
          "w": "masuk",
          "yomi": "マスッ",
          "ja": "入る",
          "ex": "Silakan masuk.",
          "exJa": "どうぞお入りください。",
          "gen": "verb"
        },
        {
          "w": "keluar",
          "yomi": "クルアル",
          "ja": "出る",
          "ex": "Saya keluar sebentar.",
          "exJa": "ちょっと出かけてくる。",
          "gen": "verb"
        }
      ],
      "grammar": [
        {
          "id": "g5-4a",
          "title": "mau / ingin ＋ 動詞",
          "body": "「～したい」は動詞の前に mau か ingin。mau＋名詞で「～がほしい」にもなる。",
          "ex": [
            {
              "id": "Saya mau makan.",
              "ja": "食べたい。"
            },
            {
              "id": "Saya mau es krim.",
              "ja": "アイスがほしい。"
            }
          ]
        },
        {
          "id": "g5-4b",
          "title": "お願いと禁止",
          "body": "Boleh ～?＝～してもいい？、Jangan ～＝～しないで、Ayo ～＝～しよう、Coba ～＝～してみて。",
          "ex": [
            {
              "id": "Boleh saya duduk?",
              "ja": "座ってもいいですか？"
            },
            {
              "id": "Jangan takut.",
              "ja": "こわがらないで。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-4a",
          "q": "「インドネシアに行きたい」",
          "a": "Saya mau ke Indonesia.",
          "wrong": [
            "Saya ke Indonesia mau.",
            "Mau saya Indonesia ke.",
            "Saya jangan ke Indonesia.",
            "Saya mau di Indonesia ke.",
            "Saya boleh ke Indonesia mau.",
            "Saya mau ke Jepang.",
            "Saya mau dari Indonesia ke."
          ]
        },
        {
          "g": "g5-4b",
          "q": "「忘れないで！」",
          "a": "Jangan lupa!",
          "wrong": [
            "Tidak lupa!",
            "Lupa jangan!",
            "Ayo lupa!",
            "Bukan lupa!",
            "Coba lupa!",
            "Jangan ingat!",
            "Boleh lupa!"
          ]
        },
        {
          "g": "g5-4b",
          "q": "「入ってもいいですか？」",
          "a": "Boleh saya masuk?",
          "wrong": [
            "Jangan saya masuk?",
            "Saya masuk boleh boleh?",
            "Boleh saya keluar?",
            "Ayo saya masuk?",
            "Masuk boleh saya?",
            "Boleh masuk saya masuk?",
            "Mau saya masuk boleh?"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは水が飲みたい。",
          "tokens": [
            "Saya",
            "mau",
            "minum",
            "air."
          ],
          "g": "g5-4a"
        },
        {
          "ja": "こわがらないで。",
          "tokens": [
            "Jangan",
            "takut."
          ],
          "g": "g5-4b"
        }
      ]
    },
    {
      "id": "5-5",
      "title": "できる・わかる",
      "sub": "Bisa dan Tahu",
      "talk": [
        "bisa は「できる」。Saya bisa!……言ってみて。ちょっと元気が出る。",
        "「知っている」は tahu、「理解する」は mengerti。わからないときは Saya tidak mengerti. でOK。"
      ],
      "words": [
        {
          "w": "bisa",
          "yomi": "ビサ",
          "ja": "できる",
          "ex": "Saya bisa berenang.",
          "exJa": "泳げる。",
          "gen": "verb"
        },
        {
          "w": "dapat",
          "yomi": "ダパッ",
          "ja": "できる（かたい）・もらう",
          "ex": "Saya dapat hadiah.",
          "exJa": "プレゼントをもらった。",
          "gen": "verb"
        },
        {
          "w": "tahu",
          "yomi": "タウ",
          "ja": "知っている",
          "ex": "Saya tidak tahu.",
          "exJa": "知らない。",
          "gen": "verb"
        },
        {
          "w": "mengerti",
          "yomi": "ムングルティ",
          "ja": "わかる・理解する",
          "ex": "Saya tidak mengerti.",
          "exJa": "わかりません。",
          "gen": "verb"
        },
        {
          "w": "lupa",
          "yomi": "ルパ",
          "ja": "忘れる",
          "ex": "Saya lupa namanya.",
          "exJa": "名前を忘れちゃった。",
          "gen": "verb"
        },
        {
          "w": "ingat",
          "yomi": "インガッ",
          "ja": "覚えている・思い出す",
          "ex": "Kamu ingat saya?",
          "exJa": "わたしのこと覚えてる？",
          "gen": "verb"
        },
        {
          "w": "pandai",
          "yomi": "パンダイ",
          "ja": "上手・かしこい",
          "ex": "Dia pandai menggambar.",
          "exJa": "あの子は絵が上手。",
          "gen": "adj"
        },
        {
          "w": "lancar",
          "yomi": "ランチャル",
          "ja": "ぺらぺら・すらすら",
          "ex": "Bahasa Indonesianya lancar.",
          "exJa": "インドネシア語がぺらぺら。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g5-5a",
          "title": "bisa ＋ 動詞",
          "body": "「～できる」は動詞の前に bisa。「できない」は tidak bisa。",
          "ex": [
            {
              "id": "Saya bisa membaca.",
              "ja": "読める。"
            },
            {
              "id": "Saya tidak bisa berenang.",
              "ja": "泳げない。"
            }
          ]
        },
        {
          "id": "g5-5b",
          "title": "わからないときの言い方",
          "body": "Saya tidak mengerti.（わかりません）、Bisa ulangi?（もう一度言ってくれる？）、Pelan-pelan, ya.（ゆっくりね）。",
          "ex": [
            {
              "id": "Maaf, saya tidak mengerti.",
              "ja": "すみません、わかりません。"
            },
            {
              "id": "Bisa ulangi?",
              "ja": "もう一度言ってもらえますか？"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-5a",
          "q": "「泳げない」",
          "a": "Saya tidak bisa berenang.",
          "wrong": [
            "Saya bukan bisa berenang.",
            "Saya bisa tidak berenang.",
            "Saya bisa berenang.",
            "Saya tidak berenang bisa.",
            "Tidak saya bisa berenang bisa.",
            "Saya belum berenang bisa.",
            "Saya jangan bisa berenang."
          ]
        },
        {
          "g": "g5-5b",
          "q": "「わかりません」",
          "a": "Saya tidak mengerti.",
          "wrong": [
            "Saya bukan mengerti.",
            "Saya mengerti tidak.",
            "Saya tidak tahu mengerti.",
            "Saya mengerti.",
            "Saya tidak lupa.",
            "Saya tidak ingat mengerti.",
            "Mengerti saya tidak."
          ]
        },
        {
          "g": "g5-5b",
          "q": "「もう一度言ってもらえますか？」",
          "a": "Bisa ulangi?",
          "wrong": [
            "Ulangi bisa bisa?",
            "Bisa lupa?",
            "Jangan ulangi?",
            "Bisa tahu?",
            "Ulangi tidak?",
            "Bisa mengerti?",
            "Bisa pelan-pelan ulangi ulangi?"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは泳げる。",
          "tokens": [
            "Saya",
            "bisa",
            "berenang."
          ],
          "g": "g5-5a"
        },
        {
          "ja": "すみません、わかりません。",
          "tokens": [
            "Maaf,",
            "saya",
            "tidak",
            "mengerti."
          ],
          "g": "g5-5b"
        }
      ]
    },
    {
      "id": "5-6",
      "title": "～しなければ",
      "sub": "Harus dan Perlu",
      "talk": [
        "harus は「～しなければならない」。……宿題、harus。",
        "tidak usah は「～しなくていい」。Tidak usah takut.＝こわがらなくていいよ。"
      ],
      "words": [
        {
          "w": "harus",
          "yomi": "ハルス",
          "ja": "～しなければならない",
          "ex": "Saya harus belajar.",
          "exJa": "勉強しなきゃ。",
          "gen": "grammar"
        },
        {
          "w": "perlu",
          "yomi": "プルル",
          "ja": "～する必要がある",
          "ex": "Kamu perlu istirahat.",
          "exJa": "休んだほうがいいよ（休む必要がある）。",
          "gen": "grammar"
        },
        {
          "w": "tidak usah",
          "yomi": "ティダッ ウサ",
          "ja": "～しなくていい",
          "ex": "Tidak usah khawatir.",
          "exJa": "心配しなくていいよ。",
          "gen": "grammar"
        },
        {
          "w": "sebaiknya",
          "yomi": "スバイクニャ",
          "ja": "～したほうがいい",
          "ex": "Sebaiknya kamu tidur.",
          "exJa": "寝たほうがいいよ。",
          "gen": "grammar"
        },
        {
          "w": "PR",
          "yomi": "ペーエル",
          "ja": "宿題",
          "ex": "PR saya banyak.",
          "exJa": "宿題が多い。",
          "note": "pekerjaan rumah の略",
          "gen": "school"
        },
        {
          "w": "ujian",
          "yomi": "ウジアン",
          "ja": "試験・テスト",
          "ex": "Besok ada ujian.",
          "exJa": "明日はテストがある。",
          "gen": "school"
        },
        {
          "w": "cepat",
          "yomi": "チュパッ",
          "ja": "速い・早く",
          "ex": "Ayo cepat!",
          "exJa": "早く！",
          "gen": "adj"
        },
        {
          "w": "pelan-pelan",
          "yomi": "プラン プラン",
          "ja": "ゆっくり",
          "ex": "Bicara pelan-pelan, ya.",
          "exJa": "ゆっくり話してね。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g5-6a",
          "title": "助動詞は動詞の前",
          "body": "harus・perlu・sebaiknya も動詞の前に置く。Saya harus pulang.＝帰らなきゃ。",
          "ex": [
            {
              "id": "Saya harus pulang.",
              "ja": "帰らなきゃ。"
            },
            {
              "id": "Kamu perlu makan.",
              "ja": "食べなきゃだめだよ。"
            }
          ]
        },
        {
          "id": "g5-6b",
          "title": "「しなくていい」は tidak usah",
          "body": "「しなくてもいい」は tidak harus ではなく tidak usah が自然。",
          "ex": [
            {
              "id": "Tidak usah bayar.",
              "ja": "払わなくていいよ。"
            },
            {
              "id": "Tidak usah cepat-cepat.",
              "ja": "急がなくていいよ。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-6a",
          "q": "「勉強しなきゃ」",
          "a": "Saya harus belajar.",
          "wrong": [
            "Saya belajar harus.",
            "Harus saya belajar harus.",
            "Saya tidak usah belajar.",
            "Saya harus bermain.",
            "Saya jangan belajar.",
            "Saya harus-harus belajar.",
            "Belajar saya harus."
          ]
        },
        {
          "g": "g5-6b",
          "q": "「心配しなくていいよ」",
          "a": "Tidak usah khawatir.",
          "wrong": [
            "Usah tidak khawatir.",
            "Bukan usah khawatir.",
            "Harus khawatir.",
            "Tidak usah senang.",
            "Khawatir tidak usah usah.",
            "Perlu khawatir.",
            "Tidak khawatir usah."
          ]
        },
        {
          "g": "g5-6a",
          "q": "宿題",
          "a": "PR",
          "wrong": [
            "ujian",
            "buku",
            "kelas",
            "pelajaran",
            "sekolah",
            "murid",
            "guru"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは帰らなきゃ。",
          "tokens": [
            "Saya",
            "harus",
            "pulang."
          ],
          "g": "g5-6a"
        },
        {
          "ja": "ゆっくり話してね。",
          "tokens": [
            "Bicara",
            "pelan-pelan,",
            "ya."
          ]
        }
      ]
    },
    {
      "id": "5-7",
      "title": "わたしの一日",
      "sub": "Hari Saya",
      "talk": [
        "一日の流れを話してみよう。sarapan（朝ごはん）から始まる。",
        "lalu（それから）でつなげば、長い文も話せる。"
      ],
      "words": [
        {
          "w": "setiap hari",
          "yomi": "スティアップ ハリ",
          "ja": "毎日",
          "ex": "Saya belajar setiap hari.",
          "exJa": "毎日勉強している。",
          "gen": "time"
        },
        {
          "w": "biasanya",
          "yomi": "ビアサニャ",
          "ja": "ふだん・たいてい",
          "ex": "Biasanya saya tidur jam sebelas.",
          "exJa": "ふだんは11時に寝る。",
          "gen": "time"
        },
        {
          "w": "kadang-kadang",
          "yomi": "カダン カダン",
          "ja": "ときどき",
          "ex": "Kadang-kadang saya masak.",
          "exJa": "ときどき料理する。",
          "gen": "time"
        },
        {
          "w": "selalu",
          "yomi": "スラル",
          "ja": "いつも",
          "ex": "Dia selalu senang.",
          "exJa": "あの子はいつも楽しそう。",
          "gen": "time"
        },
        {
          "w": "sarapan",
          "yomi": "サラパン",
          "ja": "朝ごはん（を食べる）",
          "ex": "Saya sarapan roti.",
          "exJa": "朝ごはんにパンを食べる。",
          "gen": "food"
        },
        {
          "w": "makan siang",
          "yomi": "マカン シアン",
          "ja": "昼ごはん",
          "ex": "Makan siang di sekolah.",
          "exJa": "昼ごはんは学校で。",
          "gen": "food"
        },
        {
          "w": "makan malam",
          "yomi": "マカン マラム",
          "ja": "夜ごはん",
          "ex": "Makan malam jam tujuh.",
          "exJa": "夜ごはんは7時。",
          "gen": "food"
        },
        {
          "w": "lalu",
          "yomi": "ラル",
          "ja": "それから",
          "ex": "Saya mandi, lalu tidur.",
          "exJa": "お風呂に入って、それから寝る。",
          "gen": "grammar"
        }
      ],
      "grammar": [
        {
          "id": "g5-7a",
          "title": "ひんどの言葉",
          "body": "selalu（いつも）・biasanya（ふだん）・sering（よく）・kadang-kadang（ときどき）・jarang（めったに～ない）・tidak pernah（一度も～ない）。ふつう動詞の前に置く。",
          "ex": [
            {
              "id": "Saya selalu sarapan.",
              "ja": "いつも朝ごはんを食べる。"
            },
            {
              "id": "Saya jarang masak.",
              "ja": "めったに料理しない。"
            }
          ]
        },
        {
          "id": "g5-7b",
          "title": "lalu・setelah itu でつなぐ",
          "body": "lalu＝それから、setelah itu＝そのあと。順番に話すときに使う。",
          "ex": [
            {
              "id": "Saya bangun, lalu mandi.",
              "ja": "起きて、それからシャワー。"
            },
            {
              "id": "Setelah itu saya ke sekolah.",
              "ja": "そのあと学校へ行く。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-7a",
          "q": "「いつも朝ごはんを食べる」",
          "a": "Saya selalu sarapan.",
          "wrong": [
            "Saya sarapan selalu selalu.",
            "Selalu saya sarapan selalu.",
            "Saya jarang sarapan.",
            "Saya tidak pernah sarapan.",
            "Saya selalu makan malam.",
            "Saya kadang-kadang sarapan.",
            "Saya selalu-lalu sarapan."
          ]
        },
        {
          "g": "g5-7a",
          "q": "ときどき",
          "a": "kadang-kadang",
          "wrong": [
            "selalu",
            "biasanya",
            "setiap hari",
            "jarang",
            "sering",
            "tidak pernah",
            "lalu"
          ]
        },
        {
          "g": "g5-7b",
          "q": "「起きて、それからシャワーをあびる」",
          "a": "Saya bangun, lalu mandi.",
          "wrong": [
            "Saya lalu bangun, mandi.",
            "Saya mandi, lalu bangun.",
            "Lalu saya bangun lalu mandi lalu.",
            "Saya bangun, lalu tidur.",
            "Saya bangun, karena mandi.",
            "Saya bangun, kenapa mandi.",
            "Saya bangun lalu-lalu mandi."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしは毎日勉強している。",
          "tokens": [
            "Saya",
            "belajar",
            "setiap",
            "hari."
          ]
        },
        {
          "ja": "お風呂に入って、それから寝る。",
          "tokens": [
            "Saya",
            "mandi,",
            "lalu",
            "tidur."
          ],
          "g": "g5-7b"
        }
      ]
    },
    {
      "id": "5-8",
      "title": "第5章のまとめ：週末のこと",
      "sub": "Akhir Pekan",
      "talk": [
        "5章のまとめ。週末にしたことを話してみよう。",
        "過去のことも、動詞はそのまま。kemarin（きのう）や sudah をつければ過去の話になる。"
      ],
      "words": [
        {
          "w": "sendiri",
          "yomi": "スンディリ",
          "ja": "ひとりで・自分で",
          "ex": "Saya pergi sendiri.",
          "exJa": "ひとりで行った。",
          "gen": "grammar"
        },
        {
          "w": "minggu lalu",
          "yomi": "ミング ラル",
          "ja": "先週",
          "ex": "Minggu lalu saya sakit.",
          "exJa": "先週は具合が悪かった。",
          "gen": "time"
        },
        {
          "w": "dengan",
          "yomi": "ドゥンガン",
          "ja": "～と（いっしょに）・～で",
          "ex": "Saya pergi dengan teman.",
          "exJa": "友だちと行った。",
          "gen": "grammar"
        },
        {
          "w": "jalan-jalan",
          "yomi": "ジャラン ジャラン",
          "ja": "散歩する・遊びに出かける",
          "ex": "Ayo jalan-jalan!",
          "exJa": "お出かけしよう！",
          "gen": "verb"
        },
        {
          "w": "bersama",
          "yomi": "ブルサマ",
          "ja": "いっしょに",
          "ex": "Saya pergi bersama teman.",
          "exJa": "友だちといっしょに行った。",
          "gen": "grammar"
        },
        {
          "w": "taman",
          "yomi": "タマン",
          "ja": "公園",
          "ex": "Taman itu besar.",
          "exJa": "あの公園は大きい。",
          "gen": "place"
        },
        {
          "w": "seru",
          "yomi": "スル",
          "ja": "もりあがる・楽しい",
          "ex": "Seru sekali!",
          "exJa": "すっごく楽しかった！",
          "gen": "adj"
        },
        {
          "w": "menyenangkan",
          "yomi": "ムニュナンカン",
          "ja": "楽しい（ことがら）",
          "ex": "Liburannya menyenangkan.",
          "exJa": "休みは楽しかった。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g5-8a",
          "title": "過去は時の言葉で表す",
          "body": "動詞は変わらないので、kemarin（きのう）・tadi（さっき）・minggu lalu（先週）・sudah（もう）で過去を表す。",
          "ex": [
            {
              "id": "Kemarin saya menonton film.",
              "ja": "きのう映画を見た。"
            },
            {
              "id": "Saya sudah makan.",
              "ja": "もう食べた。"
            }
          ]
        },
        {
          "id": "g5-8b",
          "title": "「～といっしょに」",
          "body": "bersama ～ または dengan ～。dengan は「～で（道具）」にも使う。",
          "ex": [
            {
              "id": "Saya pergi dengan teman.",
              "ja": "友だちと行った。"
            },
            {
              "id": "Saya makan dengan sendok.",
              "ja": "スプーンで食べる。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g5-8a",
          "q": "「きのう映画を見た」",
          "a": "Kemarin saya menonton film.",
          "wrong": [
            "Besok saya menonton film.",
            "Kemarin saya film menonton.",
            "Saya kemarin-kemarin film.",
            "Kemarin saya membaca film.",
            "Saya menonton kemarin film film.",
            "Kemarin film saya.",
            "Kemarin saya akan menonton film."
          ]
        },
        {
          "g": "g5-8b",
          "q": "「友だちと行った」",
          "a": "Saya pergi dengan teman.",
          "wrong": [
            "Saya pergi teman dengan.",
            "Saya dengan pergi teman teman.",
            "Saya pergi ke teman dengan.",
            "Teman pergi saya dengan.",
            "Saya pergi dari teman dengan.",
            "Saya pulang dengan guru teman.",
            "Dengan saya pergi teman pergi."
          ]
        },
        {
          "g": "g5-8a",
          "q": "先週",
          "a": "minggu lalu",
          "wrong": [
            "minggu depan",
            "kemarin",
            "besok",
            "tadi",
            "hari ini",
            "lalu minggu",
            "akhir pekan"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "きのう、友だちと公園へ行った。",
          "tokens": [
            "Kemarin",
            "saya",
            "ke",
            "taman",
            "dengan",
            "teman."
          ],
          "g": "g5-8a"
        },
        {
          "ja": "すっごく楽しかった！",
          "tokens": [
            "Seru",
            "sekali!"
          ]
        },
        {
          "ja": "週末はどこへ行くの？",
          "tokens": [
            "Akhir",
            "pekan",
            "mau",
            "ke",
            "mana?"
          ]
        }
      ]
    },
    {
      "id": "6-1",
      "title": "自己紹介を広げる",
      "sub": "Tentang Saya",
      "talk": [
        "最後の章。ここまでの言葉で、いろんな会話をしてみよう。",
        "まずは自己紹介をもう少しくわしく。趣味と、将来の夢。……わたしの夢？　ないしょ。"
      ],
      "words": [
        {
          "w": "hobi",
          "yomi": "ホビ",
          "ja": "趣味",
          "ex": "Hobi saya membaca.",
          "exJa": "わたしの趣味は読書です。",
          "gen": "hobby"
        },
        {
          "w": "menggambar",
          "yomi": "ムンガンバル",
          "ja": "絵をかく",
          "ex": "Saya suka menggambar.",
          "exJa": "絵をかくのが好き。",
          "gen": "verb"
        },
        {
          "w": "mendengarkan musik",
          "yomi": "ムンドゥンガルカン ムシッ",
          "ja": "音楽を聴く",
          "ex": "Hobi saya mendengarkan musik.",
          "exJa": "趣味は音楽を聴くこと。",
          "gen": "hobby"
        },
        {
          "w": "cita-cita",
          "yomi": "チタ チタ",
          "ja": "将来の夢",
          "ex": "Cita-cita saya menjadi dokter.",
          "exJa": "わたしの夢は医者になること。",
          "gen": "hobby"
        },
        {
          "w": "menjadi",
          "yomi": "ムンジャディ",
          "ja": "～になる",
          "ex": "Saya mau menjadi guru.",
          "exJa": "先生になりたい。",
          "gen": "verb"
        },
        {
          "w": "anime",
          "yomi": "アニメ",
          "ja": "アニメ",
          "ex": "Saya suka anime Jepang.",
          "exJa": "日本のアニメが好き。",
          "gen": "hobby"
        },
        {
          "w": "kelas dua SMP",
          "yomi": "クラス ドゥア エスエムペー",
          "ja": "中学2年生",
          "ex": "Saya kelas dua SMP.",
          "exJa": "わたしは中学2年生です。",
          "gen": "school"
        },
        {
          "w": "penulis",
          "yomi": "プヌリス",
          "ja": "作家",
          "ex": "Saya ingin menjadi penulis.",
          "exJa": "作家になりたい。",
          "gen": "people"
        }
      ],
      "grammar": [
        {
          "id": "g6-1a",
          "title": "「趣味は～です」",
          "body": "Hobi saya ＋動詞。「わたしの趣味は絵をかくこと」は Hobi saya menggambar.。「こと」にあたる言葉はいらない。",
          "ex": [
            {
              "id": "Hobi saya menggambar.",
              "ja": "趣味は絵をかくこと。"
            },
            {
              "id": "Hobi kamu apa?",
              "ja": "きみの趣味は何？"
            }
          ]
        },
        {
          "id": "g6-1b",
          "title": "「～になりたい」",
          "body": "mau / ingin ＋ menjadi ＋ 職業。cita-cita（夢）を使うと Cita-cita saya menjadi ～。",
          "ex": [
            {
              "id": "Saya ingin menjadi penulis.",
              "ja": "作家になりたい。"
            },
            {
              "id": "Cita-citamu apa?",
              "ja": "きみの夢は何？"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-1a",
          "q": "「きみの趣味は何？」",
          "a": "Hobi kamu apa?",
          "wrong": [
            "Kamu hobi apa hobi?",
            "Hobi kamu siapa?",
            "Hobi kamu di mana?",
            "Apa kamu hobi kamu?",
            "Hobi kamu berapa?",
            "Hobi kamu kapan?",
            "Hobi apa kamu hobi?"
          ]
        },
        {
          "g": "g6-1b",
          "q": "「先生になりたい」",
          "a": "Saya mau menjadi guru.",
          "wrong": [
            "Saya menjadi mau guru.",
            "Saya mau guru menjadi.",
            "Saya mau menjadi murid.",
            "Guru saya mau menjadi.",
            "Saya jangan menjadi guru.",
            "Saya mau menjadi-jadi guru guru.",
            "Menjadi saya mau guru."
          ]
        },
        {
          "g": "g6-1a",
          "q": "「趣味は音楽を聴くこと」",
          "a": "Hobi saya mendengarkan musik.",
          "wrong": [
            "Hobi saya musik mendengarkan.",
            "Saya hobi musik musik.",
            "Hobi saya menonton musik.",
            "Musik hobi saya mendengarkan.",
            "Hobi saya membaca musik.",
            "Hobi saya menulis musik.",
            "Mendengarkan saya hobi."
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしの趣味は絵をかくことです。",
          "tokens": [
            "Hobi",
            "saya",
            "menggambar."
          ],
          "g": "g6-1a"
        },
        {
          "ja": "わたしは先生になりたい。",
          "tokens": [
            "Saya",
            "mau",
            "menjadi",
            "guru."
          ],
          "g": "g6-1b"
        }
      ]
    },
    {
      "id": "6-2",
      "title": "買い物",
      "sub": "Belanja",
      "talk": [
        "インドネシアのお金は rupiah（ルピア）。けたが大きいから、ribu（千）をよく使う。",
        "「これください」は Saya mau yang ini.。指をさしながら言えば通じる。"
      ],
      "words": [
        {
          "w": "ribu",
          "yomi": "リブ",
          "ja": "千",
          "ex": "Lima ribu rupiah.",
          "exJa": "5000ルピア。",
          "gen": "num"
        },
        {
          "w": "rupiah",
          "yomi": "ルピア",
          "ja": "ルピア（お金の単位）",
          "ex": "Harganya sepuluh ribu rupiah.",
          "exJa": "値段は1万ルピア。",
          "gen": "num"
        },
        {
          "w": "bayar",
          "yomi": "バヤル",
          "ja": "払う",
          "ex": "Saya mau bayar.",
          "exJa": "お会計したいです。",
          "gen": "verb"
        },
        {
          "w": "kembalian",
          "yomi": "クンバリアン",
          "ja": "おつり",
          "ex": "Ini kembaliannya.",
          "exJa": "こちらおつりです。",
          "gen": "num"
        },
        {
          "w": "diskon",
          "yomi": "ディスコン",
          "ja": "割引",
          "ex": "Ada diskon?",
          "exJa": "割引はありますか？",
          "gen": "num"
        },
        {
          "w": "ukuran",
          "yomi": "ウクラン",
          "ja": "サイズ",
          "ex": "Ada ukuran besar?",
          "exJa": "大きいサイズはありますか？",
          "gen": "things"
        },
        {
          "w": "yang ini",
          "yomi": "ヤン イニ",
          "ja": "これ（のほう）",
          "ex": "Saya mau yang ini.",
          "exJa": "これをください。",
          "gen": "grammar"
        },
        {
          "w": "Ini saja.",
          "yomi": "イニ サジャ",
          "ja": "これだけです。",
          "ex": "Ini saja, terima kasih.",
          "exJa": "これだけです、ありがとう。",
          "gen": "greet"
        }
      ],
      "grammar": [
        {
          "id": "g6-2a",
          "title": "大きい数：ribu と juta",
          "body": "ribu＝千、juta＝百万。1000 は seribu（se＝1）。25.000 は dua puluh lima ribu。",
          "ex": [
            {
              "id": "seribu",
              "ja": "1000"
            },
            {
              "id": "dua puluh lima ribu",
              "ja": "25000"
            }
          ]
        },
        {
          "id": "g6-2b",
          "title": "yang ～ ＝「～のほう」",
          "body": "yang は「～のもの」。yang ini＝これ、yang merah＝赤いの、yang besar＝大きいの。",
          "ex": [
            {
              "id": "Saya mau yang merah.",
              "ja": "赤いのをください。"
            },
            {
              "id": "Yang mana?",
              "ja": "どれ？"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-2a",
          "q": "5000",
          "a": "lima ribu",
          "wrong": [
            "ribu lima",
            "lima ratus",
            "lima juta",
            "lima puluh",
            "seribu lima",
            "lima-lima ribu",
            "lima belas ribu"
          ]
        },
        {
          "g": "g6-2b",
          "q": "「赤いのをください」",
          "a": "Saya mau yang merah.",
          "wrong": [
            "Saya mau merah yang.",
            "Saya yang mau merah.",
            "Saya mau yang biru.",
            "Yang saya merah mau.",
            "Saya mau yang-yang merah.",
            "Saya merah mau yang.",
            "Saya mau yang mana merah."
          ]
        },
        {
          "g": "g6-2a",
          "q": "1000",
          "a": "seribu",
          "wrong": [
            "satu ribu satu",
            "ribu",
            "sepuluh",
            "seratus",
            "sejuta",
            "seribu ribu",
            "satu ratus"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "これをください。",
          "tokens": [
            "Saya",
            "mau",
            "yang",
            "ini."
          ],
          "g": "g6-2b"
        },
        {
          "ja": "これはいくらですか？",
          "tokens": [
            "Berapa",
            "harganya?"
          ]
        }
      ]
    },
    {
      "id": "6-3",
      "title": "レストランで",
      "sub": "Di Restoran",
      "talk": [
        "食べ物を注文してみよう。「～をください」は Minta ～ が便利。",
        "インドネシアの料理は pedas（からい）が多いよ。Tidak pedas, ya.（からくしないでね）は覚えておくといい。"
      ],
      "words": [
        {
          "w": "pesan",
          "yomi": "プサン",
          "ja": "注文する",
          "ex": "Saya mau pesan.",
          "exJa": "注文したいです。",
          "gen": "verb"
        },
        {
          "w": "menu",
          "yomi": "メヌ",
          "ja": "メニュー",
          "ex": "Minta menunya.",
          "exJa": "メニューをください。",
          "gen": "food"
        },
        {
          "w": "minta",
          "yomi": "ミンタ",
          "ja": "～をください・たのむ",
          "ex": "Minta air putih.",
          "exJa": "お水をください。",
          "gen": "greet"
        },
        {
          "w": "pedas",
          "yomi": "プダス",
          "ja": "からい",
          "ex": "Ini pedas sekali!",
          "exJa": "これ、すごくからい！",
          "gen": "food"
        },
        {
          "w": "manis",
          "yomi": "マニス",
          "ja": "あまい",
          "ex": "Tehnya manis.",
          "exJa": "お茶があまい。",
          "gen": "food"
        },
        {
          "w": "asin",
          "yomi": "アシン",
          "ja": "しょっぱい",
          "ex": "Supnya asin.",
          "exJa": "スープがしょっぱい。",
          "gen": "food"
        },
        {
          "w": "bungkus",
          "yomi": "ブンクス",
          "ja": "持ち帰り（つつむ）",
          "ex": "Dibungkus, ya.",
          "exJa": "持ち帰りでお願いします。",
          "gen": "food"
        },
        {
          "w": "piring",
          "yomi": "ピリン",
          "ja": "皿（～皿）",
          "ex": "Nasi goreng dua piring.",
          "exJa": "ナシゴレン2皿。",
          "gen": "things"
        }
      ],
      "grammar": [
        {
          "id": "g6-3a",
          "title": "Minta ～ ＝ ～をください",
          "body": "お店で何かをたのむときは Minta ～。最後に ya をつけるとやわらかくなる。",
          "ex": [
            {
              "id": "Minta teh manis, ya.",
              "ja": "あまいお茶をください。"
            },
            {
              "id": "Minta nasi satu.",
              "ja": "ご飯をひとつください。"
            }
          ]
        },
        {
          "id": "g6-3b",
          "title": "注文の数え方",
          "body": "料理＋数＋入れ物。nasi goreng satu piring＝ナシゴレン1皿、teh dua gelas＝お茶2杯。",
          "ex": [
            {
              "id": "Teh dua gelas.",
              "ja": "お茶2杯。"
            },
            {
              "id": "Nasi goreng satu piring.",
              "ja": "ナシゴレン1皿。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-3a",
          "q": "「お水をください」",
          "a": "Minta air putih.",
          "wrong": [
            "Air putih minta.",
            "Mau minta air putih minta.",
            "Minta air merah.",
            "Jangan air putih.",
            "Minta teh manis.",
            "Air minta putih.",
            "Boleh air putih minta minta."
          ]
        },
        {
          "g": "g6-3b",
          "q": "「お茶2杯」",
          "a": "Teh dua gelas.",
          "wrong": [
            "Dua teh gelas gelas.",
            "Teh dua piring.",
            "Gelas teh dua dua.",
            "Teh tiga gelas.",
            "Teh gelas-gelas.",
            "Dua gelas-gelas teh.",
            "Teh dua ekor."
          ]
        },
        {
          "g": "g6-3a",
          "q": "からい",
          "a": "pedas",
          "wrong": [
            "manis",
            "asin",
            "enak",
            "panas",
            "dingin",
            "pahit",
            "asam"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "からくしないでね。",
          "tokens": [
            "Tidak",
            "pedas,",
            "ya."
          ]
        },
        {
          "ja": "あまいお茶をください。",
          "tokens": [
            "Minta",
            "teh",
            "manis,",
            "ya."
          ],
          "g": "g6-3a"
        }
      ]
    },
    {
      "id": "6-4",
      "title": "乗り物",
      "sub": "Naik Apa?",
      "talk": [
        "「～に乗る」は naik。「降りる」は turun。",
        "Naik apa?（何で来たの？）って、よく聞かれるよ。"
      ],
      "words": [
        {
          "w": "naik",
          "yomi": "ナイッ",
          "ja": "乗る・上がる",
          "ex": "Saya naik kereta.",
          "exJa": "電車に乗る。",
          "gen": "verb"
        },
        {
          "w": "turun",
          "yomi": "トゥルン",
          "ja": "降りる・下がる",
          "ex": "Turun di sini.",
          "exJa": "ここで降ります。",
          "gen": "verb"
        },
        {
          "w": "bus",
          "yomi": "ブス",
          "ja": "バス",
          "ex": "Saya naik bus ke sekolah.",
          "exJa": "バスで学校へ行く。",
          "gen": "road"
        },
        {
          "w": "kereta",
          "yomi": "クレタ",
          "ja": "電車",
          "ex": "Keretanya cepat.",
          "exJa": "電車は速い。",
          "gen": "road"
        },
        {
          "w": "mobil",
          "yomi": "モビル",
          "ja": "車",
          "ex": "Ayah punya mobil.",
          "exJa": "父は車を持っている。",
          "gen": "road"
        },
        {
          "w": "sepeda",
          "yomi": "スペダ",
          "ja": "自転車",
          "ex": "Saya naik sepeda.",
          "exJa": "自転車に乗る。",
          "gen": "road"
        },
        {
          "w": "pesawat",
          "yomi": "プサワッ",
          "ja": "飛行機",
          "ex": "Naik pesawat ke Bali.",
          "exJa": "飛行機でバリへ。",
          "gen": "road"
        },
        {
          "w": "jalan kaki",
          "yomi": "ジャラン カキ",
          "ja": "歩いて",
          "ex": "Saya jalan kaki ke sekolah.",
          "exJa": "歩いて学校へ行く。",
          "gen": "road"
        }
      ],
      "grammar": [
        {
          "id": "g6-4a",
          "title": "naik ＋ 乗り物 ＝ ～で行く",
          "body": "「バスで」は naik bus。「何で？」は Naik apa?。歩きは jalan kaki。",
          "ex": [
            {
              "id": "Kamu naik apa?",
              "ja": "何で来たの？"
            },
            {
              "id": "Saya naik sepeda.",
              "ja": "自転車で。"
            }
          ]
        },
        {
          "id": "g6-4b",
          "title": "naik と turun",
          "body": "naik は「乗る・上がる」、turun は「降りる・下がる」。Turun di stasiun Shibuya.＝渋谷駅で降りる。",
          "ex": [
            {
              "id": "Naik di sini.",
              "ja": "ここで乗る。"
            },
            {
              "id": "Turun di stasiun berikutnya.",
              "ja": "次の駅で降りる。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-4a",
          "q": "「何で来たの？」",
          "a": "Kamu naik apa?",
          "wrong": [
            "Kamu turun apa?",
            "Kamu naik siapa?",
            "Apa naik kamu naik?",
            "Kamu naik mana?",
            "Kamu naik berapa?",
            "Kamu apa naik?",
            "Kamu naik kenapa?"
          ]
        },
        {
          "g": "g6-4b",
          "q": "「ここで降ります」",
          "a": "Turun di sini.",
          "wrong": [
            "Naik di sini.",
            "Turun ke sini di.",
            "Sini turun di.",
            "Turun di sana.",
            "Turun dari sini di.",
            "Di turun sini.",
            "Keluar sini turun."
          ]
        },
        {
          "g": "g6-4a",
          "q": "飛行機",
          "a": "pesawat",
          "wrong": [
            "kereta",
            "bus",
            "mobil",
            "sepeda",
            "kapal",
            "motor",
            "taksi"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはバスで学校へ行く。",
          "tokens": [
            "Saya",
            "naik",
            "bus",
            "ke",
            "sekolah."
          ],
          "g": "g6-4a"
        },
        {
          "ja": "次の駅で降ります。",
          "tokens": [
            "Turun",
            "di",
            "stasiun",
            "berikutnya."
          ],
          "g": "g6-4b"
        }
      ]
    },
    {
      "id": "6-5",
      "title": "好きなもの",
      "sub": "Kesukaan",
      "talk": [
        "好きなものの話は、友だちになるいちばんの近道。",
        "sering（よく）と suka（好き）を組み合わせて、いろいろ話してみて。"
      ],
      "words": [
        {
          "w": "olahraga",
          "yomi": "オラガ",
          "ja": "スポーツ・運動",
          "ex": "Kamu suka olahraga?",
          "exJa": "スポーツは好き？",
          "gen": "hobby"
        },
        {
          "w": "sepak bola",
          "yomi": "セパッ ボラ",
          "ja": "サッカー",
          "ex": "Adik saya main sepak bola.",
          "exJa": "弟はサッカーをする。",
          "gen": "hobby"
        },
        {
          "w": "bulu tangkis",
          "yomi": "ブル タンキス",
          "ja": "バドミントン",
          "ex": "Bulu tangkis populer di Indonesia.",
          "exJa": "インドネシアではバドミントンが人気。",
          "gen": "hobby"
        },
        {
          "w": "lagu",
          "yomi": "ラグ",
          "ja": "歌・曲",
          "ex": "Lagu ini bagus.",
          "exJa": "この曲、いいね。",
          "gen": "hobby"
        },
        {
          "w": "penyanyi",
          "yomi": "プニャニ",
          "ja": "歌手",
          "ex": "Penyanyi favorit saya ～.",
          "exJa": "好きな歌手は～です。",
          "gen": "people"
        },
        {
          "w": "film",
          "yomi": "フィルム",
          "ja": "映画",
          "ex": "Saya suka film animasi.",
          "exJa": "アニメ映画が好き。",
          "gen": "hobby"
        },
        {
          "w": "game",
          "yomi": "ゲム",
          "ja": "ゲーム",
          "ex": "Kita main game, yuk!",
          "exJa": "ゲームしようよ！",
          "gen": "hobby"
        },
        {
          "w": "sering",
          "yomi": "スリン",
          "ja": "よく・しばしば",
          "ex": "Saya sering ke perpustakaan.",
          "exJa": "図書室によく行く。",
          "gen": "grammar"
        }
      ],
      "grammar": [
        {
          "id": "g6-5a",
          "title": "「いちばん好きな～」",
          "body": "favorit（お気に入り）を名詞のうしろに。lagu favorit saya＝わたしの好きな歌。「いちばん」は paling。",
          "ex": [
            {
              "id": "Film favorit saya ～.",
              "ja": "好きな映画は～。"
            },
            {
              "id": "Saya paling suka kucing.",
              "ja": "ネコがいちばん好き。"
            }
          ]
        },
        {
          "id": "g6-5b",
          "title": "スポーツは main ～",
          "body": "「サッカーをする」は main sepak bola（bermain でもいい）。楽器にも使う：main gitar。",
          "ex": [
            {
              "id": "Saya main bulu tangkis.",
              "ja": "バドミントンをする。"
            },
            {
              "id": "Dia main piano.",
              "ja": "あの子はピアノをひく。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-5a",
          "q": "「ネコがいちばん好き」",
          "a": "Saya paling suka kucing.",
          "wrong": [
            "Saya suka paling kucing.",
            "Saya suka kucing paling paling.",
            "Paling saya kucing suka.",
            "Saya sangat paling kucing.",
            "Saya paling suka anjing.",
            "Saya tidak suka kucing.",
            "Kucing paling saya suka suka."
          ]
        },
        {
          "g": "g6-5b",
          "q": "「バドミントンをする」",
          "a": "Saya main bulu tangkis.",
          "wrong": [
            "Saya bulu tangkis main.",
            "Saya main tangkis bulu.",
            "Main saya bulu tangkis main.",
            "Saya main sepak bola.",
            "Saya makan bulu tangkis.",
            "Saya membaca bulu tangkis.",
            "Bulu saya main tangkis."
          ]
        },
        {
          "g": "g6-5a",
          "q": "よく・しばしば",
          "a": "sering",
          "wrong": [
            "jarang",
            "selalu",
            "kadang-kadang",
            "biasanya",
            "tidak pernah",
            "sangat",
            "paling"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "わたしはネコがいちばん好き。",
          "tokens": [
            "Saya",
            "paling",
            "suka",
            "kucing."
          ],
          "g": "g6-5a"
        },
        {
          "ja": "ゲームしようよ！",
          "tokens": [
            "Kita",
            "main",
            "game,",
            "yuk!"
          ]
        }
      ]
    },
    {
      "id": "6-6",
      "title": "友だちとのチャット",
      "sub": "Chat dengan Teman",
      "talk": [
        "友だちとのチャットは、教科書とちがう「くだけた言葉」が多い。",
        "nggak＝tidak、udah＝sudah。読めればOK。先生への作文では使わないでね。"
      ],
      "words": [
        {
          "w": "nggak",
          "yomi": "ンガッ",
          "ja": "～ない（くだけた tidak）",
          "ex": "Aku nggak tahu.",
          "exJa": "知らなーい。",
          "gen": "casual"
        },
        {
          "w": "udah",
          "yomi": "ウダ",
          "ja": "もう（くだけた sudah）",
          "ex": "Udah makan?",
          "exJa": "もうご飯食べた？",
          "gen": "casual"
        },
        {
          "w": "gimana",
          "yomi": "ギマナ",
          "ja": "どう（くだけた bagaimana）",
          "ex": "Gimana kabarnya?",
          "exJa": "元気？",
          "gen": "casual"
        },
        {
          "w": "banget",
          "yomi": "バングッ",
          "ja": "めっちゃ",
          "ex": "Lucu banget!",
          "exJa": "めっちゃかわいい！",
          "gen": "casual"
        },
        {
          "w": "lagi apa",
          "yomi": "ラギ アパ",
          "ja": "何してる？",
          "ex": "Lagi apa?",
          "exJa": "いま何してる？",
          "gen": "casual"
        },
        {
          "w": "yuk",
          "yomi": "ユッ",
          "ja": "～しようよ（くだけた ayo）",
          "ex": "Makan, yuk!",
          "exJa": "ご飯行こうよ！",
          "gen": "casual"
        },
        {
          "w": "wkwk",
          "yomi": "ワクワク",
          "ja": "（笑）・ｗ",
          "ex": "Wkwk lucu.",
          "exJa": "ｗｗ　おもしろい。",
          "gen": "casual"
        },
        {
          "w": "makasih",
          "yomi": "マカシ",
          "ja": "ありがと（くだけた）",
          "ex": "Makasih, ya!",
          "exJa": "ありがとね！",
          "gen": "casual"
        }
      ],
      "grammar": [
        {
          "id": "g6-6a",
          "title": "かたい言葉とくだけた言葉",
          "body": "tidak→nggak、sudah→udah、bagaimana→gimana、terima kasih→makasih、saya→aku。チャットや友だちとの会話用。",
          "ex": [
            {
              "id": "Aku nggak bisa.",
              "ja": "わたし、できないよ。"
            },
            {
              "id": "Udah, makasih.",
              "ja": "もう大丈夫、ありがと。"
            }
          ]
        },
        {
          "id": "g6-6b",
          "title": "lagi ＝ sedang（くだけた）",
          "body": "lagi は「～しているところ」。Lagi apa?＝いま何してる？　Lagi belajar.＝勉強中。",
          "ex": [
            {
              "id": "Lagi apa?",
              "ja": "いま何してる？"
            },
            {
              "id": "Lagi makan.",
              "ja": "ご飯食べてる。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-6a",
          "q": "tidak のくだけた言い方",
          "a": "nggak",
          "wrong": [
            "udah",
            "gimana",
            "banget",
            "yuk",
            "makasih",
            "lagi",
            "wkwk"
          ]
        },
        {
          "g": "g6-6b",
          "q": "「いま何してる？」",
          "a": "Lagi apa?",
          "wrong": [
            "Apa lagi lagi?",
            "Lagi siapa?",
            "Udah apa lagi?",
            "Lagi di mana apa?",
            "Lagi berapa?",
            "Gimana lagi apa?",
            "Lagi kenapa apa?"
          ]
        },
        {
          "g": "g6-6a",
          "q": "「めっちゃかわいい！」",
          "a": "Lucu banget!",
          "wrong": [
            "Banget lucu!",
            "Lucu nggak!",
            "Lucu udah!",
            "Sedih banget!",
            "Lucu gimana!",
            "Banget-banget lucu lucu!",
            "Lucu makasih!"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "もうご飯食べた？",
          "tokens": [
            "Udah",
            "makan?"
          ],
          "g": "g6-6a"
        },
        {
          "ja": "いま勉強中。",
          "tokens": [
            "Lagi",
            "belajar."
          ],
          "g": "g6-6b"
        }
      ]
    },
    {
      "id": "6-7",
      "title": "旅行",
      "sub": "Liburan",
      "talk": [
        "いつかインドネシアに行ったら……のための言葉。",
        "Bali の海、きれいなんだって。わたしは……夜の海がいいな。"
      ],
      "words": [
        {
          "w": "liburan",
          "yomi": "リブラン",
          "ja": "休み・バカンス",
          "ex": "Liburan ke mana?",
          "exJa": "休みはどこへ行くの？",
          "gen": "time"
        },
        {
          "w": "hotel",
          "yomi": "ホテル",
          "ja": "ホテル",
          "ex": "Hotelnya dekat pantai.",
          "exJa": "ホテルは海の近く。",
          "gen": "place"
        },
        {
          "w": "pantai",
          "yomi": "パンタイ",
          "ja": "海岸・ビーチ",
          "ex": "Pantai di Bali indah.",
          "exJa": "バリの海はきれい。",
          "gen": "nature"
        },
        {
          "w": "oleh-oleh",
          "yomi": "オレ オレ",
          "ja": "おみやげ",
          "ex": "Ini oleh-oleh dari Jepang.",
          "exJa": "これ、日本のおみやげ。",
          "gen": "things"
        },
        {
          "w": "foto",
          "yomi": "フォト",
          "ja": "写真",
          "ex": "Boleh saya foto?",
          "exJa": "写真をとってもいいですか？",
          "gen": "things"
        },
        {
          "w": "paspor",
          "yomi": "パスポル",
          "ja": "パスポート",
          "ex": "Jangan lupa paspor!",
          "exJa": "パスポートを忘れないで！",
          "gen": "things"
        },
        {
          "w": "bandara",
          "yomi": "バンダラ",
          "ja": "空港",
          "ex": "Saya di bandara.",
          "exJa": "空港にいるよ。",
          "gen": "place"
        },
        {
          "w": "indah",
          "yomi": "インダ",
          "ja": "美しい",
          "ex": "Bulannya indah.",
          "exJa": "月がきれい。",
          "gen": "adj"
        }
      ],
      "grammar": [
        {
          "id": "g6-7a",
          "title": "-nya ＝「その」",
          "body": "名詞に -nya をつけると「その～・例の～」。話にもう出てきたものを指す。Hotelnya＝（そこの）ホテル、Bulannya indah＝月がきれい。",
          "ex": [
            {
              "id": "Hotelnya bagus.",
              "ja": "そのホテルはいい。"
            },
            {
              "id": "Pantainya indah.",
              "ja": "（そこの）海はきれい。"
            }
          ]
        },
        {
          "id": "g6-7b",
          "title": "「～に行ったことある？」",
          "body": "Pernah ke ～? 答えは Pernah.（ある）か Belum pernah.（まだない）。",
          "ex": [
            {
              "id": "Kamu pernah ke Bali?",
              "ja": "バリに行ったことある？"
            },
            {
              "id": "Belum pernah.",
              "ja": "まだない。"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-7b",
          "q": "「バリに行ったことある？」",
          "a": "Kamu pernah ke Bali?",
          "wrong": [
            "Kamu ke Bali pernah pernah?",
            "Kamu akan ke Bali?",
            "Kamu sedang ke Bali?",
            "Pernah kamu Bali ke?",
            "Kamu pernah di Bali ke?",
            "Kamu pernah dari Bali ke?",
            "Kamu mau ke Bali pernah?"
          ]
        },
        {
          "g": "g6-7b",
          "q": "「まだ（行ったことは）ない」",
          "a": "Belum pernah.",
          "wrong": [
            "Tidak sudah.",
            "Pernah belum belum.",
            "Sudah pernah.",
            "Bukan pernah.",
            "Jangan pernah.",
            "Belum sudah.",
            "Pernah tidak tidak."
          ]
        },
        {
          "g": "g6-7a",
          "q": "おみやげ",
          "a": "oleh-oleh",
          "wrong": [
            "liburan",
            "paspor",
            "bandara",
            "pantai",
            "hotel",
            "foto",
            "hadiah"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "バリの海はきれい。",
          "tokens": [
            "Pantai",
            "di",
            "Bali",
            "indah."
          ]
        },
        {
          "ja": "写真をとってもいいですか？",
          "tokens": [
            "Boleh",
            "saya",
            "foto?"
          ]
        }
      ]
    },
    {
      "id": "6-8",
      "title": "最終章：Bulan への手紙",
      "sub": "Surat untuk Bulan",
      "talk": [
        "……ここまで来たんだね。最後は、気持ちを伝える言葉。",
        "Semangat!（がんばって！）は、わたしからあなたへ。Sampai jumpa lagi.……またね。"
      ],
      "words": [
        {
          "w": "semoga",
          "yomi": "スモガ",
          "ja": "～でありますように",
          "ex": "Semoga sukses!",
          "exJa": "うまくいきますように！",
          "gen": "greet"
        },
        {
          "w": "sukses",
          "yomi": "スクセス",
          "ja": "成功",
          "ex": "Sukses selalu!",
          "exJa": "がんばってね（いつも成功を）！",
          "gen": "greet"
        },
        {
          "w": "semangat",
          "yomi": "スマンガッ",
          "ja": "がんばって・元気",
          "ex": "Semangat, ya!",
          "exJa": "がんばってね！",
          "gen": "greet"
        },
        {
          "w": "selamat ulang tahun",
          "yomi": "スラマッ ウラン タフン",
          "ja": "誕生日おめでとう",
          "ex": "Selamat ulang tahun, Bulan!",
          "exJa": "誕生日おめでとう、Bulan！",
          "gen": "greet"
        },
        {
          "w": "sampai jumpa lagi",
          "yomi": "サンパイ ジュンパ ラギ",
          "ja": "また会おうね",
          "ex": "Sampai jumpa lagi!",
          "exJa": "またね！",
          "gen": "greet"
        },
        {
          "w": "terus",
          "yomi": "トゥルス",
          "ja": "ずっと・続けて",
          "ex": "Belajar terus, ya!",
          "exJa": "勉強、続けてね！",
          "gen": "grammar"
        },
        {
          "w": "rindu",
          "yomi": "リンドゥ",
          "ja": "会いたい・恋しい",
          "ex": "Saya rindu kamu.",
          "exJa": "あなたに会いたい。",
          "gen": "adj"
        },
        {
          "w": "untuk",
          "yomi": "ウントゥッ",
          "ja": "～のために・～へ",
          "ex": "Ini untuk kamu.",
          "exJa": "これ、あなたに。",
          "gen": "grammar"
        }
      ],
      "grammar": [
        {
          "id": "g6-8a",
          "title": "Selamat ～ ＝ ～おめでとう",
          "body": "selamat は「おめでとう・無事に」。Selamat pagi（おはよう）と同じ言葉。Selamat ulang tahun＝誕生日おめでとう、Selamat ya!＝おめでとう！",
          "ex": [
            {
              "id": "Selamat ulang tahun!",
              "ja": "誕生日おめでとう！"
            },
            {
              "id": "Selamat, ya!",
              "ja": "おめでとう！"
            }
          ]
        },
        {
          "id": "g6-8b",
          "title": "Semoga ～ ＝ ～でありますように",
          "body": "願いを伝えるときは semoga ＋ 文。Semoga cepat sembuh.＝早く治りますように。",
          "ex": [
            {
              "id": "Semoga cepat sembuh.",
              "ja": "早くよくなりますように。"
            },
            {
              "id": "Semoga sukses!",
              "ja": "うまくいきますように！"
            }
          ]
        }
      ],
      "gq": [
        {
          "g": "g6-8a",
          "q": "「誕生日おめでとう！」",
          "a": "Selamat ulang tahun!",
          "wrong": [
            "Selamat pagi tahun!",
            "Ulang tahun selamat selamat!",
            "Selamat tinggal tahun!",
            "Semoga ulang tahun!",
            "Selamat tahun ulang!",
            "Sampai jumpa ulang tahun!",
            "Selamat ulang bulan!"
          ]
        },
        {
          "g": "g6-8b",
          "q": "「早くよくなりますように」",
          "a": "Semoga cepat sembuh.",
          "wrong": [
            "Selamat cepat sembuh.",
            "Semoga sembuh cepat cepat cepat.",
            "Sembuh semoga cepat semoga.",
            "Semoga pelan-pelan sembuh.",
            "Semoga cepat sakit.",
            "Jangan cepat sembuh.",
            "Semangat sembuh semoga."
          ]
        },
        {
          "g": "g6-8a",
          "q": "「またね！」",
          "a": "Sampai jumpa lagi!",
          "wrong": [
            "Selamat jumpa lagi!",
            "Jumpa sampai lagi!",
            "Sampai lagi jumpa jumpa!",
            "Selamat datang lagi!",
            "Semoga jumpa lagi lagi!",
            "Sampai lupa lagi!",
            "Terima jumpa lagi!"
          ]
        }
      ],
      "sentences": [
        {
          "ja": "がんばってね！",
          "tokens": [
            "Semangat,",
            "ya!"
          ]
        },
        {
          "ja": "勉強、続けてね！",
          "tokens": [
            "Belajar",
            "terus,",
            "ya!"
          ]
        },
        {
          "ja": "誕生日おめでとう、Bulan！",
          "tokens": [
            "Selamat",
            "ulang",
            "tahun,",
            "Bulan!"
          ],
          "g": "g6-8a"
        }
      ]
    }
  ],
  "genres": [
    {
      "id": "greet",
      "name": "あいさつ・ひとこと",
      "ic": "💬"
    },
    {
      "id": "people",
      "name": "人・家族",
      "ic": "👪"
    },
    {
      "id": "num",
      "name": "数・お金",
      "ic": "🔢"
    },
    {
      "id": "time",
      "name": "時間・曜日・日付",
      "ic": "🕰"
    },
    {
      "id": "food",
      "name": "食べ物・飲み物",
      "ic": "🍚"
    },
    {
      "id": "color",
      "name": "色",
      "ic": "🎨"
    },
    {
      "id": "animal",
      "name": "動物",
      "ic": "🐈"
    },
    {
      "id": "body",
      "name": "体・健康",
      "ic": "🫀"
    },
    {
      "id": "nature",
      "name": "天気・自然",
      "ic": "🌙"
    },
    {
      "id": "place",
      "name": "場所・建物",
      "ic": "🏠"
    },
    {
      "id": "things",
      "name": "身のまわりの物",
      "ic": "📚"
    },
    {
      "id": "school",
      "name": "学校",
      "ic": "✏️"
    },
    {
      "id": "road",
      "name": "道・位置・乗り物",
      "ic": "🧭"
    },
    {
      "id": "verb",
      "name": "動き（動詞）",
      "ic": "🏃"
    },
    {
      "id": "adj",
      "name": "ようす・気持ち",
      "ic": "🌸"
    },
    {
      "id": "question",
      "name": "たずねる言葉",
      "ic": "❓"
    },
    {
      "id": "grammar",
      "name": "文をつくる言葉",
      "ic": "🔗"
    },
    {
      "id": "hobby",
      "name": "趣味・遊び",
      "ic": "🎮"
    },
    {
      "id": "casual",
      "name": "くだけた言葉",
      "ic": "😆"
    }
  ]
};
