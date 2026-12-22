# 書き出した絵を、サイト用の軽い WebP にする（にじむ光・足もとの影・すきとおりの整理もここで）
import sys,os,glob; import numpy as np; from PIL import Image,ImageFilter,ImageChops,ImageDraw
SRC,DST=sys.argv[1],sys.argv[2]; os.makedirs(DST+'/t',exist_ok=True); tot={}
def blur(im,r):
    k=max(1,int(r/6)); s=im.resize((max(1,im.width//k),max(1,im.height//k)),Image.BOX).filter(ImageFilter.GaussianBlur(r/k)); return s.resize(im.size,Image.BILINEAR)
def save(im,n,q,w=None,aq=70):
    if w and im.width!=w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    p=f'{DST}/{n}.webp'; im.save(p,'WEBP',quality=q,method=6,alpha_quality=aq); g=n.split('-')[0] if '/' not in n else 't'; tot.setdefault(g,[]).append((os.path.getsize(p)//1024,n))
def clean(im,t):  # 影の受け皿のごく薄い所を消す
    r,g,b,a=im.split(); a=a.point([0 if v<t else min(255,round((v-t)*255/(255-t))) for v in range(256)]); return Image.merge('RGBA',(r,g,b,a))
def glow(im,r=40,k=1.0,col=(255,205,120),th=215):
    rgb=im.convert('RGB').convert('L').point([0 if v<th else 255 for v in range(256)]); m=ImageChops.multiply(rgb,im.getchannel('A')); a=ImageChops.add(blur(m,r).point([min(150,int(v*k*2.2)) for v in range(256)]),blur(m,r/3).point([min(120,int(v*k*.7)) for v in range(256)])); g=Image.merge('RGBA',[Image.new('L',im.size,c) for c in col]+[a]); g.alpha_composite(im); return g
def feather(im,px):  # 絵のはしで影が切れないように
    m=Image.new('L',im.size,0); ImageDraw.Draw(m).rectangle([px,px,im.width-px,im.height-px],fill=255); m=blur(m,px*.6); im.putalpha(ImageChops.multiply(im.getchannel('A'),m)); return im
only=sys.argv[3:]
if only==['thumbs']:  # thumbs.js の png を一覧用の webp に
    for f in glob.glob(SRC+'/*.png'): save(Image.open(f).convert('RGB'),'t/'+os.path.basename(f)[:-4],70)
    print(tot and sum(x for x,_ in tot['t']),'KB'); sys.exit()
for f in sorted(glob.glob(SRC+'/*.png')):
    n=os.path.basename(f)[:-4]
    if only and not any(n.startswith(o) for o in only): continue
    im=Image.open(f); k=n.split('-')[0]
    if k=='bm': save(im,n,80,360,85); save(im,'t/'+n,80,168,85)   # しおり（書き出し先は img/bookmark）
    elif k=='wall': save(im.convert('RGB'),n,70,900)
    elif k=='floor': save(im.convert('RGB'),n,72,900)
    elif k in('trophy','dress'): save(im.convert('RGB'),n,72)
    elif k=='rug': save(clean(im,14),n,76,900)
    elif k=='ceil': save(im,n,74,900)
    elif k=='win': save(clean(feather(im,14),20),n,78,640)
    elif k=='shelf':
        b=clean(im,26); m=Image.new('L',im.size,255); d=ImageDraw.Draw(m); W=im.width; [d.line([(W-1-i,0),(W-1-i,im.height)],fill=int(255*i/60)) for i in range(60)]; [d.line([(0,im.height-1-i),(W,im.height-1-i)],fill=int(255*i/14)) for i in range(14)]; b.putalpha(ImageChops.multiply(b.getchannel('A'),m)); save(b,n,78,440)
    elif k=='cur': save(im,n,76,360)
    elif k=='light': save(glow(im,46 if 'garland' not in n else 24,.9),n,76,1000)
    elif k=='sky':
        a=im.convert('RGB'); br=a.point([0 if v<150 else int((v-150)*2.2) for v in range(256)]*3); a=ImageChops.screen(a,blur(br,20).point([int(v*.75) for v in range(256)]*3)); a=ImageChops.screen(a,blur(br,4).point([int(v*.3) for v in range(256)]*3)) if 'hiru' not in n and 'asa' not in n else im.convert('RGB'); save(a,n,74,520)
    elif k=='it':
        i=n[3:]; a=im.convert('RGBA'); 
        if i in('lantern','decor-h-lantern','decor-h-cage','candle','decor-books','decor-xm-candles','moonlamp','decor-lamp','decor-lamp2','starjar'): a=glow(a,26 if i!='moonlamp' else 40,.75 if i not in('moonlamp','starjar') else .4)
        al=np.asarray(im.getchannel('A'))>120; ys=np.where(al.any(1))[0]
        if not i.startswith(('decor-h-','decor-ny-hagoita','decor-ev-tsukimado','tp-','decor-tp','fr-','ac-p','ac-k','ac-h','clock','decor-frame','decor-map','decor-mirror','decor-xm-wreath','decor-xm-stocking','decor-ny-shime','decor-vd-garland','decor-ev-flag','decor-ev-batik','decor-ev-chochin','kz-w-')) and len(ys):
            b=ys[-1]; xs=np.where(al[max(0,b-int(im.height*.05)):b+1].any(0))[0]; x0,x1=xs[0],xs[-1]; w=x1-x0; hh=max(8,w*.075); s=Image.new('L',im.size,0); ImageDraw.Draw(s).ellipse([x0-w*.06,b-hh*1.1,x1+w*.10,min(im.height-3,b+hh*.7)],fill=190); s=s.filter(ImageFilter.GaussianBlur(5)); c=Image.new('RGBA',im.size,(8,4,14,0)); c.putalpha(s); c.alpha_composite(a); a=c
        if i.startswith(('kz-','cd-')):  # 飾り部屋のもの: まわりの余白をけずり、足もとをそろえて大きく見せる
            q=a.getchannel('A').point([0 if v<16 else 255 for v in range(256)]).getbbox(); w,h=q[2]-q[0],q[3]-q[1]; e=round(max(w,h)*1.03); c=Image.new('RGBA',(e,e),(0,0,0,0)); c.paste(a.crop(q),((e-w)//2,(0 if '-w-' in i and h>w else (e-h)//2 if '-w-' in i else e-h))); a=c.resize((im.width,im.width),Image.LANCZOS)
        if i.startswith('gs-book'): save(a,i[3:],78,240); continue   # 頼みごとの本（書き出し先は img/guest）
        if i.startswith('cd-'): save(a,i,80,400); save(a,'t/'+i,76,240); continue   # 単語カード（書き出し先は img/card）
        save(a,i,78,300 if i.startswith('decor-h') else 600 if im.width>600 else 400); save(a,'t/'+i,72,108 if i.startswith('decor-h') else 168)
for g,l in tot.items(): print(g,len(l),'枚 合計',sum(x for x,_ in l),'KB 最大',max(l))
