# python3 draw.py 出力先 [名前…]  … 1人につき「ふつう」と「うれしい」を描く。playwright と pillow・numpy が要る
import sys,os,subprocess,json; import numpy as np; from PIL import Image,ImageFilter,ImageChops
import people
out=os.path.abspath(sys.argv[1]); os.makedirs(out,exist_ok=True); names=sys.argv[2:] or list(people.ALL); jobs=[]
for n in names:
    for m in('','happy'):
        k=n+('_happy' if m else ''); open(f'{out}/{k}.svg','w').write(people.ALL[n](m).svg()); jobs.append(k)
js="const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),[o,...n]=JSON.parse(process.argv[1]);await Promise.all(n.map(async k=>{const p=await b.newPage({viewport:{width:600,height:900},deviceScaleFactor:2});await p.setContent('<body style=\"margin:0;background:transparent\">'+fs.readFileSync(o+'/'+k+'.svg'));await p.screenshot({path:o+'/'+k+'.png',omitBackground:true})}));await b.close()})()"
subprocess.run(['node','-e',js,json.dumps([out]+jobs)],check=True,env={**os.environ,'NODE_PATH':os.environ.get('NODE_PATH') or subprocess.check_output(['npm','root','-g'],text=True).strip()})
LIGHT={'pelita':[(484,440,330,(255,150,70),.55)],'tarsi':[(300,470,150,(255,180,90),.18)],'bayang':[]}
for k in jobs:   # 月あかりのふちどりと、ランプの光
    im=Image.open(f'{out}/{k}.png').convert('RGBA'); a=im.getchannel('A'); rim=ImageChops.subtract(a,ImageChops.offset(a,3,3)).filter(ImageFilter.GaussianBlur(.8)); rim=ImageChops.multiply(rim,a)
    rgb=np.asarray(im.convert('RGB')).astype(np.float32); y,x=np.mgrid[0:im.height,0:im.width].astype(np.float32)
    gray=(rgb@np.array([.3,.59,.11],np.float32))[...,None]; rgb=gray+(rgb-gray)*.72   # 色を少しくすませて、Bulan の絵にそろえる
    g=np.clip(1-np.hypot(x-250,y-150)/1500,0,1)[...,None]*.10; rgb=255-(255-rgb)*(1-g*np.array([170,150,255])/255)
    for cx,cy,r,c,s in LIGHT[k.split('_')[0]]: q=np.clip(1-np.hypot(x-cx*2,y-cy*2)/(r*2),0,1)[...,None]**1.6*s; rgb=rgb+q*np.array(c)*(.25+rgb/255*1.5)
    m=np.asarray(rim)[...,None]/255*.5; rgb=rgb*(1-m)+np.array([196,178,240])*m
    o=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)); o.putalpha(a); o.resize((800,1200),Image.LANCZOS).save(f'{out}/{k}.webp',quality=86,method=6)
print('OK',jobs)
