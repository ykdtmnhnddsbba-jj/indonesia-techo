/* 月下図書室：単語の「覚えた具合」の判定（図鑑・星座など、どの機能もここを使う）
   0 まだ ／ 1 銅（覚えた）／ 2 銀 ／ 3 金 ／ 4 月光
   もとの記録は前からあるものだけ: S.learned[単語]=覚えた日、S.wc[単語]=正解の回数、S.gold[単語]=月光になった日
   learned も gold も消えず、wc は増えるだけなので、段は下がらない */
"use strict";
const WORD_LEVELS = [
  { n: 0, id: "none",   name: "まだ", at: 0 },
  { n: 1, id: "bronze", name: "銅",   at: 0 },
  { n: 2, id: "silver", name: "銀",   at: 2 },
  { n: 3, id: "gold",   name: "金",   at: 3 },
  { n: 4, id: "moon",   name: "月光", at: 5 }   // at は js/collect.js の GOLD_AT と同じ
];
function wordLevel(s, w){
  if (!s.learned || !s.learned[w]) return 0;
  if (s.gold && s.gold[w]) return 4;
  const n = (s.wc && s.wc[w]) || 0;
  return n >= 5 ? 4 : n >= 3 ? 3 : n >= 2 ? 2 : 1;
}
// 次の段と、あと何回正解か。月光なら null
function wordNext(s, w){
  const next = WORD_LEVELS[wordLevel(s, w) + 1];
  return next ? { level: next, left: Math.max(0, next.at - ((s.wc && s.wc[w]) || 0)) } : null;
}
// 単語の並びのうち、それぞれの段「以上」の数。[全部, 銅以上, 銀以上, 金以上, 月光]
function levelCounts(s, words){
  const c = [words.length, 0, 0, 0, 0];
  for (const w of words) for (let i = wordLevel(s, w.w); i > 0; i--) c[i]++;
  return c;
}
