# 部屋の絵の作り方

ホームの部屋と小物の絵（`img/room/`）は、無料の3Dソフト Blender を Python から動かして作っている。
画像生成 AI は使っていない。形も柄もこのフォルダーの台本だけで作るので、いつでも作り直せる。

| ファイル | 中身 |
|---|---|
| `masks.js`・`motif.html` | 壁紙・布・ラグ・ステンドグラスの柄（SVG）を `tex/` に書き出す |
| `lib.py` | 共通の道具（木・布・大理石・金の材質、形、光、カメラ） |
| `layers.py` | 部屋の作り（壁紙・床・天井・窓・カーテン・棚・照明・ラグ・外の景色・飾り部屋） |
| `items.py` | 小物（1つにつき関数1つ。いちばん下の一覧に ID がある） |
| `kazari.py` | 飾り部屋の飾り51個（`kz-*`。`items.py` が読みこむ） |
| `kazari_rooms.py` | 飾り部屋6つの背景（hall・tower・green・vault・salon・nusa） |
| `season2.py` | 行事ごとの小物の追加ぶん26個（`items.py` が読みこむ） |
| `cards.py`・`cards2.py`・`cards3.py` | 単語カードの絵147枚（`cd-*`。`items.py` が読みこむ）。1=食べ物、2=部品セット（動物 `critter`・人形 `doll`・月の顔 `mface`・箱とボール・矢印）、3=場所・乗り物・物・体・動き |
| `wide.py`・`wpost.py` | 横に2画面分ある部屋の絵。床 `wfloor-*`・天井 `wceil-*`・右の棚 `shelf2-*`（`wpost.py` で軽い WebP に） |
| `bookmarks.py`・`bookmarks_art.py` | しおり61枚（`img/bookmark/`）。前のファイルが台紙・ひも・花などの部品、後ろが1枚ごとの絵 |
| `themes.py`・`themes_bg.py` | テーマの見出しの絵（手前の物は Blender、空・雨・光は Python で描いて重ねる） |
| `post.py` | 光のにじみと足もとの影をつけて、軽い WebP にする |
| `thumbs.js` | 部屋の作りの一覧用の小さい絵を、サイトの画面から切り出す |

## 手順

```
python3.13 -m venv bv && bv/bin/pip install bpy svgelements numpy pillow   # はじめの1回（Python は bpy に合う版）
node masks.js && node m.js                     # 柄（playwright が要る）（ダマスク柄は node m.js でできる motif.png を tex/m-damask.png に置く）
bv/bin/python layers.py 'floor-*' 'wall-moon'  # 名前で選べる。全部なら '*'（trophy-room は sky-study-yoru のあと）
bv/bin/python items.py 0/1 'decor-lamp'        # 小物。0/3・1/3・2/3 のように手分けできる
bv/bin/python kazari_rooms.py hall tower    # 飾り部屋の背景（ART_S=26。1部屋で数分〜十数分。空の絵 sky-* のあと）
bv/bin/python post.py out ../../img/room       # 後ろに floor などと書くと、その種類だけ
bv/bin/python themes.py && bv/bin/python themes_bg.py out ../../img/theme   # テーマ
bv/bin/python bookmarks.py 0/1 'bm-*' && bv/bin/python post.py out ../../img/bookmark bm   # しおり
node thumbs.js http://localhost:8000/ th && bv/bin/python post.py th ../../img/room thumbs
```

- 下書きは `ART_S=8 ART_SCALE=.5` をつけると速い。本番は `ART_S=28`（部屋）・`40`（小物）
- 絵を作り直したら `js/home.js` の `ROOM_VER` を1つ上げる（前の絵が端末に残らないように）。テーマの絵は `js/shop.js` の `themePic` と `index.html` の `--hero` の `?v=`

## 絵を足すとき

- 床と天井は、横長の絵も要る: `ART_S=28 bv/bin/python wide.py wfloor-名前 wceil-名前` → `bv/bin/python wpost.py out ../../img/room`。天井の柄は、くり返しを 10 に合わせる（合わないと、つなぎ目が出る）
- 右の棚: `wide.py` の `wshelf()` に形を足す → `HOME_LAYERS` に `hl-shelf2-名前`。置き場所の座標がちがうときは `SHELF2_AT`。一覧の絵は `node thumbs.js URL th shelf2`
- 床や壁紙: `layers.py` に描き方を足す → `js/home.js` の `HOME_LAYERS` に `hl-floor-名前` で1行足す
- 小物: `items.py` に関数を足し、一覧に ID を書く → `HOME_DECOR` か `ROOM_ITEMS` に同じ ID で足す
- しおり: `bookmarks_art.py` に `@bm('名前','上の色','下の色',…)` の関数を1つ足す → `js/collect.js` か `js/campaign.js` の `BOOKMARKS` に `bm-名前` で足す。絵を作り直したら `js/collect.js` の `BM_VER` を1つ上げる
  - 台紙の形で種類を分けている: ふつう・月＝角丸（既定）、章＝`arch`、行事＝`cut`、連続＝`notch`、イベント限定＝`peak`
  - 「第1章」などの字は、サイトの明朝を ttf にした `mincho.ttf` を使う（`fonts/mincho-a.woff2` を fonttools で変換して、このフォルダーに置く）
- 単語カード: `cards*.py` に関数を足して一覧（`CARDS`・`P2`・`P3`）に書く → `ART_S=40 ART_OUT=out bv/bin/python items.py 0/1 'cd-*' && bv/bin/python post.py out ../../img/card it-cd` → `js/zukan.js` の `ZK_PIC` に足す
- 置き場所の座標（100×120）と絵の視点は、`lib.py` の `P()` と `front()` でそろえてある
