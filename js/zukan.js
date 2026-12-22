/* 月下図書室：単語カード図鑑。段の判定は js/level.js、見た目は css/zukan.css
   カードの絵は ZK_PIC に「種類:中身」で書く。書いていない単語は、頭文字だけのカード
     c:nasi … 単語カード用の絵 img/card/cd-nasi（tools/room-art/cards*.py）
     r:teacup … 部屋の小物の使い回し img/room/teacup
     c:rumah@yuu … うしろに朝 asa・昼 hiru・夕 yuu・夜 yoru の空（img/room/sky-study-*）を重ねる
     s:asa … 空だけ ／ n:7 … 数字など ／ d:月 … カレンダー ／ i:check … 線のアイコン ／ #c8283a … 色 */
"use strict";
const ZK_VER = "2";
const ZK_PIC = {
  /* たずねる */
  "apa": "n:?", "siapa": "r:kz-topeng", "dari mana": "r:globe", "berapa": "r:starjar", "kapan": "r:clock", "di mana": "r:decor-map", "ke mana": "r:kz-pinisi",
  "yang mana": "r:kz-inks", "kenapa": "r:kz-armillary", "bagaimana": "r:crystal", "Berapa harganya?": "c:harga",
  /* 食べ物 */
  "kopi": "c:kopi", "nasi": "c:nasi", "roti": "c:roti", "air": "c:air", "teh": "r:teacup", "ayam": "c:ayam", "ikan": "c:ikan", "buah": "r:kz-fruit",
  "sarapan": "c:sarapan@asa", "makan siang": "c:siang@hiru", "makan malam": "c:malam@yoru", "menu": "c:menu", "pedas": "c:pedas", "manis": "r:kz-cake", "asin": "c:asin",
  "bungkus": "c:bungkus",
  /* 動き */
  "cari": "c:cari", "nyanyi": "c:nyanyi", "duduk": "c:kursi", "tinggal": "r:kz-w-birdhouse", "suka": "r:decor-vd-cushion", "punya": "r:kz-chest", "ada": "c:dalam",
  "makan": "c:makan", "belok": "c:belok", "minum": "r:kz-goblet", "tidur": "r:catbed", "pergi": "c:koper", "datang": "r:kz-bell", "pulang": "c:rumah@yuu",
  "mandi": "c:mandi", "bangun": "c:bangun@asa", "berangkat": "c:pintu", "bermain": "r:kz-w-kite", "berenang": "c:berenang", "berjalan": "c:sepatu@hiru",
  "berbicara": "c:bicara", "bertanya": "c:tanya", "berdiri": "r:kz-knight", "belajar": "r:decor-books", "bekerja": "r:kz-typewriter", "membaca": "r:kz-lectern",
  "menulis": "r:quill", "mendengar": "r:kz-gramophone", "melihat": "r:telescope", "membeli": "c:beli", "memasak": "c:masak", "menonton": "c:anime@yoru",
  "mencari": "c:cari", "coba": "r:decor-ev-cauldron", "masuk": "c:masuk", "keluar": "c:keluar", "bisa": "r:ac-brooch", "dapat": "r:kz-coin", "tahu": "c:bohlam",
  "mengerti": "r:ac-key", "lupa": "c:lupa", "ingat": "r:decor-frame", "jalan-jalan": "r:kz-becak", "menggambar": "c:gambar", "menjadi": "r:kz-butterfly",
  "bayar": "c:bayar", "pesan": "c:menu", "naik": "c:naik", "turun": "c:turun",
  /* 道・位置 */
  "jalan": "c:lurus@hiru", "di dalam": "c:dalam", "di luar": "c:luar", "di atas": "c:atas", "di bawah": "c:bawah", "di depan": "c:depan", "di belakang": "c:belakang",
  "di samping": "c:samping", "di antara": "c:antara", "kiri": "c:kiri", "kanan": "c:kanan", "lurus": "c:lurus", "sebelah": "c:samping", "sampai": "r:tp-star",
  "bus": "c:bus", "kereta": "c:kereta", "mobil": "c:mobil", "sepeda": "c:sepeda", "pesawat": "c:pesawat", "jalan kaki": "c:sepatu",
  /* 天気・自然 */
  "bunga": "r:plant", "bulan": "r:moonlamp", "cuaca": "c:cuaca", "panas": "c:panas", "dingin": "c:dingin", "sejuk": "r:decor-h-furin", "hujan": "c:hujan",
  "cerah": "c:cerah", "mendung": "c:mendung", "angin": "c:angin", "pantai": "c:pantai",
  /* 場所 */
  "rumah": "c:rumah", "Indonesia": "r:kz-candi", "Jepang": "r:decor-ev-sakura", "sekolah": "c:sekolah", "perpustakaan": "c:perpustakaan", "kamar": "c:kamar",
  "toilet": "c:toilet", "stasiun": "c:stasiun", "pasar": "c:pasar", "toko": "c:toko", "taman": "c:taman", "hotel": "c:hotel", "bandara": "c:bandara",
  /* 数・お金 */
  "satu": "n:1", "dua": "n:2", "tiga": "n:3", "empat": "n:4", "lima": "n:5", "enam": "n:6", "tujuh": "n:7", "delapan": "n:8", "sembilan": "n:9", "sepuluh": "n:10",
  "sebelas": "n:11", "dua belas": "n:12", "lima belas": "n:15", "dua puluh": "n:20", "dua puluh lima": "n:25", "tiga puluh": "n:30", "sembilan puluh sembilan": "n:99",
  "seratus": "n:100", "nol": "n:0", "kosong": "n:0", "uang": "c:ribu", "harga": "c:harga", "ribu": "n:1000", "rupiah": "n:Rp", "kembalian": "c:bayar", "diskon": "c:diskon",
  /* あいさつ */
  "Selamat pagi": "c:pelajar@asa", "Selamat siang": "c:kamu@hiru", "Selamat sore": "c:dia@yuu", "Selamat malam": "c:saya@yoru", "Halo": "c:bicara", "Apa kabar?": "i:chat",
  "Baik": "c:baik", "Sampai jumpa": "c:pelajar@yuu", "Senang bertemu dengan Anda": "c:teman", "Terima kasih": "r:decor-vd-roses", "Sama-sama": "r:decor-vase",
  "Maaf": "c:maaf", "Tidak apa-apa": "r:decor-h-teru", "Tolong": "c:tangan", "Silakan": "r:kz-teapot", "Kenalkan": "c:nama", "ayo": "r:decor-ev-balloon",
  "Ini saja.": "i:check", "semoga": "r:starjar", "sukses": "r:ac-crown", "semangat": "r:decor-ny-daruma", "selamat ulang tahun": "r:decor-ev-cake",
  "sampai jumpa lagi": "c:kalian",
  /* 人 */
  "saya": "c:saya", "nama": "c:nama", "Anda": "c:anda", "kamu": "c:kamu", "orang Jepang": "c:orang", "pelajar": "c:pelajar", "aku": "c:saya", "dia": "c:dia",
  "kami": "c:kami", "kita": "c:kita", "mereka": "c:mereka", "kalian": "c:kalian", "teman": "c:teman", "guru": "c:guru", "umur": "c:umur", "keluarga": "c:keluarga",
  "ayah": "c:ayah", "ibu": "c:ibu", "kakak": "c:kakak", "adik": "c:adik", "kakek": "c:kakek", "nenek": "c:nenek", "anak": "c:anak", "penulis": "c:penulis",
  "penyanyi": "c:penyanyi",
  /* 文をつくる言葉 */
  "ya": "i:check", "tidak": "i:close", "bukan": "i:close", "boleh": "i:check", "jangan": "i:close", "bersama": "c:kita", "untuk": "r:decor-ev-gifts", "dari": "r:globe",
  "mau": "r:decor-vd-choco", "mungkin": "c:lupa",
  /* ようす・気持ち */
  "mengantuk": "c:mengantuk", "betul": "c:baik", "sibuk": "r:kz-phone", "enak": "c:siang", "lucu": "r:decor-xm-snowman", "cantik": "r:decor-mirror", "besar": "c:gajah",
  "kecil": "c:adik", "baru": "r:decor-ev-gifts", "lama": "r:kz-scroll", "bagus": "r:kz-diamond", "murah": "c:diskon", "mahal": "r:ac-tiara", "banyak": "r:kz-pouch",
  "sedikit": "r:kz-drop", "senang": "c:senang", "sedih": "c:sedih", "capek": "c:capek", "lapar": "c:lapar", "haus": "c:haus", "takut": "c:takut", "marah": "c:marah",
  "bosan": "c:bosan", "dekat": "c:antara", "jauh": "r:telescope", "pandai": "r:kz-owl", "lancar": "r:kz-harp", "cepat": "c:sepeda", "pelan-pelan": "r:hourglass",
  "seru": "c:seru", "menyenangkan": "c:menyenangkan", "indah": "r:kz-orchid", "rindu": "c:rindu",
  /* 時間 */
  "tahun": "r:kz-orrery", "Senin": "d:月", "Selasa": "d:火", "Rabu": "d:水", "Kamis": "d:木", "Jumat": "d:金", "Sabtu": "d:土", "Minggu": "d:日", "hari ini": "d:今日",
  "besok": "d:明日", "jam": "r:ac-watch", "menit": "c:bangun", "sekarang": "r:clock", "setengah": "n:1/2", "pagi": "s:asa", "malam": "s:yoru", "tanggal": "d:31",
  "ulang tahun": "r:decor-ev-cake", "Januari": "d:1月", "Maret": "d:3月", "Agustus": "d:8月", "Desember": "d:12月", "lusa": "d:あさって", "kemarin": "d:昨日", "minggu depan": "d:来週",
  "akhir pekan": "d:週末", "libur": "c:pantai", "waktu": "r:hourglass", "setiap hari": "d:毎日", "minggu lalu": "d:先週", "liburan": "c:koper@hiru",
  /* 物 */
  "nomor telepon": "r:kz-phone", "HP": "c:hp", "buku": "r:decor-books2", "pensil": "c:pensil", "tas": "c:tas", "meja": "c:meja", "kursi": "c:kursi", "pintu": "c:pintu",
  "jendela": "c:jendela", "lampu": "r:decor-lamp2", "cara": "r:kz-astrolabe", "ukuran": "c:ukuran", "piring": "c:piring", "oleh-oleh": "r:decor-ev-gifts", "foto": "c:foto",
  "paspor": "c:paspor",
  /* 学校 */
  "kelas": "c:kelas", "murid": "c:murid", "pelajaran": "r:kz-bookend", "bahasa Inggris": "r:kz-blocks", "PR": "c:pr", "ujian": "c:ujian", "kelas dua SMP": "n:中2",
  /* 色 */
  "warna": "c:gambar", "merah": "#c8283a", "putih": "#f4f0f8", "hitam": "#1c1822", "biru": "#2f62d0", "hijau": "#2f9a58", "kuning": "#f0c428", "ungu": "#8a4fd0",
  /* 動物 */
  "hewan": "c:hewan", "kucing": "c:kucing", "anjing": "c:anjing", "burung": "r:kz-bird", "kelinci": "r:decor-ev-usagi", "gajah": "c:gajah", "monyet": "c:monyet",
  "harimau": "c:harimau",
  /* 体 */
  "kepala": "c:kepala", "mata": "c:mata", "telinga": "c:telinga", "hidung": "c:hidung", "mulut": "c:mulut", "tangan": "c:tangan", "kaki": "c:kaki", "sakit": "c:sakit",
  /* 趣味 */
  "favorit": "r:decor-tp-heart", "hobi": "r:kz-chess", "mendengarkan musik": "c:musik", "cita-cita": "c:mimpi", "anime": "c:anime", "olahraga": "c:olahraga",
  "sepak bola": "c:sepak", "bulu tangkis": "c:bulu", "lagu": "r:musicbox", "film": "c:film", "game": "c:game",
  /* くだけた言葉 */
  "lagi apa": "r:kz-w-birdhouse", "yuk": "r:decor-ev-balloon", "wkwk": "c:seru", "makasih": "r:decor-vd-roses", "nggak": "i:close", "udah": "i:check",
};
const zkEsc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const zkUrl = (root, p) => `${root}img/${p}.webp?v=${ZK_VER}`;
const zkSky = (root, t) => ` style="background-image:url(${zkUrl(root, "room/sky-study-" + t)})"`;
function zkArt(w, root, big, hide){
  const a = ZK_PIC[w.w] || "", k = a[0], v = a.slice(2);
  if (k === "c" || k === "r") {
    const [name, bg] = v.split("@"), src = zkUrl(root, k === "r" ? "room/" + name : `card/${big ? "" : "t/"}cd-${name}`);
    return `<span class="zk-art"${bg && !hide ? zkSky(root, bg) : ""}><img src="${src}" width="240" height="240" alt="" decoding="async"${big ? "" : ` loading="lazy"`}></span>`;
  }
  if (hide) return `<span class="zk-art zk-num">?</span>`;
  if (k === "s") return `<span class="zk-art"${zkSky(root, v)}></span>`;
  if (k === "n") return `<span class="zk-art zk-num${v.length > 2 ? " s" : ""}">${zkEsc(v)}</span>`;
  if (k === "d") return `<span class="zk-art zk-cal"><span class="${v.length > 2 ? "s" : ""}">${zkEsc(v)}</span></span>`;
  if (k === "i") return `<span class="zk-art zk-txt"><span>${ic(v)}</span></span>`;
  if (k === "#") return `<span class="zk-art zk-col"><span style="--c:${a}"></span></span>`;
  return `<span class="zk-art zk-txt"><span>${zkEsc(w.w.replace(/[^A-Za-z]/g, "").charAt(0))}</span></span>`;
}
// カード1枚。o = { root: 絵の場所, big: 大きく, no: 番号, color: 種類の色 }
function zkCard(s, w, o){
  const lv = wordLevel(s, w.w), L = WORD_LEVELS[lv];
  const label = lv ? `${w.w}、${w.ja}、${L.name}のカード` : "まだ会っていない単語";
  return `<button class="zk zk-${L.id}${o.big ? " big" : ""}" data-zk="${zkEsc(w.w)}" style="--gc:${o.color || "#a68bd6"}" aria-label="${zkEsc(label)}">
    <span class="zk-in">${o.no ? `<span class="zk-no">${o.no}</span>` : ""}${zkArt(w, o.root || "", o.big, !lv)}
      <b class="${w.w.length > 9 ? "l" : ""}">${lv ? zkEsc(w.w) : "？？？"}</b><i>${lv ? zkEsc(w.ja) : `${zkEsc(w.lesson || "")} で会える`}</i></span></button>`;
}
// 種類1つぶんのページ
function zkGenre(s, g, words, o){
  const c = levelCounts(s, words), all = words.length;
  return `<section class="zk-page"><div class="zk-head"><b>${zkEsc(g.name)}</b><span>${c[1]} / ${all} 枚</span></div>
    <div class="zk-seals">${WORD_LEVELS.slice(1).map(L => `<div class="zk-seal zk-${L.id}${c[L.n] === all ? " done" : ""}"><span class="ring" style="--p:${c[L.n] / all * 100}"><em>${c[L.n] === all ? "✓" : c[L.n]}</em></span>${L.name}</div>`).join("")}</div>
    ${o.tools || ""}<div class="zk-grid">${words.map((w, i) => zkCard(s, w, Object.assign({}, o, { no: i + 1 }))).join("")}</div></section>`;
}
// カードを開いたときの中身
function zkDetail(s, w, o){
  const lv = wordLevel(s, w.w), nx = wordNext(s, w.w), n = (s.wc && s.wc[w.w]) || 0;
  const steps = `<div class="zk-steps">${WORD_LEVELS.slice(1).map(L => `<span class="zk-${L.id}${lv >= L.n ? " on" : ""}">${L.name}</span>`).join("")}</div>`;
  if (!lv) return `${zkCard(s, w, Object.assign({}, o, { big: true }))}<p class="zk-next">レッスン ${zkEsc(w.lesson || "")} で会えるよ</p>`;
  return `${zkCard(s, w, Object.assign({}, o, { big: true }))}<div class="zk-yomi">${zkEsc(w.yomi || "")}</div>
    <div class="zk-say"><button data-say="${zkEsc(w.w)}">${ic("speaker")}聞く</button><button data-say="${zkEsc(w.w)}" data-slow="1">${ic("slow")}ゆっくり</button></div>
    ${w.ex ? `<button class="zk-ex" data-say="${zkEsc(w.ex)}">${ic("speaker")}<span>${zkEsc(w.ex)}<small>${zkEsc(w.exJa || "")}</small></span></button>` : ""}
    ${steps}<p class="zk-next">${nx ? `正解 ${n} 回　・　あと ${nx.left} 回で「${nx.level.name}」` : `正解 ${n} 回　・　月光までそだったよ`}</p>`;
}

// 種類の一覧（図鑑の表紙）。list = [{ g: 種類, words, color }]
function zkIndex(s, list, root){
  return `<div class="zk-idx">${list.map(({ g, words, color }) => {
    const c = levelCounts(s, words), all = words.length, top = [4, 3, 2, 1].find(n => c[n] === all) || 0;
    // 表紙の絵は、その種類でいちばん光っているカード
    const w = words.filter(x => wordLevel(s, x.w)).sort((a, b) => wordLevel(s, b.w) - wordLevel(s, a.w) || (/^[cr]/.test(ZK_PIC[b.w] || "") - /^[cr]/.test(ZK_PIC[a.w] || "")))[0];
    return `<button class="zk-tile${top ? ` done zk-${WORD_LEVELS[top].id}` : ""}" data-zg="${g.id}" style="--gc:${color}">
      ${w ? zkArt(w, root) : `<span class="zk-art zk-num">?</span>`}<span class="tx"><b>${zkEsc(g.name)}</b><small>${c[1]} / ${all}${top ? `　${WORD_LEVELS[top].name}コンプリート` : ""}</small>
      <span class="zk-bar">${[1, 2, 3, 4].map(n => `<i class="zk-${WORD_LEVELS[n].id}" style="width:${c[n] / all * 100}%"></i>`).join("")}</span></span></button>`;
  }).join("")}</div>`;
}
