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
_c=src[src.index('def ceiling('):src.index('TOP=18')].replace('X=9; Z=9','X=5.03; Z=9')
exec(compile(_c,'ceil','exec'))
def wshelf(k):
    """右の大きい棚（2列）。右の画面で見た位置（横 62〜100）に置く"""
    reset(8); room_light(1.3); catcher(-.002); area((-1.0,1,7),(3.4,-.4,0),1.5,90,'#ffd9a8'); area((3.2,3.4,5),(3.4,1,0),1.5,60,'#d9c8ff')
    d,l=('#2c1a14','#7a5238') if k=='wood' else ('#1a1226','#4a3660'); W=wood(d,l,.38,'x',.12); V=wood(d,l,.38,'y',.12); G=metal('gold',.24); Z=1.0; bk=wood(mixhex(d,'#000000',.45),mixhex(l,'#000000',.45),.6,'y',.2)
    X=lambda x,z=Z:P(x,0,z)[0]; Y=lambda y,z=Z*.5:P(0,y,z)[1]
    xl,xr=X(65.5),X(98.5); cx=(xl+xr)/2; yb=P(0,74,0)[1]+.05
    def board(x0,x1,y): box(x0,x1,y-.14,y,.02,Z+.02,W,.025); box(x0,x1,y-.095,y-.05,Z+.02,Z+.045,G,.008)
    def cab(yt,ys):
        box(xl,xr,yb,yt,0,.06,bk,0)
        for i in range(1,8): x=xl+(xr-xl)*i/8; box(x-.012,x+.012,yb,yt,.05,.075,mat('#0a070c',.9),0)
        for x in(xl,xr): box(x-.075,x+.075,yb-.05,yt,0,Z,V,.025); tube([(x,yb+.1,Z+.01),(x,yt-.05,Z+.01)],.022,G,smoothc=False)
        for y in ys: board(xl,xr,y)
        box(xl-.02,xr+.02,yb,ys[-1]-.12,0,Z-.06,W,.02); box(xl-.1,xr+.1,yb-.05,yb+.14,0,Z+.06,W,.03)
        box(xl-.14,xr+.14,yt-.02,yt+.1,0,Z+.1,W,.035); box(xl-.1,xr+.1,yt-.05,yt-.02,0,Z+.115,G,.008)
    if k=='wood': cab(Y(22.5),[Y(38),Y(54),Y(71)])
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
if __name__=='__main__':
    for n in sys.argv[1:]:
        g,k=n.split('-'); globals()[g](k)
