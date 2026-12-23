# BGM の作り方

3曲とも `make.py`（Python と numpy だけ）で、音色・残響・楽譜まで計算で作っている。録音・素材・音楽生成 AI は使っていない。

```
python3 make.py 出力フォルダ            # WAV を書き出す（3曲で約1分。曲の名前をつけると1曲だけ）
ffmpeg -i shoko.wav -af ebur128 -f null -   # 音の大きさ（I）をはかる
ffmpeg -i shoko.wav -af volume=-3.9dB -map_metadata -1 -c:a libopus -b:a 56k ../../bgm/shoko.webm   # -18 LUFS にそろえる
```
いまの下げ幅: shoko -3.9dB、bulan -4.7dB、lamp -2.2dB。

| 曲 | 名前 | 作り |
|---|---|---|
| shoko | 真夜中の書庫 | こもったピアノと、うすい弦。ニ短調・4拍子 |
| bulan | 月の子守唄 | オルゴールと、ガムラン風の鍵盤・ゴング。3拍子。ペロッグ音階に似た5音（ミファソシド）に寄せた、ふつうの調律 |
| lamp | ランプのとなり | エレピと小さなビート（ローファイ）。ハ短調 |

直すところ: 速さは `Song(速さ, …)`、メロディは `s.melody(…)` の「音の名前:拍」、和音は曲の先頭の表。
