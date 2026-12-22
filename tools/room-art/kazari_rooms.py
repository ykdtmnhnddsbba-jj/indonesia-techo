# 月下図書室 飾り部屋6つの背景（100×150 の座標。飾りの置き場所は js/room.js の KZ_ROOMS とそろえる）
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from layers import *; import lib
exec(open(HERE+'/items.py').read().split('# ---------- 舞台')[0].split('from lib import *; import lib')[1])   # しるし・葉・花などの道具
Q=lambda px,py:((px-50)/10,(75-py)/10)
def B(x0,y0,x1,y1,z0,z1,m,b=.03): return box(Q(x0,0)[0],Q(x1,0)[0],Q(0,y1)[1],Q(0,y0)[1],z0,z1,m,b)
def start(seed,w='#4a3c78',k=.5,warm=420,cool=440):
    reset(seed); world(w,k); area((2.5,6,6),(0,3,0),4,warm,'#ffdcb0'); area((-4.5,1,7),(0,-1,0),3,cool,'#b9a6ff'); area((3,-4,7),(0,-5,0),3,cool,'#ffdcb0')
def shot(name):
    c=bpy.data.cameras.new('c'); q=link(bpy.data.objects.new('c',c)); c.sensor_fit='HORIZONTAL'; c.sensor_width=36; c.lens=36*4; q.location=(0,0,40.9); lib.sc.camera=q; res(860,1290); lib.sc.render.film_transparent=False; render('trophy-'+name)
def sky(n,x0,y0,x1,y1,z=.012,uv=((.04,.02),(.96,.02),(.96,.99),(.04,.99)),k=1.0):
    im=pic(f'{OUT}/sky-{n}.png',k,1); o=mesh([(*Q(x0,y1),z),(*Q(x1,y1),z),(*Q(x1,y0),z),(*Q(x0,y0),z)],[(0,1,2,3)],im); u=o.data.uv_layers.new(); [setattr(u.data[i],'uv',v) for i,v in enumerate(uv)]
def arch(cx,y1,w,y0,n=40): r=w/2; return [Q(cx-r,y1)]+[(Q(cx,0)[0]+r/10*math.cos(PI-i*PI/n),Q(0,y0+r)[1]+r/10*math.sin(i*PI/n)) for i in range(n+1)]+[Q(cx+r,y1)]
def wallwith(holes,m,z=.35,d=.35): shape([[(-6,-8.5),(6,-8.5),(6,8.5),(-6,8.5)]]+holes,d,m,(0,0,z),1,.0)
def planks(y,m,z=.6,t=1.0,rows=8,w=.41):
    with made() as g:
        for r in range(rows):
            for c in range(-3,4): x=c*2.6+(r*1.07)%2.6; box(x-1.3,x+1.288,-.06,0,r*(w+.01),r*(w+.01)+w,m,.008)
    group(g.objs,(0,Q(0,y)[1],z),(t,0,0))
def tiles(y,m1,m2,z=.6,t=1.0,s=1.25,rows=4,gold=True):
    with made() as g:
        for r in range(rows):
            for c in range(-6,7): box(c*s-s/2,c*s+s/2-.02,-.06,0,r*s,r*s+s-.02,m1 if (r+c)%2 else m2,.012); gold and cube((c*s+s/2-.01,0,r*s+s-.01),(.22,.03,.22),metal('gold'),.01,(0,PI/4,0))
    group(g.objs,(0,Q(0,y)[1],z),(t,0,0))
def shelfb(x0,x1,y,W,G,z=1.1,t=2.2,br=()):
    B(x0,y,x1,y+t,0,z,W,.04); B(x0,y+t*.38,x1,y+t*.6,z-.02,z+.05,G,.012)
    for b in br: plate2=[Q(b-1.1,y+t),Q(b+1.1,y+t),Q(b+.7,y+t+4.5),Q(b,y+t+6),Q(b-.7,y+t+4.5)]; shape([plate2],z*.7,W,(0,0,z*.38),1,.03); ball((*Q(b,y+t+6.2),z*.45),.1,G)
def drape(x0,x1,y0,y1,m,fold=7,z=.5,tie=None,side=1):
    vs=[];nu,nv=90,40; X=lambda u,v:(x0+(x1-x0)*u) if tie is None else (x0+(x1-x0)*(u*(1-.62*math.sin(PI*min(1,v/tie*.5) if v<tie else PI*(.5+.32*(v-tie)/(1-tie)))**3)) if side>0 else x1-(x1-x0)*(u*(1-.62*math.sin(PI*min(1,v/tie*.5) if v<tie else PI*(.5+.32*(v-tie)/(1-tie)))**3)))
    for j in range(nv+1):
        for i in range(nu+1): u,v=i/nu,j/nv; a=2*PI*fold*u; p=Q(X(u,v),y0+(y1-y0)*v); vs.append((p[0],p[1],z+.13*(math.sin(a)+.35*math.sin(a*2.3+1.7))))
    mesh(vs,[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)],m,True)
def swag(x0,x1,y,d,m,z=.7,fr=None):
    vs=[];n,k=40,14
    for j in range(k+1):
        for i in range(n+1): t=i/n; s=math.sin(PI*t); p=Q(x0+(x1-x0)*t,y+d*(j/k)*(.25+.75*s)); vs.append((p[0],p[1],z+.10*math.sin(j*2.1)*s+.2*s))
    mesh(vs,[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(k) for i in range(n)],m,True); fr and tube(vs[-(n+1):],.05,fr,smoothc=False)
def sconce(x,y,k=1,c='#ffb060',e=26):
    G=metal('gold'); p=Q(x,y); tube([(p[0],p[1]-.35*k,.35),(p[0],p[1]-.45*k,.8),(p[0],p[1],.95)],.05*k,G); lathe([(0,0),(.2*k,0),(.26*k,.1*k),(0,.12*k)],(0,0,0),G,24).__setattr__('location',(p[0],p[1],.95)); cube((p[0],p[1]+.3*k,.95),(.16*k,.5*k,.16*k),wax(),.03); o=ball((p[0],p[1]+.72*k,.95),.1*k,emit('#ffdf9a',2.2),(.8,1.9,.8)); point((p[0],p[1]+.7*k,1.7),e,c,.12)
def column(x,y0,y1,r,m,z=.6):
    a,b=Q(x,y1),Q(x,y0); h=b[1]-a[1]; o=lathe([(0,0),(r*1.5,0),(r*1.5,.18),(r*1.25,.3),(r*1.1,.45),(r,.55),(r*.9,h-.6),(r*1.05,h-.5),(r*1.2,h-.3),(r*1.6,h-.12),(r*1.6,h),(0,h)],(0,0,0),m,48,1,(12,.03)); o.rotation_euler=(-PI/2,0,0); o.location=(a[0],a[1],z); G=metal('gold',.26); [torus((a[0],a[1]+q,z),r*1.2,.05,G,(PI/2,0,0)) for q in(.33,h-.38)]
def heap(x,y,r,h,n,seed=1):
    G=metal('gold',.24); rr=random.Random(seed); p=Q(x,y); o=ball((p[0],p[1],1.1),r,G,(1,h/r,.5))
    for i in range(n): a=rr.uniform(0,PI); q=math.sqrt(rr.random()); X=r*q*math.cos(a); Y=h*q*math.sin(a); lathe([(0,-.03),(.17,-.03),(.18,0),(.17,.03),(0,.03)],(p[0]+X,p[1]+Y,1.15+r*.5*math.sqrt(max(0,1-q*q))),G,18,0).rotation_euler=(rr.uniform(-1,1),rr.uniform(-1,1),0)
    [ball((p[0]+rr.uniform(-.7,.7)*r,p[1]+rr.uniform(.1,.6)*h,1.25+r*.45),.13,gem(c,.6),seg=10) for c in('#d84a7a','#5a6af0','#8a4ae0')]
# ---------- 1. 栄光の広間 ----------
def hall():
    start(41); G=metal('gold',.26); M_=marble('#cdc4e2','#8a78b8',.8,.2); D=marble('#2c2146','#6a4ea0',.9,.4); V=cloth('#4a1f5a','#7a3f8a',rough=.8,weave=60); W=wood('#21141f','#543848',.35); P1=cloth('#2c1a40','#4a3064',T('m-damask'),'#a57c44',(1.7,2.55)); win=arch(50,74,34,6)
    sky('study-yoru',28,2,72,78); wallwith([win],P1); [tube([(x,y,z) for x,y in win],r,m,smoothc=False) for r,z,m in((.17,.55,W),(.07,.7,G))]
    [B(x-.35,6,x+.35,76,.05,.2,W,.02) for x in(41.5,50,58.5)]; [B(32,y-.35,68,y+.35,.05,.2,W,.02) for y in(24,40,56)]; torus((*Q(50,24),.12),.85,.045,G)
    for x in(27,73): column(x,3,108,.42,M_)
    for x0,x1 in((3,22),(78,97)): [B(x0,y,x1,y+.7,.5,.62,G,.01) for y in(8.5,74)]; [B(x,8.5,x+.7,74.7,.5,.62,G,.01) for x in(x0,x1-.7)]
    B(-5,-3,105,2,0,1.1,W,.08); B(-5,2,105,2.7,0,1.0,G,.02); swag(28,50,2,8,V,1.1,G); swag(50,72,2,8,V,1.1,G); [drape(a,b,2,22,V,2,1.1) for a,b in((26,30),(48,52),(70,74))]
    [sconce(x,86,1.1) for x in(27,73)]; B(-5,80,105,150,0,.5,W,.02); B(-5,79.2,105,80,0,.62,G,.012)
    for x0,x1,y0,y1,z in((31,69,88,104,1.2),(9,91,104,123,2.0),(-6,106,123,142,2.8)):
        B(x0,y0,x1,y1+2,0,z,D,.05); B(x0-.7,y0,x1+.7,y0+2.2,0,z+.12,M_,.05); B(x0-.7,y0+2.2,x1+.7,y0+2.8,0,z+.1,G,.01); B(39,y0-.15,61,y1+2,0,z+.16,V,.02); [B(x,y0,x+.5,y1+2,0,z+.18,G,.01) for x in(39.6,59.9)]
        n=int((x1-x0)/19); [[B(a+1.5,y0+5,a+17,y0+5.5,z,z+.04,G,.008),B(a+1.5,y1-1.5,a+17,y1-1,z,z+.04,G,.008)] for a in [x0+1+i*19 for i in range(n+1)] if (a+17<39 or a>61) and a+17<x1+1]
    tiles(141,M_,D,2.6,1.05,1.4,3); shot('hall')
# ---------- 2. ことばの星見塔 ----------
def tower():
    start(42,'#3a4488',.55,360,480); G=metal('gold',.26); W=wood('#1a1a30','#454a74',.35); V=wood('#1a1a30','#454a74',.35,'y'); P1=cloth('#121838','#26326a',T('m-stars'),'#d9b86a',(2.2,2.2)); c=circle(1.95,72); hole=[(Q(50,29)[0]+x,Q(0,29)[1]+y) for x,y in c]
    sky('attic-yoru',28,7,72,51); wallwith([hole],P1); C=Q(50,29); [torus((C[0],C[1],z),R,r,m,(0,0,0),96) for R,r,z,m in((2.05,.2,.5,W),(1.93,.06,.66,G),(2.3,.05,.58,G))]; [tube([(C[0]+.62*math.cos(a),C[1]+.62*math.sin(a),.15),(C[0]+1.95*math.cos(a),C[1]+1.95*math.sin(a),.15)],.05,W,smoothc=False) for a in [i*PI/4 for i in range(8)]]; torus((*C,.15),.62,.05,W); [plate_star(C[0]+2.3*math.cos(a),C[1]+2.3*math.sin(a),.62,.17,G) for a in [i*PI/6 for i in range(12)]]
    # 丸い天井の骨
    dome=wood('#1c1c36','#50568a',.4); [tube([Q(x0,-4)+(.6,),(Q(x0,0)[0]*.98,Q(0,0)[1],1.0),(Q(50,0)[0]+(x0-50)/10*.55,Q(0,-7)[1],1.4)],.0001,dome) for x0 in()]; B(-5,-4,105,1.5,0,1.0,dome,.08); B(-5,1.5,105,2.2,0,.9,G,.02); swag(-4,30,1.5,5,cloth('#1f2a5c','#3f4f96',T('m-cstar'),'#d9b86a',(1.2,1.2),rough=.8,weave=60),.95,G); swag(70,104,1.5,5,cloth('#1f2a5c','#3f4f96',T('m-cstar'),'#d9b86a',(1.2,1.2),rough=.8,weave=60),.95,G)
    [rope((*Q(x,1),.8),(*Q(x,y),.8),.012,G) or plate_star(*Q(x,y+1.4),.8,s,emit('#ffe7a0',1.3)) for x,y,s in((28,14,.16),(33,9,.12),(68,10,.12),(72,16,.16),(26,24,.1),(74,27,.11))]
    # 本棚と机
    B(2,73,98,152,0,.6,wood('#0c0d1c','#20244a',.6,'y',.25),0); [B(a,72,b,140,0,1.15,V,.05) for a,b in((1,4),(96,99))]; B(0,70,100,73,0,1.3,W,.08); B(.4,72.2,99.6,72.8,1.2,1.36,G,.012); [B(x,73,x+.4,132,.1,.62,mat('#07081a',.9),0) for x in range(10,96,8)]
    shelfb(3,97,89,W,G,1.2); shelfb(0,100,111.5,W,G,1.7,3.2)
    B(3,114.7,97,137,0,1.45,V,.05); [(B(x,117.5,x+20,134,1.4,1.55,W,.05),B(x+1.2,118.8,x+18.8,119.3,1.5,1.6,G,.008),B(x+1.2,132.2,x+18.8,132.7,1.5,1.6,G,.008),ball((*Q(x+10,125.5),1.62),.12,G)) for x in(5.5,28.5,51.5,74.5)]; [sconce(x,84,.8,e=16) for x in()]; tiles(136,mat('#1a2250',.3),mat('#33407e',.3),1.6,1.05,1.4,4); point((0,0,2.5),40,'#8a9aff',.5); shot('tower')
def plate_star(x,y,z,r,m): return shape([star(5,r,r*.46)],.08,m,(x,y,z),1,.01)
# ---------- 3. 月の温室 ----------
def green():
    start(43,'#3a5a78',.55,300,420); G=metal('gold',.26); I=mat('#2f5a50',.35,.5); W=wood('#2a1c18','#6a4c3a',.5); L=noise_mat('#1c4a38','#4f8a68',3,.5,.1,vary=.35); sky('study-yoru',-6,-6,106,96,-.6,((0,.0),(1,.0),(1,1),(0,1)),.95)
    m=arch(50,100,64,3); 
    for x in(4,18,34,50,66,82,96): B(x-.6,14 if x in(4,96) else 3,x+.6,96,0,.16,I,.02)
    for y in(20,38,56,74): B(-4,y-.5,104,y+.5,0,.14,I,.02)
    [tube([(x,y,.25) for x,y in arch(50,96,w,y0)],r,mm,smoothc=False) for w,y0,r,mm in((92,2,.16,I),(92,2,.05,G),(60,8,.1,I))]; [tube([(*Q(50,32),.2),(4.6*math.cos(a),Q(0,48)[1]+4.6*math.sin(a),.2)],.05,I,smoothc=False) for a in [PI*(i+1)/8 for i in range(7)]]; [torus((*Q(50,30),.25),r,.05,G) for r in(.9,1.05)]; B(-5,-3,105,1.6,0,.7,I,.06); B(-5,1.6,105,2.2,0,.75,G,.01)
    for sd in(-1,1):   # わきの葉
        for i in range(34): y=random.uniform(4,72); x=50+sd*random.uniform(44,52); p=Q(x,y); o=leaf((0,0,0),random.uniform(.7,1.5),0,L,.32,0,.2); o.rotation_euler=(-.35,.0,0); o.location=(p[0],p[1],.45+random.uniform(0,.4)); o.rotation_euler=(random.uniform(-.5,.1)-PI/2,0,random.uniform(-.9,.9)+(sd*.8))
    # 段になった台
    B(-5,92,105,152,0,.3,noise_mat('#3a3444','#6a6078',3,.85,.6),.02)
    for r in range(7): [B(x,93+r*6.6,x+13.6,93+r*6.6+6.2,.2,.42+random.uniform(0,.05),noise_mat('#4a4058','#7d7290',4,.85,.6,vary=.3),.06) for x in [-8+c*14+(r%2)*7 for c in range(9)]]
    shelfb(2,98,79.5,W,G,1.3,2.6,(10,37,63,90)); shelfb(2,58,102,W,G,1.5,2.6,(8,30,52)); [tube([Q(x,81.5)+(1.2,),Q(x+random.uniform(-1.5,1.5),88)+(1.35,),Q(x+random.uniform(-2.5,2.5),88+random.uniform(3,8))+(1.35,)],.03,L) for x in(20,24,46,50,76,80)]
    for x0 in(22,48,78):
        for i in range(9): p=Q(x0+random.uniform(-3,3),83+i*1.3); o=leaf((0,0,0),.4,0,L,.5); o.location=(p[0],p[1],1.45); o.rotation_euler=(-PI/2-.2,0,random.uniform(-2.2,2.2)+PI)
    tiles(133,noise_mat('#4a4a62','#7a7a98',2,.7,.3,vary=.2),noise_mat('#3a3a54','#66668a',2,.7,.3,vary=.2),1.0,1.05,1.3,4,False); [sconce(x,72,.0001) for x in()]; [ball((*Q(x,y),1.2),.05,emit('#d8ffc0',4)) for x,y in [(random.uniform(3,97),random.uniform(8,130)) for _ in range(26)]]; point((0,3,3),60,'#a8c0ff',.8); point((-3,-4,3),40,'#ffd0a0',.6); shot('green')
# ---------- 4. 宝石の宝物庫 ----------
def vault():
    start(44,'#4a3468',.42,380,330); G=metal('gold',.24); W=wood('#24141c','#5e3e48',.35); St=[noise_mat(a,b,3,.85,.7,dist=.05,vary=.2) for a,b in(('#3a3048','#6a5c80'),('#332a42','#5e5274'),('#423650','#74668a'))]; Vv=cloth('#2c1244','#5a2f80',rough=.8,weave=50); holes=[arch(50,65,42,9),arch(16,37,24,11),arch(84,37,24,11),arch(16,65,24,41),arch(84,65,24,41)]
    mesh([(*Q(-6,150),-.7),(*Q(106,150),-.7),(*Q(106,-5),-.7),(*Q(-6,-5),-.7)],[(0,1,2,3)],Vv); wallwith(holes,St[1],-.15,1.1)
    for r in range(24):   # 石積み（くぼみの所はよける）
        y=-1+r*6.4
        for c in range(9):
            x0=-10+c*14+(r%2)*7; cx,cy_=x0+7,y+3.1
            if any(abs(cx-hx)<hw/2+6.2 and ht-4<cy_<hb+4 for hx,hw,ht,hb in((50,42,9,65),(16,24,11,37),(84,24,11,37),(16,24,41,65),(84,24,41,65))): continue
            B(x0+.2,y+.2,x0+13.8,y+6.2,.3,.5+random.uniform(0,.1),random.choice(St),.08)
    for h,(cx,w,y1) in zip(holes,((50,42,65),(16,24,37),(84,24,37),(16,24,65),(84,24,65))): tube([(x,y,.45) for x,y in h],.14,St[2],smoothc=False); tube([(x,y,.58) for x,y in h],.055,G,smoothc=False); B(cx-w/2-1.5,y1,cx+w/2+1.5,y1+2.2,-.7,.75,St[2],.05); B(cx-w/2-1.5,y1+.7,cx+w/2+1.5,y1+1.3,.7,.8,G,.01); point((*Q(cx,y1-w*.75),.3),30 if w>30 else 13,'#ffc98a',.25)
    [emblem2('gem',*Q(50,6.5),.62)]; shelfb(3,97,87.5,W,G,1.3,2.4,(12,50,88)); shelfb(3,97,110,W,G,1.5,2.4,(12,50,88)); [sconce(x,75,1.0,e=30) for x in(33,67)]
    tiles(131,St[0],St[2],1.2,1.05,1.7,4,False); heap(4,140,1.5,1.5,120,1); heap(97,139,1.5,1.7,120,2); heap(56,136,1.0,.6,60,3); point((0,-5,3.5),70,'#ffc070',.6); shot('vault')
def emblem2(k,x,y,z): G=metal('gold',.24); shape([[(-.55,.1),(-.3,.35),(.3,.35),(.55,.1),(0,-.5)]],.2,gem('#8a5ae8',.6),(x,y,z),1,.04); shape([circle(.8)],.12,G,(x,y,z-.1),1,.03)
# ---------- 5. 音楽とお茶のサロン ----------
def salon():
    start(45,'#5a3c68',.5,430,400); G=metal('gold',.26); W=wood('#2c1420','#6e4450',.35); M_=marble('#e2d2e0','#b08aa8',.9,.2); P1=cloth('#4a2238','#6b3450',T('m-rose'),'#d39a7c',(1.25,1.62),sheen='#f2b8cf'); win=[Q(68,54),Q(68,8),Q(96,8),Q(96,54)]; V=cloth('#5a2f70','#8f5cb0',rough=.75,weave=80,sheen='#f0d0ff')
    sky('study-yoru',66,6,98,56); wallwith([win],P1); [tube([(x,y,z) for x,y in win+win[:1]],r,m,smoothc=False) for r,z,m in((.15,.5,W),(.05,.64,G))]; B(81.6,8,82.4,54,.05,.2,W,.02); [B(68,y,96,y+.8,.05,.2,W,.02) for y in(23,38)]; tube([Q(62,6)+(.95,),Q(102,6)+(.95,)],.07,G,smoothc=False); drape(63,79,6,60,V,5,.85,.6,1); drape(85,101,6,60,V,5,.85,.6,-1)
    B(-5,-3,105,1.8,0,.6,W,.08); B(-5,1.8,105,2.4,0,.55,G,.02); B(-5,78,105,150,0,.55,W,.02); B(-5,77,105,78.6,0,.7,W,.04); B(-5,76.4,105,77,0,.62,G,.012); [[B(x,y,x+15,y+.5,.5,.6,G,.008) for y in(82,112)]+[B(x+a,82,x+a+.5,112.5,.5,.6,G,.008) for a in(0,14.5)] for x in(-9,60,78)]
    shelfb(3,45,31.5,W,G,1.2,2.2,(8,24,40))
    # 暖炉
    B(9,69,55,108,0,1.0,M_,.05); B(15,76,49,110,.9,1.06,mat('#0c0709',.95),.02); [B(a,69,b,110,0,1.35,M_,.06) for a,b in((8,15),(49,56))]; B(8,69,56,77,0,1.3,M_,.06); B(4,65.5,60,69,0,1.7,M_,.08); B(4,68,60,68.7,1.6,1.78,G,.012); [emblem_front('moon',*Q(32,73),1.42,.32,G)]; [shape([star(4,.25,.07)],.05,G,(*Q(x,73),1.36),1,.01) for x in(20,44)]; tube([Q(15.5,110)+(1.1,)]+[(Q(32,0)[0]+1.65*math.cos(PI-i*PI/20),Q(0,92)[1]+1.25*math.sin(i*PI/20),1.1) for i in range(21)]+[Q(48.5,110)+(1.1,)],.06,G,smoothc=False)
    fm=grad_emit('#ff7a2c','#ffe08a',.8,1.5); [(o:=lathe([(0,0),(.26*k,.12*h),(.3*k,.28*h),(.2*k,.55*h),(.07*k,.85*h),(0,h)],(*Q(x,107),1.1+.1*q),emit(c,1.25),24)).__setattr__('rotation_euler',(-PI/2,0,t)) for x,k,h,t,q,c in((25,1.0,1.0,.15,0,'#f0702a'),(29,1.2,1.5,.08,0,'#f0702a'),(34,1.3,1.75,-.05,0,'#f0702a'),(39,1.0,1.15,-.15,0,'#f0702a'),(27,.7,.7,.1,1,'#ffc050'),(31.5,.9,1.15,.03,1,'#ffc050'),(35.5,.8,1.0,-.08,1,'#ffc050'),(32.5,.5,.6,0,2,'#fff0b0'))]; [tube([Q(a,b)+(1.25,),Q(c,d)+(1.25,)],.2,wood('#1a0e0c','#5a3424',.8),smoothc=False) for a,b,c,d in((21,108,42,105),(23,104.5,43,108.5))]; point((*Q(32,99),2.6),130,'#ff9040',.4)
    shelfb(60,98,73.5,W,G,1.2,2.2,(65,93)); B(59,95.5,99,98,0,1.6,W,.05); B(59,96.6,99,97.2,1.5,1.66,G,.01); B(61,98,97,136,0,1.4,W,.04); [(B(x,101,x+16,130,1.35,1.5,wood('#2c1420','#6e4450',.35,'y'),.05),ball((*Q(x+(14 if x<70 else 2),114),1.55),.1,G)) for x in(62.5,79.5)]
    planks(127,wood('#3a1e22','#8a5a50',.3),1.0,1.05,9); o=torus((*Q(46,146),1.9),1,.03,G); bpy.data.objects.remove(o)
    with made() as g: cy_=lathe([(0,0),(4.6,0),(4.6,.04),(0,.05)],(0,0,0),cloth('#4a2a66','#6f4694',T('m-damask'),'#d8a86a',(1.6,2.4),rough=.9,weave=30),96,0); cy_.scale=(1,.62,1); torus((0,0,.04),4.45,.07,G).scale=(1,.62,1); torus((0,0,.04),4.0,.03,G).scale=(1,.62,1)
    group(g.objs,(0,Q(0,143)[1],2.6),(-.72,0,0))
    # 低いテーブル
    B(24,129.5,62,131.6,.8,3.0,W,.08); B(24,130.3,62,130.9,2.9,3.05,G,.01); [B(a,131.6,b,146,2.4,2.8,W,.04) for a,b in((26,28.4),(57.6,60))]; swag(24.5,61.5,131.3,5,cloth('#e8dcf0','#fbf4ff',rough=.8,weave=80),2.95,G); shot('salon')
def emblem_front(k,x,y,z,s,m): return shape([crescent(1)],.1,m,(x,y,z),s,.05)
# ---------- 6. 群島の間 ----------
def nusa():
    start(46,'#4a4a80',.5,430,420); G=metal('gold',.26); W=wood('#2e1812','#7a4a30',.38); V=wood('#2e1812','#7a4a30',.38,'y'); P1=cloth('#3a1a1c','#6a3428',T('m-kawung'),'#9a6a34',(.95,.95),rough=.7); op=[Q(27,66),Q(27,20),Q(32,13),Q(50,9),Q(68,13),Q(73,20),Q(73,66)]
    sky('nook-yoru',22,4,78,70); wallwith([op],P1); [tube([(x,y,z) for x,y in op+op[:1]],r,m,smoothc=False) for r,z,m in((.2,.5,W),(.06,.7,G))]
    for x in(25,75,1.5,98.5):
        B(x-1.9,4,x+1.9,130,0,.95,V,.08); [B(x-2.4,y,x+2.4,y+2.2,0,1.05,W,.05) for y in(5,40,74)]; [B(x-2.4,y+.8,x+2.4,y+1.4,1.0,1.1,G,.01) for y in(5,40,74)]; [shape([star(4,.17,.06)],.06,G,(*Q(x,y),.98),1,.01) for y in(14,22,30,50,58,66)]
    B(-5,-3,105,4.5,0,1.3,W,.08); B(-5,4,105,4.7,0,1.36,G,.02); [shape([[Q(x-2.6,4.5),Q(x+2.6,4.5),Q(x+1.6,8.5),Q(x,10.5),Q(x-1.6,8.5)]],.25,W,(0,0,1.0),1,.05) for x in range(6,100,8)]; [ball((*Q(x,10.8),1.05),.09,G) for x in range(6,100,8)]
    # 手すり
    B(26,64,74,66.5,0,1.1,W,.05); B(26,64.9,74,65.5,1.0,1.16,G,.01); [B(x,66.5,x+1.4,74,.3,.7,V,.03) for x in range(29,73,5)]; B(26,73,74,75,0,1.0,W,.04)
    # 竹をあんだかべ
    ba=[noise_mat(a,b,3,.6,.2,vary=.2) for a,b in(('#6a4a2c','#b08450'),('#5a3e26','#96703f'))]; B(-5,76,105,132,0,.55,mat('#1c0f0c',.9),0)
    for r in range(15):
        for c in range(27): B(-3+c*4,76+r*3.8,-3+c*4+3.7,76+r*3.8+3.5,.5,.62+.08*((r+c)%2),ba[(r+c)%2],.05)
    shelfb(0,100,87.5,W,G,1.3,2.4,(12,50,88)); shelfb(0,100,109.5,W,G,1.5,2.4,(12,50,88)); planks(131,wood('#3a2014','#96623c',.3),1.1,1.05,8)
    for x,y in((32,18),(68,18)): p=Q(x,y); rope((p[0],Q(0,10)[1],1.1),(p[0],p[1]+.3,1.1),.02,G); lathe([(.1,.3),(.32,.2),(.4,0),(.32,-.25),(.12,-.35)],(p[0],p[1],1.1),mat('#ffc878',.6,0,emit='#ffa040',es=1.0),8,0).__setattr__('rotation_euler',(-PI/2,0,0)); bpy.context.view_layer.update(); point((*p,2.0),26,'#ffb060',.2)
    for sd in(-1,1):
        L=noise_mat('#1c4a38','#4f8a68',3,.5,.1,vary=.3)
        for i in range(9): o=leaf((0,0,0),random.uniform(1.6,2.6),0,L,.16,0,.3); p=Q(50+sd*49,132); o.location=(p[0],p[1]+.2,1.9+i*.03); o.rotation_euler=(-PI/2-.1,0,sd*(.2+i*.16)-(0 if sd>0 else 0))
    point((0,2,3),50,'#a8b0ff',.8); shot('nusa')
if __name__=='__main__':
    import traceback
    for n in sys.argv[1:]:
        try: globals()[n]()
        except Exception: print('NG',n); traceback.print_exc()
