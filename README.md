# 月下図書室 〜Perpustakaan Bulan〜

中学生がインドネシア語を0から学ぶための勉強サイト。単一 `index.html`（ビルドなし）＋ 教材 `data/lessons.js`。

## ファイル
- `index.html` … 画面・ゲームの仕組み・読み上げ・保存のすべて
- `data/bulan-lines.js` … Bulan の台詞（約1000）。日常・時間帯・曜日・月・行事（日本とインドネシア）・月の満ち欠け・連続日数・進み具合・テスト・正解/不正解・きせかえなど。話し方の決まりは `docs/bulan-voice.md`
- `js/shop.js` … ショップのテーマ（`THEMES`。色は index.html の `[data-theme=…]`、舞うものは `#fx`）とペット（`PETS`、絵は `img/pets/`。いまは準備中）。持っているものは `S.owned`、使っているのは `S.theme` / `S.pet`
- `js/talk.js` … 台詞えらび（`Talk.home()` / `Talk.tap()` / `Talk.say(カテゴリ)` / `Talk.login()`）。一度出た台詞は30日出さない（`S.talk.seen`）
- `bulan.js` … きせかえ部屋の背景（`BulanArt.stage()`）。Bulan 本人の絵は `img/bulan/` の画像だけを使う（読みこむまでは何も出さない）
- `data/lessons.js` … 教材データ。`window.LESSON_DATA` に入れている（ファイルを直接開いても動くように JSON ではなく JS）

## 教材データの形（data/lessons.js）
- `chapters[]` … `{ id, title, sub, lessons: [レッスンID], ready }`。ready:false は「準備中」の棚
- `lessons[]` … `{ id, title, sub, talk: [Bulan のひとこと], words: [...], sentences: [...] }`
  - `words[]` … `{ w: インドネシア語, yomi: カタカナ, ja: 意味, ex: 例文, exJa: 例文の訳, note?: ひとこと }`
  - `sentences[]` … 並べかえ問題 `{ ja: 日本語, tokens: [正しい順の語] }`

## 学習記録（localStorage `indonesia.v1`）
`streak`（連続日数・最長・最終日）/ `tickets`（おやすみの栞。最大3）/ `drops`（月のしずく）/ `exp`（経験値）/
`done`（レッスンID → 星・回数・日付）/ `learned`（覚えた単語）/ `weak`（まちがえた回数）/ `badges`（実績ID → 日付）/
`owned`・`outfit`（きせかえ。outfit = { coord }。前の版のデータは `migrateOutfit()` で自動で直す）/ `stats`（正解数など）/ `settings.rate`（読み上げの速さ）/ `updated_at`

## ゲームの仕組み
- ログインボーナス: その日はじめて開くと 10＋5×（7日周期の何日目か）しずく。7日目は +30 と栞1枚
- 1日あいても栞があれば連続がつながる
- しずく（月のしずく）の稼ぎ方
  - レッスン: クリア 30＋3×正解、全問正解 +20、はじめてのクリア +20。クリアできなくても 10＋正解数
  - 章末テスト: 合格 150＋3×正解、100点 +100。不合格でも 20＋正解数
  - 特訓・単語帳テスト: 10＋2×正解、全問正解 +10
  - 苦手の克服（まちがい回数が0になった単語・文法）: 1つ +5
  - 実績の解除: 銅 30・銀 80・金 150（`BADGE_DROPS`）
  - 全部やると合計およそ2万しずく（実績 約11500、レッスン 約4500、ログボ 約3000、テスト・特訓 約2500）
- 経験値: レッスン 20＋3×正解。レベル = floor(√(経験値/25))＋1
- きせかえ: コーデ単位（`ITEMS`。1コーデ＝全身の絵1枚）。持っていないものはタップで試着、しずくで買う。レベル制限・実績でもらえるものあり。絵は `img/bulan/<コーデID>.webp`（表情は `_happy` / `_wow`）。表情の絵がなければふつうの絵を出す
- 実績: `BADGES`（index.html の16個）＋ `js/badges.js` の `moreBadges()`（合計128個、銅・銀・金）。`p(s)` で進み具合を出す
- きせかえの値段: シンプル 300〜600、少しおしゃれ 1200〜1800、かわいい・派手 2800〜、いちばん華やか 4500〜

## 読み上げ
Web Speech API（`id-ID`）。インドネシア語の声がない端末では、設定画面に入れ方を出す。

## クラウド保存（js/cloud.js）
- 娘の Google ドライブに `indonesia-progress.json` を作って同期する。ログインは共通ライブラリ `../portal/lib/techo-google.js`（リダイレクト方式・スコープ drive.file・手帖共通の OAuth クライアント）
- 保存のたびに3秒後に同期。起動時はトークンがあれば同期、なければ5分に1回まで無言で再ログイン
- 読み込めないときは書かない（他の端末の記録を消さないため）
- まとめ方: しずく・経験値・正解数などは「前回同期してから増えた分」を足す／クリア・実績・覚えた単語・きせかえは和集合／苦手の印は新しい操作（外すと `"-時刻"`）／連続日数は最後に来た日が新しい方／それ以外は最後に保存した方
- 端末ごとの設定は localStorage `indonesia.cloud`（linked / fileId / base / lastSync）。記録には入れない
