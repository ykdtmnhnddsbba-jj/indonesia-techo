# テーマの見出しの絵を仕上げる: 空（ここで描く）＋ 前景（themes.py の png）→ img/theme/<名前>.webp と t/
#   python3 themes_bg.py <pngのフォルダー> <img/theme>
import sys,os,math,random; import numpy as np; from PIL import Image,ImageFilter,ImageDraw,ImageChops
SRC,DST=sys.argv[1:3]; os.makedirs(DST+'/t',exist_ok=True); W,H=1000,400
hx=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)],np.float32)
def grad(stops):
    y=np.linspace(0,1,H); p=[s[0] for s in stops]; c=np.array([hx(s[1]) for s in stops]); g=np.stack([np.interp(y,p,c[:,i]) for i in range(3)],-1); return Image.fromarray(np.repeat(g[:,None],W,1).astype('uint8'))
def fbm(seed,sx,sy,o=5):
    r=np.random.default_rng(seed); a=np.zeros((H,W),np.float32); k=1.
    for i in range(o):
        n=Image.fromarray((r.random((max(2,int(sy*2**i)),max(2,int(sx*2**i))))*255).astype('uint8')).resize((W,H),Image.BICUBIC); a+=np.asarray(n,np.float32)/255*k; k*=.5
    return (a-a.min())/(a.max()-a.min())
def cloud(im,seed,col,lo,hi,amt,sx=3,sy=4,fade=None):
    a=np.clip((fbm(seed,sx,sy)-lo)/(hi-lo),0,1)**1.3*amt
    if fade: y=np.linspace(0,1,H)[:,None]; a=a*np.clip(1-np.abs(y-fade[0])/fade[1],0,1)
    return Image.composite(Image.new('RGB',(W,H),col),im,Image.fromarray((a*255).astype('uint8')))
def add(im,l,r): return ImageChops.screen(im,l.resize((W//4,H//4)).filter(ImageFilter.GaussianBlur(r/4)).resize((W,H),Image.BICUBIC))
def layer(): l=Image.new('RGB',(W*2,H*2)); return l,ImageDraw.Draw(l)
def put(im,l): return ImageChops.screen(im,l.resize((W,H),Image.LANCZOS))
def stars(im,n,seed,k=1.,band=False):
    R=random.Random(seed); l,d=layer()
    for _ in range(n):
        x=R.uniform(0,W); y=R.uniform(0,H*.95)
        if band and R.random()<.6: y=60+x*.22+R.gauss(0,46)
        r=R.choice((.5,.7,.9,1.2)); b=int(R.uniform(90,255)*k); c=R.choice(((b,b,b),(b,int(b*.94),int(b*.8)),(int(b*.82),int(b*.88),b))); d.ellipse([(x-r)*2,(y-r)*2,(x+r)*2,(y+r)*2],fill=c)
    for _ in range(n//40):
        x,y=R.uniform(0,W)*2,R.uniform(0,H*.6)*2; s=R.uniform(6,13); d.polygon([(x,y-s),(x+s*.16,y-s*.16),(x+s,y),(x+s*.16,y+s*.16),(x,y+s),(x-s*.16,y+s*.16),(x-s,y),(x-s*.16,y-s*.16)],fill=(255,248,225))
    im=add(im,l.resize((W,H)),9); return put(im,l)
def moon(im,x,y,r,col='#fff0c8',cres=False,glow=(255,225,160),g=1.):
    m=Image.new('L',(W*2,H*2)); d=ImageDraw.Draw(m); d.ellipse([(x-r)*2,(y-r)*2,(x+r)*2,(y+r)*2],fill=255)
    if cres: d.ellipse([(x-r*.35)*2,(y-r*1.12)*2,(x+r*1.45)*2,(y+r*.72)*2],fill=0)
    m=m.resize((W,H),Image.LANCZOS); l=Image.new('RGB',(W,H)); l.paste(Image.new('RGB',(W,H),tuple(int(v*g) for v in glow)),mask=m); im=add(add(im,l,60),l,20)
    t=fbm(7,14,6)[...,None]; tx=(hx(col)*(1-.22*np.clip((t-.45)*3,0,1))); return Image.composite(Image.fromarray(tx.astype('uint8')),im,m)
def ridge(im,y,h,col,seed,f=1.,blur=0):
    R=random.Random(seed); a=[R.uniform(0,6.28) for _ in range(6)]; xs=range(0,W*2+8,8); pts=[(x,2*(y-h*sum(math.sin(x/2/W*6.28*f*(1.7**k)+a[k])/1.8**k for k in range(5)))) for x in xs]; m=Image.new('L',(W*2,H*2)); ImageDraw.Draw(m).polygon([(0,H*2)]+pts+[(W*2,H*2)],fill=255); m=m.resize((W,H),Image.LANCZOS); m=m.filter(ImageFilter.GaussianBlur(blur)) if blur else m; return Image.composite(Image.new('RGB',(W,H),col),im,m)
def bokeh(im,n,seed,cols,y0,y1,r0,r1,k=.5):
    R=random.Random(seed); l,d=layer(); 
    for _ in range(n):
        x,y,r=R.uniform(0,W),R.uniform(y0,y1),R.uniform(r0,r1); c=tuple(int(v*q) for q in [k*R.uniform(.4,1)] for v in hx(R.choice(cols))); t=Image.new('RGB',l.size) if 0 else None; d.ellipse([(x-r)*2,(y-r)*2,(x+r)*2,(y+r)*2],fill=c)
    return ImageChops.screen(im,l.resize((W,H)).filter(ImageFilter.GaussianBlur(2.2)))
def bg(k):
    if k=='night':
        im=grad([(0,'#1b1536'),(.6,'#3a2a62'),(1,'#241a3c')]); im=cloud(im,3,(110,86,160),.5,.95,.5); im=stars(im,260,1); return moon(im,692,42,25,cres=True)
    if k=='stars':
        im=grad([(0,'#060a22'),(.55,'#1a2560'),(1,'#33407e')]); a=fbm(11,4,5); yy,xx=np.mgrid[0:H,0:W]; b=np.exp(-((yy-(60+xx*.22))/62.)**2)*(.35+.9*a); g=np.asarray(im,np.float32); g=g+b[...,None]*np.array([96,82,168],np.float32)+(np.clip(b-.55,0,1)*1.3)[...,None]*np.array([130,120,120],np.float32); im=Image.fromarray(np.clip(g,0,255).astype('uint8')); im=stars(im,1100,2,1,True)
        l,d=layer(); [d.line([((560+t*150)*2,(118-t*62)*2),((560+(t+.02)*150)*2,(118-(t+.02)*62)*2)],fill=tuple(int(v*t) for v in(255,250,230)),width=4) for t in np.arange(0,1,.02)]; im=put(add(im,l.resize((W,H)),8),l); im=ridge(im,322,14,(24,30,74),4,1.3); return ridge(im,360,16,(12,16,46),9,.9)
    if k=='rain':
        im=grad([(0,'#1a2a38'),(.6,'#35505f'),(1,'#1c2c38')]); im=cloud(im,5,(120,150,165),.35,.9,.5,3,5,(.15,.6)); im=ridge(im,250,18,(30,50,64),3,2,6); im=bokeh(im,46,4,('#ffd08a','#ffb070','#a8d8f0','#c8b0f0'),170,330,7,20,.5); im=im.filter(ImageFilter.GaussianBlur(1.2)); l,d=layer(); R=random.Random(8)
        for _ in range(190): x,y,h=R.uniform(-20,W),R.uniform(-60,H),R.uniform(26,80); c=int(R.uniform(26,82)); d.line([(x*2,y*2),((x-h*.13)*2,(y+h)*2)],fill=(int(c*.8),int(c*.93),c),width=2)
        im=put(im,l); l,d=layer()
        for _ in range(130): x,y,r=R.uniform(0,W),R.uniform(0,H),R.uniform(1.2,3.6); d.ellipse([(x-r)*2,(y-r)*2,(x+r)*2,(y+r*1.25)*2],fill=(44,62,72)); d.ellipse([(x-r*.5)*2,(y-r*.6)*2,(x+r*.05)*2,(y-r*.05)*2],fill=(180,205,215))
        return put(im,l)
    if k=='candle':
        im=grad([(0,'#1c0f08'),(.6,'#472812'),(1,'#2a160a')]); im=cloud(im,6,(120,70,34),.4,.95,.5,5,3); yy,xx=np.mgrid[0:H,0:W]; g=np.asarray(im,np.float32)
        for cx,cy,s in((125,150,190),(880,190,170)): g+=np.exp(-(((xx-cx)/s)**2+((yy-cy)/(s*.8))**2))[...,None]*np.array([150,84,30],np.float32)
        im=Image.fromarray(np.clip(g,0,255).astype('uint8')); im=bokeh(im,34,6,('#ffb45a','#ff9040','#ffd890'),20,340,6,22,.36); return stars(im,60,5,.9) if 0 else im
    if k=='silver':
        im=grad([(0,'#14161f'),(.55,'#3c4256'),(1,'#6a728a')]); im=stars(im,220,6,.8); im=moon(im,846,92,46,'#f8f6f0',glow=(200,208,232),g=1.); im=cloud(im,13,(196,204,224),.45,.95,.75,3,6,(.55,.42)); im=cloud(im,21,(120,130,156),.4,.9,.8,4,7,(.85,.35)); return im
    if k=='sakura':
        im=grad([(0,'#1a0f26'),(.55,'#4a2650'),(1,'#7a4468')]); im=stars(im,200,9,.8); im=moon(im,770,62,42,'#fff0d8',glow=(255,205,200)); im=cloud(im,17,(220,150,180),.5,.98,.45,3,6,(.6,.5)); l,d=layer(); R=random.Random(3)
        im2=im.convert('RGBA'); p=Image.new('RGBA',(W*2,H*2)); q=ImageDraw.Draw(p)
        for _ in range(70):
            x,y,s,a=R.uniform(0,W)*2,R.uniform(0,H)*2,R.uniform(5,11),R.uniform(0,6.28); q.polygon([(x+s*math.cos(a+t)*(1 if i%2 else .62),y+s*math.sin(a+t)*(.6 if i%2 else 1)) for i,t in enumerate(np.linspace(0,6.28,9)[:-1])],fill=(250,196,214,int(R.uniform(110,220))))
        im2.alpha_composite(p.resize((W,H),Image.LANCZOS)); return im2.convert('RGB')
    if k=='dawn':
        im=grad([(0,'#2a2050'),(.38,'#7a4a86'),(.62,'#e08a80'),(.78,'#ffc48a'),(1,'#ffd8a0')]); im=stars(im,90,4,.55); im=moon(im,500,268,34,'#fff4d0',glow=(255,190,110),g=1.); im=cloud(im,23,(255,176,140),.45,.92,.7,2.4,9,(.42,.32)); im=cloud(im,29,(120,76,140),.5,.95,.6,2.4,9,(.2,.28)); im=ridge(im,282,14,(168,98,120),2,1.1,1.5); im=ridge(im,308,16,(112,66,108),5,1.6,.8); im=ridge(im,344,14,(62,40,82),8,1.2)
        l,d=layer(); im=im.copy(); q=ImageDraw.Draw(im)
        for x,y,s in((330,120,9),(352,108,7),(372,124,6),(640,96,8),(662,106,6)): q.line([(x-s,y-s*.4),(x-s*.4,y-s*.5),(x,y),(x+s*.4,y-s*.5),(x+s,y-s*.4)],fill=(52,32,70),width=2,joint='curve')
        return im
for k in ('night','stars','rain','candle','silver','sakura','dawn'):
    im=bg(k); f=f'{SRC}/theme-{k}.png'
    if os.path.exists(f):
        fg=Image.open(f).convert('RGBA'); fg=fg.resize((W,H),Image.LANCZOS) if fg.size!=(W,H) else fg; b=im.convert('RGBA'); b.alpha_composite(fg); im=b.convert('RGB')
        hot=fg.convert('RGB').convert('L').point([0 if v<225 else 255 for v in range(256)]); hot=ImageChops.multiply(hot,fg.getchannel('A')); 
        if k in('night','candle'): l=Image.new('RGB',(W,H)); l.paste(Image.new('RGB',(W,H),(255,170,80)),mask=hot); im=add(add(im,l,34),l,10)
    im.save(f'{DST}/{k}.webp',quality=76,method=6); im.resize((360,144),Image.LANCZOS).save(f'{DST}/t/{k}.webp',quality=74,method=6); print(k,os.path.getsize(f'{DST}/{k}.webp')//1024,'KB')
