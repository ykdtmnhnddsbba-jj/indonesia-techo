/* 月下図書室：今夜のお客さま の台本
   - インドネシア語は、教材（data/lessons.js）に出てくる言葉だけで書く。どの言葉まで習ったかは js/guest.js が文から調べて、
     習った言葉だけでできた頼みごとを選ぶ（だから「どのレッスンから」は書かなくていい）
   - 足したら node tools/guest-check.js で、教材にない言葉がないかを確かめる
   頼みごと t: find=部屋でさがす / give=飲み物や食べ物をわたす / book=色で本をえらぶ / count=本を数えてわたす
   talk: お客さまからの質問。どの答えでもいい。a = [答え, 訳, お客さまの返事, 訳]
   人の名前は辞書の言葉から: pelita=ランプ・ともしび / bayang=かげ / Tarsi=tarsius（メガネザル）から作った名前 */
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
    story: { title: "大きな目", lines: [["Mata saya besar.", "ぼくの目は大きい。"], ["Malam ini, saya melihat bulan.", "今夜、月を見ているんだ。"], ["Bulan sangat indah.", "月はとても美しい。"], ["Buku di sini juga indah.", "ここの本も美しい。"], ["Sampai jumpa besok!", "また明日ね！"]] } }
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
