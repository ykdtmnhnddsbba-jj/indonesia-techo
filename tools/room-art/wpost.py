import sys,glob,os; from PIL import Image,ImageDraw,ImageChops
S,D=sys.argv[1:3]; os.makedirs(D,exist_ok=True)
for f in sorted(glob.glob(S+'/w*-*.png')):
    n=os.path.basename(f)[:-4]; im=Image.open(f); p=f'{D}/{n}.webp'
    if n.startswith('wfloor'): im.convert('RGB').resize((2400,400),Image.LANCZOS).save(p,quality=68,method=6)
    elif n.startswith('wceil'): im.resize((2080,round(2080*im.height/im.width)),Image.LANCZOS).save(p,quality=70,method=6,alpha_quality=70)
    else:
        r,g,b,a=im.split(); a=a.point([0 if v<26 else round((v-26)*255/229) for v in range(256)]); m=Image.new('L',im.size,255); d=ImageDraw.Draw(m); W,H=im.size
        [d.line([(i,0),(i,H)],fill=int(255*i/40)) for i in range(40)]; [d.line([(0,H-1-i),(W,H-1-i)],fill=int(255*i/14)) for i in range(14)]; im=Image.merge('RGBA',(r,g,b,ImageChops.multiply(a,m))); im.resize((560,round(560*H/W)),Image.LANCZOS).save(p,quality=78,method=6)
    print(n,os.path.getsize(p)//1024,'KB')
