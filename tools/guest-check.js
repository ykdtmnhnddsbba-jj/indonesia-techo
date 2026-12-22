// お客さまの台本に、教材にない言葉がないか確かめる: リポジトリの一番上で node tools/guest-check.js（何も出なければ OK）
const fs=require('fs');global.window={};eval(fs.readFileSync('data/lessons.js','utf8'));const G=new Function(fs.readFileSync('data/guests.js','utf8')+';return GUESTS')();
const D=window.LESSON_DATA,ex=JSON.stringify(D).toLowerCase();const n=t=>t.toLowerCase().replace(/[^a-z\- ]/g,' ').trim();
const V=new Map();D.lessons.forEach((l,i)=>l.words.forEach(w=>{const k=n(w.w);if(!V.has(k))V.set(k,[l.id,i])}));const names=new Set(G.map(g=>n(g.name)));
const seen={};for(const g of G){const T=[...g.asks.map(a=>a.id),...g.talk.flatMap(t=>[t.id,...t.a.flatMap(a=>[a[0],a[2]])]),...g.story.lines.map(l=>l[0])];
for(const t of T){const w=n(t).split(/ +/);for(let i=0;i<w.length;){let k=5;for(;k;k--)if(V.has(w.slice(i,i+k).join(' ')))break;if(k)i+=k;else{const x=w[i];if(!names.has(x))console.log(g.id,'|',t,'| ない:',x,(ex.match(new RegExp('[^"]*\\b'+x+'\\b[^"]*','g'))||[]).slice(0,2));i++}}}}
