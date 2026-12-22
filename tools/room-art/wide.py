# 横に広い部屋の絵（試作）: 床・天井は、横に動かしたとき「ずらし＋かたむけ」だけで正しい遠近になるように、まん中から広く写す
#   python wide.py wfloor-plank wceil-plain wshelf-moon …
import os,sys,math,random
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
src=open(HERE+'/layers.py').read().split("if __name__=='__main__'")[0]
def sub(a,b):
    global src; assert a in src,a; src=src.replace(a,b)
# --- 床: 見える所と板の数をふやす ---
a=src.index('# ========== 床 =========='); b=src.index('# ========== ラグ =========='); f=src[a:b]
for x,y in (('-9,9,','-19,19,'),('return -5.6-r<x<5.6+r','return -8.2-r<x<16.8+r'),('for i in range(-14,18)','for i in range(-22,40)'),('for k in range(-14,18)','for k in range(-22,40)'),('for c in range(-4,5): x=c*L','for c in range(-6,9): x=c*L'),('for i in range(-6,7):','for i in range(-8,15):'),('for i in range(-5,6):','for i in range(-7,13):'),('for i in range(-22,60)','for i in range(-60,100)'),('for j in range(-24,24)','for j in range(-30,30)'),('x=-6.5-random.random()\n            while x<6.5','x=-9-random.random()\n            while x<17.5'),('for i in range(-8,10) for j in range(-8,10)','for i in range(-14,22) for j in range(-22,14)')): f=f.replace(x,y)
src=src[:a]+f+src[b:]
exec(compile(src,'layers.py','exec'))
STEP=8.39                      # 100（1画面）ずらすのに、床の上でカメラが動く長さ
def floor_cam(tr=False):
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); X=STEP/2; o.location=(X,-3.6,4.2); look(o,(X,2.35,0)); c.lens=43/2.76; c.sensor_fit='HORIZONTAL'; lib.sc.camera=o; res(2760,460); lib.sc.render.film_transparent=tr
def floor_light(k=1):
    world('#5a4a86',.35*k)
    for d in (0,STEP): area((1.6+d,6.2,5.5),(.2+d,2.2,0),3,270*k,'#cfc2ff'); area((-2.8+d,1.5,3.4),(-1.2+d,2.6,0),1.6,140*k,'#ffc98a')
def wfloor(k):
    global render; r0=render; render=lambda n: r0('w'+n); floor(k); render=r0
def wceil(k):
    global VP; reset(); VP=lib.VP=(100,45); b=1.7 if k in('beam','coffer','vault') else 1; world('#4a3c78',.75*b)
    for i,c in enumerate((-50,50,150,250)):
        with made() as g: random.seed(4+i); ceiling(k)
        group(g.objs,P(c,5.2))
    for d in (0,10): area((1.5+d,-3.5,7.5),(d,3.2,2.2),4,300*b,'#ffdcb0'); area((-5+d,-2,5),(d,3.2,1.5),3,120*b,'#b9a6ff')
    front(-30,-TOP,230,17 if k in('vault','beam') else 13.5,2600); render('wceil-'+k); VP=lib.VP=(50,45)
_c=src[src.index('def ceiling('):src.index('TOP=18')].replace('X=9; Z=9','X=5.0; Z=9')
# 柄のくり返しを、つなぐ間かく 10 に合わせ、重なる分をはぶく（合っていないと、つなぎ目が見える）
for x,y in (('box(-9+i*.62,-9+i*.62+.6,0,.2,0,Z,W,.02) for i in range(30)','box(-5+i*.625,-5+i*.625+.605,0,.2,0,Z,W,.02) for i in range(16)'),('box(i*1.9-.19,i*1.9+.19,-.36,.05,0,Z,W2,.04) for i in range(-4,5)','box(i*2-1.19,i*2-.81,-.36,.05,0,Z,W2,.04) for i in range(-2,3)'),('for i in range(-4,5): box(i*1.9-.2,i*1.9+.2','for i in range(-2,3): box(i*2-1.2,i*2-.8'),
    ('W2=wood(','box(-X,X,.19,.26,0,Z,W,0); W2=wood('),('for i in range(-3,5):\n            cx','for i in range(-1,3):\n            cx'),('for i in range(-8,9): box(i*s-.13,i*s+.13,0,','for i in range(-4,4): box(i*s-.13,i*s+.13,-.008,'),('for i in range(-8,8):','for i in range(-4,4):'),('((0,1.0),(3,1.0),(3,0),(0,0))','((0,1.0),(2,1.0),(2,0),(0,0))')): assert x in _c,x; _c=_c.replace(x,y)
exec(compile(_c,'ceil','exec'))
def wshelf(k):
    """右の大きい棚（2列）。右の画面で見た位置（横 62〜100）に置く"""
    reset(8); room_light(1.3); catcher(-.002); area((-1.0,1,7),(3.4,-.4,0),1.5,90,'#ffd9a8'); area((3.2,3.4,5),(3.4,1,0),1.5,60,'#d9c8ff')
    d,l={'wood':('#2c1a14','#7a5238'),'white':('#cfc6d8','#f4eff6'),'gothic':('#17111c','#40304a'),'glass':('#2a1420','#6e3c46'),'ladder':('#33200f','#8a5c34')}.get(k,('#1a1226','#4a3660')); W=wood(d,l,.38,'x',.12); V=wood(d,l,.38,'y',.12); G=metal('gold',.24); Z=1.0; bk=wood(mixhex(d,'#000000',.45),mixhex(l,'#000000',.45),.6,'y',.2) if k!='white' else wood('#8d83a0','#b3a9c4',.6,'y',.1)
    X=lambda x,z=Z:P(x,0,z)[0]; Y=lambda y,z=Z*.5:P(0,y,z)[1]
    xl,xr=X(69.5 if k=='ladder' else 65.5),X(98.5); cx=(xl+xr)/2; yb=P(0,74,0)[1]+.05
    def board(x0,x1,y): box(x0,x1,y-.14,y,.02,Z+.02,W,.025); box(x0,x1,y-.095,y-.05,Z+.02,Z+.045,G,.008)
    def cab(yt,ys):
        box(xl,xr,yb,yt,0,.06,bk,0)
        for i in range(1,8): x=xl+(xr-xl)*i/8; box(x-.012,x+.012,yb,yt,.05,.075,mat('#0a070c',.9),0)
        for x in(xl,xr): box(x-.075,x+.075,yb-.05,yt,0,Z,V,.025); tube([(x,yb+.1,Z+.01),(x,yt-.05,Z+.01)],.022,G,smoothc=False)
        for y in ys: board(xl,xr,y)
        box(xl-.02,xr+.02,yb,ys[-1]-.12,0,Z-.06,W,.02); box(xl-.1,xr+.1,yb-.05,yb+.14,0,Z+.06,W,.03)
        box(xl-.14,xr+.14,yt-.02,yt+.1,0,Z+.1,W,.035); box(xl-.1,xr+.1,yt-.05,yt-.02,0,Z+.115,G,.008)
    if k=='wood': cab(Y(22.5),[Y(38),Y(54),Y(71)])
    elif k=='white':
        cab(Y(22.5),[Y(38),Y(54),Y(71)]); yt=Y(22.5); w=xr-xl
        for s in(-1,1):   # 上のすみの、うず巻きのかざり（まん中は物を置くのであける）
            e=xl if s<0 else xr; shape([[(0,0),(.95,0),(.7,.1),(.45,.16),(.3,.34),(.12,.42),(0,.42)] if s<0 else [(0,0),(0,.42),(-.12,.42),(-.3,.34),(-.45,.16),(-.7,.1),(-.95,0)]],.12,W,(e,yt+.08,Z*.8),1,.02); ball((e-s*.02,yt+.56,Z*.8),.09,G)
        for y in(Y(38),Y(54)): shape([[(xl+.07,y-.14)]+[(xl+.07+(w-.14)*i/48,y-.17-.07*abs(math.sin(math.pi*6*i/48))) for i in range(49)]+[(xr-.07,y-.14)]],.05,W,(0,0,Z-.02),1,.006)
    elif k=='gothic':
        yt=Y(22.5); area((cx,1.5,6),(cx,-1.2,0),2.5,150,'#cdb8ff'); cab(yt,[Y(38),Y(54),Y(71)]); hw=(xr-xl)/2+.1; h=Y(5.5)-yt
        def ar(q,hh,b=0): L=[(cx-q*math.cos(i/24*math.pi/2)**.72,yt+b+hh*(i/24)**1.25) for i in range(25)]; return L+[(2*cx-x,y) for x,y in L[::-1][1:]]
        shape([ar(hw-.1,h-.1)],.05,noise_mat('#171238','#33265e',1.0,.5,.1),(0,0,.05),1,0); random.seed(7)
        for i in range(34):
            x=random.uniform(-1.1,1.1); y=random.uniform(.15,1.35)
            if abs(x)<1.35*(1-y/1.6): ball((cx+x,yt+y,.09),random.choice((.008,.012,.016)),emit('#ffe9b8',1.1),seg=8)
        shape([ar(hw,h),ar(hw-.2,h-.3)[::-1]],Z*.8,W,(0,0,Z*.42),1,.02)
        for q,e in((.03,.04),(.2,.29)): tube([(x,y,Z*.83) for x,y in ar(hw-q,h-e)],.022,G,smoothc=False)
        box(xl-.16,xr+.16,yt-.03,yt+.1,0,Z+.12,W,.03); box(xl-.16,xr+.16,yt+.02,yt+.05,.5,Z+.14,G,.008)
        ball((cx,yt+h+.07,Z*.45),.085,G)
        for s in(-1,1): e=xl if s<0 else xr; lathe([(.0,.62),(.03,.5),(.1,.2),(.12,.0)],(0,0,0),W,12,0).matrix_world=Matrix.Translation((e,yt+.1,Z*.55))@Matrix.Rotation(-math.pi/2,4,'X'); ball((e,yt+.75,Z*.55),.055,G)
        for i,y1 in enumerate((yt-.12,Y(38)-.14,Y(54)-.14)):   # 棚ごとの、小さいアーチ（左右2つずつ）
            for a,b in((xl+.07,cx),(cx,xr-.07)):
                m=(a+b)/2; g=(b-a)/2; L=[(a+g*(1-math.cos(t/14*math.pi/2)),y1-.36+.3*math.sin(t/14*math.pi/2)) for t in range(15)]
                shape([[(a,y1)]+L+[(2*m-x,y) for x,y in L[::-1][1:]]+[(b,y1)]],.05,V,(0,0,Z-.04),1,.006)
    elif k=='glass':
        yt=Y(22.5); cab(yt,[Y(38),Y(54),Y(71)]); box(cx-.05,cx+.05,yb,yt,.05,Z-.1,V,.015)
        for y in(Y(38),Y(54),yt): box(xl+.1,xr-.1,y-.17,y-.155,.2,Z-.2,emit('#ffd9a0',1.4),0); [point((cx+s*.75,y-.35,.6),3.2,'#ffc070') for s in(-1,1)]   # 中のあかり
        for s in(-1,1): e=xl if s<0 else xr; ball((e,yt+.2,Z*.6),.1,G); shape([[(0,0),(.7*-s,0),(.5*-s,.07),(.22*-s,.12),(.1*-s,.28),(0,.3)][::-s]],.1,W,(e,yt+.08,Z*.75),1,.015)
    elif k=='ladder':
        yt=Y(8.5); ys=[Y(23.6),Y(38),Y(54),Y(71)]; cab(yt,ys); random.seed(5)
        for a,b in((xl+.1,X(75.2)),(X(90.2),xr-.1)): books(a,b,ys[0],ys[0]*0+1.12,.15,.8,False)
        r=Y(21.5,Z); zr=Z+.17; tube([(X(60.8),r,zr),(xr+.05,r,zr)],.035,G,smoothc=False); [ball((x,r,zr),.065,G) for x in(X(60.8),xr+.05)]
        for x in(X(61.6),xl,xr): box(x-.03,x+.03,r-.03,r+.03,0 if x<xl-.1 else Z-.1,zr,G,.006)
        L=wood('#5a3418','#b07a44',.35,'y',.12); a,b=X(62.0),X(67.4); lo,hi=(-3.68,1.3),(r+.42,zr+.03)
        for x in(a,b): o=tube([(x,lo[0],lo[1]),(x,hi[0],hi[1])],.06,L,smoothc=False); tube([(x,r+.16,zr+.09),(x,r+.02,zr+.13),(x,r-.06,zr+.05)],.025,G)
        for i in range(9): t=(i+.7)/9.3; y=lo[0]+(hi[0]-lo[0])*t; z=lo[1]+(hi[1]-lo[1])*t; box(a,b,y-.03,y+.03,z-.09,z+.06,L,.012)
    else:
        yc=Y(51.5); cab(yc,[Y(63.5),Y(75)]); R=(xr-xl)/2+.02; cy=yc+.12+R*.965
        N=noise_mat('#141a44','#2b2a68',1.0,.45,.1); o=shape([circle(R-.05)],.05,N,(cx,cy,.04),1,0)
        E=emit('#ffe9b8',1.1); GL=mat('#e3b965',.4,.3,emit='#c89040',es=.3); random.seed(12)
        for i in range(70):
            t=random.uniform(0,6.28); r=(R-.2)*math.sqrt(random.random()); ball((cx+r*math.cos(t),cy+r*math.sin(t),.08),random.choice((.008,.012,.016)),E,seg=8)
        for i in range(9):
            t=random.uniform(0,6.28); r=(R-.35)*math.sqrt(random.random()); shape([star(4,1,.3)],.02,GL,(cx+r*math.cos(t),cy+r*math.sin(t),.09),random.uniform(.05,.1),.003)
        shape([circle(R),circle(R-.15)[::-1]],Z,V,(cx,cy,Z/2),1,.02)
        for r_ in(R-.012,R-.14): torus((cx,cy,Z+.012),r_,.022,G,(0,0,0),96)
        for y in(cy+.02,cy-1.12): h=math.sqrt(max(.01,(R-.1)**2-(y-cy)**2)); board(cx-h,cx+h,y)
        for s in(-1,1): shape([[(0,0),(.95*s,0),(.95*s,.62),(.62*s,.3),(.3*s,.1)][::s]],.7,W,(cx+s*(R-.93),yc+.09,.5),1,.02)   # 受け台
        shape([crescent(.34)],.09,G,(cx,cy+R+.3,Z*.5),1,.02); ball((cx,cy+R+.02,Z*.5),.09,G); [ball((cx+s*.42,cy+R*.965,Z*.5),.055,G) for s in(-1,1)]
        print('MOON',cx,cy,R,yc)
    front(60,4,100,78,640); render('wshelf-'+k)
def wshelff(k):
    """ガラス扉。飾りの手前に重ねる絵（わくだけ。ガラスの光は wpost.py で足す）"""
    reset(8); room_light(1.3); area((3.2,3.4,5),(3.4,1,0),1.5,60,'#d9c8ff'); V=wood('#2a1420','#6e3c46',.38,'y',.12); W=wood('#2a1420','#6e3c46',.38,'x',.12); G=metal('gold',.24); Z=1.1
    X=lambda x:P(x,0,Z)[0]; Y=lambda y:P(0,y,Z)[1]; xl,xr=X(66.3),X(97.7); c=(xl+xr)/2; y0,y1=Y(71.6),Y(23.9)
    for a,b in((xl,c-.012),(c+.012,xr)):
        w=.085; box(a,a+w,y0,y1,Z-.04,Z+.03,V,.015); box(b-w,b,y0,y1,Z-.04,Z+.03,V,.015); box(a+w-.01,b-w+.01,y0,y0+w,Z-.04,Z+.028,W,.012); box(a+w-.01,b-w+.01,y1-w,y1,Z-.04,Z+.028,W,.012)
        i=w+.012; tube([(a+i,y0+i,Z+.02),(b-i,y0+i,Z+.02),(b-i,y1-i,Z+.02),(a+i,y1-i,Z+.02)],.012,G,True,False)
    for s in(-1,1): ball((c+s*.045,(y0+y1)/2,Z+.06),.045,G); tube([(c+s*.045,(y0+y1)/2-.06,Z+.06),(c+s*.045,(y0+y1)/2-.24,Z+.06)],.014,G)
    front(60,4,100,78,640); render('wshelf-'+k+'f')
if __name__=='__main__':
    for n in sys.argv[1:]:
        g,k=n.split('-'); globals()[g](k)
