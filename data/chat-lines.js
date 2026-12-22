/* 月下図書室：会話モードの台本（js/chat-flow.js が使う）
   1行 = [インドネシア語, 日本語, 型, 表情, when, ex, then]（うしろは省略できる）
     型: react 相づち / self 自分の話 / fact 豆知識 / ask 聞き返し / memory 思い出し / open 話し始め / fixed 決まった返事 / end 話題の終わり
     表情: sleepy（ふつうの絵）/ happy / wow
     when: 出す条件（空白区切り。! で「でないとき」）late night morning day evening dawn dark light weekend weekday fri mon sun
           winter spring summer autumn pet rain sakura stars sleepy joy full newmoon streak3 name fact:<キー> camp:<行事>
     ex: true にすると、Bulan はその答えを待つ（ya / tidak / kamu? を文脈で読む）
   置きかえ: {w} 言葉の日本語 {wid} 言葉のインドネシア語 {n} 数 {name} 名前 {pet} ペットの名前 {petid} ペットの名前（ローマ字）{coord} 服 {list} 覚えている好きなもの
   話し方の決まりは docs/bulan-voice.md。相手の言葉を言い直すだけの返事（オウム返し）は書かない。
   配列は「うしろに足す」こと（途中に入れると「もう出した」の記録がずれる）。 */
"use strict";
window.CHAT_LINES = {
  /* ---- 同じ会話で同じことを聞かれたとき（前につける） ---- */
  again: [["", "……さっきも聞いてくれたね。"], ["Lagi?", "また？……いいよ。"], ["", "……うん、何回でも答える。"], ["", "二回目だね。"], ["Hehe.", "……ふふ。気に入った質問なんだ。"], ["", "もう一回。……はい。"], ["", "……さっきと同じ答えになっちゃうけど。"], ["", "あれ、デジャヴ？"]],
  /* ---- 相づち（相手が ya / oke / oh だけのとき） ---- */
  aiz: [["", "……うん。"], ["Hmm.", "……ふむ。"], ["", "……そうそう。"], ["Ya.", "うん。"], ["", "……（うなずいてる）"], ["Oke.", "……了解。"], ["", "……ね。"], ["", "……うんうん。"], ["", "……（紅茶を一口）"], ["", "……ふふ。"]],
  laugh: [["Hehe.", "……ふふ。"], ["", "……いま、ちょっと笑った。"], ["Haha.", "……あはは。めずらしく声が出た。", "", "happy"], ["", "……つられて笑っちゃう。"], ["Lucu, ya.", "おもしろいね。"], ["Wkwk.", "……わたしも、まねしてみた。"]],
  // 話題を変えるときの前置き
  bridge: [["Oh ya,", "……そういえば。"], ["", "ねえ、ひとつ聞いていい？"], ["", "……話、変わるけど。"], ["Omong-omong,", "ところで。"], ["", "……あ、思い出した。"], ["", "ちょっと気になってたんだけど。"], ["", "……ねえ。"], ["Eh,", "そうだ。"]],
  "open.hint": [["", "……下のボタンから選んでもいいよ。"], ["", "なにか話して。……わたしは聞くのが好き。"], ["", "インドネシア語で、なんでもどうぞ。"]],
  /* ---- 直しの前のひとこと ---- */
  "fix.lead": [["", "……おしい。"], ["", "言いたいこと、わかった。"], ["", "……ほとんど合ってる。"], ["", "うん、通じた。……ちょっとだけ直すね。"], ["", "いい感じ。あと少し。"], ["", "……わかるよ。でも、こうするともっといい。"]],
  "fix.leads": [["", "うん。"], ["", "……わかるよ。"], ["", "通じてる。"], ["", "……うん、大丈夫。"], ["", "ちゃんと伝わった。"]],
  // 教材の文を言ったとき（{s} は文の意味）
  "pool.ok": [["", "「{s}」……うん、ちゃんと通じる。"], ["Betul.", "「{s}」。……本で読んだ文だね。"], ["", "……「{s}」。きれいな文。"], ["Bagus.", "「{s}」って意味。合ってる。"], ["", "うん、「{s}」。……よく覚えてたね。"], ["Ya.", "「{s}」。……読んだこと、ちゃんと残ってる。"]],
  /* ---- 一般の返事（言葉についてのデータがないとき） ---- */
  "gen.unk": [["", "……「{wid}」って、まだ知らない言葉。どういう意味？日本語で教えて。"], ["{wid}?", "……はじめて聞いた。日本語だと、なに？"], ["", "「{wid}」……本棚のどこにもない言葉。教えてくれる？"], ["Apa itu {wid}?", "それ、なに？……日本語で教えて。覚えるから。"]],
  "gen.known": [["", "……それの、どんなところが好き？", "ask", "", "", true], ["Kenapa?", "どうして？……聞きたい。", "ask", "", "", true], ["Sejak kapan?", "いつから？", "ask", "", "", true], ["", "ふうん……わたし、それはあまりくわしくない。今度、本で調べてみる。", "self"], ["Menarik.", "……おもしろそう。", "self"], ["", "……覚えておく。あなたのこと、ひとつ知れた。", "self"], ["Sering?", "よくするの？", "ask", "", "", true]],
  "gen.me": [["Hmm, saya tidak tahu.", "……うーん、わからない。考えたことなかった。"], ["Belum pernah coba.", "まだ試したことない。"], ["Mungkin suka.", "……たぶん、好き。"], ["Rahasia.", "……ひみつ。"], ["Biasa saja.", "ふつう、かな。"]],
  "gen.why": [["Hmm… karena saya suka.", "……好きだから。理由は、ないかも。"], ["Tidak tahu. Pokoknya suka.", "わからない。とにかく好き。"], ["Rahasia.", "ひみつ。……なんてね。"], ["Karena tenang.", "静かだから、かな。"], ["", "……なんの話だったっけ。ごめん、ちょっとねむくて。", "self", "sleepy"]],
  // Bulan が話題をきいたとき「Kenapa?」と返されたら（その話題に why がないとき）
  "gen.whyAsk": [["Karena saya mau tahu tentang kamu.", "……あなたのこと、知りたいから。"], ["Saya mau tahu.", "……気になっただけ。"], ["Karena saya suka cerita kamu.", "あなたの話を聞くの、好きだから。"]],
  "gen.dislike": [["Tidak apa-apa. Setiap orang beda.", "大丈夫。好みは人それぞれ。"], ["Saya juga ada yang tidak suka.", "わたしにも、苦手なものある。……朝とか。"], ["Kenapa tidak suka?", "どうして苦手なの？", "ask", "", "", true], ["", "……覚えておく。わたしの前では出さない。"], ["", "……わかる気がする。"]],
  "gen.likeAgain": [["Saya ingat.", "……知ってる。前にも言ってた。", "memory"], ["", "それ、聞いたことある。……ほんとに好きなんだね。", "memory"], ["", "うん、覚えてる。……変わらないね。", "memory"], ["Masih suka, ya.", "……ずっと好きなの、いいな。", "memory"], ["Saya tahu.", "うん、知ってる。……ちゃんとメモしてあるよ。", "memory"], ["", "前にも聞いた。……好きなものが変わらない人、好き。", "memory"]],
  "gen.yes": [["Oh, ya?", "……そうなんだ。", "react"], ["Bagus.", "いいね。", "react"], ["", "……やっぱり。", "react"], ["Wah.", "へえ。……ちょっと意外。", "react"], ["", "うん、そんな気がしてた。", "react"]],
  "gen.no": [["Oh, tidak?", "……ちがうんだ。", "react"], ["", "そっか。", "react"], ["Tidak apa-apa.", "大丈夫。", "react"], ["", "……ふむ。意外。", "react"]],
  "gen.ack": [["", "……うん。"], ["Oke.", "わかった。"], ["", "……なるほど。"], ["", "……覚えておく。"]],
  "gen.dunno": [["Tidak apa-apa.", "わからなくても大丈夫。"], ["", "……じゃあ、考えておいて。今度聞く。"], ["Sama. Saya juga tidak tahu.", "わたしも、わからない。"]],
  "gen.mid": [["Oh, biasa saja.", "ふつう、ね。……それも大事。"], ["", "……ちょうどいいくらい、ってことだね。"], ["Lumayan, ya.", "まあまあ、ね。"]],
  "gen.place.from": [["Jauh dari sini?", "ここから遠い？", "ask", "", "", true], ["", "……そこからも、同じ月が見えるかな。"], ["Saya dari bulan.", "わたしは月から。……なんてね。"], ["", "いつか、その町の話を聞かせて。"], ["Di sana dingin?", "そこ、寒い？", "ask", "", "", true]],
  "gen.place.live": [["Di sana ada perpustakaan?", "そこ、図書館はある？", "ask", "", "", true], ["", "……にぎやかなところ？それとも静か？", "ask", "", "", true], ["Saya tinggal di sini.", "わたしは、ここ。図書室に住んでる。"], ["", "窓から、なにが見える？", "ask", "", "", true], ["", "……いつか地図で探してみる。"]],
  "gen.place.go": [["Hati-hati di jalan.", "気をつけてね。"], ["Dengan siapa?", "だれと行くの？", "ask", "", "", true], ["Asyik!", "いいなあ。……おみやげ話、待ってる。"], ["", "帰ってきたら、どうだったか教えて。"], ["Naik apa?", "なにで行くの？", "ask", "", "", true], ["Kapan?", "いつ行くの？", "ask", "", "", true]],
  "gen.place.went": [["Bagaimana? Seru?", "どうだった？楽しかった？", "ask", "", "", true], ["Ramai?", "混んでた？", "ask", "", "", true], ["", "……いいな。わたしはここから出ないから。"], ["Ceritakan, ya.", "話して。……聞きたい。", "ask", "", "", true], ["Capek?", "つかれた？", "ask", "", "", true]],
  "gen.now": [["Oh, sudah jam segitu.", "……もうそんな時間。"], ["", "時計、見てなかった。……本を読んでると忘れる。"], ["Waktu cepat, ya.", "時間って、はやいね。"], ["", "……教えてくれてありがと。お茶の時間にしよう。"]],
  "gen.parent": [["Mereka baik?", "家の人とは仲いい？", "ask", "", "", true], ["", "……あなたの家の話、もっと聞きたい。", "self"], ["", "やさしそうな気がする。……あなたを見てると。", "self"]],
  "gen.study": [["Bagus. Pelan-pelan saja.", "いいね。ゆっくりでいいよ。"], ["Saya bantu.", "……手伝う。本なら、ここにいっぱいある。"], ["Semangat!", "がんばって。……応援してる。"], ["Kenapa mau belajar itu?", "どうしてそれを勉強したいの？", "ask", "", "", true]],
  "gen.club": [["Seru?", "楽しい？", "ask", "", "", true], ["Setiap hari?", "毎日あるの？", "ask", "", "", true], ["", "……放課後、いそがしそう。"], ["Wah, keren.", "かっこいい。"]],
  /* ---- 数の返事（n: 数の範囲） ---- */
  "num.age": [{ n: [1, 11], id: "Masih kecil, ya.", ja: "……まだ小さい。でも、もうインドネシア語を話してる。" }, { n: [12, 15], id: "", ja: "ちょうど、本がおもしろくなるころ。" }, { n: [12, 15], id: "Masih muda.", ja: "……若い。うらやましい。" }, { n: [16, 99], id: "", ja: "……大人っぽい。" }, { n: [13, 15], id: "", ja: "……中学生。毎日いそがしい時期だね。" }],
  "num.wake": [{ n: [0, 5], id: "Pagi sekali!", ja: "……すごく早い。夜明け前？" }, { n: [5, 6], id: "Kamu bangun pagi sekali!", ja: "早起き。わたしなら、まだ夢の中。" }, { n: [5, 6], id: "", ja: "……そのころ、わたしはやっと本をとじる。" }, { n: [7, 8], id: "", ja: "ちょうどいい時間。朝ごはん、ゆっくり食べられる？", shape: "ask", ex: true }, { n: [7, 8], id: "Bagus.", ja: "いい時間。……わたしには無理だけど。" }, { n: [9, 13], id: "", ja: "……仲間。朝はゆっくりがいいよね。" }, { n: [9, 13], id: "Hari libur?", ja: "お休みの日？", shape: "ask", ex: true }],
  "num.sleep": [{ n: [7, 9], id: "Bagus. Tidur cukup.", ja: "えらい。ちゃんと眠れてる。" }, { n: [10, 11], id: "", ja: "……ちょうどいいかも。わたしはそこからが本番。" }, { n: [10, 11], id: "Mimpi indah, ya.", ja: "……いい夢、見られるといいね。" }, { n: [12, 12], id: "Malam sekali!", ja: "……夜ふかし。わたしと同じ。" }, { n: [1, 4], id: "Malam sekali!", ja: "……そんなに遅く？ 朝、起きられる？", shape: "ask", ex: true }, { n: [0, 999], id: "", ja: "……覚えておく。その時間には、話しかけないようにする。" }],
  "num.family": [{ n: [1, 2], id: "", ja: "……少人数。静かでいいね。" }, { n: [3, 4], id: "", ja: "ちょうどいい人数。……夕ごはん、にぎやか？", shape: "ask", ex: true }, { n: [5, 30], id: "Ramai sekali!", ja: "にぎやかそう。……わたしの図書室とは正反対。" }, { n: [0, 999], id: "Saya tinggal sendiri.", ja: "わたしは、ひとりと本たち。" }],
  "num.gen": [{ n: [0, 9999], id: "", ja: "……うん、覚えておく。" }],
  /* ---- 誕生日 ---- */
  "bday.now": [["Bulan ini? Selamat ulang tahun!", "今月！……おめでとう。もうすぐ？それとも、もう過ぎた？", "self", "wow"], ["", "……今月だったの？ 早く言って。ケーキ、ないよ。", "self", "wow"]],
  "bday.soon": [["Sebentar lagi!", "もうすぐだね。……カレンダーに印つけておく。", "self", "happy"], ["", "あと少し。……楽しみだね。", "self", "happy"]],
  "bday.far": [["Masih lama.", "まだ先だね。……そのころには、もっと話せるようになってる。"], ["", "覚えておく。……忘れたら、怒っていいよ。"], ["", "……その季節、好き。"]],
  /* ---- 気分（相手が「ねむい」「つかれた」…と言ったとき） ---- */
  "feel.mengantuk": [["Saya juga.", "……わたしも。ふたりでねむいね。", "self", "sleepy"], ["Tidur dulu?", "少し寝る？……起きたら、また話そう。", "ask", "", "", true], ["", "あくび、うつった。……ふぁ。", "self", "sleepy"], ["Minum teh, yuk.", "お茶、飲もう。……目が覚めるかも。"], ["", "……今日はここまでにする？ 本は逃げないから。"]],
  "feel.capek": [["Istirahat dulu, ya.", "……少し休もう。がんばりすぎ。"], ["Hari ini sibuk?", "今日、いそがしかった？", "ask", "", "", true], ["", "えらかったね。……今日はもう、ゆっくりしていいよ。"], ["Mau minum teh?", "紅茶、いれようか。……飲めないけど、気持ちだけ。"], ["", "……ここ、座っていいよ。ふかふかの椅子。"]],
  "feel.lelah": [["Istirahat dulu, ya.", "……少し休もう。"], ["Kenapa lelah?", "なにがあったの？", "ask", "", "", true], ["", "おつかれさま。……今日は1問だけでいいよ。"]],
  "feel.lapar": [["Ayo makan.", "なにか食べてきて。……待ってる。"], ["Mau makan apa?", "なに食べたい？", "ask", "", "", true], ["", "……わたしも、ちょっとおなかすいた。パン、あるかな。"], ["", "おなかの音、ここまで聞こえた。……うそ。"]],
  "feel.haus": [["Minum air, ya.", "お水、飲んできて。"], ["", "……のど、からから？ お茶でもいいよ。"], ["Air atau teh?", "お水？それともお茶？", "ask", "", "", true]],
  "feel.sedih": [["Ada apa?", "……どうしたの？話したくなかったら、いいよ。", "ask", "", "", true], ["", "……そばにいるよ。"], ["Tidak apa-apa.", "大丈夫。……今日は、ここでゆっくりしていこう。"], ["", "悲しい日は、静かな本がいいよ。……いっしょに読もう。"]],
  "feel.senang": [["Wah, ada apa?", "なにかいいことあった？", "ask", "happy", "", true], ["Saya juga senang.", "あなたがうれしいと、わたしもうれしい。", "self", "happy"], ["", "……いい顔してる、気がする。", "self", "happy"]],
  "feel.bahagia": [["Syukurlah.", "……よかった。その気持ち、大事にしてね。", "self", "happy"], ["Ada kabar baik?", "いい知らせ？", "ask", "happy", "", true]],
  "feel.gembira": [["Wah!", "……楽しそう。なにがあったの？", "ask", "happy", "", true], ["", "うれしい日だね。……わたしまで元気になる。", "self", "happy"]],
  "feel.bosan": [["Ayo baca buku baru.", "……じゃあ、新しい本を読もう。"], ["Mau main?", "なにか遊ぶ？", "ask", "", "", true], ["", "退屈な日もいいよ。……わたしは毎日そう。"]],
  "feel.marah": [["Ada apa?", "……なにがあったの？", "ask", "", "", true], ["Tarik napas pelan-pelan.", "……深呼吸。ゆっくりね。"], ["", "怒っていいよ。……でも、あとで少し休もう。"]],
  "feel.kesal": [["Kenapa?", "……どうしたの？", "ask", "", "", true], ["", "……もやもやする日、あるよね。"]],
  "feel.takut": [["Tidak apa-apa. Saya di sini.", "大丈夫。わたしがいる。"], ["Takut apa?", "なにがこわいの？", "ask", "", "", true], ["", "……こわいときは、明るい本を読もう。"]],
  "feel.sakit": [["Cepat sembuh, ya.", "はやくよくなってね。"], ["Sudah minum obat?", "薬は飲んだ？", "ask", "", "", true], ["", "……今日は無理しないで。勉強はお休みでいい。"]],
  "feel.semangat": [["Semangat!", "その調子。……わたしも起きる。", "self", "happy"], ["", "やる気の日だね。……本、どれにする？", "self", "happy"]],
  "feel.gen": [["", "……教えてくれて、ありがと。"]],
  /* ---- 名前 ---- */
  "name.new": [["Halo, {name}! Senang bertemu dengan kamu.", "よろしくね、{name}。会えてうれしい。", "self", "happy"], ["{name}? Nama yang bagus.", "……いい名前。", "self", "happy"], ["Halo, {name}. Saya Bulan.", "よろしく、{name}。わたしは Bulan。月って意味。"], ["", "……覚えた。もう忘れない。", "self"]],
  "name.again": [["Saya ingat, {name}.", "知ってる。ちゃんと覚えてる。", "memory"], ["", "……前にも教えてくれた。忘れてないよ。", "memory"], ["Ya, {name}.", "うん。……知ってる。", "memory"]],
  /* ---- 覚えていること ---- */
  "mem.likes": [["", "えっと……{list}。合ってる？", "memory"], ["Saya ingat.", "覚えてる。{list}が好きって言ってた。", "memory"], ["", "……{list}。ちゃんとメモしてある。", "memory"]],
  "mem.none": [["Belum tahu. Ceritakan, ya.", "まだ知らない。教えて。"], ["", "……まだ、あまり聞いてない。好きなもの、教えて？"]],
  "mem.name": [["Nama kamu {name}.", "ちゃんと覚えてる。", "memory"], ["{name}.", "……忘れるわけない。", "memory"]],
  "mem.noname": [["Belum tahu. Siapa nama kamu?", "まだ聞いてない。名前、なんていうの？"], ["", "……まだ教えてもらってない。本当の名前じゃなくてもいいよ。"]],
  /* ---- わからなかったとき ---- */
  "nu.near": [["", "……こういう意味？"], ["", "えっと……これのことかな。"], ["", "……近いのは、このへん？"], ["", "うーん。こう言いたかった？"]],
  "nu.gloss": [["", "……1つずつ見ると、こういう言葉。"], ["", "言葉はぜんぶわかる。並べると、こう。"]],
  "nu.none": [["", "……ごめん、まだうまく答えられない。下のボタンの文から話してみて。"], ["", "うーん……わたしの知らない話みたい。別の言い方で言ってみて。"], ["", "……むずかしい。もう少し短い文だと、わかるかも。"]],
  "ja.near": [["", "日本語だね。インドネシア語だと、こう言うよ。"], ["", "……インドネシア語にすると、このへん。"], ["", "日本語でもわかるけど……こう言ってみて。"]],
  "ja.none": [["", "……日本語だね。インドネシア語で書いてみて。わからない言葉は、ノートの単語帳で探せるよ。"], ["", "インドネシア語で、挑戦してみて。……まちがえても直すから。"]],
  /* ---- 話題モードのほめ言葉・終わり ---- */
  "praise.first": [["Bagus!", "……ばっちり。"], ["Betul!", "うん、完ぺき。"], ["Bagus sekali!", "すごい。そのとおり。", "react", "wow"], ["Hebat!", "……一回で言えた。えらい。", "react", "happy"], ["Pintar!", "かしこい。……わたしより上手かも。", "react", "happy"], ["Sempurna.", "……完ぺき。"], ["Betul sekali.", "……そう、それ。"]],
  "praise.ok": [["Betul!", "うん、それでいい。"], ["Ya!", "できた。"], ["", "うん、合ってる。"], ["Bagus.", "……言えたね。"], ["Nah, itu dia.", "……そう、それ。"]],
  "scene.perfect": [["Bagus sekali!", "全部ひとりで言えた。……すごい。", "end", "wow"], ["Hebat!", "一回も迷わなかった。……びっくり。", "end", "wow"], ["Sempurna!", "……完ぺき。今日はいい日。", "end", "happy"]],
  "scene.end": [["Terima kasih.", "おしゃべり、ありがとう。たのしかった。"], ["Sampai nanti.", "また話そう。……今度はもっと長く。"], ["Terima kasih, ya.", "ありがと。……声、聞けてよかった。"], ["", "おつかれさま。……ちょっとずつ、上手になってる。"]]
};

/* ---- 自由おしゃべりを開いたときの話し始め ---- */
window.CHAT_OPEN = {
  "again.today": [["Halo lagi.", "……また来た。うれしい。", "", "happy"], ["Kamu kembali!", "おかえり。……さっきぶり。", "", "happy"], ["", "今日二回目。……ひまなの？ なんてね。"], ["Lagi?", "また来てくれた。……紅茶、まだあったかいよ。"]],
  return: [["Selamat datang kembali.", "……おかえり。待ってた。", "", "happy"], ["Lama tidak bertemu.", "ひさしぶり。……元気だった？", "", "happy", "", true], ["", "あ……来た。本の整理しながら、待ってた。"], ["Rindu.", "……ちょっと、さみしかった。"]],
  "time.dawn": [["Masih gelap.", "……まだ暗いね。こんな時間に、どうしたの？"], ["", "夜明け前。……一番静かな時間。"]],
  "time.morning": [["Selamat pagi…", "……おはよう。朝は、にがて。", "", "sleepy"], ["Pagi.", "おはよ。……まだ半分寝てる。", "", "sleepy"], ["", "朝から来てくれたの？……えらい。"], ["Sudah sarapan?", "朝ごはん、食べた？", "", "", "", true]],
  "time.day": [["Selamat siang.", "こんにちは。……お昼でも、ここは少し暗い。"], ["", "お昼の図書室。……あんまり人、来ないんだ。"], ["Sudah makan siang?", "お昼ごはん、食べた？", "", "", "", true]],
  "time.evening": [["Selamat sore.", "夕方だね。……空の色が変わる時間、好き。"], ["Baru pulang?", "帰ってきたところ？", "", "", "", true], ["", "……そろそろ、ランプをつけようかな。"]],
  "time.night": [["Selamat malam.", "こんばんは。……やっと、わたしの時間。", "", "happy"], ["", "夜だね。……本のページが、いちばんきれいに見える時間。"], ["Sudah makan malam?", "晩ごはん、食べた？", "", "", "", true]],
  "time.late": [["Masih bangun?", "……まだ起きてる？ わたしは起きてる。", "", "", "", true], ["", "こんな時間。……ちょっとだけ話して、寝ようね。", "", "sleepy"], ["Selamat malam.", "……夜ふかし仲間だね。"]],
  "weekday.0": [["", "日曜日。……あしたからまた学校？", "", "", "", true]],
  "weekday.1": [["", "月曜日。……一週間のはじまり。ゆっくりいこう。"]],
  "weekday.2": [["Hari Selasa.", "火曜日。……地味な曜日だけど、好き。"]],
  "weekday.3": [["", "水曜日。週のまんなか。……あと半分。"]],
  "weekday.4": [["", "木曜日。……あとちょっとで週末。"]],
  "weekday.5": [["Hari Jumat!", "金曜日。……あしたは休み？", "", "happy", "", true]],
  "weekday.6": [["Hari Sabtu.", "土曜日。……今日はなにしてた？", "", "", "", true]],
  season: [["Dingin, ya.", "……寒いね。毛布、持ってきた。", "", "", "winter"], ["", "冬の夜は長いから……本がたくさん読める。", "", "", "winter"], ["", "春だね。……窓の外、なにか咲いてる？", "", "", "spring", true], ["Panas, ya.", "暑い……図書室は少しすずしいよ。", "", "", "summer"], ["", "秋。……読書の季節。わたしは一年中だけど。", "", "", "autumn"]],
  theme: [["Hujan, ya.", "……雨の音。今日みたいな夜、好き。", "", "", "rain"], ["", "桜の花びら、また入ってきた。……きれい。", "", "", "sakura"], ["", "星がよく見える。……流れ星、見た？", "", "", "stars", true]],
  coord: [["Baju baru?", "……その服、着てくれてる。どう？似合う？", "", "happy", "", true], ["", "今日は{coord}。……ちょっと気に入ってる。", "", "happy"]],
  pet: [["", "{pet}が、さっきからあなたを待ってた。", "", "", "pet"], ["", "……{pet}、いま寝てる。静かに話そう。", "", "", "pet"], ["", "{pet}がひざに乗ってきた。……重い。", "", "", "pet"]],
  "camp.xmas": [["Selamat Natal!", "メリークリスマス。……図書室にも、小さいツリー。", "", "happy"], ["", "クリスマスが近い。……プレゼント、なにがほしい？", "", "", "", true], ["", "……今日はクリスマスの本を読もう。"]],
  "camp.ny": [["Selamat Tahun Baru!", "あけましておめでとう。……今年もよろしく。", "", "happy"], ["", "新しい年。……今年やりたいこと、ある？", "", "", "", true], ["", "お正月。……おもち、食べた？", "", "", "", true]],
  "camp.vd": [["", "バレンタインが近い。……チョコ、好き？", "", "", "", true], ["", "……今日は、ちょっとだけ甘いにおいがする。"]],
  "md.08-17": [["Dirgahayu Indonesia!", "今日はインドネシアの独立記念日。……8月17日。", "", "happy"]],
  "md.07-07": [["", "七夕。……願いごと、書いた？", "", "", "", true]]
};

/* ---- 思い出し（前に聞いたことに、別の日にひとことだけ触れる） ----
   fact: 覚えていることのキー / v: その値のときだけ / age: 何日前から何日前まで / cool: 同じことに触れない日数 / ex: 答えを待つ */
window.CHAT_RECALL = [
  { fact: "mood", v: "mengantuk", age: [1, 2], ex: true, say: [["Kemarin kamu mengantuk. Sekarang?", "昨日ねむいって言ってたけど、今日は？"], ["", "……昨日はねむそうだった。ちゃんと寝た？"]] },
  { fact: "mood", v: "capek", age: [1, 2], ex: true, say: [["Kemarin kamu capek. Hari ini bagaimana?", "昨日つかれたって言ってたけど、今日はどう？"], ["", "……昨日、つかれてたよね。少しは休めた？"]] },
  { fact: "mood", v: "lelah", age: [1, 2], ex: true, say: [["Sudah tidak lelah?", "……昨日の疲れ、とれた？"]] },
  { fact: "mood", v: "sedih", age: [1, 3], ex: true, say: [["", "……このあいだ、悲しいって言ってた。いまは、大丈夫？"], ["Sudah lebih baik?", "少しは、よくなった？"]] },
  { fact: "mood", v: "sakit", age: [1, 4], ex: true, say: [["Sudah sembuh?", "具合、よくなった？"], ["", "……このあいだ具合わるいって言ってた。もう平気？"]] },
  { fact: "mood", v: "senang", age: [1, 2], say: [["", "昨日はうれしそうだった。……今日もいい日だといいね。"]] },
  { fact: "mood", v: "bosan", age: [1, 3], say: [["", "このあいだ退屈って言ってたから……新しい本、出しておいた。"]] },
  { fact: "like", age: [2, 30], ex: true, say: [["Kamu masih suka {wid}?", "……{w}、まだ好き？"], ["", "このあいだ{w}の話をしてから、ちょっと気になってる。最近どう？"], ["", "{w}のこと、考えてた。……あなたが好きって言ってたから。"]] },
  { fact: "pet", age: [2, 60], ex: true, say: [["Hewan kamu sehat?", "……おうちの子、元気？"], ["", "……あなたの{w}は、いまなにしてる？"]] },
  { fact: "wake", age: [1, 10], ex: true, say: [["Hari ini bangun pagi?", "今日も早起きした？"]] },
  { fact: "food", age: [2, 30], ex: true, say: [["", "このあいだの{w}、最近食べた？"]] },
  { fact: "drink", age: [2, 30], ex: true, say: [["", "今日も{w}、飲んだ？"]] },
  { fact: "color", age: [3, 60], say: [["", "……今日読んだ本の表紙、{w}だった。あなたのこと思い出した。"]] },
  { fact: "hobby", age: [2, 30], ex: true, say: [["", "最近も、{w}してる？"]] },
  { fact: "subject", age: [2, 30], ex: true, say: [["", "{w}の授業、最近どう？"]] },
  { fact: "club", age: [2, 30], ex: true, say: [["", "部活、最近どう？"]] },
  { fact: "dream", age: [3, 90], say: [["", "……あなたの夢のこと、ときどき考える。応援してる。"]] },
  { fact: "dislike", age: [3, 30], say: [["", "……このあいだ苦手って言ってたもの、今日は出さないでおいた。"]] }
];

/* ---- 前からある返事の言いかえ（キー = その型の最初のパターン） ---- */
window.CHAT_IVAR = {
  "halo": [["Halo!", "……こんにちは。"], ["Hai.", "……あ、来た。"], ["Halo. Apa kabar?", "こんにちは。元気？", "ask", "", "", true], ["Halo, halo.", "はい、はい。……聞こえてる。"], ["Hai! Ada apa?", "どうしたの？", "ask", "", "", true]],
  "apa kabar (kamu)": [["Baik. Kamu?", "元気。あなたは？", "ask", "", "", true], ["Baik, terima kasih.", "元気だよ、ありがとう。……ちょっとねむいけど。"], ["Lumayan. Sedikit mengantuk.", "まあまあ。……ちょっとねむい。", "self", "sleepy"], ["Baik sekali hari ini.", "今日は、わりと元気。……めずらしく。", "self", "happy"], ["Baik. Tadi saya membaca buku bagus.", "元気。さっき、いい本を読んだ。"], ["Mengantuk, tapi baik.", "……ねむい。でも元気。", "self", "sleepy", "late"]],
  "bagaimana kabar kamu": [["Baik. Kamu bagaimana?", "元気。あなたは？", "ask", "", "", true], ["Lumayan.", "まあまあ。……紅茶があれば、元気。"], ["Baik sekali. Kamu datang.", "とても元気。あなたが来たから。", "self", "happy"], ["Sedikit mengantuk.", "……ちょっとねむい。いつものこと。", "self", "sleepy"]],
  "(saya) baik (terima kasih)": [["Syukurlah.", "……よかった。"], ["", "それはよかった。"], ["Bagus.", "うん、なによりだね。"], ["Syukurlah. Hari ini ada apa?", "よかった。今日はなにかあった？", "ask", "", "", true]],
  "kabar saya baik": [["Syukurlah.", "……よかった。"], ["Bagus.", "なによりだね。"], ["", "元気なのが一番。……わたしも少し元気になる。", "self", "happy"]],
  "saya kurang baik": [["Ada apa?", "……どうしたの？", "ask", "", "", true], ["Istirahat dulu, ya.", "少し休んで。"], ["", "……今日は無理しないでね。"]],
  "kamu bagaimana": [["Saya baik-baik saja.", "わたしは元気。"], ["Sedikit mengantuk.", "……ちょっとねむい。いつものこと。", "self", "sleepy"], ["Baik. Senang kamu datang.", "元気。あなたが来たから。", "self", "happy"]],
  "terima kasih (banyak)": [["Sama-sama.", "どういたしまして。"], ["Sama-sama. Kapan saja.", "どういたしまして。いつでも。"], ["", "……ふふ。お礼を言われるの、好き。", "self", "happy"], ["Tidak apa-apa.", "いいの、いいの。"]],
  "terima kasih (banyak) (ya|bulan)": [["Sama-sama.", "どういたしまして。"], ["Sama-sama. Kapan saja.", "いつでも。"], ["", "……ふふ。どういたしまして。", "self", "happy"]],
  "sama-sama": [["Sama-sama.", "……お互いさま、だね。"], ["", "……うん。"], ["Hehe.", "ふふ。"]],
  "selamat (datang)": [["Terima kasih.", "……ありがと。"], ["", "……ここ、わたしの図書室なんだけど。ふふ。"]],
  "sampai nanti": [["Sampai jumpa lagi!", "またね。……待ってる。"], ["Sampai nanti.", "また、あとで。"], ["Dadah.", "ばいばい。……また来てね。"], ["Hati-hati, ya.", "気をつけてね。"], ["Sampai jumpa. Mimpi indah.", "またね。いい夢を。", "", "", "dark"]],
  "sampai jumpa (lagi|besok)": [["Sampai jumpa!", "またね。"], ["Sampai jumpa lagi.", "また来てね。……待ってる。"], ["Sampai besok.", "また明日。"], ["Dadah!", "ばいばい。"], ["Selamat tidur.", "おやすみ。……いい夢を。", "", "sleepy", "dark"]],
  "sampai besok": [["Sampai besok.", "また明日。……待ってる。"], ["Besok, ya.", "あした、ね。"], ["Sampai besok. Jangan lupa, ya.", "また明日。……忘れないでね。"]],
  "maaf": [["Tidak apa-apa.", "大丈夫だよ。"], ["Tidak apa-apa, kok.", "気にしないで。"], ["", "……怒ってないよ。"]],
  "mohon maaf": [["Tidak apa-apa.", "大丈夫だよ。"], ["", "……気にしてないよ。"], ["Tidak apa-apa, kok.", "ほんとに、大丈夫。"]],
  "permisi": [["Silakan.", "どうぞ。"], ["Ya, silakan masuk.", "はい、どうぞ入って。"]],
  "silakan": [["Terima kasih.", "ありがと。"], ["", "……では、遠慮なく。"]],
  "siapa nama kamu": [["Nama saya Bulan.", "わたしの名前は Bulan。月って意味。"], ["Saya Bulan.", "Bulan。……前にも言ったかも。"], ["Bulan. Seperti bulan di langit.", "Bulan。空の月と同じ。"], ["Nama saya Bulan. Kamu?", "Bulan。あなたは？", "ask"]],
  "senang bertemu dengan kamu (juga)": [["Saya juga.", "わたしも。"], ["Saya juga senang.", "……わたしも、うれしい。", "", "happy"], ["", "……てれる。"]],
  "kamu dari mana": [["Saya dari bulan.", "わたしは月から来た。……なんてね。"], ["Rahasia.", "……ひみつ。でも、遠いところ。"], ["Dari perpustakaan ini.", "この図書室から。……ずっと、ここ。"]],
  "kamu tinggal di mana": [["Saya tinggal di perpustakaan.", "わたしは図書室に住んでる。"], ["Di sini. Di antara buku.", "ここ。本のあいだ。"], ["Di lantai atas perpustakaan.", "図書室の上の階。……屋根裏、けっこう好き。"]],
  "berapa umur kamu": [["Rahasia.", "……ひみつ。図書室の本と同じくらい、かも。"], ["Hmm, saya lupa.", "……忘れちゃった。数えるの、めんどう。"], ["Sama dengan bulan.", "月と同じくらい。……なんてね。"]],
  "kamu suka apa": [["Saya suka buku.", "本が好き。……あと、月と夜。"], ["Saya suka teh dan hujan.", "紅茶と雨。……静かなものが好き。"], ["Kucing. Dan buku.", "猫。それと本。"], ["Saya suka malam.", "夜が好き。……昼はちょっと、まぶしい。"]],
  "warna favorit kamu apa": [["Warna favorit saya ungu.", "むらさき。"], ["Ungu. Seperti langit malam.", "むらさき。夜の空みたいな色。"], ["Ungu. Kamu?", "むらさき。あなたは？", "ask"]],
  "hobi kamu apa": [["Hobi saya membaca.", "わたしの趣味は読書。"], ["Membaca. Dan tidur.", "読書。……あと、昼寝。"], ["Membaca buku di malam hari.", "夜に本を読むこと。"], ["Membaca. Hobi kamu apa?", "読書。あなたは？", "ask"]],
  "kamu sudah makan": [["Belum.", "まだ。……本を読んでたら忘れてた。"], ["Sudah. Roti.", "食べた。パン。"], ["Belum. Nanti saja.", "まだ。……あとで。"], ["Sudah, tadi. Kamu?", "さっき食べた。あなたは？", "ask", "", "", true]],
  "kamu sedang apa": [["Saya sedang membaca.", "本を読んでるところ。"], ["Saya sedang minum teh.", "紅茶を飲んでる。"], ["Sedang bicara dengan kamu.", "あなたと話してる。……見ればわかるでしょ。"], ["Saya sedang merapikan buku.", "本の整理中。"], ["Tidak ada. Hanya duduk.", "なにも。……座ってるだけ。", "", "sleepy"]],
  "(saya) suka kamu": [["Terima kasih.", "……ありがと。ちょっと、てれる。", "", "happy"], ["Saya juga suka kamu.", "……わたしも。あなたと話すの、好き。", "", "happy"], ["", "……急にどうしたの。うれしいけど。", "", "wow"]],
  "ya": [["", "……うん。"], ["Oke.", "わかった。"], ["", "……そう。"]],
  "(halo|hai) bulan": [["Halo. Ada apa?", "うん、なあに？"], ["Ya?", "……呼んだ？"], ["Hm?", "……はい、ここにいる。"], ["Ada apa?", "どうしたの？"]],
  "selamat datang kembali": [["Terima kasih.", "……ただいま、じゃなくて。おかえり、はわたしが言うほう。"], ["Capek?", "おかえり。……つかれた？", "ask", "", "", true], ["", "……おかえり。待ってた。", "", "happy"]],
  "mimpi indah": [["Mimpi indah juga.", "あなたも、いい夢を。"], ["Selamat tidur.", "おやすみ。"]],
  "semangat": [["Semangat!", "……がんばろう。"], ["Kamu juga!", "あなたもね。"], ["Ya. Semangat.", "うん。……ちょっとだけ、がんばる。"]],
  "saya orang jepang": [["Jepang itu jauh?", "日本って、ここから遠い？", "ask", "", "", true], ["Saya suka bahasa Jepang.", "日本語、きれいな言葉だと思う。"], ["", "日本の本も、この図書室にあるよ。"]],
  "saya (sedang) belajar bahasa indonesia": [["Hebat! Semangat, ya.", "えらい。がんばって。……わたしもつきあう。"], ["Sudah lama?", "もう長いの？", "ask", "", "", true], ["", "……毎日少しずつ、ちゃんと上手になってる。"], ["Saya bantu.", "手伝うよ。……それが図書室の仕事。"]],
  "bahasa indonesia saya (belum|tidak) bagus": [["Tidak apa-apa. Pelan-pelan saja.", "大丈夫。ゆっくりでいいよ。"], ["", "……ちゃんと通じてるよ。わたしが証人。"], ["Kamu sudah bisa banyak.", "もうたくさん話せてる。"]],
  "saya tidak (bisa) mengerti": [["Tidak apa-apa. Pelan-pelan.", "大丈夫。ゆっくりいこう。"], ["", "……どこがわからない？ 単語？", "ask", "", "", true], ["", "「訳」のボタンを押すと、日本語が出るよ。"]],
  "saya tidak tahu": [["Tidak apa-apa.", "知らなくても大丈夫。"], ["Sama. Saya juga.", "わたしも知らない。"], ["", "……じゃあ、いっしょに調べよう。"]],
  "kapan ulang tahun kamu": [["Rahasia.", "……ひみつ。"], ["Saya lupa.", "忘れちゃった。……本当に。"], ["Mungkin waktu bulan purnama.", "たぶん、満月の日。"], ["Rahasia. Ulang tahun kamu kapan?", "ひみつ。あなたは？", "ask"]],
  "kamu tidur jam berapa": [["Saya tidur larut malam.", "夜ふかしだよ。……ほとんど朝。"], ["Kalau matahari terbit.", "お日さまが出るころ。"], ["Saya tidak tahu. Saya tidur di atas buku.", "わからない。いつも本の上で寝ちゃう。"]],
  "kamu bangun jam berapa": [["Siang. Saya tidak suka pagi.", "お昼。朝はにがて。"], ["Jam dua belas, mungkin.", "12時……たぶん。"], ["Kalau kamu datang.", "あなたが来たとき。"]],
  "kamu punya [kakak|adik|saudara]": [["Tidak. Saya sendiri.", "いない。……ひとり。"], ["Buku-buku ini saudara saya.", "ここの本たちが、きょうだい。"], ["Tidak. Kamu punya?", "いない。あなたは？", "ask", "", "", true]],
  "kamu punya (hewan peliharaan|kucing)": [["Ya, kucing hitam. Namanya Malam.", "うん、黒猫。名前は Malam。"], ["Punya. Dia suka tidur di rak buku.", "いるよ。本棚の上で寝るのが好き。"], ["Ya. {petid} ada di sini.", "うん。{pet}もここにいる。", "", "", "pet"]],
  "saya (murid|pelajar|siswa) (smp)": [["Kelas berapa?", "何年生？", "ask", "", "", true], ["Sekolah menyenangkan?", "学校、楽しい？", "ask", "", "", true], ["", "……制服、似合いそう。"]],
  "cuaca hari ini bagaimana": [["Di sini selalu malam.", "ここは、いつも夜。……天気は窓の絵しだい。"], ["Saya tidak tahu. Jendela saya kecil.", "わからない。窓が小さいから。"], ["Hujan, mungkin.", "……雨、かな。音がする。", "", "", "rain"], ["Cerah. Bintang banyak.", "晴れ。星がいっぱい。", "", "", "stars"], ["Bagaimana di sana?", "そっちは？", "ask", "", "", true]],
  "saya suka hujan": [["Saya juga suka hujan.", "わたしも。雨の音、落ちつく。"], ["Hujan dan buku, cocok.", "雨と本は、相性がいい。"], ["Kenapa suka?", "どうして好き？", "ask", "", "", "hujan"]],
  "buku favorit kamu apa": [["Rahasia.", "……ひみつ。ありすぎて選べない。"], ["Buku tentang bulan.", "月の本。……そのまんま？"], ["Kamus.", "辞書。……ほんとだよ。"]],
  "kamu suka belajar": [["Suka. Belajar itu tenang.", "好き。勉強って、静かでいい。"], ["Kadang-kadang.", "ときどき。……ねむくなるけど。"]],
  "ayo (kita) belajar": [["Ayo!", "うん、やろう。……どの本にする？"], ["Ayo. Pelan-pelan saja.", "やろう。ゆっくりね。"]],
  "ayo (kita) main": [["Main apa?", "なにして遊ぶ？", "ask", "", "", true], ["Ayo. Tapi saya kalah terus.", "いいよ。……でも、わたし弱いよ。"]],
  "saya kesepian": [["Saya di sini.", "……わたしがいるよ。"], ["Ayo bicara.", "じゃあ、話そう。たくさん。"], ["Saya juga kadang-kadang.", "……わたしも、ときどき。"]],
  "saya bingung": [["Kenapa?", "どこがわからない？", "ask", "", "", true], ["Pelan-pelan saja.", "ゆっくりでいいよ。"], ["", "……わたしも、よく迷子になる。本の中で。"]],
  "saya (sedang) sibuk": [["Oh, maaf.", "……あ、ごめん。また今度。"], ["Semangat.", "がんばって。……終わったら、来てね。"]],
  "saya (agak) malas": [["Sama.", "わたしも。……いつも。"], ["Satu soal saja, yuk.", "1問だけ、やろ。"], ["Tidak apa-apa.", "そういう日もある。"]],
  "kamu (sedang) sedih": [["Tidak. Hanya mengantuk.", "ううん。ねむいだけ。"], ["Sedikit. Tapi sekarang ada kamu.", "……少し。でも、いまはあなたがいる。"]],
  "saya (sudah) mandi": [["Segar, ya.", "さっぱりしたね。"], ["", "……いいにおいがする、気がする。"]]
};

/* ---- 話題モード：答えをどう返すか・覚えるか（キー = 話題ID.何問目） ----
   fact: 覚えるキー / mode: 言葉ごとの返事（like / do / eat / want）/ num: 数の返事 / say: 下の台本 */
window.CHAT_SCENE_MAP = {
  "kenal.0": { fact: "name", say: "name" }, "asal.0": { fact: "name", say: "name" },
  "asal.1": { fact: "from", say: "from" }, "asal.2": { fact: "live", say: "live" },
  "umur.0": { fact: "age", num: "age" }, "umur.1": { fact: "bday", say: "bday" },
  "suka.0": { fact: "like", mode: "like" }, "suka.1": { fact: "color", mode: "like" }, "suka.2": { mode: "like" }, "suka.3": { fact: "animal", mode: "like" },
  "sudah.1": { mode: "do" },
  "hari.0": { fact: "wake", num: "wake" }, "hari.1": { fact: "breakfast", mode: "eat" }, "hari.2": { fact: "sleep", num: "sleep" },
  "hobi.0": { fact: "hobby", mode: "do" }, "hobi.2": { fact: "dream", say: "dream" },
  "keluarga.1": { num: "family" }, "sekolah.1": { fact: "subject", mode: "like" },
  "makanan.1": { fact: "food", mode: "like" }, "makanan.2": { fact: "drink", mode: "want" }
};
window.CHAT_SCENE_LINES = {
  "kenal.0.name": [["Halo, {wid}!", "よろしくね。……いい名前。", "self", "happy"], ["Halo, {wid}. Senang sekali.", "よろしく。会えて、うれしい。", "self", "happy"], ["{wid}… nama yang bagus.", "……覚えた。", "self", "happy"]],
  "asal.0.name": [["Halo, {wid}!", "よろしく。", "self", "happy"], ["Senang berkenalan, {wid}.", "知り合えて、うれしい。", "self", "happy"]],
  "asal.1.from": [["Jauh, ya.", "……遠いところから来てくれたんだ。"], ["", "そこからも、月は見える？"], ["", "……いつか、その町の本を読んでみたい。"]],
  "asal.2.live": [["Saya tinggal di perpustakaan.", "わたしは図書室に住んでる。……本当だよ。"], ["Saya di sini saja.", "わたしは、ずっとここ。"], ["", "……そこ、どんなところ？ 今度教えて。"]],
  "umur.1.bday": [["", "……おぼえておく。その日は、お祝いしよう。"], ["", "カレンダーに、月のしるしをつけておく。"], ["", "……いい季節。"]],
  "hobi.2.dream": [["Semangat!", "がんばって。……応援してる。"], ["Bagus sekali.", "すてきな夢。……わたし、ずっと覚えてる。", "self", "happy"], ["Kamu pasti bisa.", "あなたなら、きっとできる。"]],
  "salam.1": [["Baik, terima kasih.", "わたしも元気。……ちょっとねむいけど。"], ["Saya juga baik.", "わたしも元気。紅茶のおかげ。"], ["Syukurlah.", "……よかった。"]],
  "terima.2": [["Terima kasih.", "……ありがと。やさしいね。"], ["", "……ありがと。少し目が覚めた。"], ["Kamu baik.", "……あなた、やさしい。"]],
  "kenal.3": [["Saya juga suka belajar.", "わたしも勉強は好き。……本を読むのはもっと好き。"], ["", "……学生さん。宿題、たいへん？"], ["Bagus.", "勉強する人、好き。"]],
  "hari.3": [["Bagus!", "えらい。……ちょっとずつで、いいからね。"], ["", "……続けてるの、すごいこと。"], ["Pelan-pelan saja.", "ゆっくりでいいよ。"]],
  "cuaca.0": [["Oh, begitu.", "……わたしは窓から見るだけ。"], ["", "天気のこと、教えてくれてありがと。"], ["", "……図書室の中は、いつも同じ。"]],
  "makanan.3": [["Syukurlah.", "……よかった。"], ["", "……作ったかいがあった。うそ、作ってない。"], ["Enak, ya.", "おいしいって、いいよね。"]]
};
/* ---- 話題モード：質問の言い方を変える（答え方は同じ） ---- */
window.CHAT_SCENE_B = {
  "salam.1": [["Bagaimana kabarmu?", "調子はどう？"], ["Apa kabar hari ini?", "今日は元気？"]],
  "salam.2": [["Sampai besok, ya!", "また明日ね！"]],
  "kenal.0": [["Halo, saya Bulan. Nama kamu siapa?", "こんにちは、Bulan です。あなたの名前は？"]],
  "suka.0": [["Apa yang kamu suka?", "何が好き？"]],
  "suka.1": [["Kamu suka warna apa?", "何色が好き？"]],
  "rasa.1": [["Kamu sudah lapar?", "おなか、すいてきた？"]],
  "hari.0": [["Biasanya kamu bangun jam berapa?", "ふだん何時に起きる？"]],
  "hari.2": [["Biasanya kamu tidur jam berapa?", "ふだん何時に寝る？"]],
  "hobi.0": [["Apa hobi kamu?", "趣味はなに？"]],
  "umur.0": [["Umur kamu berapa?", "何歳？"]],
  "makan.0": [["Selamat malam. Silakan pesan.", "こんばんは。ご注文をどうぞ。"]]
};
