/* 月下図書室：会話モードの「1語ずつの意味」（js/chat-gloss.js が使う）
   w: 言葉 → 会話の中での短い意味。ここにない言葉は、教材と会話用の辞書（chWordJa）の意味を使う
   p: 2語以上のまとまり（長いものから先に当てる。間に , . ! ? があるときは当てない）
      "意味"      … まとめて1つの意味になる言い方（terima kasih ＝ ありがとう）
      "意味/意味" … 1語ずつのまま、この並びのときだけの意味（jadi malu ＝ 〜になる/はずかしい）
      先頭の ^ は、文のはじめだけ
   s: その文だけの意味（文をそのまま書く。言葉の数だけ / で区切る）
   n: ひとこと説明（意味だけでは分かりにくい言葉。タップしたときに出る）
   names: 文の途中で大文字から始まるときの意味（名前）
   足したら node tools/gloss-check.js（意味の出ない言葉が 0 になること） */
"use strict";
window.CHAT_GLOSS = {
  w: {
    /* ---- 教材・辞書に意味がなかった言葉 ---- */
    "abu-abu": "灰色", adalah: "〜である", akhir: "終わり", aku: "わたし（くだけた）", anda: "あなた（ていねい）", anginnya: "その風", animasi: "アニメーション", "apa-apa": "何か・何も", apakah: "〜ですか",
    april: "4月", arti: "意味", artinya: "意味は", atas: "上", baca: "読む", bagi: "〜にとって", bahasa: "言葉・〜語", "baik-baik": "元気な・無事な", baiklah: "わかった", bajunya: "その服", bali: "バリ（島）",
    bantu: "手伝う", bantuannya: "その手助け", batuk: "せき", bawah: "下", begitu: "そう・そのように", belakang: "うしろ", belas: "〜（11〜19の「十」）", beli: "買う", benarkah: "本当？", benci: "きらい・にくむ",
    berantakan: "ちらかった", berasal: "〜の出身", berbahasa: "〜語を話す", berikutnya: "次の", berisik: "うるさい", "berjalan-jalan": "散歩する", berkenalan: "知り合う", betulkah: "本当？", bicara: "話す",
    binatang: "動物", bingung: "まよう・こまる", boga: "食べ物・料理", bola: "ボール", bu: "（女の人への呼びかけ）", buat: "作る", bulannya: "その月", bulu: "羽・毛", butuhkan: "必要とする", caranya: "そのやり方",
    catur: "チェス", cemas: "不安な", "cepat-cepat": "急いで", "cita-citamu": "あなたの夢", cuacanya: "その天気", dadah: "ばいばい", dah: "ばいばい・もう", dalam: "中", demam: "熱がある", dengar: "聞く", depan: "前",
    dibaca: "読まれる", dibungkus: "包まれる（持ち帰り）", didengar: "聞かれる", dikali: "かける（×）", dikurangi: "ひく（−）", ditambah: "たす（＋）", ditonton: "見られる", ditulis: "書かれる", eh: "あ・ねえ", ekor: "〜匹・しっぽ",
    entahlah: "さあ、どうかな", februari: "2月", flu: "インフルエンザ・かぜ", gembira: "うれしい", gimana: "どう？（くだけた）", gitu: "そう（くだけた）", goreng: "油で揚げた・いためた", gugup: "緊張した", haha: "あはは", hai: "やあ",
    halamannya: "そのページ", harganya: "その値段", harum: "いい香りの", hebat: "すごい", hehe: "えへへ", hiburan: "娯楽", hihi: "ふふ", hm: "うーん", hmm: "うーん", hotelnya: "そのホテル", ikut: "いっしょに〜する",
    indonesianya: "インドネシア（語）の", ingatan: "記憶・記憶力", ingatannya: "その記憶力", inggris: "イギリス・英語の", istirahat: "休む", iya: "うん", jasmani: "体の", juli: "7月", jumpa: "会う", juni: "6月", kabar: "ようす・知らせ",
    kabarmu: "あなたのようす", kabarnya: "そのようす", kali: "回（〜回）", kartu: "カード", kasih: "愛情・あげる", ke: "〜へ", kebun: "畑・庭園", kelihatannya: "見たところ", kemarau: "乾季", kembali: "もどる", kembaliannya: "そのおつり",
    kenal: "（人を）知っている", kencang: "（風などが）強い・速い", kenyang: "おなかいっぱい", keren: "かっこいい", keretanya: "その電車", kerjakan: "（仕事や宿題を）する", kesal: "いらいらした", kesepian: "さびしい", kesukaan: "お気に入り",
    ketemu: "会う（くだけた）", khawatir: "心配する", klub: "クラブ", kok: "〜よ・〜だってば", kolam: "池・プール", krim: "クリーム", langsung: "直接", lelah: "つかれた", liburannya: "その休み", luar: "外", maafkan: "ゆるして", main: "遊ぶ・（ゲームなどを）する",
    mainkan: "（ゲームなどを）する", makasih: "ありがとう（くだけた）", malas: "めんどうな・なまけた", mantap: "いいね・最高", manusia: "人間", mas: "（若い男の人への呼びかけ）", masak: "料理する", mei: "5月", melakukan: "する・行う",
    melati: "ジャスミン", melihatnya: "それを見る", membayangkan: "想像する", memegangnya: "それをさわる・持つ", mendaki: "（山に）登る", mendengarkan: "（耳をかたむけて）聞く", mengganggu: "じゃまする", mengubah: "変える", menunya: "そのメニュー",
    minumnya: "飲み物は", mohon: "お願いする", musik: "音楽", nah: "ほら・さて", namanya: "その名前", nggak: "〜ない（くだけた）", gak: "〜ない（くだけた）", ga: "〜ない（くだけた）", enggak: "〜ない（くだけた）", nikmat: "気持ちいい・おいしい", noda: "よごれ・しみ", nomor: "番号",
    november: "11月", nyaman: "心地いい", oh: "ああ・へえ", ok: "オーケー", oke: "オーケー", oktober: "10月", oranye: "オレンジ色", osaka: "大阪", tokyo: "東京", paham: "わかる・理解する", pak: "（男の人への呼びかけ）", pakai: "使う・着る・つける",
    pantainya: "その海辺", papan: "板", pekan: "週", peliharaan: "ペット", pendidikan: "教育", penggemarnya: "そのファン", perkenalkan: "はじめまして・紹介します", pintar: "かしこい", populer: "人気の", puluh: "〜十", punah: "絶滅する", pusing: "頭がくらくらする",
    rajin: "まじめな・熱心な", rasi: "星座", ratus: "〜百", rusak: "こわれた", samping: "横・となり", sana: "あそこ・そこ", santai: "のんびりした", sebaik: "〜と同じくらい良い", seekor: "1匹", sekolahmu: "あなたの学校", selamat: "おめでとう・（あいさつの言葉）",
    selera: "好み", sembuh: "（病気が）治る", semi: "芽", sepak: "ける", september: "9月", seribu: "千", setelah: "〜のあとで", setuju: "賛成", siap: "準備ができた・了解", sini: "ここ", sip: "オッケー・いいね", siswa: "生徒", sma: "高校", smp: "中学校",
    suasana: "雰囲気", suasananya: "その雰囲気", supnya: "そのスープ", tambah: "たす・ふやす", tangkis: "（打ち）はらう", tanya: "たずねる", tata: "ならべ方・きまり", tehnya: "そのお茶", "teman-teman": "友だちみんな", tentu: "もちろん", terbenam: "（日が）しずむ",
    terima: "受け取る", tertutup: "閉まっている", tetap: "ずっと同じ・そのまま", toiletnya: "そのトイレ", tokonya: "その店", tonton: "（映画などを）見る", trims: "ありがとう（くだけた）", tulis: "書く", tunggal: "ただ1つの", tunggu: "待つ", tv: "テレビ",
    udah: "もう（くだけた）", ulang: "くり返す", ulangi: "くり返す", usah: "必要（tidak usah で「しなくていい」）", video: "動画", wah: "わあ", walaupun: "〜だけれど", wkwkwk: "ｗｗｗ（笑い）", wkwk: "ｗｗ（笑い）", wow: "わあ", yang: "〜な・〜の",
    me: "（動詞を作る、頭につける形）", engkau: "きみ", terimakasih: "ありがとう", apakabar: "元気？", samasama: "どういたしまして", sampaijumpa: "またね", tidakapa: "大丈夫",
    /* ---- 会話の文に合わせて短くした意味（くわしい意味はタップで出る） ---- */
    ada: "ある・いる", agak: "ちょっと", akan: "〜するつもり", apalagi: "とくに", baik: "元気・いい", baru: "新しい", beda: "ちがう", belajar: "勉強する", boleh: "〜してもいい", bulan: "月", cepat: "速い・はやく", coba: "ためす", dapat: "もらう", dari: "〜から", dengan: "〜と",
    di: "〜に・〜で", dia: "あの人・その子", mereka: "あの人たち・その子たち", dimakan: "食べられる", dimasak: "料理される", dirgahayu: "ばんざい（お祝い）", dulu: "先に・まず", hari: "日", ingin: "〜したい", itu: "それ・その", jadi: "だから", jalan: "道", jam: "〜時", juga: "〜も", kamu: "あなた", karena: "〜だから", kelas: "クラス・〜年生",
    kenalkan: "はじめまして", kurang: "あまり〜ない", lagi: "また", lama: "長い（時間）", lebih: "もっと", lewat: "〜を通って", mana: "どこ・どれ", mau: "〜したい・ほしい", minta: "〜をください", naik: "乗る", orang: "人", perlu: "〜する必要がある", pernah: "〜したことがある",
    punya: "持っている・いる", saat: "〜のとき", saja: "〜だけ", sampai: "〜まで", sedang: "〜しているところ", sekali: "とても", sendiri: "ひとりで・自分で", semangat: "がんばって", senang: "うれしい", sudah: "もう", tahun: "年", terlalu: "〜すぎる", untuk: "〜のため・〜に", waktu: "時間",
    menemani: "そばにいる", merepotkan: "めんどうな", ceritakan: "話して", rasanya: "その味", susah: "むずかしい", hewan: "動物", segar: "さわやかな・新鮮な", kan: "〜でしょ", lancar: "すらすら", doakan: "いのる", penjaga: "番をする人"
  },
  p: {
    /* ---- あいさつ・決まった言い方 ---- */
    "terima kasih": "ありがとう", "terima kasih banyak": "どうもありがとう", "selamat pagi": "おはよう", "selamat siang": "こんにちは（昼）", "selamat sore": "こんにちは（夕方）", "selamat malam": "こんばんは", "selamat tidur": "おやすみ",
    "selamat makan": "めしあがれ・いただきます", "selamat datang": "ようこそ", "selamat datang kembali": "おかえり", "selamat ulang tahun": "誕生日おめでとう", "selamat natal": "メリークリスマス", "selamat tahun baru": "あけましておめでとう", "selamat jalan": "気をつけて行ってね", "selamat belajar": "勉強がんばって", "selamat tinggal": "さようなら（去る人が言う）",
    "sampai jumpa": "またね", "sampai besok": "また明日", "sampai nanti": "またあとで", "^sampai di": "着く/〜に", "apa kabar": "元気？", "kabar baik": "いい知らせ・元気だよ", "tidak apa-apa": "大丈夫", "tidak apa": "大丈夫", "ada apa": "何かあったの？", "oh ya": "そういえば",
    "kerja bagus": "よくがんばったね", "itu dia": "それだよ", "biasa saja": "ふつう", "tentu saja": "もちろん", "kapan saja": "いつでも", "nanti saja": "あとで/〜でいい", "pelan-pelan saja": "ゆっくり/〜でいい", "santai saja": "のんびり/〜でいい", "roti saja": "パン/〜でいい", "lurus saja": "まっすぐ/〜でいい", "kalau begitu": "それなら", "seperti biasa": "いつもどおり",
    "tarik napas": "息をすう", "cari tahu": "調べる", "mimpi indah": "いい夢を",
    /* ---- 何・どこ・いつ ---- */
    "apa itu": "〜って何？", "di mana": "どこに・どこで", "ke mana": "どこへ", "dari mana": "どこから", "yang mana": "どれ・どっち", "mana yang": "どっち/〜なのが", "di mana-mana": "どこにでも", "ke mana saja": "どこへでも", "jam berapa": "何時", "hari apa": "何曜日", "bulan apa": "何月", "tanggal berapa": "何日", "berapa jam": "何時間",
    "berapa orang": "何人", "kelas berapa": "何年生", "jam segitu": "そんな時間", "^apa kamu": "〜か？/あなた", "^apa dia": "〜か？/あの人", "di sini": "ここに・ここで", "di sana": "そこに・あそこに", "ke sini": "こっちへ", "ke sana": "そこへ・あそこへ", "dari sini": "ここから", "dari sana": "そこから・あそこから",
    "di atas": "〜の上に", "di bawah": "〜の下に", "di dalam": "〜の中に", "ke dalam": "中へ", "di luar": "外に・外で", "di depan": "〜の前に", "di belakang": "〜のうしろに", "di samping": "〜のとなりに", "di antara": "〜の間に", "dari luar": "外から", "lantai atas": "上の階", "di sebelah": "〜側に・となりに",
    "hari ini": "今日", "setiap hari": "毎日", "setiap malam": "毎晩", "setiap pagi": "毎朝", "setiap orang": "だれでも・人それぞれ", "suatu hari": "いつか", "hari libur": "休みの日", "malam hari": "夜", "pagi hari": "朝", "siang hari": "昼", "malam ini": "今夜", "pagi ini": "今朝", "tadi pagi": "今朝", "tadi malam": "ゆうべ", "musim ini": "この季節",
    "bulan ini": "今月", "bulan depan": "来月", "bulan lalu": "先月", "minggu ini": "今週", "minggu depan": "来週", "minggu lalu": "先週", "tahun ini": "今年", "tahun depan": "来年", "tahun lalu": "去年", "tahun baru": "新年", "akhir pekan": "週末", "ulang tahun": "誕生日", "setelah itu": "そのあと", "sebentar lagi": "もうすぐ", "sekali lagi": "もう一度", "coba lagi": "やってみる/もう一度", "menit lagi": "〜分/あと",
    "hari senin": "月曜日", "hari selasa": "火曜日", "hari rabu": "水曜日", "hari kamis": "木曜日", "hari jumat": "金曜日", "hari sabtu": "土曜日", "hari minggu": "日曜日",
    "bulan januari": "1月", "bulan februari": "2月", "bulan maret": "3月", "bulan april": "4月", "bulan mei": "5月", "bulan juni": "6月", "bulan juli": "7月", "bulan agustus": "8月", "bulan september": "9月", "bulan oktober": "10月", "bulan november": "11月", "bulan desember": "12月", "bulan purnama": "満月", "setengah jam": "30分",
    "musim dingin": "冬", "musim panas": "夏", "musim gugur": "秋", "musim semi": "春", "musim hujan": "雨季", "musim kemarau": "乾季", "waktu hujan": "〜のとき/雨", "waktu malam": "〜のとき/夜", "waktu bulan": "〜のとき/月", "waktu matahari": "〜のとき/太陽", "waktu bulan purnama": "〜のとき/満月/",
    /* ---- もの・人・国 ---- */
    "orang jepang": "日本人", "orang indonesia": "インドネシア人", "bahasa jepang": "日本語", "bahasa indonesia": "インドネシア語", "bahasa indonesianya": "そのインドネシア語", "bahasa inggris": "英語", "luar negeri": "外国", "semua orang": "みんな", "teman baik": "仲のいい友だち", "adik perempuan": "妹", "adik laki-laki": "弟", "kakak perempuan": "姉", "kakak laki-laki": "兄",
    "nasi goreng": "ナシゴレン", "mi goreng": "ミーゴレン", "mi kuah": "スープのめん", "ayam goreng": "フライドチキン", "ayam bakar": "焼いた鶏肉", "ikan goreng": "揚げた魚", "ikan bakar": "焼き魚", "pisang goreng": "揚げバナナ", "roti panggang": "トースト", "telur rebus": "ゆでたまご", "telur mata sapi": "目玉焼き", "es krim": "アイスクリーム", "air putih": "水（飲み水）", "cokelat hitam": "ビターチョコ", "cokelat susu": "ミルクチョコ",
    "makan siang": "昼ごはん", "makan malam": "夜ごはん", "tidur siang": "昼寝", "tidur larut malam": "夜おそくに寝る", "buku harian": "日記", "buku cerita": "物語の本", "burung hantu": "フクロウ", "bunga sakura": "桜の花", "bunga melati": "ジャスミンの花", "kebun binatang": "動物園", "rumah sakit": "病院", "gunung berapi": "火山", "rasi bintang": "星座", "penjaga perpustakaan": "図書室の司書", "nomor telepon": "電話番号",
    "sepak bola": "サッカー", "bulu tangkis": "バドミントン", "jalan kaki": "歩く", "naik gunung": "山に登る", "matahari terbit": "日の出", "matahari sore": "夕日", "harimau sumatra": "スマトラトラ", "suasana hati": "気分",
    "biru tua": "こい青", "biru muda": "水色", "hijau tua": "深い緑", "merah muda": "ピンク", "merah putih": "赤と白",
    /* ---- 並びで意味が変わるもの ---- */
    "baik hati": "やさしい", "lebih baik": "もっと/いい", "kamu baik": "あなた/やさしい", "mereka baik": "あの人たち/やさしい", "gurunya baik": "その先生/やさしい", "saya baik": "わたし/元気", "ibu saya baik": "お母さん/わたしの/やさしい", "ibu kamu baik": "お母さん/あなたの/やさしい", "sekolah baik": "学校/やさしい", "saya baik-baik saja": "わたし/元気/〜だよ",
    "luar biasa": "すばらしい", "tidak ada": "ない・いない", "tidak usah": "〜しなくていい", "tidak perlu": "〜しなくていい", "sama sekali": "ぜんぜん", "sama dengan": "〜と同じ", "sama-sama mengantuk": "おたがいに/ねむい", "lebih dari": "〜より多く", "lebih sering": "もっと/よく",
    "saya bulan": "わたし/ブラン（名前）", "jadi kuning": "〜になる/黄色", "jadi meleleh": "だから/とける", "jadi tenang": "〜になる/落ち着いた", "jadi basah": "〜になる/ぬれた", "jadi malu": "〜になる/はずかしい", "jadi sakit": "〜になる/痛い", "jadi berantakan": "〜になる/ちらかった", "mau jadi": "〜したい/〜になる", "ingin jadi": "〜したい/〜になる",
    "membuat hati": "〜にする/心", "membuat senang": "〜にする/うれしい", "membuat saya": "〜にする/わたし", "membuat mengantuk": "〜にする/ねむい", "^dulu": "むかし", "baru pulang": "〜したばかり/帰る", "cepat capek": "すぐ/つかれる", "cepat kotor": "すぐ/よごれる", "hampir punah": "もう少しで/絶滅する", "akan hujan": "〜だろう/雨がふる",
    "dunia sendiri": "世界/自分の", "selera sendiri": "好み/自分の", "susah tidur": "なかなか〜できない/寝る", "ditulis dalam": "書かれる/〜で", "lewat buku": "〜を通して/本", "sup hangat": "スープ/あたたかい", "naik apa-apa": "乗る/何も", "ikut senang": "いっしょに/うれしい", "itu saja": "それ/〜だけ", "buku ini lama": "本/この/古い",
    "^lagi apa": "〜しているところ/何", "^lagi makan": "〜しているところ/食べる", "^lagi belajar": "〜しているところ/勉強する", "^lagi baca": "〜しているところ/読む", "saya lagi": "わたし/〜しているところ", "aku lagi": "わたし/〜しているところ", "kamu lagi": "あなた/〜しているところ",
    "dengan sendok": "〜で/スプーン", "dengan bus": "〜で/バス", "terkenal dengan": "有名な/〜で", "kucing saya": "ネコ/わたしの", "nama saya": "名前/わたしの", "nama kamu": "名前/あなたの", "umur saya": "年齢/わたしの", "umur kamu": "年齢/あなたの", "hobi saya": "趣味/わたしの", "hobi kamu": "趣味/あなたの", "favorit saya": "お気に入りの/わたしの", "favorit kamu": "お気に入りの/あなたの",
    "teman saya": "友だち/わたしの", "teman kamu": "友だち/あなたの", "keluarga saya": "家族/わたしの", "keluarga kamu": "家族/あなたの", "rumah saya": "家/わたしの", "rumah kamu": "家/あなたの", "ulang tahun saya": "誕生日//わたしの", "ulang tahun kamu": "誕生日//あなたの", "cita-cita saya": "将来の夢/わたしの", "cita-cita kamu": "将来の夢/あなたの", "suara kamu": "声/あなたの", "baju kamu": "服/あなたの", "baju saya": "服/わたしの", "hewan kamu": "動物/あなたの", "nilai kamu": "成績/あなたの",
    "tangan saya": "手/わたしの", "kaki saya": "足/わたしの", "mata saya": "目/わたしの", "kepala saya": "頭/わたしの", "perut saya": "おなか/わたしの", "gigi saya": "歯/わたしの", "hidung saya": "鼻/わたしの", "mulut saya": "口/わたしの", "meja saya": "机/わたしの", "jendela saya": "窓/わたしの", "tempat saya": "場所/わたしの", "pekerjaan saya": "仕事/わたしの", "saudara saya": "きょうだい/わたしの", "bahasa saya": "言葉/わたしの", "sekolah saya": "学校/わたしの", "warna kesukaan saya": "色/お気に入りの/わたしの", "cerita kamu": "話/あなたの",
    "ayah saya": "お父さん/わたしの", "ibu saya": "お母さん/わたしの", "kakak saya": "兄・姉/わたしの", "adik saya": "弟・妹/わたしの", "adik dia": "弟・妹/あの人の", "kakek saya": "おじいさん/わたしの", "nenek saya": "おばあさん/わたしの", "guru saya": "先生/わたしの", "anak saya": "子ども/わたしの", "buku saya": "本/わたしの", "tas saya": "かばん/わたしの", "tas kamu": "かばん/あなたの", "hp saya": "スマホ/わたしの", "kamar saya": "部屋/わたしの", "anjing saya": "イヌ/わたしの", "pr saya": "宿題/わたしの", "ibu kamu": "お母さん/あなたの", "umur dia": "年齢/あの人の"
  },
  s: {
    "Oh, ya?": "へえ/そうなの？", "Oh, tidak?": "あれ/ちがうの？", "Waktu cepat, ya.": "時間/速い/〜ね", "Bulan.": "ブラン（名前）", "Bulan. Seperti bulan di langit.": "ブラン（名前）/〜のように/月/〜に/空", "Bulan artinya bulan di langit.": "ブラン（名前）/意味は/月/〜に/空", "Bulan. Kamu?": "ブラン（名前）/あなた",
    "Bulan ada di perpustakaan.": "ブラン（名前）/いる/〜に/図書室", "Saya juga ingin ingatan sebaik itu.": "わたし/〜も/ほしい/記憶力/〜と同じくらい良い/それ", "Kapan ulang tahun kamu?": "いつ/誕生日//あなたの", "Itu warna kesukaan saya juga.": "それ/色/お気に入りの/わたしの/〜も",
    "Kucing saya, Malam, hitam.": "ネコ/わたしの/マラム（猫の名前）/黒い", "Lebih dari dua belas jam.": "〜より多く//12//時間"
  },
  n: {
    yang: "前の言葉を、うしろの言葉でくわしくする「つなぎ」。buku yang bagus ＝ いい本", itu: "ものの名前のうしろにつくと「その〜」。会話では「〜って（ね）」と話題を出す役目もするよ", ya: "文のはじめは「うん・はい」、おわりは「〜ね」", saja: "「〜だけ」。「〜でいいよ」と軽く言うときにも使う",
    sudah: "もう終わったこと・もうそうなったことにつける", belum: "まだしていないこと。sudah の反対", tidak: "動作やようすを打ち消す。物や人を打ち消すときは bukan", bukan: "物や人を打ち消す。「〜じゃない」", sedang: "いま、しているところ", kok: "くだけた言い方。「大丈夫だよ」の「だよ」みたいに、気持ちをそえる", dong: "くだけた言い方。「〜でしょ」「〜よ」と気持ちを強める", kan: "くだけた言い方。「〜でしょ？」とたしかめる",
    di: "場所の前につける", ke: "行き先の前につける", dari: "出発するところの前につける", saya: "ものの名前のうしろにつくと「わたしの〜」。nama saya ＝ わたしの名前", kamu: "ものの名前のうしろにつくと「あなたの〜」。nama kamu ＝ あなたの名前", sekali: "ようすのうしろにつけて「とても〜」", lagi: "「また・もう一度」。くだけた会話では「〜しているところ」の意味もある", nggak: "tidak のくだけた言い方", udah: "sudah のくだけた言い方", selamat: "あとにつく言葉で、いろいろなあいさつになる"
  },
  names: { bulan: "ブラン（名前）", malam: "マラム（猫の名前）" }
};
