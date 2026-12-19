# Bulan の絵

ここに `<コーデID>.webp`（例: coord-hoodie.webp）を置くと、サイトの Bulan がその絵に切りかわる。表情は `<コーデID>_happy.webp` / `<コーデID>_wow.webp`。
絵がないコーデは bulan.js の SVG で表示する。

- 全身・たて長 2:3（1024×1536）・背景は透明・全部同じポーズ
- コーデID は index.html の ITEMS（coord-hoodie / coord-turtle / coord-cardigan / coord-zip / coord-winter / coord-cat / coord-cape）
- 作り方: たろうが作った PNG（images/）→ 背景を透明にして（rembg の isnet-anime）1024×1536 → WebP（画質86）。服ごとの表情は、黒パーカーの happy / wow から目・口・ほおだけを重ねて作る（カーディガンはメガネがあるので、たろうが表情の絵を別に作った）
