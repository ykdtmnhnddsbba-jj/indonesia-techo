import sys,glob,os; from PIL import Image,ImageDraw,ImageChops
S,D=sys.argv[1:3]; os.makedirs(D,exist_ok=True)
for f in sorted(glob.glob(S+'/w*-*.png')):
    n=os.path.basename(f)[:-4]; im=Image.open(f); p=f'{D}/{n.replace("wshelf-","shelf2-")}.webp'   # 棚は shelf2-（右の棚）
    if n.startswith('wfloor'): im.convert('RGB').resize((2400,400),Image.LANCZOS).save(p,quality=68,method=6)
    elif n.startswith('wceil'): im.resize((2080,round(2080*im.height/im.width)),Image.LANCZOS).save(p,quality=70,method=6,alpha_quality=70)
    elif n=='wshelf-glassf':   # 扉のわく。ガラスに、ななめのうすい光を足す
        W,H=im.size; k=4; m=Image.new('L',(W//k,H//k),0); d=ImageDraw.Draw(m); X=lambda x:(x-60)/40*W/k; Y=lambda y:(y-4)/74*H/k
        for x0,x1 in((67.6,81),(83,96.4)):
            for u,v,q in((2,7,34),(8.2,9.8,24),(-6,-1,20)):
                t=Image.new('L',m.size,0); e=ImageDraw.Draw(t); e.polygon([(X(x0+u),Y(62)),(X(x0+v),Y(62)),(X(x0+v+13),Y(25)),(X(x0+u+13),Y(25))],fill=q); c=Image.new('L',m.size,0); ImageDraw.Draw(c).rectangle([X(x0),Y(25.3),X(x1),Y(70)],fill=255); m=ImageChops.lighter(m,ImageChops.multiply(t,c))
        g=Image.new('RGBA',im.size,(222,232,255,0)); g.putalpha(m.resize(im.size,Image.BICUBIC)); g.alpha_composite(im); g.resize((560,round(560*H/W)),Image.LANCZOS).save(p,quality=78,method=6)
    else:
        r,g,b,a=im.split(); a=a.point([0 if v<26 else round((v-26)*255/229) for v in range(256)]); m=Image.new('L',im.size,255); d=ImageDraw.Draw(m); W,H=im.size
        [d.line([(i,0),(i,H)],fill=int(255*i/40)) for i in range(40)]; [d.line([(0,H-1-i),(W,H-1-i)],fill=int(255*i/14)) for i in range(14)]; im=Image.merge('RGBA',(r,g,b,ImageChops.multiply(a,m))); im.resize((560,round(560*H/W)),Image.LANCZOS).save(p,quality=78,method=6)
    print(n,os.path.getsize(p)//1024,'KB')
