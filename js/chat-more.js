/* 月下図書室：会話モードの追加パターン（js/chat.js のあとに読み込む）
   ・自由おしゃべりの返事（CHAT_INTENTS の前に足す）・お手本の質問・ボタン・新しい話題
   ・インドネシア語は標準語。Bulan の口調（ダウナー・短め）で返す */
"use strict";
(() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // A(パターン[], [id, ja], [id, ja], ...)  … 返事が複数あるときはランダムに1つ
  const A = (p, ...v) => ({ p, r: () => { const x = pick(v); return { id: x[0], ja: x[1] }; } });
  // M(パターン[], {語: [id, ja]}, 既定)  … 入った言葉で返事を変える
  const M = (p, map, def) => ({ p, r: (c, t) => { const k = Object.keys(map).find(w => t.join(" ").includes(w)); const x = map[k] || def; return { id: x[0], ja: x[1] }; } });
  const mon = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  const MORE = [
    /* ---- あいさつ・調子 ---- */
    A(["bagaimana kabar kamu", "kabar kamu bagaimana", "apa kabar hari ini", "bagaimana kabarmu"], ["Baik. Kamu bagaimana?", "元気。あなたは？"]),
    A(["kabar saya baik", "kabar baik", "saya sehat", "saya baik-baik saja", "baik-baik saja"], ["Syukurlah.", "……よかった。"]),
    A(["saya kurang baik", "saya tidak baik", "kabar saya kurang baik", "saya tidak baik-baik saja"], ["Ada apa? Istirahat dulu, ya.", "……どうしたの？少し休んで。"]),
    A(["kamu bagaimana", "dan kamu", "bagaimana dengan kamu", "kalau kamu", "kamu sendiri bagaimana"], ["Saya baik-baik saja. Hanya sedikit mengantuk.", "わたしは元気。ちょっとねむいだけ。"]),
    A(["(halo|hai) bulan", "bulan"], ["Halo. Ada apa?", "うん、なあに？"], ["Ya?", "……呼んだ？"]),
    A(["selamat datang kembali", "saya pulang", "saya sudah pulang", "saya baru pulang (dari sekolah)", "saya pulang sekolah"], ["Selamat datang kembali. Capek?", "おかえり。つかれた？"]),
    A(["sampai besok"], ["Sampai besok.", "また明日。……待ってる。"]),
    A(["mimpi indah", "semoga mimpi indah"], ["Mimpi indah juga.", "あなたも、いい夢を。"]),
    A(["selamat belajar"], ["Terima kasih. Kamu juga, ya.", "ありがと。あなたもね。"]),
    A(["semangat", "semangat ya", "tetap semangat"], ["Semangat!", "……がんばろう。"]),
    A(["terima kasih (banyak) (ya|bulan)", "terima kasih atas bantuannya", "terima kasih banyak ya bulan"], ["Sama-sama.", "どういたしまして。"], ["Sama-sama. Kapan saja.", "どういたしまして。いつでも。"]),
    A(["mohon maaf", "maafkan saya", "maaf ya"], ["Tidak apa-apa.", "大丈夫だよ。"]),
    A(["silakan", "silakan masuk"], ["Terima kasih.", "ありがと。"]),

    /* ---- 自己紹介・言葉 ---- */
    A(["(halo) perkenalkan (nama) saya *"], ["Senang bertemu dengan kamu.", "会えてうれしい。"]),
    A(["senang berkenalan (dengan kamu)", "senang bertemu kamu"], ["Saya juga.", "わたしも。"]),
    A(["saya orang jepang", "saya berasal dari jepang"], ["Oh, kamu orang Jepang.", "日本の人なんだね。……ここから、遠い？"]),
    M(["kamu bisa (berbahasa|bahasa) [jepang|inggris|indonesia]"], { jepang: ["Saya bisa sedikit bahasa Jepang.", "日本語は、ちょっとだけ。"], inggris: ["Saya bisa sedikit bahasa Inggris.", "英語は、ちょっとだけ。"], indonesia: ["Ya, saya bisa bahasa Indonesia.", "うん、インドネシア語はできる。"] }, ["Sedikit.", "ちょっとだけ。"]),
    A(["saya (sedang) belajar bahasa indonesia"], ["Hebat! Semangat, ya.", "えらい。がんばって。……わたしもつきあう。"]),
    A(["bahasa indonesia saya (belum|tidak) bagus", "bahasa indonesia saya masih sedikit", "saya masih belajar"], ["Tidak apa-apa. Pelan-pelan saja.", "大丈夫。ゆっくりでいいよ。"]),
    A(["saya tidak (bisa) mengerti", "saya tidak paham", "saya belum mengerti", "saya belum paham"], ["Tidak apa-apa. Coba lagi pelan-pelan.", "大丈夫。ゆっくり、もう一回。"]),
    A(["saya (sudah) mengerti", "saya paham", "saya sudah paham"], ["Bagus.", "うん、えらい。"]),
    A(["saya tidak tahu", "entahlah", "tidak tahu"], ["Tidak apa-apa. Kita cari tahu bersama.", "いいよ。いっしょに調べよう。"]),
    A(["tolong bicara pelan-pelan", "bicara pelan-pelan", "bisa bicara pelan-pelan", "tolong pelan-pelan", "pelan-pelan"], ["Baik. Pelan-pelan.", "うん。ゆっくりね。"]),
    A(["boleh saya bertanya", "saya mau bertanya", "boleh tanya", "saya (mau|ingin) tanya"], ["Boleh. Tanya apa?", "いいよ。なにを聞きたい？"]),
    A(["tolong", "tolong saya", "tolong bantu saya"], ["Ada apa? Saya bantu sedikit.", "どうしたの？ちょっとなら手伝う。"]),

    /* ---- 誕生日・年れい・数 ---- */
    A(["kapan ulang tahun kamu", "ulang tahun kamu kapan"], ["Rahasia.", "……ひみつ。"]),
    { p: ["ulang tahun saya (bulan) {month}", "saya lahir (pada) (bulan) {month}"], r: c => ({ id: `Bulan ${chCap({ w: [c[0].v] })}, ya.`, ja: `${CH_MONTH[c[0].v]}生まれなんだ。おぼえておく。` }) },
    { p: ["ulang tahun saya (pada) (tanggal) # {month}", "saya lahir (pada) (tanggal) # {month}"], r: c => ({ id: `Tanggal ${chNumWord(c[0].v)} ${chCap({ w: [c[1].v] })}.`, ja: `${CH_MONTH[c[1].v]}${c[0].v}日だね。おぼえておく。` }) },
    { p: ["# tambah # (sama dengan) (berapa)", "# ditambah # (sama dengan) (berapa)"], r: c => { const a = c[0].v, b = c[1].v; return { id: `${chCap({ w: [chNumWord(a)] })} tambah ${chNumWord(b)} sama dengan ${chNumWord(a + b)}.`, ja: `${a} ＋ ${b} ＝ ${a + b}。` }; } },
    { p: ["# kurang # (sama dengan) (berapa)", "# dikurangi # (sama dengan) (berapa)"], r: c => { const a = c[0].v, b = c[1].v; return a >= b ? { id: `${chCap({ w: [chNumWord(a)] })} kurang ${chNumWord(b)} sama dengan ${chNumWord(a - b)}.`, ja: `${a} − ${b} ＝ ${a - b}。` } : { id: "", ja: `${a} − ${b} は、マイナスになっちゃう。……まだ習ってないや。` }; } },
    { p: ["# kali # (sama dengan) (berapa)", "# dikali # (sama dengan) (berapa)"], r: c => { const a = c[0].v, b = c[1].v; return { id: `${chCap({ w: [chNumWord(a)] })} kali ${chNumWord(b)} sama dengan ${chNumWord(a * b)}.`, ja: `${a} × ${b} ＝ ${a * b}。` }; } },
    { p: ["saya [bangun|tidur] jam #"], r: (c, t) => ({ id: `Jam ${chNumWord(c[0].v)}, ya.`, ja: `${c[0].v}時に${t[1] === "bangun" ? "起きる" : "ねる"}んだね。……わたしは夜ふかし。` }) },
    { p: ["(sekarang) jam #"], r: c => ({ id: `Oh, sudah jam ${chNumWord(c[0].v)}.`, ja: `${c[0].v}時なんだね。` }) },
    { p: ["tanggal berapa hari ini", "hari ini tanggal berapa"], r: () => { const d = new Date(); return { id: `Hari ini tanggal ${chNumWord(d.getDate())} ${mon[d.getMonth()]}.`, ja: `今日は${d.getMonth() + 1}月${d.getDate()}日。` }; } },
    { p: ["bulan apa sekarang", "sekarang bulan apa", "bulan ini bulan apa"], r: () => { const d = new Date(); return { id: `Sekarang bulan ${mon[d.getMonth()]}.`, ja: `いまは${d.getMonth() + 1}月。` }; } },
    { p: ["kemarin hari apa"], r: () => { const d = (new Date().getDay() + 6) % 7; return { id: `Kemarin hari ${chCap({ w: [CH_WD[d]] })}.`, ja: `昨日は${CH_WD_JA[d]}。` }; } },
    { p: ["hari ini (hari) {wd}"], r: c => { const d = new Date().getDay(), ok = CH_WD[d] === c[0].v; return { id: ok ? `Betul. Hari ini hari ${chCap({ w: [CH_WD[d]] })}.` : `Bukan. Hari ini hari ${chCap({ w: [CH_WD[d]] })}.`, ja: ok ? "うん、そのとおり。" : `ううん。今日は${CH_WD_JA[d]}だよ。` }; } },
    A(["kamu tidur jam berapa", "jam berapa kamu tidur"], ["Saya tidur larut malam.", "夜ふかしだよ。……ほとんど朝。"]),
    A(["kamu bangun jam berapa", "jam berapa kamu bangun"], ["Siang. Saya tidak suka pagi.", "お昼。朝はにがて。"]),

    /* ---- 家族・ペット ---- */
    A(["saya punya # [kakak|adik] (perempuan|laki-laki)", "saya punya [kakak|adik] (perempuan|laki-laki)"], ["Wah, menyenangkan.", "いいな。にぎやかそう。……わたしは、ひとり。"]),
    A(["saya (anak) tunggal", "saya tidak punya [kakak|adik|saudara]"], ["Sama seperti saya.", "いっしょだね。わたしも、ひとり。"]),
    { p: ["[ayah|ibu] saya *"], r: (c, t) => ({ id: "Oh, begitu.", ja: `${t[0] === "ayah" ? "お父さん" : "お母さん"}のこと、教えてくれてありがとう。` }) },
    { p: ["keluarga saya (ada) # orang"], r: c => ({ id: "Oh, begitu.", ja: `${c[0].v}人家族なんだね。` }) },
    A(["kamu punya [kakak|adik|saudara]"], ["Tidak. Saya sendirian di perpustakaan.", "いない。図書室に、ひとり。……本はいっぱいあるけど。"]),
    A(["kamu punya (hewan peliharaan|kucing)"], ["Saya punya kucing hitam. Namanya Malam.", "黒い猫がいるよ。名前は Malam。"]),
    M(["saya punya [kucing|anjing|burung|kelinci|ikan]"], { kucing: ["Kucing! Lucu, ya.", "猫だ。いいなあ、なでたい。"], anjing: ["Anjing! Pasti ramah.", "犬だ。きっと人なつっこい。"], burung: ["Burung, ya. Lucu.", "鳥なんだ。かわいいね。"], kelinci: ["Kelinci! Lucu sekali.", "うさぎ。ふわふわだね。"], ikan: ["Ikan, ya. Tenang.", "魚。見てると、おちつくよね。"] }, ["Lucu, ya.", "かわいいね。"]),
    M(["kamu suka [kucing|anjing]"], { kucing: ["Suka. Kucing itu tenang.", "好き。猫は静かだから。"], anjing: ["Suka juga. Mereka ramah.", "好きだよ。人なつっこいし。"] }, ["Suka.", "好き。"]),

    /* ---- 学校・勉強 ---- */
    A(["saya (murid|pelajar|siswa) (smp)", "saya kelas # (smp)"], ["Murid SMP, ya. Semangat belajar!", "中学生なんだね。勉強、えらい。"]),
    { p: ["pelajaran favorit saya *", "saya suka pelajaran *"], r: c => ({ id: "Bagus!", ja: `${chCapJa(c[0])}の授業が好きなんだ。いいね。` }) },
    A(["saya tidak suka pelajaran *"], ["Tidak apa-apa. Tidak semua orang suka.", "大丈夫。みんなが好きなわけじゃないよ。"]),
    A(["saya (ada|punya) ujian (besok)", "besok saya ada ujian", "besok ada ujian"], ["Semangat! Belajar yang rajin, ya.", "がんばって。……ちゃんと寝てね。"]),
    A(["saya (ada|punya) (banyak) pekerjaan rumah", "saya banyak pekerjaan rumah"], ["Kerjakan dulu. Saya tunggu.", "先に終わらせて。待ってる。"]),
    { p: ["saya [mau|ingin] belajar *"], r: c => ({ id: "Bagus. Ayo, pelan-pelan.", ja: `${chCapJa(c[0])}を勉強したいんだ。えらい。` }) },
    { p: ["saya ikut klub *"], r: c => ({ id: "Wah, keren.", ja: `${chCapJa(c[0])}クラブなんだ。いいね。` }) },
    A(["saya pergi ke sekolah naik [sepeda|bus|kereta]", "saya naik [sepeda|bus|kereta] ke sekolah"], ["Hati-hati di jalan.", "気をつけてね。"]),

    /* ---- 食べ物・飲み物 ---- */
    M(["saya suka (makan) [nasi goreng|nasi|roti|ayam|ikan|buah|mi|sate|bakso]"], { "nasi goreng": ["Nasi goreng, ya. Enak!", "ナシゴレン、おいしいよね。"], nasi: ["Nasi, ya. Enak.", "ごはんが好きなんだ。"], roti: ["Saya juga suka roti.", "わたしもパンが好き。"], ayam: ["Ayam, ya. Enak.", "鶏肉、いいよね。"], ikan: ["Ikan, ya. Sehat.", "魚。体にいいよね。"], buah: ["Buah, ya. Segar.", "くだもの、さっぱりして好き。"], mi: ["Mi, ya. Enak.", "麺が好きなんだ。"], sate: ["Sate! Enak sekali.", "サテ！おいしいよね。"], bakso: ["Bakso! Hangat dan enak.", "バクソ。あったかくておいしい。"] }, ["Enak, ya.", "おいしいよね。"]),
    { p: ["makanan favorit saya *"], r: c => ({ id: "Wah, enak. Saya mau coba.", ja: `${chCapJa(c[0])}、おいしそう。食べてみたい。` }) },
    { p: ["minuman favorit saya *"], r: c => ({ id: "Oh, begitu.", ja: `${chCapJa(c[0])}が好きなんだ。わたしはお茶。` }) },
    A(["kamu suka makan apa", "makanan favorit kamu apa", "apa makanan favorit kamu"], ["Saya suka roti dan teh.", "パンとお茶が好き。図書室のおやつ。"]),
    A(["kamu suka minum apa", "minuman favorit kamu apa", "apa minuman favorit kamu"], ["Saya suka teh hangat.", "あたたかいお茶が好き。"]),
    M(["kamu mau [makan|minum] apa"], { makan: ["Roti saja.", "パンでいい。"], minum: ["Teh hangat, ya.", "あたたかいお茶がいい。"] }, ["Teh hangat.", "お茶。"]),
    { p: ["saya [mau|ingin] makan *"], r: c => ({ id: "Enak, ya. Selamat makan!", ja: `${chCapJa(c[0])}を食べたいんだ。いいね。` }) },
    { p: ["saya [mau|ingin] minum *"], r: c => ({ id: "Silakan.", ja: `${chCapJa(c[0])}、どうぞ。` }) },
    A(["(ini) enak sekali", "enak sekali", "ini enak", "enak"], ["Syukurlah.", "……よかった。"]),
    A(["selamat makan"], ["Selamat makan.", "めしあがれ。"]),
    A(["saya (sudah) kenyang"], ["Syukurlah.", "よかった。たくさん食べた？"]),
    A(["saya suka pedas"], ["Hebat. Saya tidak kuat pedas.", "すごい。わたしは辛いの苦手。"]),
    A(["saya tidak suka pedas"], ["Sama. Saya juga tidak.", "いっしょ。わたしも苦手。"]),

    /* ---- 天気・好きなもの ---- */
    A(["cuaca hari ini bagaimana", "bagaimana cuaca hari ini", "hari ini cuacanya bagaimana"], ["Di dalam perpustakaan, tidak ada hujan.", "図書室の中は、雨がふらない。……外は見てないや。"]),
    M(["(cuaca) (hari ini) [panas|dingin|sejuk|hujan|cerah|mendung|berangin] (sekali)", "hari ini cuacanya [panas|dingin|sejuk|hujan|cerah|mendung|berangin]"], { panas: ["Jangan lupa minum, ya.", "暑いんだね。水分とってね。"], dingin: ["Pakai baju hangat, ya.", "さむいんだ。あったかくして。"], sejuk: ["Enak, ya.", "すずしいの、いいね。"], hujan: ["Saya suka hujan.", "雨なんだ。……好き。音がおちつくから。"], cerah: ["Cerah, ya. Bagus.", "はれてるんだ。……まぶしそう。"], mendung: ["Mungkin akan hujan.", "くもりなんだね。雨がふるかも。"], berangin: ["Hati-hati, ya.", "風が強いんだ。気をつけて。"] }, ["Oh, begitu.", "そうなんだ。"]),
    A(["saya suka hujan"], ["Sama. Hujan itu tenang.", "いっしょだね。雨は静かだから。"]),
    M(["saya suka [malam|bulan|bintang]"], { malam: ["Saya juga. Malam itu tenang.", "わたしも。夜は静かだから。"], bulan: ["Bulan? Itu nama saya.", "月？……わたしの名前だ。"], bintang: ["Bintang cantik, ya.", "星、きれいだよね。"] }, ["Saya juga.", "わたしも。"]),
    M(["kamu suka [hujan|malam|bulan|bintang|buku|musik|teh|belajar]"], { hujan: ["Suka.", "好き。雨は静かだから。"], malam: ["Suka.", "好き。静かで、本がよく読める。"], bulan: ["Suka.", "好き。……自分の名前だから。"], bintang: ["Suka.", "好き。きれいだから。"], buku: ["Suka sekali.", "大好き。"], musik: ["Suka.", "好き。静かなのがいい。"], teh: ["Suka.", "好き。あたたかいの。"], belajar: ["Suka. Saya suka semua buku.", "好き。本ならなんでも。"] }, ["Suka.", "好き。"]),
    A(["buku favorit kamu apa", "apa buku favorit kamu", "kamu suka membaca buku apa", "buku apa yang kamu suka"], ["Buku tentang bulan.", "月の本。……読みすぎて、角がやぶれてる。"]),

    /* ---- 趣味・できること ---- */
    M(["(saya) (paling) suka [membaca|menggambar|bernyanyi|menyanyi|menari|berenang|memasak|berolahraga|tidur|menulis|berjalan-jalan]"], { membaca: ["Sama! Saya juga suka membaca.", "いっしょ。わたしも読書が好き。"], menggambar: ["Wah, keren. Saya mau lihat.", "すごい。見てみたい。"], bernyanyi: ["Bernyanyi, ya. Suara kamu pasti bagus.", "歌うんだ。きっといい声。"], menyanyi: ["Menyanyi, ya. Suara kamu pasti bagus.", "歌うんだ。きっといい声。"], menari: ["Keren. Saya tidak bisa menari.", "かっこいい。わたしは踊れない。"], berenang: ["Hebat. Saya tidak bisa berenang.", "すごい。わたしは泳げない。"], memasak: ["Pasti enak.", "いいな。おいしそう。"], berolahraga: ["Sehat, ya.", "健康的。えらい。"], tidur: ["Sama. Saya juga suka tidur.", "いっしょ。ねむいの、すき。"], menulis: ["Menulis? Keren.", "書くの？かっこいい。"], "berjalan-jalan": ["Menyenangkan, ya.", "たのしそう。"] }, ["Bagus!", "いいね。"]),
    M(["(saya) (paling) suka [menonton|mendengarkan|bermain] *"], { menonton: ["Menonton apa?", "なにを見るの？"], mendengarkan: ["Mendengarkan apa?", "なにを聞くの？"], bermain: ["Main apa?", "なにして遊ぶの？"] }, ["Bagus!", "いいね。"]),
    M(["kamu bisa [menyanyi|bernyanyi|menari|menggambar|berenang|memasak]"], { menyanyi: ["Sedikit. Kalau sendirian.", "ちょっとだけ。ひとりのときに。"], bernyanyi: ["Sedikit. Kalau sendirian.", "ちょっとだけ。ひとりのときに。"], menggambar: ["Sedikit. Kamu bisa?", "ちょっとだけ。あなたは？"] }, ["Belum bisa. Kamu bisa?", "まだできない。あなたは？"]),
    A(["kamu suka belajar"], ["Suka. Saya suka semua buku.", "好き。本ならなんでも。"]),
    A(["ayo (kita) belajar"], ["Ayo. Pelan-pelan, ya.", "うん、やろう。ゆっくりね。"]),
    A(["ayo (kita) main"], ["Main apa? Saya hanya punya buku.", "なにして遊ぶ？……ここには本しかないけど。"]),

    /* ---- 気持ち・体 ---- */
    A(["saya [bahagia|gembira]", "saya senang sekali hari ini"], ["Bagus. Saya ikut senang.", "よかった。わたしもうれしい。"]),
    A(["saya [gugup|takut|cemas|khawatir] (sekali)"], ["Tarik napas dulu. Pelan-pelan.", "ゆっくり息をして。だいじょうぶ。"]),
    A(["saya kesepian"], ["Ada saya di sini.", "……わたしがここにいるよ。"]),
    A(["saya bingung"], ["Pelan-pelan saja.", "ゆっくりでいい。いっしょに考えよう。"]),
    A(["saya [sakit|demam|pusing|batuk|flu|sakit kepala|sakit perut]"], ["Istirahat, ya. Cepat sembuh.", "休んで。はやくよくなってね。"]),
    A(["saya (sedang) sibuk"], ["Kalau begitu, istirahat sebentar.", "いそがしいんだ。ちょっと休んで。"]),
    A(["saya (agak) malas"], ["Tidak apa-apa. Santai saja.", "いいよ。たまにはだらだらしよう。"]),
    A(["kamu (sedang) sedih", "kamu sedih"], ["Tidak. Saya hanya tenang.", "ううん。ただ、静かなだけ。"]),

    /* ---- 日常の行動 ---- */
    M(["saya [mau|ingin] [pulang|tidur|makan|minum|belajar|membaca|pergi|mandi]"], { pulang: ["Hati-hati di jalan.", "気をつけて帰ってね。"], tidur: ["Selamat tidur. Mimpi indah.", "おやすみ。いい夢を。……わたしは本を読んでる。"], makan: ["Selamat makan!", "いってらっしゃい、ごはん。"], minum: ["Silakan.", "どうぞ。"], belajar: ["Semangat belajar!", "えらい。がんばって。"], membaca: ["Bagus. Baca yang banyak.", "いいね。たくさん読んで。"], pergi: ["Hati-hati.", "気をつけてね。"], mandi: ["Silakan. Jangan terlalu lama.", "いってらっしゃい。ながすぎないでね。"] }, ["Oke.", "うん。"]),
    { p: ["saya [mau|ingin] pergi ke *", "saya pergi ke *"], r: c => ({ id: "Hati-hati di jalan.", ja: `${chCapJa(c[0])}に行くんだね。いってらっしゃい。` }) },
    A(["saya (sudah) mandi"], ["Bagus. Segar, ya.", "えらい。さっぱりしたね。"]),

    /* ---- 相づち・返事 ---- */
    A(["oh begitu", "begitu ya", "begitu"], ["Ya, begitu.", "うん、そう。"]),
    A(["benarkah", "betulkah"], ["Betul.", "ほんとだよ。"]),
    A(["wah", "wow", "hebat", "keren", "mantap", "bagus"], ["Wah.", "……ね、すごいよね。"], ["Hehe.", "……ふふ。"]),
    A(["lucu", "haha", "hehe", "hihi"], ["Hehe.", "……ふふ。"]),
    A(["baiklah", "ya sudah", "siap"], ["Oke.", "うん。"]),
    A(["(saya) mau", "(saya) tidak mau"], ["Oke.", "うん、わかった。"]),
    A(["boleh", "boleh saja"], ["Silakan.", "どうぞ。"]),
    A(["saya juga", "kamu juga", "sama"], ["Oh, sama, ya.", "いっしょだね。"]),
    A(["setuju", "saya setuju", "benar", "benar sekali", "betul sekali", "tentu", "tentu saja"], ["Ya, tentu.", "うん、もちろん。"]),
    A(["mungkin", "mungkin saja"], ["Mungkin.", "……そうかも。"]),
    A(["sebentar", "tunggu", "tunggu sebentar"], ["Ya, saya tunggu.", "うん、待ってる。"]),
    A(["tidak apa-apa", "tidak apa apa"], ["Baik.", "うん。"]),
    A(["kamu [baik|pintar|hebat|keren|lucu|manis]"], ["Terima kasih. Saya jadi malu.", "……ありがと。てれる。"], ["Terima kasih.", "……ありがと。うれしい。"]),

    /* ---- Bulan への質問 ---- */
    A(["(apakah) kamu manusia"], ["Saya penjaga perpustakaan.", "わたしは図書室の司書。……人間かどうかは、ひみつ。"]),
    A(["kamu sendirian (di sini)", "kamu tinggal sendirian"], ["Ya. Tapi tidak apa-apa.", "うん。でも、へいき。本がいるから。"]),
    A(["kamu punya teman"], ["Sekarang ada kamu.", "……いまは、あなたがいる。"]),
    A(["kamu suka (belajar) bahasa jepang"], ["Suka. Bahasa Jepang indah.", "好き。きれいな言葉だと思う。"]),
    A(["kamu bisa tidur"], ["Bisa. Tapi saya lebih suka membaca.", "寝れるよ。でも、本のほうが好き。"])
  ];
  CHAT_INTENTS.unshift(...MORE);

  /* 「こういう意味？」に出すお手本の質問（Bulan が答えられるもの） */
  CH_INTENT_EX.push(["Bagaimana kabar kamu?", "調子はどう？"], ["Kapan ulang tahun kamu?", "誕生日はいつ？"], ["Kamu punya kucing?", "猫を飼ってる？"], ["Kamu suka makan apa?", "何を食べるのが好き？"],
    ["Kamu suka minum apa?", "何を飲むのが好き？"], ["Cuaca hari ini bagaimana?", "今日の天気はどう？"], ["Tanggal berapa hari ini?", "今日は何日？"], ["Sekarang bulan apa?", "いまは何月？"],
    ["Kamu suka hujan?", "雨は好き？"], ["Kamu suka malam?", "夜は好き？"], ["Buku favorit kamu apa?", "好きな本は？"], ["Kamu sendirian?", "ひとりなの？"],
    ["Kamu bisa menyanyi?", "歌える？"], ["Kamu bisa bahasa Jepang?", "日本語できる？"], ["Kamu tidur jam berapa?", "何時にねるの？"], ["Kamu mau makan apa?", "何が食べたい？"]);
  /* 入力ボタン */
  CH_STARTERS.push("Bagaimana kabar kamu?", "Cuaca hari ini bagaimana?", "Tanggal berapa hari ini?", "Kamu suka makan apa?", "Kamu punya kucing?", "Kamu suka hujan?", "Saya suka ", "Saya mau ", "Selamat tidur!", "Semangat!");

  /* ---- 新しい話題 ---- */
  CHAT_SCENES.push(
    { id: "cuaca", need: "3-7", title: "天気のはなし", sub: "Cuaca", turns: [
      { b: "Cuaca hari ini bagaimana?", ja: "今日の天気はどう？", ask: "天気を答えよう（panas, dingin, hujan, cerah…）", model: "Hari ini cerah.", mja: "今日ははれ。",
        ok: [{ p: "(hari ini) (cuaca) [panas|dingin|sejuk|hujan|cerah|mendung|berangin] (sekali)" }], r: { id: "Oh, begitu.", ja: "そうなんだ。……わたしは窓から見るだけ。" } },
      { b: "Kamu suka hujan?", ja: "雨は好き？", ask: "はい・いいえで答えよう", model: "Ya, saya suka hujan.", mja: "うん、雨が好き。",
        ok: [{ p: "ya" }, { p: "(ya) (saya) suka hujan" }, { p: "tidak" }, { p: "(tidak) (saya) tidak suka hujan" }], r: { id: "Saya juga suka hujan.", ja: "わたしは雨、好き。本を読むのに、ちょうどいい。" } },
      { b: "Hari ini dingin, ya?", ja: "今日はさむいね。", ask: "「うん、とてもさむい」と返そう", model: "Ya, dingin sekali.", mja: "うん、とてもさむい。",
        ok: [{ p: "ya (dingin) (sekali)" }, { p: "(ya) (hari ini) dingin (sekali)" }, { p: "tidak (dingin)" }, { p: "(tidak) (hari ini) tidak dingin" }] },
      { b: "Pakai jaket, ya.", ja: "上着を着てね。", ask: "お礼を言おう", model: "Terima kasih.", mja: "ありがとう。",
        ok: [{ p: "terima kasih (banyak)" }] }
    ] },
    { id: "keluarga", need: "4-3", title: "家族とペット", sub: "Keluarga", turns: [
      { b: "Kamu punya kakak atau adik?", ja: "きょうだいはいる？", ask: "答えよう", model: "Saya punya satu adik.", mja: "弟（妹）がひとりいるよ。",
        ok: [{ p: "(ya) (saya) punya # [kakak|adik] (perempuan|laki-laki)" }, { p: "(ya) (saya) punya [kakak|adik] (perempuan|laki-laki)" }, { p: "(saya) anak tunggal" }, { p: "(tidak) (saya) tidak punya (kakak) (atau) (adik)" }], r: { id: "Oh, begitu.", ja: "そうなんだ。" } },
      { b: "Keluarga kamu ada berapa orang?", ja: "家族は何人？", ask: "人数を答えよう", model: "Keluarga saya ada empat orang.", mja: "うちは4人家族。",
        ok: [{ p: "(keluarga saya) (ada) # orang" }], r: { id: "Oh, begitu.", ja: "{1}人なんだね。" } },
      { b: "Ibu kamu baik?", ja: "お母さんはやさしい？", ask: "はい・いいえで答えよう", model: "Ya, ibu saya baik.", mja: "うん、お母さんはやさしい。",
        ok: [{ p: "ya" }, { p: "(ya) (ibu saya) baik (sekali)" }, { p: "tidak" }], r: { id: "Syukurlah.", ja: "……いいな。" } },
      { b: "Kamu punya kucing?", ja: "猫は飼ってる？", ask: "はい・いいえで答えよう", model: "Ya, saya punya kucing.", mja: "うん、猫がいる。",
        ok: [{ p: "ya" }, { p: "(ya) saya punya [kucing|anjing|burung|kelinci|ikan]" }, { p: "tidak" }, { p: "(tidak) saya tidak punya (hewan)" }], r: { id: "Saya punya kucing hitam. Namanya Malam.", ja: "わたしは黒い猫がいる。名前は Malam。" } }
    ] },
    { id: "sekolah", need: "4-3", title: "学校のはなし", sub: "Sekolah", turns: [
      { b: "Kamu suka sekolah?", ja: "学校は好き？", ask: "はい・いいえで答えよう", model: "Ya, saya suka sekolah.", mja: "うん、学校は好き。",
        ok: [{ p: "ya" }, { p: "(ya) saya suka sekolah" }, { p: "tidak" }, { p: "(tidak) saya tidak suka sekolah" }], r: { id: "Oh, begitu.", ja: "……そっか。" } },
      { b: "Pelajaran favorit kamu apa?", ja: "好きな教科は？", ask: "好きな教科を言おう", model: "Pelajaran favorit saya bahasa Inggris.", mja: "好きな教科は英語。",
        ok: [{ p: "(pelajaran favorit saya) *" }, { p: "saya suka (pelajaran) *" }], r: { id: "Bagus!", ja: "{ja1}、いいね。" } },
      { b: "Kamu punya pensil?", ja: "えんぴつ持ってる？", ask: "はい・いいえで答えよう", model: "Ya, saya punya pensil.", mja: "うん、持ってる。",
        ok: [{ p: "ya" }, { p: "(ya) saya punya pensil" }, { p: "tidak" }, { p: "(tidak) saya tidak punya pensil" }], r: { id: "Baik. Ayo belajar.", ja: "うん。じゃあ、勉強しよう。" } },
      { b: "Semangat belajar, ya!", ja: "勉強、がんばってね。", ask: "お礼を言おう", model: "Terima kasih.", mja: "ありがとう。",
        ok: [{ p: "terima kasih (banyak)" }, { p: "(terima kasih) kamu juga" }] }
    ] },
    { id: "makanan", need: "3-3", title: "好きな食べ物", sub: "Makanan", turns: [
      { b: "Kamu suka nasi?", ja: "ごはんは好き？", ask: "はい・いいえで答えよう", model: "Ya, saya suka nasi.", mja: "うん、ごはんが好き。",
        ok: [{ p: "ya" }, { p: "(ya) saya suka nasi" }, { p: "tidak" }, { p: "(tidak) saya tidak suka nasi" }] },
      { b: "Makanan favorit kamu apa?", ja: "好きな食べ物は？", ask: "好きな食べ物を言おう", model: "Makanan favorit saya ayam.", mja: "好きな食べ物は鶏肉。",
        ok: [{ p: "(makanan favorit saya) *" }, { p: "saya suka *" }], r: { id: "Enak, ya!", ja: "{ja1}、おいしそう。" } },
      { b: "Mau minum apa?", ja: "何を飲む？", ask: "飲み物を言おう", model: "Saya mau teh.", mja: "お茶がほしい。",
        ok: [{ p: "(saya) (mau) *" }, { p: "minta *" }], r: { id: "Silakan.", ja: "{ja1}、どうぞ。" } },
      { b: "Ini enak?", ja: "これ、おいしい？", ask: "感想を言おう", model: "Ya, enak sekali.", mja: "うん、とてもおいしい。",
        ok: [{ p: "(ya) enak (sekali)" }, { p: "tidak (enak)" }], r: { id: "Syukurlah.", ja: "……よかった。" } }
    ] },
    { id: "sakit", need: "3-6", title: "具合がわるいとき", sub: "Sakit", turns: [
      { b: "Kamu kenapa? Kamu sakit?", ja: "どうしたの？具合わるい？", ask: "「うん、頭がいたい」と答えよう", model: "Ya, kepala saya sakit.", mja: "うん、頭がいたい。",
        ok: [{ p: "(ya) (kepala saya) sakit" }, { p: "(ya) saya sakit (kepala)" }, { p: "tidak (sakit)" }, { p: "(tidak) saya tidak sakit" }] },
      { b: "Istirahat, ya. Cepat sembuh.", ja: "休んでね。はやくよくなって。", ask: "お礼を言おう", model: "Terima kasih.", mja: "ありがとう。",
        ok: [{ p: "terima kasih (banyak)" }], r: { id: "Sama-sama.", ja: "……そばにいるよ。" } }
    ] },
    { id: "belajar", need: "4-7", title: "今日の勉強", sub: "Belajar", turns: [
      { b: "Kamu sudah belajar hari ini?", ja: "今日はもう勉強した？", ask: "「うん、したよ」か「まだ」と答えよう", model: "Sudah.", mja: "したよ。",
        ok: [{ p: "(ya) (saya) sudah (belajar)" }, { p: "(saya) belum (belajar)" }, { p: "belum" }], r: { id: "Oh, begitu.", ja: "そっか。" } },
      { b: "Belajar apa?", ja: "なにを勉強するの？", ask: "勉強することを言おう", model: "Saya belajar bahasa Indonesia.", mja: "インドネシア語を勉強してる。",
        ok: [{ p: "(saya) (sedang) belajar *" }], r: { id: "Hebat. Semangat!", ja: "えらい。その調子。" } },
      { b: "Capek?", ja: "つかれた？", ask: "はい・いいえで答えよう", model: "Ya, saya capek.", mja: "うん、つかれた。",
        ok: [{ p: "(ya) (saya) (agak) capek (sekali)" }, { p: "tidak (capek)" }, { p: "(saya) tidak capek" }], r: { id: "Istirahat dulu, ya.", ja: "ちょっと休もう。お茶でも飲んで。" } }
    ] }
  );
})();
