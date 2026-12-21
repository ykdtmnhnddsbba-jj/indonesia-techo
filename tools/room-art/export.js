// サイトの SVG から、しるし・ラグの柄をとり出して Blender 用の材料にする
const fs=require('fs'),vm=require('vm');const {chromium}=require('/tmp/w/pw.js');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/room-art.js','utf8').replace('"use strict";','')+';this.E=raEmblem;this.C=RA_CLOTH;this.M=RA_METAL',ctx);
const h=fs.readFileSync('js/home.js','utf8');const a=h.indexOf('const RUG_SY'),b=h.indexOf('function ceilPattern');
vm.runInContext(h.slice(a,b).replace('RUG_SY = .29','RUG_SY = 1')+';this.R=rugSvg',ctx);
const em={};for(const k of ['moon','full','star','spark','book','cat','quill','flower','key','heart','note','flame','crown','planet','10','20','30'])em[k]=ctx.E(k,0,0,20,'#fff','u');
fs.writeFileSync('/tmp/w/art/tex/emblems.json',JSON.stringify(em));
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1000,height:950}});
for(const id of ['persia','geo','moonstar','phases','chart']){const s=ctx.R('hl-rug-'+id);await p.setContent(`<body style="margin:0;background:transparent"><svg width="1000" height="950" viewBox="10 PY 80 76" xmlns="http://www.w3.org/2000/svg">${s}</svg>`.replace('PY',process.env.PY||'66'));await p.screenshot({path:`/tmp/w/art/tex/rug-${id}.png`,omitBackground:true})}
await br.close()})();
