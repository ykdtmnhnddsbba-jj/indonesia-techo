/* 月下図書室：今夜のお客さま の台本
   - インドネシア語は、教材（data/lessons.js）に出てくる言葉だけで書く。どの言葉まで習ったかは js/guest.js が文から調べて、
     習った言葉だけでできた頼みごとを選ぶ（だから「どのレッスンから」は書かなくていい）
   - 足したら node tools/guest-check.js で、教材にない言葉がないかを確かめる
   頼みごと t: find=部屋でさがす / give=飲み物や食べ物をわたす / book=色で本をえらぶ / count=本を数えてわたす
   talk: お客さまからの質問。どの答えでもいい。a = [答え, 訳, お客さまの返事, 訳]
   人の名前は辞書の言葉から: pelita=ランプ・ともしび / bayang=かげ / Tarsi=tarsius（メガネザル）から作った名前
     hujan=雨 / angin=風 は教材の言葉。raja=王 / melati=ジャスミン は Wiktionary（Indonesian）で確認 */
"use strict";
const GUESTS = [
  { id: "pelita", name: "Pelita", yomi: "プリタ", kind: "ランプの灯りの女の子", mean: "名前の pelita は「ともしび」", col: "#f2b765", gift: "decor-gs-pelita",
    asks: [
      { t: "find", id: "Saya cari bunga.", ja: "花をさがしているの", want: "bunga" },
      { t: "give", id: "Saya cari kopi.", ja: "コーヒーをさがしているの", ok: ["kopi"] },
      { t: "find", id: "Saya cari jam.", ja: "時計をさがしているの", want: "jam" },
      { t: "count", id: "Saya cari tiga buku.", ja: "本を3冊さがしているの", n: 3 },
      { t: "book", id: "Saya cari buku merah.", ja: "赤い本をさがしているの", ok: "merah" },
      { t: "book", id: "Saya suka warna kuning.", ja: "黄色が好きなの", ok: "kuning" },
      { t: "find", id: "Di mana lampu?", ja: "ランプはどこ？", want: "lampu" },
      { t: "find", id: "Maaf, di mana jendela?", ja: "ごめんね、窓はどこ？", want: "jendela" },
      { t: "give", id: "Saya lapar.", ja: "おなかがすいたの", ok: ["nasi", "roti"] },
      { t: "give", id: "Saya takut air. Saya mau teh.", ja: "水はこわいの。お茶がほしいな", ok: ["teh"] },
      { t: "find", id: "Saya mencari kucing saya.", ja: "わたしのネコをさがしているの", want: "kucing" },
      { t: "count", id: "Saya mau membaca dua buku.", ja: "本を2冊読みたいの", n: 2 }
    ],
    talk: [
      { id: "Kamu dari mana?", ja: "どこから来たの？", a: [["Saya dari Jepang.", "日本からだよ", "Jepang! Saya dari Indonesia.", "日本！ わたしはインドネシアから"], ["Saya dari sekolah.", "学校からだよ", "Sekolah! Kamu pelajar, ya?", "学校！ 生徒さんなんだね"]] },
      { id: "Kamu suka kucing?", ja: "ネコは好き？", a: [["Ya, saya suka kucing.", "うん、ネコが好き", "Saya juga suka kucing!", "わたしもネコが好き！"], ["Tidak, saya suka anjing.", "ううん、イヌが好き", "Anjing juga lucu!", "イヌもかわいいよね！"]] },
      { id: "Apa warna favorit kamu?", ja: "お気に入りの色は何？", a: [["Warna hitam.", "黒", "Hitam! Warna malam.", "黒！ 夜の色だね"], ["Warna ungu.", "むらさき", "Ungu cantik!", "むらさき、きれい！"], ["Warna biru.", "青", "Biru cantik!", "青、きれい！"]] },
      { id: "Kamu senang hari ini?", ja: "今日は楽しい？", a: [["Ya, saya senang!", "うん、楽しいよ", "Saya juga senang!", "わたしも楽しい！"], ["Tidak, saya capek.", "ううん、つかれた", "Tidak apa-apa. Silakan duduk.", "だいじょうぶ。どうぞ、すわって"]] },
      { id: "Hobi kamu apa?", ja: "趣味は何？", a: [["Saya suka menggambar.", "絵をかくのが好き", "Bagus! Saya mau melihat.", "いいね！ 見てみたいな"], ["Saya suka anime.", "アニメが好き", "Saya juga suka anime!", "わたしもアニメが好き！"], ["Saya suka membaca.", "読書が好き", "Bagus! Ada banyak buku di sini.", "いいね！ ここには本がたくさんあるね"]] }
    ],
    story: { title: "小さな灯り", lines: [["Rumah saya lampu kecil.", "わたしの家は、小さなランプ。"], ["Saya sendiri di rumah.", "家では、ひとりだった。"], ["Malam sangat dingin.", "夜は、とても寒かった。"], ["Sekarang, saya punya teman di sini.", "いまは、ここに友だちがいる。"], ["Kamu teman saya.", "あなたは、わたしの友だち。"]] } },
  { id: "bayang", name: "Bayang", yomi: "バヤン", kind: "シルクハットの紳士", mean: "名前の bayang は「かげ」", col: "#b9a0ec", gift: "decor-gs-bayang",
    asks: [
      { t: "find", id: "Permisi. Saya cari bunga.", ja: "失礼します。花をさがしています", want: "bunga" },
      { t: "give", id: "Permisi. Saya cari kopi.", ja: "失礼します。コーヒーをさがしています", ok: ["kopi"] },
      { t: "count", id: "Saya cari empat buku.", ja: "本を4冊さがしています", n: 4 },
      { t: "book", id: "Saya cari buku hitam.", ja: "黒い本をさがしています", ok: "hitam" },
      { t: "give", id: "Saya tidak suka kopi. Saya suka teh.", ja: "コーヒーは好きではありません。紅茶が好きです", ok: ["teh"] },
      { t: "find", id: "Permisi, di mana jam?", ja: "失礼します、時計はどこですか？", want: "jam" },
      { t: "find", id: "Tas saya di mana?", ja: "わたしのかばんはどこですか？", want: "tas" },
      { t: "give", id: "Saya haus.", ja: "のどがかわきました", ok: ["air", "teh"] },
      { t: "book", id: "Bukan buku biru. Saya mau buku ungu.", ja: "青い本ではありません。むらさきの本がほしいです", ok: "ungu" },
      { t: "find", id: "Saya mencari foto keluarga saya.", ja: "わたしの家族の写真をさがしています", want: "foto" },
      { t: "count", id: "Malam ini saya mau membaca lima buku.", ja: "今夜は本を5冊読みたいです", n: 5 }
    ],
    talk: [
      { id: "Anda pelajar?", ja: "あなたは生徒さんですか？", a: [["Ya, saya pelajar.", "はい、生徒です", "Saya juga pelajar.", "わたしも、学ぶ身です"], ["Bukan, saya guru.", "いいえ、先生です", "Guru! Senang bertemu dengan Anda.", "先生！ お会いできてうれしいです"]] },
      { id: "Anda suka teh?", ja: "紅茶は好きですか？", a: [["Ya, saya suka teh.", "はい、紅茶が好きです", "Saya juga suka teh.", "わたしも紅茶が好きです"], ["Tidak, saya suka air.", "いいえ、水が好きです", "Air juga enak.", "水もおいしいですね"]] },
      { id: "Anda sibuk hari ini?", ja: "今日は忙しいですか？", a: [["Ya, saya sibuk.", "はい、忙しいです", "Maaf! Terima kasih, ya.", "すみません！ ありがとう"], ["Tidak, saya libur.", "いいえ、休みです", "Hari ini saya juga libur.", "今日はわたしも休みです"]] },
      { id: "Anda takut malam?", ja: "夜はこわいですか？", a: [["Tidak, saya suka malam.", "いいえ、夜が好きです", "Saya juga. Malam sangat cantik.", "わたしもです。夜はとてもきれいです"], ["Ya, sedikit.", "はい、少し", "Tidak apa-apa. Bulan ada di sini.", "だいじょうぶ。Bulan がここにいます"]] },
      { id: "Anda suka membaca?", ja: "読書は好きですか？", a: [["Ya, setiap hari.", "はい、毎日", "Sangat bagus!", "とてもすばらしい！"], ["Ya, kadang-kadang.", "はい、ときどき", "Bagus! Ayo membaca bersama.", "いいですね！ いっしょに読みましょう"]] }
    ],
    story: { title: "影の夜", lines: [["Kalau tidak ada lampu, saya juga tidak ada.", "あかりがなければ、わたしもいません。"], ["Di luar, saya takut.", "外では、こわいのです。"], ["Di sini, ada lampu.", "ここには、あかりがあります。"], ["Ada buku, ada teh, ada Anda.", "本があって、お茶があって、あなたがいます。"], ["Saya senang di sini.", "ここにいると、うれしいのです。"]] } },
  { id: "tarsi", name: "Tarsi", yomi: "タルシ", kind: "本が好きなメガネザル", mean: "インドネシア語で tarsius は「メガネザル」", col: "#f3ab3e", gift: "decor-gs-tarsi",
    asks: [
      { t: "find", id: "Halo! Saya cari bunga.", ja: "やあ！ 花をさがしてるんだ", want: "bunga" },
      { t: "give", id: "Tolong! Saya cari kopi.", ja: "お願い！ コーヒーをさがしてるんだ", ok: ["kopi"] },
      { t: "find", id: "Saya cari pensil.", ja: "えんぴつをさがしてるんだ", want: "pensil" },
      { t: "count", id: "Saya cari dua buku.", ja: "本を2冊さがしてるんだ", n: 2 },
      { t: "find", id: "Saya cari teman. Teman saya burung.", ja: "友だちをさがしてるんだ。友だちは鳥だよ", want: "burung" },
      { t: "book", id: "Saya cari buku hijau.", ja: "緑の本をさがしてるんだ", ok: "hijau" },
      { t: "give", id: "Saya suka buah.", ja: "くだものが好きなんだ", ok: ["buah"] },
      { t: "find", id: "Kursi ada di mana?", ja: "いすはどこにある？", want: "kursi" },
      { t: "give", id: "Saya haus. Tidak ada air.", ja: "のどがかわいたよ。水がないんだ", ok: ["air"] },
      { t: "book", id: "Buku saya putih, bukan hitam.", ja: "ぼくの本は白だよ、黒じゃないよ", ok: "putih" },
      { t: "find", id: "Saya lupa. HP saya di mana?", ja: "忘れちゃった。スマホはどこ？", want: "HP" },
      { t: "count", id: "Saya bisa membaca enam buku!", ja: "本を6冊読めるよ！", n: 6 }
    ],
    talk: [
      { id: "Siapa nama teman kamu?", ja: "友だちの名前は？", a: [["Nama teman saya Bulan.", "友だちの名前は Bulan だよ", "Bulan teman saya juga!", "Bulan はぼくの友だちでもあるよ！"], ["Kamu teman saya!", "きみが友だちだよ", "Terima kasih! Saya sangat senang!", "ありがとう！ とてもうれしい！"]] },
      { id: "Mata saya besar?", ja: "ぼくの目、大きい？", a: [["Ya, sangat besar!", "うん、とても大きい！", "Terima kasih! Mata saya bagus.", "ありがとう！ すてきな目でしょ"], ["Ya, lucu!", "うん、かわいい！", "Kamu juga lucu!", "きみもかわいいよ！"]] },
      { id: "Kamu mengantuk?", ja: "ねむい？", a: [["Ya, saya mengantuk.", "うん、ねむい", "Tidak apa-apa. Selamat malam!", "だいじょうぶ。おやすみ！"], ["Tidak, saya baik.", "ううん、元気だよ", "Saya juga!", "ぼくも！"]] },
      { id: "Kamu suka hewan apa?", ja: "どんな動物が好き？", a: [["Saya suka kucing.", "ネコが好き", "Kucing lucu!", "ネコはかわいいね！"], ["Saya suka gajah.", "ゾウが好き", "Gajah besar!", "ゾウは大きいね！"], ["Saya suka kamu!", "きみが好き！", "Terima kasih! Saya senang!", "ありがとう！ うれしい！"]] },
      { id: "Kamu bisa berenang?", ja: "泳げる？", a: [["Ya, saya bisa.", "うん、泳げるよ", "Bagus! Saya tidak bisa.", "いいね！ ぼくは泳げないんだ"], ["Tidak, saya tidak bisa.", "ううん、泳げない", "Saya juga tidak bisa.", "ぼくも泳げないんだ"]] }
    ],
    story: { title: "大きな目", lines: [["Mata saya besar.", "ぼくの目は大きい。"], ["Malam ini, saya melihat bulan.", "今夜、月を見ているんだ。"], ["Bulan sangat indah.", "月はとても美しい。"], ["Buku di sini juga indah.", "ここの本も美しい。"], ["Sampai jumpa besok!", "また明日ね！"]] } },
  { id: "hujan", name: "Hujan", yomi: "フジャン", kind: "雨の日の女の子", mean: "名前の hujan は「雨」", col: "#8fb8e0", gift: "decor-gs-hujan",
    asks: [
      { t: "find", id: "Halo. Saya cari bunga.", ja: "こんにちは。花をさがしているの", want: "bunga" },
      { t: "give", id: "Maaf, saya cari kopi.", ja: "ごめんね、コーヒーをさがしているの", ok: ["kopi"] },
      { t: "count", id: "Saya cari lima buku.", ja: "本を5冊さがしているの", n: 5 },
      { t: "book", id: "Saya suka warna biru.", ja: "青が好きなの", ok: "biru" },
      { t: "find", id: "Di mana tas saya?", ja: "わたしのかばんはどこ？", want: "tas" },
      { t: "give", id: "Saya lapar. Ada roti?", ja: "おなかがすいたの。パンはある？", ok: ["roti"] },
      { t: "find", id: "Saya mau membaca. Lampu ada di mana?", ja: "本を読みたいの。ランプはどこ？", want: "lampu" },
      { t: "give", id: "Di luar hujan. Saya mau teh.", ja: "外は雨なの。お茶がほしいな", ok: ["teh"] },
      { t: "book", id: "Saya mau membaca buku ungu.", ja: "むらさきの本を読みたいの", ok: "ungu" },
      { t: "find", id: "Saya mau melihat hujan. Di mana jendela?", ja: "雨を見たいの。窓はどこ？", want: "jendela" },
      { t: "count", id: "Hari ini saya mau membaca tiga buku.", ja: "今日は本を3冊読みたいの", n: 3 }
    ],
    talk: [
      { id: "Kamu suka hujan?", ja: "雨は好き？", a: [["Ya, saya suka hujan.", "うん、雨が好き", "Terima kasih. Saya senang.", "ありがとう。うれしい"], ["Saya suka cuaca cerah.", "晴れの日が好き", "Cuaca cerah juga bagus.", "晴れもいいよね"]] },
      { id: "Bagaimana cuaca hari ini?", ja: "今日の天気はどう？", a: [["Hari ini cerah.", "今日は晴れ", "Bagus! Ayo jalan-jalan.", "いいね！ お散歩しよう"], ["Hari ini hujan.", "今日は雨", "Hujan teman saya.", "雨は、わたしの友だち"], ["Hari ini dingin.", "今日は寒い", "Silakan minum teh panas.", "あたたかいお茶をどうぞ"]] },
      { id: "Kamu sedih hari ini?", ja: "今日はかなしい？", a: [["Tidak, saya senang.", "ううん、うれしいよ", "Saya juga senang.", "わたしもうれしい"], ["Ya, sedikit.", "うん、少し", "Saya ada di sini.", "わたしがここにいるよ"]] },
      { id: "Kamu suka mendengarkan musik?", ja: "音楽を聴くのは好き？", a: [["Ya, setiap hari.", "うん、毎日", "Saya mendengar hujan setiap hari.", "わたしは毎日、雨の音を聞いてるよ"], ["Kadang-kadang.", "ときどき", "Ayo mendengarkan musik bersama.", "いっしょに音楽を聴こう"]] }
    ],
    story: { title: "雨の夜", lines: [["Malam ini hujan.", "今夜は、雨。"], ["Kalau hujan, saya bisa datang.", "雨がふると、わたしは来られるの。"], ["Di perpustakaan, saya tidak sendiri.", "図書室では、ひとりじゃない。"], ["Saya suka membaca bersama kamu.", "あなたといっしょに読むのが好き。"], ["Semoga besok juga hujan.", "明日も雨だといいな。"]] } },
  { id: "angin", name: "Angin", yomi: "アンギン", kind: "風の郵便屋さん", mean: "名前の angin は「風」", col: "#8fd0a8", gift: "decor-gs-angin",
    asks: [
      { t: "find", id: "Halo! Saya cari bunga.", ja: "やあ！ 花をさがしてるんだ", want: "bunga" },
      { t: "give", id: "Halo! Saya cari kopi.", ja: "やあ！ コーヒーをさがしてるんだ", ok: ["kopi"] },
      { t: "count", id: "Saya cari empat buku.", ja: "本を4冊さがしてるんだ", n: 4 },
      { t: "book", id: "Saya cari buku hijau.", ja: "緑の本をさがしてるんだ", ok: "hijau" },
      { t: "find", id: "Di mana HP saya?", ja: "ぼくのスマホはどこ？", want: "HP" },
      { t: "give", id: "Saya haus. Saya mau air.", ja: "のどがかわいたよ。水がほしいな", ok: ["air"] },
      { t: "find", id: "Saya mau menulis. Di mana pensil?", ja: "書きたいんだ。えんぴつはどこ？", want: "pensil" },
      { t: "give", id: "Saya belum makan. Saya mau nasi.", ja: "まだ食べてないんだ。ご飯がほしいな", ok: ["nasi"] },
      { t: "book", id: "Buku ini untuk adik saya. Dia suka warna merah.", ja: "妹への本なんだ。妹は赤が好きだよ", ok: "merah" },
      { t: "find", id: "Teman saya burung. Dia ada di mana?", ja: "友だちは鳥なんだ。どこにいる？", want: "burung" }
    ],
    talk: [
      { id: "Kamu tinggal di mana?", ja: "どこに住んでるの？", a: [["Saya tinggal di Jepang.", "日本に住んでるよ", "Jepang indah!", "日本は美しいよね！"], ["Saya tinggal di dekat sekolah.", "学校の近くに住んでるよ", "Bagus! Tidak jauh.", "いいね！ 遠くないね"]] },
      { id: "Kamu mau pergi ke mana?", ja: "どこへ行きたい？", a: [["Saya mau melihat pantai.", "ビーチを見たい", "Pantai di Indonesia sangat indah!", "インドネシアのビーチはとても美しいよ！"], ["Saya mau melihat Indonesia.", "インドネシアを見たい", "Bagus! Ayo pergi bersama!", "いいね！ いっしょに行こう！"]] },
      { id: "Kamu berangkat jam berapa?", ja: "何時に家を出るの？", a: [["Jam tujuh.", "7時", "Saya juga! Semangat!", "ぼくも！ がんばろう！"], ["Jam delapan.", "8時", "Jangan lupa sarapan, ya!", "朝ごはんを忘れないでね！"]] },
      { id: "Kamu bisa naik sepeda?", ja: "自転車に乗れる？", a: [["Ya, saya bisa.", "うん、乗れるよ", "Bagus! Saya juga suka sepeda.", "いいね！ ぼくも自転車が好き"], ["Belum.", "まだ", "Tidak apa-apa. Pelan-pelan, ya.", "だいじょうぶ。ゆっくりね"]] }
    ],
    story: { title: "風の仕事", lines: [["Saya bekerja setiap hari.", "ぼくは毎日、働いている。"], ["Saya pergi jauh, lalu pulang.", "遠くへ行って、それから帰る。"], ["Kadang-kadang saya capek.", "ときどき、つかれる。"], ["Kalau saya capek, saya membaca di sini.", "つかれたら、ここで本を読む。"], ["Di sini, angin juga bisa tidur.", "ここでは、風も眠れるんだ。"]] } },
  { id: "raja", name: "Raja", yomi: "ラジャ", kind: "王さまになりたい子トラ", mean: "名前の raja は「王さま」", col: "#f0a050", gift: "decor-gs-raja",
    asks: [
      { t: "find", id: "Halo! Saya cari bunga.", ja: "やあ！ 花をさがしてるんだ", want: "bunga" },
      { t: "give", id: "Tolong! Saya cari kopi.", ja: "お願い！ コーヒーをさがしてるんだ", ok: ["kopi"] },
      { t: "count", id: "Saya cari dua buku.", ja: "本を2冊さがしてるんだ", n: 2 },
      { t: "give", id: "Saya suka roti!", ja: "パンが好きなんだ！", ok: ["roti"] },
      { t: "book", id: "Saya suka warna kuning!", ja: "黄色が好きなんだ！", ok: "kuning" },
      { t: "find", id: "Di mana kursi?", ja: "いすはどこ？", want: "kursi" },
      { t: "give", id: "Saya lapar! Saya mau ayam!", ja: "おなかがすいた！ とり肉がほしい！", ok: ["ayam"] },
      { t: "book", id: "Saya mau buku merah, bukan hijau.", ja: "赤い本がほしいんだ、緑じゃないよ", ok: "merah" },
      { t: "find", id: "Kucing itu teman saya. Dia di mana?", ja: "あのネコは友だちなんだ。どこにいる？", want: "kucing" },
      { t: "give", id: "Saya tidak suka buah. Saya mau ikan!", ja: "くだものは好きじゃない。魚がほしい！", ok: ["ikan"] },
      { t: "count", id: "Saya pandai! Saya bisa membaca tujuh buku!", ja: "ぼくはかしこいんだ！ 本を7冊読めるよ！", n: 7 }
    ],
    talk: [
      { id: "Apa cita-cita kamu?", ja: "将来の夢は何？", a: [["Saya mau menjadi penulis.", "作家になりたい", "Bagus! Saya mau membaca buku kamu!", "いいね！ きみの本を読みたい！"], ["Saya mau menjadi guru.", "先生になりたい", "Bagus! Kamu pandai!", "いいね！ きみはかしこいよ！"], ["Saya belum tahu.", "まだわからない", "Tidak apa-apa. Saya mau menjadi raja!", "だいじょうぶ。ぼくは王さまになりたい！"]] },
      { id: "Kamu takut harimau?", ja: "トラはこわい？", a: [["Tidak, harimau lucu.", "ううん、トラはかわいい", "Saya lucu? Terima kasih!", "ぼく、かわいい？ ありがとう！"], ["Ya, sedikit.", "うん、少し", "Jangan takut! Saya masih kecil.", "こわがらないで！ ぼくはまだ小さいよ"]] },
      { id: "Kamu suka olahraga?", ja: "スポーツは好き？", a: [["Ya, saya suka olahraga.", "うん、スポーツが好き", "Ayo bermain bersama!", "いっしょに遊ぼう！"], ["Tidak, saya suka membaca.", "ううん、読書が好き", "Saya juga suka membaca!", "ぼくも読書が好き！"]] },
      { id: "Kamu lapar?", ja: "おなかすいた？", a: [["Ya, saya lapar.", "うん、すいた", "Saya juga! Ayo makan roti!", "ぼくも！ パンを食べよう！"], ["Tidak, saya sudah makan.", "ううん、もう食べた", "Enak? Saya juga mau makan!", "おいしかった？ ぼくも食べたい！"]] }
    ],
    story: { title: "小さな王さま", lines: [["Ayah saya sangat besar.", "お父さんは、とても大きい。"], ["Saya masih kecil.", "ぼくは、まだ小さい。"], ["Kadang-kadang saya takut.", "ときどき、こわくなる。"], ["Di sini, saya belajar bersama kamu.", "ここで、きみといっしょに勉強する。"], ["Nanti saya akan menjadi raja!", "いつか、王さまになるんだ！"]] } },
  { id: "melati", name: "Melati", yomi: "ムラティ", kind: "おどりの上手なお姉さん", mean: "名前の melati は「ジャスミン」", col: "#f0b0c8", gift: "decor-gs-melati",
    asks: [
      { t: "find", id: "Permisi, saya cari bunga.", ja: "失礼します、花をさがしているの", want: "bunga" },
      { t: "give", id: "Permisi, saya cari kopi.", ja: "失礼します、コーヒーをさがしているの", ok: ["kopi"] },
      { t: "count", id: "Saya cari dua buku.", ja: "本を2冊さがしているの", n: 2 },
      { t: "book", id: "Bunga saya putih. Saya cari buku putih.", ja: "わたしの花は白いの。白い本をさがしているわ", ok: "putih" },
      { t: "give", id: "Saya suka teh.", ja: "お茶が好きなの", ok: ["teh"] },
      { t: "find", id: "Permisi, jam berapa sekarang? Di mana jam?", ja: "すみません、いま何時？ 時計はどこ？", want: "jam" },
      { t: "book", id: "Saya suka warna ungu.", ja: "むらさきが好きなの", ok: "ungu" },
      { t: "find", id: "Saya capek. Di mana kursi?", ja: "つかれたわ。いすはどこ？", want: "kursi" },
      { t: "give", id: "Saya mau makan buah.", ja: "くだものが食べたいの", ok: ["buah"] },
      { t: "find", id: "Saya mencari foto ibu saya.", ja: "母の写真をさがしているの", want: "foto" },
      { t: "count", id: "Saya mau membaca enam buku.", ja: "本を6冊読みたいの", n: 6 }
    ],
    talk: [
      { id: "Kamu suka bunga?", ja: "花は好き？", a: [["Ya, saya suka bunga.", "うん、花が好き", "Saya juga. Bunga sangat cantik.", "わたしも。花はとてもきれい"], ["Saya suka hewan.", "動物が好き", "Hewan juga lucu.", "動物もかわいいわね"]] },
      { id: "Kamu punya kakak?", ja: "お兄さんかお姉さんはいる？", a: [["Ya, saya punya kakak.", "うん、いるよ", "Bagus! Saya juga punya kakak.", "いいわね！ わたしにもいるの"], ["Tidak, saya punya adik.", "ううん、弟か妹がいるよ", "Adik kamu lucu, ya!", "かわいい弟さん・妹さんね！"], ["Tidak punya.", "いないよ", "Saya bisa menjadi kakak kamu.", "わたしがお姉さんになれるわ"]] },
      { id: "Kapan ulang tahun kamu?", ja: "誕生日はいつ？", a: [["Bulan Maret.", "3月", "Saya tidak akan lupa.", "忘れないわ"], ["Bulan Agustus.", "8月", "Saya juga bulan Agustus!", "わたしも8月！"], ["Bulan Desember.", "12月", "Di Jepang dingin, ya!", "日本は寒いころね！"]] },
      { id: "Kamu suka lagu Indonesia?", ja: "インドネシアの歌は好き？", a: [["Ya, saya suka.", "うん、好き", "Saya senang! Terima kasih.", "うれしい！ ありがとう"], ["Saya belum tahu.", "まだ知らない", "Ayo mendengarkan musik bersama nanti.", "あとでいっしょに音楽を聴きましょう"]] }
    ],
    story: { title: "花の名前", lines: [["Ibu saya suka bunga melati.", "母は、ジャスミンの花が好き。"], ["Nama saya dari bunga itu.", "わたしの名前は、その花から。"], ["Sekarang ibu saya jauh.", "いま、母は遠くにいる。"], ["Saya rindu ibu saya.", "母に会いたい。"], ["Di sini ada bunga, ada kamu. Saya senang.", "ここには花があって、あなたがいる。うれしいわ。"]] } }
];
// 飲み物・食べ物のおぼんに出すもの
const GUEST_FOOD = ["kopi", "teh", "air", "nasi", "roti", "ikan", "ayam", "buah"];
// 部屋にかくすもの: 言葉 → [絵, 置き場所の種類]
const GUEST_THINGS = {
  bunga: ["room/decor-vase", "shelf"], jam: ["room/clock", "wall"], lampu: ["room/decor-lamp", "floor"], kucing: ["card/cd-kucing", "floor"], burung: ["room/kz-bird", "shelf"],
  tas: ["card/cd-tas", "floor"], foto: ["card/cd-foto", "wall"], pensil: ["card/cd-pensil", "shelf"], HP: ["card/cd-hp", "shelf"], kursi: ["card/cd-kursi", "floor"],
  teh: ["room/teacup", "shelf"], buku: ["room/decor-books2", "shelf"], ikan: ["card/cd-ikan", "shelf"], buah: ["room/kz-fruit", "shelf"]
};
const GUEST_COLORS = ["merah", "putih", "hitam", "biru", "hijau", "kuning", "ungu"];
