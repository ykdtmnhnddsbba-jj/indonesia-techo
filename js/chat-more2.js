/* 月下図書室：会話モードの「語ごとの Bulan」（js/chat-more.js のあとに読み込む）
   ・好きなもの・好き嫌い・「これ何？」を、語ごとに Bulan の感想・豆知識・聞き返しで返す（型の水増しはしない）
   ・返事は複数からランダム。前に言った好きなもの・名前・「なんで？」の理由を覚えていて、あとで触れる
   ・覚えたことは S.chat.mem に入る（Drive 同期の対象。履歴を消すと一緒に消える）
   ・インドネシア語は標準語。事実（スマトラのトラなど）は一般に知られているものだけ */
"use strict";
(() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const mem = () => { const c = chatState(); c.mem = c.mem || { likes: [], name: "" }; return c.mem; };
  // K: 見出しの言葉 → { ja: 日本語名, like: [[id, ja], ...]（相手が「好き」と言ったときの返事）, me: [id, ja]（Bulan 自身の答え）, why: [id, ja]（「なんで？」への答え） }
  const K = {
    "nasi goreng": { ja: "ナシゴレン", like: [["Nasi goreng. Enak, apalagi dengan telur.", "ナシゴレン。たまごがのってると、さらにいいよね。"], ["Pedas atau tidak pedas?", "ナシゴレン、辛いのがいい？それとも辛くないの？"]], me: ["Suka. Tapi saya jarang makan nasi.", "好き。でも、ごはんはあまり食べないんだ。"], why: ["Saya lebih sering makan roti di sini.", "ここではパンばっかり食べてるから。"] },
    nasi: { ja: "ごはん", like: [["Nasi itu penting di Indonesia. Hampir setiap hari.", "インドネシアではごはんが主食。ほぼ毎日食べるよ。"], ["Pakai lauk apa?", "おかずは何といっしょに食べる？"]], me: ["Suka. Tapi saya lebih suka roti.", "好き。でも、パンのほうが好き。"], why: ["Roti bisa dimakan sambil membaca.", "パンなら、本を読みながら食べられるから。"] },
    roti: { ja: "パン", like: [["Roti! Saya juga. Roti hangat itu enak.", "パン！わたしも。あたたかいパンっていいよね。"], ["Roti apa? Yang manis atau yang asin?", "どんなパン？あまいの、しょっぱいの？"]], me: ["Suka sekali. Saya makan roti setiap hari.", "大好き。毎日食べてる。"], why: ["Bisa dimakan sambil membaca.", "本を読みながら食べられるから。"] },
    teh: { ja: "お茶", like: [["Teh. Pas untuk malam hari.", "お茶。夜にぴったり。"], ["Teh manis atau teh tawar?", "あまいお茶？それともストレート？"]], me: ["Suka. Saya selalu minum teh hangat.", "好き。いつもあったかいお茶を飲んでる。"], why: ["Rasanya menenangkan.", "のむと、気持ちがしずかになるから。"] },
    kopi: { ja: "コーヒー", like: [["Kopi, ya. Kamu sudah besar.", "コーヒーなんだ。大人だね。"], ["Pakai gula?", "お砂糖は入れる？"]], me: ["Tidak terlalu. Pahit.", "あんまり。にがいから。"], why: ["Kalau minum kopi, saya tidak bisa tidur.", "飲むとねむれなくなるでしょ。……ねむいほうが好きなのに。"] },
    ayam: { ja: "鶏肉", like: [["Ayam goreng itu enak.", "フライドチキン、おいしいよね。"], ["Ayam goreng atau ayam bakar?", "フライドチキン？それとも焼いたの？"]], me: ["Suka. Ayam goreng.", "好き。フライドチキン。"], why: ["Renyah.", "サクサクしてるから。"] },
    ikan: { ja: "魚", like: [["Ikan itu sehat, ya.", "魚は体にいいよね。"], ["Kamu bisa makan ikan yang ada tulangnya?", "骨のある魚、ちゃんと食べられる？"]], me: ["Biasa saja. Susah makan tulangnya.", "ふつう。骨がめんどう。"], why: ["Saya malas mengambil tulangnya.", "骨をとるのが、めんどうだから。"] },
    buah: { ja: "くだもの", like: [["Buah itu segar.", "くだものはさっぱりしていいよね。"], ["Buah apa yang paling kamu suka?", "くだもので、いちばん好きなのは？"]], me: ["Suka. Terutama yang manis.", "好き。とくに、あまいの。"], why: ["Manis dan tidak perlu dimasak.", "あまいし、料理しなくていいから。"] },
    bakso: { ja: "バクソ（肉だんご）", like: [["Bakso! Hangat dan enak.", "バクソ！あったかくておいしいよね。"], ["Pakai sambal?", "サンバル（辛いソース）はかける？"]], me: ["Belum pernah makan. Tapi saya ingin.", "食べたことない。でも食べてみたい。"], why: ["Katanya enak dimakan saat hujan.", "雨の日に食べるとおいしいって聞いた。"] },
    sate: { ja: "サテ", like: [["Sate itu enak. Bumbu kacangnya luar biasa.", "サテ、おいしいよね。ピーナッツソースがさいこう。"], ["Sate ayam atau sate kambing?", "チキンのサテ？それともヤギ？"]], me: ["Saya mau coba. Pasti baunya enak.", "食べてみたい。きっといいにおい。"], why: ["Dari gambarnya saja sudah kelihatan enak.", "写真で見ただけで、おいしそうだから。"] },
    kucing: { ja: "猫", like: [["Kucing itu hebat. Mereka suka tempat yang tenang, seperti saya.", "猫っていいよね。静かな場所が好きなところ、わたしと同じ。"], ["Warna apa kucingnya?", "何色の猫？"]], me: ["Suka sekali. Kucing saya, Malam, hitam.", "大好き。わたしの猫の Malam は黒猫。"], why: ["Dia tidak banyak bicara. Cocok dengan saya.", "あまりしゃべらないから。わたしと相性いい。"] },
    anjing: { ja: "犬", like: [["Anjing itu setia.", "犬は忠実だよね。"], ["Kamu suka jalan-jalan dengan anjing?", "犬と散歩するの、好き？"]], me: ["Suka. Tapi mereka terlalu bersemangat untuk saya.", "好き。でも、元気すぎてわたしにはついていけない。"], why: ["Saya lebih cocok dengan yang tenang.", "わたしは静かな子のほうが合うから。"] },
    burung: { ja: "鳥", like: [["Burung itu bebas, ya.", "鳥は自由でいいよね。"], ["Burung apa?", "何の鳥？"]], me: ["Suka. Tapi mereka berisik di pagi hari.", "好き。でも朝はちょっとうるさい。"], why: ["Saya tidur pagi-pagi.", "わたしは朝方にねるから。"] },
    kelinci: { ja: "うさぎ", like: [["Kelinci itu lembut.", "うさぎは、ふわふわだよね。"], ["Kamu pernah memegangnya?", "さわったことある？"]], me: ["Suka. Mereka sering tidur, seperti saya.", "好き。よく寝るところ、わたしと同じ。"], why: ["Kami sama-sama mengantuk.", "おたがい、ねむいから。"] },
    gajah: { ja: "ゾウ", like: [["Gajah itu besar dan baik hati.", "ゾウは大きくてやさしいよね。"], ["Di Indonesia juga ada gajah. Di Sumatra.", "インドネシアにもゾウはいるんだよ。スマトラ島に。"]], me: ["Suka. Ingatannya bagus, katanya.", "好き。記憶力がいいらしい。"], why: ["Saya juga ingin ingatan sebaik itu.", "わたしもそれくらい覚えがよくなりたい。"] },
    monyet: { ja: "サル", like: [["Monyet itu lucu, tapi nakal.", "サルはかわいいけど、いたずら好き。"], ["Kamu pernah melihatnya langsung?", "本物を見たことある？"]], me: ["Lucu. Tapi kalau datang ke perpustakaan, saya takut bukunya rusak.", "かわいい。でも図書室に来たら、本がこわされそうでこわい。"], why: ["Buku itu penting bagi saya.", "本は、わたしの大事なものだから。"] },
    harimau: { ja: "トラ", like: [["Harimau itu keren. Harimau Sumatra hampir punah.", "トラ、かっこいいよね。スマトラトラは絶滅しそうなんだよ。"], ["Kamu pernah melihatnya di kebun binatang?", "動物園で見たことある？"]], me: ["Keren, tapi saya tidak mau bertemu langsung.", "かっこいい。でも、直接会うのはいや。"], why: ["Terlalu besar dan terlalu cepat.", "大きいし、速いから。"] },
    anime: { ja: "アニメ", like: [["Anime! Kamu suka yang mana?", "アニメ！どの作品が好き？"], ["Anime itu seru. Saya suka yang suasananya tenang.", "アニメ、たのしいよね。わたしは雰囲気が静かなのが好き。"]], me: ["Suka. Yang tenang dan agak sedih.", "好き。静かで、ちょっと切ないやつ。"], why: ["Cocok ditonton malam hari.", "夜に見るのにちょうどいいから。"] },
    film: { ja: "映画", like: [["Film apa yang terakhir kamu tonton?", "最近見た映画は？"], ["Film itu enak ditonton malam hari.", "映画は夜に見るのがいいよね。"]], me: ["Suka. Tapi saya lebih suka buku.", "好き。でも、本のほうが好き。"], why: ["Di buku, saya bisa membayangkan sendiri.", "本なら、自分で想像できるから。"] },
    game: { ja: "ゲーム", like: [["Game apa yang sedang kamu mainkan?", "いまどんなゲームをやってる？"], ["Hebat. Jangan lupa istirahat, ya.", "いいね。休けいもわすれずに。"]], me: ["Saya jarang main. Tapi saya suka melihat orang bermain.", "あんまりやらない。でも、人がやってるのを見るのは好き。"], why: ["Mereka kelihatan senang.", "たのしそうだから。"] },
    lagu: { ja: "歌・曲", like: [["Lagu apa yang kamu suka?", "どんな曲が好き？"], ["Lagu itu bisa mengubah suasana hati, ya.", "曲って、気分を変えてくれるよね。"]], me: ["Suka. Lagu yang pelan.", "好き。ゆっくりした曲。"], why: ["Bisa didengar sambil membaca.", "本を読みながら聞けるから。"] },
    musik: { ja: "音楽", like: [["Musik apa?", "どんな音楽？"], ["Musik itu menemani saat sendirian.", "音楽は、ひとりのとき、そばにいてくれるよね。"]], me: ["Suka. Musik yang tenang.", "好き。静かな音楽。"], why: ["Musik menemani saya membaca.", "本を読むときの友だち。"] },
    olahraga: { ja: "スポーツ", like: [["Olahraga apa?", "どんなスポーツ？"], ["Hebat. Badan yang sehat itu penting.", "えらい。健康は大事だよ。"]], me: ["Saya kurang suka. Cepat capek.", "あんまり。すぐつかれるから。"], why: ["Saya lebih sering duduk dan membaca.", "わたしはすわって本を読んでるほうが多いから。"] },
    "sepak bola": { ja: "サッカー", like: [["Sepak bola! Di Indonesia, banyak sekali penggemarnya.", "サッカー！インドネシアでもすごく人気だよ。"], ["Kamu bermain atau menonton?", "自分でやる？それとも見る？"]], me: ["Saya lihat saja. Dari jauh.", "見るだけ。遠くから。"], why: ["Terlalu banyak berlari.", "走るのが多すぎるから。"] },
    "bulu tangkis": { ja: "バドミントン", like: [["Bulu tangkis juga populer di Indonesia. Banyak pemain hebat.", "バドミントンもインドネシアですごく人気。強い選手がたくさんいる。"], ["Kamu bisa bermain?", "できる？"]], me: ["Saya tidak bisa. Tapi kelihatannya seru.", "できない。でも、たのしそう。"], why: ["Cepat sekali.", "動きが速いから。"] },
    membaca: { ja: "読書", like: [["Sama! Buku apa yang sedang kamu baca?", "いっしょ！いまなんの本を読んでる？"], ["Membaca itu menyenangkan. Kamu bisa pergi ke mana saja.", "読書はいいよね。どこにでも行ける。"]], me: ["Tentu. Itu pekerjaan saya.", "もちろん。それがわたしの仕事。"], why: ["Setiap buku seperti pintu.", "本は一冊ずつ、ドアみたいだから。"] },
    menggambar: { ja: "絵をかくこと", like: [["Gambar apa yang biasa kamu buat?", "いつもどんな絵をかくの？"], ["Keren. Suatu hari, saya mau lihat.", "いいな。いつか、見せてほしい。"]], me: ["Saya tidak pandai. Tapi saya suka melihatnya.", "うまくないけど、見るのは好き。"], why: ["Ada cerita di dalam gambar.", "絵の中には、物語があるから。"] },
    tidur: { ja: "ねること", like: [["Sama. Tidur itu nikmat.", "いっしょ。ねるのって、さいこうだよね。"], ["Jam berapa kamu tidur?", "何時にねるの？"]], me: ["Suka sekali. Tapi sering susah tidur.", "大好き。でも、なかなかねむれない。"], why: ["Banyak buku yang mau dibaca.", "読みたい本がたくさんあるから。"] },
    hujan: { ja: "雨", like: [["Hujan, ya. Suaranya menenangkan.", "雨。音がおちつくよね。"], ["Kamu suka mendengarkan hujan sambil apa?", "雨の音をきくとき、何してる？"]], me: ["Suka sekali.", "大好き。"], why: ["Suaranya seperti musik yang pelan.", "ゆっくりした音楽みたいだから。"] },
    bunga: { ja: "花", like: [["Bunga itu cantik. Bunga apa?", "花はきれいだよね。なんの花？"], ["Di Indonesia ada bunga melati. Harum sekali.", "インドネシアにはジャスミン（melati）があるよ。すごくいい香り。"]], me: ["Suka. Bunga yang mekar di malam hari paling cantik.", "好き。夜に咲く花がいちばんきれい。"], why: ["Tenang dan harum.", "静かで、いい香りだから。"] },
    pantai: { ja: "海", like: [["Pantai! Indonesia punya banyak pantai yang indah.", "海！インドネシアにはきれいな海岸がたくさんあるよ。"], ["Kamu suka pantai saat siang atau malam?", "昼の海と夜の海、どっちが好き？"]], me: ["Saya belum pernah ke sana. Tapi saya ingin melihat bulan di atas laut.", "行ったことない。でも、海の上の月を見てみたい。"], why: ["Katanya sangat indah.", "とてもきれいらしいから。"] },
    angin: { ja: "風", like: [["Angin itu sejuk.", "風はすずしくて気持ちいいよね。"]], me: ["Suka. Tapi bukunya bisa terbang.", "好き。でも、本が飛んじゃう。"], why: ["Halamannya jadi berantakan.", "ページがばらばらになるから。"] },
    malam: { ja: "夜", like: [["Kamu suka malam? Sama dengan saya.", "夜が好きなんだ。わたしと同じ。"], ["Malam itu tenang. Kamu biasanya melakukan apa?", "夜は静かでいいよね。いつも何してる？"]], me: ["Suka sekali.", "大好き。"], why: ["Tenang, dan tidak ada yang mengganggu.", "静かで、じゃまされないから。"] },
    bulan: { ja: "月", like: [["Bulan? Itu nama saya.", "月？……わたしの名前だ。"], ["Kamu suka melihat bulan?", "月を見るの、好き？"]], me: ["Tentu. Itu nama saya.", "もちろん。名前だし。"], why: ["Dia selalu ada, walaupun sendirian.", "ひとりでも、いつもそこにいるから。"] },
    bintang: { ja: "星", like: [["Bintang itu cantik.", "星、きれいだよね。"], ["Kamu tahu rasi bintang?", "星座は知ってる？"]], me: ["Suka. Tapi bulan lebih.", "好き。でも月のほうが好き。"], why: ["Bulan ada di nama saya.", "わたしの名前に入ってるから。"] },
    ungu: { ja: "むらさき", like: [["Ungu, ya. Itu warna kesukaan saya juga.", "むらさき。わたしの好きな色でもある。"]], me: ["Suka sekali. Warna favorit saya.", "大好き。いちばん好きな色。"], why: ["Warnanya seperti langit sebelum malam.", "夜になる前の空の色だから。"] },
    hitam: { ja: "黒", like: [["Hitam itu keren dan tenang.", "黒はかっこよくて、しずか。"]], me: ["Suka. Hampir semua baju saya hitam.", "好き。服はほとんど黒。"], why: ["Cocok untuk malam.", "夜に合うから。"] },
    putih: { ja: "白", like: [["Putih itu bersih.", "白はきれいだよね。"]], me: ["Biasa saja. Cepat kotor.", "ふつう。すぐよごれるから。"], why: ["Sedikit noda saja kelihatan.", "ちょっとのよごれでも目立つから。"] },
    merah: { ja: "赤", like: [["Merah itu berani. Bendera Indonesia juga merah putih.", "赤は勇気のある色。インドネシアの国旗も赤と白だよ。"]], me: ["Kurang. Terlalu terang.", "あんまり。明るすぎる。"], why: ["Mata saya jadi sakit.", "目がいたくなるから。"] },
    biru: { ja: "青", like: [["Biru itu tenang seperti laut.", "青は海みたいに落ち着くよね。"]], me: ["Suka. Biru tua.", "好き。濃い青。"], why: ["Seperti langit malam.", "夜空みたいだから。"] },
    hijau: { ja: "緑", like: [["Hijau itu segar.", "緑はさわやかだよね。"]], me: ["Suka. Hijau tua, seperti daun.", "好き。葉っぱみたいな深い緑。"], why: ["Menenangkan mata.", "目がやすまるから。"] },
    kuning: { ja: "黄色", like: [["Kuning itu ceria.", "黄色は明るい気分になるね。"]], me: ["Kurang cocok dengan saya.", "わたしにはあんまり似合わない。"], why: ["Terlalu ceria.", "明るすぎるから。"] },
    perpustakaan: { ja: "図書館", like: [["Perpustakaan! Kamu cocok tinggal di sini.", "図書館！ここに住めそうだね。"]], me: ["Tentu. Saya tinggal di sini.", "もちろん。住んでるし。"], why: ["Ada semua yang saya butuhkan.", "必要なものは、ぜんぶあるから。"] },
    taman: { ja: "公園", like: [["Taman itu enak untuk membaca.", "公園は読書にいい場所。"]], me: ["Suka. Malam hari, saat tidak ada orang.", "好き。夜、だれもいないとき。"], why: ["Tenang.", "静かだから。"] },
    pasar: { ja: "市場", like: [["Pasar di Indonesia ramai dan seru.", "インドネシアの市場は、にぎやかでたのしいよ。"]], me: ["Ramai sekali. Saya cepat capek.", "にぎやかすぎる。すぐつかれる。"], why: ["Terlalu banyak orang.", "人が多すぎるから。"] },
    rumah: { ja: "家", like: [["Rumah itu tempat paling nyaman.", "家がいちばんおちつくよね。"]], me: ["Perpustakaan ini rumah saya.", "ここが、わたしの家。"], why: ["Saya jarang keluar.", "あんまり外に出ないから。"] },
    sekolah: { ja: "学校", like: [["Kamu suka sekolah? Hebat.", "学校が好きなんだ。えらい。"], ["Teman-teman di sekolah baik?", "学校の友だちは、やさしい？"]], me: ["Saya tidak pernah ke sekolah. Saya belajar dari buku.", "学校には行ったことない。本で学んだ。"], why: ["Perpustakaan adalah sekolah saya.", "図書室がわたしの学校だから。"] },
    "bahasa inggris": { ja: "英語", like: [["Bahasa Inggris, ya. Berguna sekali.", "英語か。とても役に立つよね。"], ["Mana yang lebih sulit, bahasa Inggris atau bahasa Indonesia?", "英語とインドネシア語、どっちがむずかしい？"]], me: ["Suka. Saya bisa sedikit.", "好き。ちょっとだけできる。"], why: ["Banyak buku ditulis dalam bahasa Inggris.", "英語で書かれた本が多いから。"] },
    teman: { ja: "友だち", like: [["Teman itu penting.", "友だちは大事だよね。"]], me: ["Saya punya sedikit teman. Sekarang ada kamu.", "友だちは少ない。いまは、あなたがいる。"], why: ["Sedikit tapi cukup.", "少ないけど、じゅうぶんだから。"] },
    buku: { ja: "本", like: [["Buku! Kita sama.", "本！いっしょだね。"], ["Buku apa yang paling kamu suka?", "いちばん好きな本は？"]], me: ["Tentu saja.", "もちろん。"], why: ["Setiap buku punya dunia sendiri.", "一冊ごとに、ひとつの世界があるから。"] }
  };
  const keys = Object.keys(K);
  const alt = "[" + keys.join("|") + "]";
  const note = k => k.charAt(0).toUpperCase() + k.slice(1);
  const keyOf = t => { const s = t.join(" "); return keys.filter(k => s.includes(k)).sort((a, b) => b.length - a.length)[0]; };

  const MORE2 = [
    // 好き（語ごとの反応。前に言った好きなものにも触れる）
    { p: [`(saya) (paling|sangat) suka ${alt} (sekali)`, `${alt} (adalah) (kesukaan|favorit) saya`, `(kesukaan|favorit) saya (adalah) ${alt}`], r: (c, t) => {
        const k = keyOf(t), e = K[k], m = mem(), r = pick(e.like);
        const prev = m.likes.filter(x => x !== k);
        let ja = r[1];
        if (prev.length && !/\?$/.test(r[0]) && Math.random() < 0.45) ja += `……そういえば、さっき「${K[pick(prev)].ja}」も好きって言ってたね。`;
        if (!m.likes.includes(k)) { m.likes.push(k); if (m.likes.length > 10) m.likes.shift(); save(); }
        return { id: r[0], ja };
      } },
    // きらい
    { p: [`saya (agak) tidak suka ${alt}`, `saya benci ${alt}`], r: (c, t) => {
        const e = K[keyOf(t)], x = pick([
          ["Kenapa tidak suka? Ceritakan, ya.", `${e.ja}はきらいなんだ。……どうして？`],
          ["Oh. Kalau begitu, apa yang kamu suka?", `そっか、${e.ja}はちょっとなんだね。じゃあ、なにが好き？`],
          ["Setiap orang punya selera sendiri.", "好みは人それぞれだよね。"]]);
        return { id: x[0], ja: x[1] };
      } },
    // Bulan の好み（理由を覚えておいて「kenapa?」に答える）
    { p: [`kamu suka ${alt}`, `apakah kamu suka ${alt}`, `kamu suka ${alt} tidak`, `bagaimana dengan ${alt}`], r: (c, t) => {
        const e = K[keyOf(t)]; mem().why = e.why; return { id: e.me[0], ja: e.me[1] };
      } },
    { p: ["kenapa", "mengapa", "kenapa begitu", "kenapa kamu suka", "kenapa kamu tidak suka", "kenapa kamu suka itu", "kenapa bisa"], r: () => {
        const m = mem(); if (m.why) { const w = m.why; m.why = null; return { id: w[0], ja: w[1] }; }
        return { id: "Kenapa apa? Saya lupa kita bicara apa.", ja: "なんのこと？……なんの話してたか、わすれちゃった。" };
      } },
    // 覚えていること
    { p: ["saya suka apa", "apa yang saya suka", "kamu ingat apa yang saya suka", "kamu ingat saya suka apa"], r: () => {
        const l = mem().likes;
        return l.length ? { id: "", ja: `えっと……${l.map(k => "「" + K[k].ja + "」").join("、")}が好きって言ってた。合ってる？` } : { id: "Belum tahu. Ceritakan, ya.", ja: "まだ知らない。教えて。" };
      } },
    { p: ["kamu ingat nama saya", "siapa nama saya", "nama saya siapa"], r: () => {
        const n = mem().name; return n ? { id: `Nama kamu ${n}.`, ja: `${n}、でしょ。ちゃんと覚えてる。` } : { id: "Belum tahu. Siapa nama kamu?", ja: "まだ聞いてない。名前、なんていうの？" };
      } }
  ];

  // 「X って何？」: 教材の単語ごとに、意味・例文・ひとこと（教材の確認ずみのデータだけ）
  const D = window.LESSON_DATA, seen = new Set(), skipGen = new Set(["question", "grammar", "casual"]);
  const lead = [w => `「${w.w}」は「${w.ja}」だよ。`, w => `${w.w}……「${w.ja}」のこと。`, w => `それは「${w.ja}」。`, w => `「${w.ja}」って意味。`];
  if (D && D.lessons) D.lessons.forEach(l => (l.words || []).forEach(w => {
    const key = String(w.w || "").toLowerCase();
    if (!key || seen.has(key) || skipGen.has(w.gen) || !/^[a-z]+([ -][a-z]+){0,2}$/.test(key) || !w.ja || !w.ex) return;
    seen.add(key);
    MORE2.push({ p: [`${key} itu apa`, `apa itu ${key}`, `apa arti ${key}`, `arti ${key} apa`, `${key} artinya apa`, `apa artinya ${key}`], r: () => {
      const L = pick(lead)(w); return { id: w.ex, ja: `${L}${w.note ? w.note + "。" : ""}たとえば「${w.exJa}」` };
    } });
  }));

  // 名前を覚える（もとの「nama saya *」の返事をそのまま使い、名前だけ記録）
  const nm = CHAT_INTENTS.find(it => it.p.some(x => x.includes("nama saya *")));
  if (nm) { const orig = nm.r; nm.r = (c, t) => { const m = mem(); m.name = chCap(c[0]); save(); return orig(c, t); }; }

  CHAT_INTENTS.unshift(...MORE2);
  CH_INTENT_EX.push(["Kamu suka kucing?", "猫は好き？"], ["Kamu suka roti?", "パンは好き？"], ["Apa itu buku?", "buku って何？"]);
})();
