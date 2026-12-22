# 月下図書室 部屋の作り（壁紙・床・天井・窓・カーテン・棚・照明・ラグ・外の景色）の絵
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *; import lib
T=lambda n:f'{TEX}/{n}.png'
# ========== 壁 ==========
def wains(d,l,panel=True,g='gold'):
    W=wood(d,l,.35); G=metal(g,.25)
    box(-5.6,5.6,-3.9,-2.35,0,.10,W,.02); box(-5.6,5.6,-2.42,-2.26,0,.24,W,.05); box(-5.6,5.6,-2.25,-2.21,0,.16,G,.015); box(-5.6,5.6,-3.9,-3.5,0,.2,W,.04)
    if panel:
        for i in range(-1,7):
            x=-5+i*1.72+.1
            for a,b,c,d in ((x,x+1.45,-2.66,-2.62),(x,x+1.45,-3.36,-3.32),(x,x+.04,-3.36,-2.62),(x+1.41,x+1.45,-3.36,-2.62)): box(a,b,c,d,.08,.15,G,.012)
def slats(d,l):
    W=wood(d,l,.4,'y'); G=metal('gold',.3)
    for i in range(26): box(-5.6+i*.44,-5.6+i*.44+.425,-3.9,-2.4,0,.09,W,.02)
    box(-5.6,5.6,-2.42,-2.28,0,.22,wood(d,l,.35),.04); box(-5.6,5.6,-2.28,-2.24,0,.14,G,.012); box(-5.6,5.6,-3.9,-3.5,0,.2,wood(d,l,.35),.04)
def base(d,l): box(-5.6,5.6,-3.9,-3.42,0,.18,wood(d,l,.35),.04); box(-5.6,5.6,-3.44,-3.38,0,.12,metal('gold',.3),.012)
def paper(m): mesh([(-6,-4,0),(6,-4,0),(6,4,0),(-6,4,0)],[(0,1,2,3)],m)
BOOKC=['#5b4a82','#2f4a6e','#6a3048','#3f5a4c','#7a5a36','#4a3a6e','#2f5f63','#7a3a4e','#3a3550','#8a6a5a']
def books(x0,x1,y,h,z0,z1,lean=True,cols=BOOKC,wr=(.12,.28)):
    """x0〜x1 に本を立てる（y = 棚板の上、h = 高さの上限）"""
    G=metal('gold',.3); x=x0
    while x<x1-.1:
        w=min(random.uniform(*wr),x1-x); hh=h*random.uniform(.72,.96); c=random.choice(cols); zz=z1-random.uniform(0,.12)
        if lean and random.random()<.06 and x1-x>.7:
            o=box(-w/2,w/2,0,hh,z0,zz,mat(c,.6),.03); o.location.x=x+w/2+.13; o.location.y=y+hh/2; o.rotation_euler=(0,0,.17); x+=w+.3; continue
        box(x,x+w-.012,y,y+hh,z0,zz,noise_mat(mixhex(c,'#000000',.25),c,6,.55,.25,detail=4),.035)
        k=random.random()
        if k<.75:
            for t in ((.14,.86) if k<.4 else (.1,.16,.84,.9)): box(x-.001,x+w-.011,y+hh*t-.012,y+hh*t+.012,z1-.4,zz+.007,G,.004)
        if k<.3: box(x+w*.2,x+w*.8-.012,y+hh*.6,y+hh*.74,z1-.4,zz+.008,G,.004)
        elif k<.55: ball((x+w/2-.006,y+hh*.6,zz),.035,G,(1,1,.4),seg=12)
        x+=w
def wall(k):
    reset(); room_light()
    if k=='damask': paper(cloth('#251738','#4a3270',T('m-damask'),'#b98d4c',(1.52,2.28))); wains('#21141f','#4e3442')
    if k=='stripe': paper(cloth('#2b2140','#3a2d56',T('m-stripe'),'#a58ad8',(1.25,1.25),foil_metal=.0,rough=.5)); wains('#1d1622','#43303f')
    if k=='stars': paper(cloth('#141a3c','#26305e',T('m-stars'),'#d9b86a',(2.2,2.2))); wains('#171a30','#343a5e')
    if k=='rose': paper(cloth('#4a2238','#6b3450',T('m-rose'),'#d39a7c',(1.25,1.62),sheen='#f2b8cf')); wains('#2c1420','#66404e')
    if k=='moon': paper(cloth('#1c1533','#32265a',T('m-moon'),'#cfa95a',(2.9,2.17))); slats('#1c1524','#46344c')
    if k=='wood':
        W=wood('#2a1a1c','#7a5344',.42,'y',.3,.9)
        for i in range(15): box(-5.6+i*.75,-5.6+i*.75+.735,-3.9,3.9,0,.1,W,.03)
        for y in (2.2,-1.1):
            pass
        base('#21141a','#54393a')
    if k=='brick':
        paper(noise_mat('#1a1518','#332a2c',9,.95,.5)); B=[noise_mat(a,b,3,.85,.9,detail=9,dist=.05,vary=.35) for a,b in (('#3a2226','#6b4038'),('#33242c','#5e4248'),('#402a24','#744c3a'))]
        o=[cube((0,0,-9),(.94,.36,.2),b,.035) for b in B]
        for r in range(20):
            for c in range(-6,7):
                x=c*.99+(r%2)*.495+random.uniform(-.012,.012); y=-3.62+r*.405; duplicate(random.choice(o),(x,y,random.uniform(.0,.05)),(random.uniform(-.03,.03),random.uniform(-.03,.03),random.uniform(-.008,.008)))
        S=noise_mat('#2c2830','#565060',2,.85,.8,detail=9,dist=.05,vary=.2)
        for i in range(-3,4): cube((i*1.9+.3,-3.6,.1),(1.86,.5,.3),S,.05)
    if k=='books':
        W=wood('#24161a','#5c3c3a',.4); G=metal('gold',.3); paper(mat('#0e0a12',.9)); hs=1.42
        for i in range(-1,6): 
            y=-3.42+i*hs; box(-6,6,y-.1,y,0,.62,W,.02); box(-6,6,y-.07,y-.03,.55,.635,G,.006)
        for r in range(5):
            y=-3.42+r*hs
            for cidx in range(5):
                x0=-6.05+cidx*2.42+.1; x1=x0+2.22; q=random.random()
                if q<.22:
                    books(x0,x0+1.35,y,hs-.2,.1,.5); xx=x0+1.42
                    for t in range(3): box(xx,xx+random.uniform(.6,.75),y+t*.16,y+t*.16+.15,.1,.5,mat(random.choice(BOOKC),.6),.03)
                    ball((xx+.33,y+.64,.36),.16,metal('gold',.2) if q<.1 else mat('#8a6be0',.05,0,Coat_Weight=1.,emit='#7b4fd0',es=.4))
                else: books(x0,x1,y,hs-.2,.1,.52)
        for c in range(6): x=-6.05+c*2.42; box(x-.06,x+.06,-3.9,3.9,0,.68,wood('#24161a','#5c3c3a',.4,'y'),.03)
        box(-6,6,-3.9,-3.42,0,.72,W,.04); box(-6,6,-3.46,-3.42,.6,.75,G,.01)
    front(0,0,100,74,1000,False); render('wall-'+k)
# ========== 床 ==========
def floor_cam(tr=False): 
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); o.location=(0,-3.6,4.2); look(o,(0,2.35,0)); c.lens=43; lib.sc.camera=o; res(1000,460); lib.sc.render.film_transparent=tr
def floor_light(k=1): world('#5a4a86',.35*k); area((1.6,6.2,5.5),(.2,2.2,0),3,300*k,'#cfc2ff'); area((-2.8,1.5,3.4),(-1.2,2.6,0),1.6,150*k,'#ffc98a')
def edge(d='#1c1018',l='#46303a'): box(-9,9,5.86,5.93,-.01,.012,metal('gold',.3),.004); box(-9,9,5.93,6.8,-.01,.01,wood(d,l),.004)
def vis(x,y,r=0): return -5.6-r<x<5.6+r and -1.4-r<y<8.4+r
def tilefloor(s,ms,j,bev=.012,rot=False,pick=None,h=.05,metalj=None):
    box(-9,9,-3,14,-.3,-h*.35,metalj or mat(j,.7),0); o=[cube((0,0,-9),(s-.02,s-.02,h),m,bev) for m in ms]; a=math.pi/4 if rot else 0
    for i in range(-14,18):
        for k in range(-14,18):
            x,y=i*s,k*s
            if rot: x,y=(i-k)*s*math.cos(a),(i+k)*s*math.sin(a)
            if vis(x,y,s): duplicate(o[pick(i,k) if pick else 0],(x,y,-h/2+random.uniform(-.003,0)),(random.uniform(-.003,.003),random.uniform(-.003,.003),a+random.choice((0,math.pi/2,math.pi)) if not rot else a))
def planks(d,l,w=.42,L=2.6):
    box(-9,9,-3,14,-.3,-.03,mat('#0b0609',.9),0); W=wood(d,l,.3); o=cube((0,0,-9),(L-.012,w-.012,.05),W,.008)
    for r in range(-4,24):
        for c in range(-4,5): x=c*L+(r*1.07)%L; y=r*w; vis(x,y,L) and duplicate(o,(x,y,-.025+random.uniform(-.004,0)))
def herring(d,l,Lw=1.2,Wd=.24,alt=None):
    box(-9,9,-3,14,-.3,-.03,mat('#0b0609',.9),0); os_=[cube((0,0,-9),(Lw-.004,Wd-.004,.03),m,.008) for m in ([wood(d,l)]+([alt] if alt else []))]; s=math.sqrt(.5)
    for i in range(-22,60):
        for j in range(-24,24):
            u=i*Wd+j*Lw; v=i*Wd-j*Lw
            for k in (0,1):
                a=(u+Lw/2,v+Wd/2) if k==0 else (u+Wd/2,v+Wd+Lw/2); x=(a[0]-a[1])*s; y=(a[0]+a[1])*s
                if vis(x,y,.8): duplicate(os_[k if alt else 0],(x,y,-.015+random.uniform(-.004,0)),(0,0,math.pi/4+(math.pi/2 if k else 0)))
def inlay(polys,pts,m,s,rot=0):
    o=shape(polys,.02,m,(0,0,-9),1,.003)
    for x,y,k in pts: p=link(bpy.data.objects.new('i',o.data)); p.location=(x,y,.002); p.scale=(s*k,s*k,1); p.rotation_euler=(0,0,rot)
def floor(k):
    reset(); floor_light(); floor_cam()
    if k=='plank': planks('#2a1a1e','#6b4a48')
    if k=='amber': floor_light(.35); planks('#5a3018','#c08048',.5,3.0)
    if k=='herring': herring('#2a1822','#6d4650')
    if k=='parquet': # 石とすみれの寄せ木
        V=wood('#4a3070','#9a78c8',.32); S=marble('#d2cbe0','#8d84a6',1.5,.3,.1); W2=wood('#38262f','#7a5a62'); G=metal('gold',.3); s=1.5; box(-9,9,-3,14,-.3,-.03,G,0)
        for i in range(-5,6):
            for j in range(-2,8):
                cx,cy=i*s,j*s
                if not vis(cx,cy,s): continue
                cube((cx,cy,-.02),(.62,.62,.05),S,.01,(0,0,math.pi/4)); 
                for q in range(4):
                    a=q*math.pi/2; e=s/2-.012; h=.44; A,B=(V,W2) if (i+j)%2 else (W2,V)
                    shape([[(e,-e+.03),(e,e-.03),(h+.012,0)]],.05,A,(cx,cy,-.02),1,.004,(0,0,a))
                    shape([[(e-.012,e-.012),(.018,h+.0),(h+.0,.018)]],.05,B,(cx,cy,-.02),1,.004,(0,0,a))
    if k=='stone':
        box(-9,9,-3,14,-.3,-.04,noise_mat('#15121a','#2a2630',8,.95,.5),0); S=[noise_mat(a,b,1.7,.62,.8,detail=10,dist=.05,vary=.3) for a,b in (('#37333f','#6a6475'),('#302f3c','#5a5a6c'),('#3d3640','#726874'))]
        y=-1.8; r=0
        while y<9:
            h=random.uniform(.6,.85); x=-6.5-random.random()
            while x<6.5: w=random.uniform(.8,1.6); cube((x+w/2,y+h/2,-.03+random.uniform(-.012,.012)),(w-.05,h-.05,.12),random.choice(S),.035,(random.uniform(-.008,.008),random.uniform(-.008,.008),random.uniform(-.006,.006))); x+=w
            y+=h
    if k=='check': tilefloor(.95,[marble('#ddd6e6','#8d84a6',1.1,.3),marble('#2a2140','#7a6aa8',1.1,.3)],'#8a6a3a',.012,True,lambda i,j:(i+j)%2,metalj=metal('gold',.35))
    GI=mat('#e3b965',.42,.45)
    if k=='marble':
        s=1.7; tilefloor(s,[marble('#ece6f0','#a99cc0',.8,.3,.03)],'',.01,True,metalj=metal('gold',.25)); st=star(4,1,.3); q=math.pi/4
        cr=[((i-j)*s*math.cos(q),(i+j)*s*math.sin(q)-s*math.sin(q)) for i in range(-8,10) for j in range(-8,10)]; inlay([circle(1.12)],[(x,y,1) for x,y in cr if vis(x,y,1)],marble('#3a2a5c','#7a66ac',1.5,.1),.2); inlay([st],[(x,y,1) for x,y in cr if vis(x,y,1)],GI,.19); 
        for o in bpy.data.objects:
            if o.name.startswith('i') and o.data.materials[0]==GI: o.location.z=.008
    if k=='startile':
        s=1.25; tilefloor(s,[noise_mat('#141c48','#2c3a7c',1.2,.32,.03,vary=.25)],'',.02,metalj=mat('#b9b2cc',.6)); G=GI; 
        for i in range(-6,7):
            for j in range(-2,8):
                x,y=i*s,j*s
                if not vis(x,y,1): continue
                a=(i+j)%2
                inlay([star(8,1,.42)] if a else [crescent(1)],[(x,y,1)],G,.4 if a else .33); 
                for _ in range(4): inlay([star(4,1,.3)],[(x+random.choice((-1,1))*random.uniform(.42,.54),y+random.choice((-1,1))*random.uniform(.42,.54),random.uniform(.5,1.2))],mat('#f1e4c8',.3),.05)
        if bpy.data.objects: pass
    if k=='carpet':
        m=cloth('#3a2258','#5c3a86',T('m-damask'),'#7d58b0',(1.4,2.1),foil_metal=0,rough=.95,weave=55,sheen='#d9c2ff'); b=[n for n in m.node_tree.nodes if n.type=='BUMP'][0]; b.inputs['Strength'].default_value=1; b.inputs['Distance'].default_value=.05
        g=box(-9,9,-3,5.2,-.1,0,m,0); g.location.z=0; [setattr(l.data,'energy',l.data.energy*1.35) for l in bpy.data.objects if l.type=='LIGHT']
        box(-9,9,5.2,5.32,-.01,.02,metal('gold',.35),.01); box(-9,9,5.32,5.86,-.01,.01,cloth('#241438','#38214f'),.0)
    edge(); render('floor-'+k)
# ========== ラグ ==========
def rug(k):
    reset(); floor_light(1.15); floor_cam(True); catcher(0); m=pic(T('rug-'+k),0,.95,'UV',bump=60); b=bsdf(m); b.inputs['Sheen Weight'].default_value=.35
    cy=2.08
    if k in('persia','geo'): hx,hy=2.45,1.3; pl=[(-hx,-hy),(hx,-hy),(hx,hy),(-hx,hy)]
    else: hx,hy=(1.62,1.34) if k!='phases' else (2.55,1.28); pl=[(hx*math.cos(t*math.pi/48),hy*math.sin(t*math.pi/48)) for t in range(96)]
    n=len(pl); H=.05; vs=[(x,y,0) for x,y in pl]+[(x,y,H*.6) for x,y in pl]+[(x*.985,y*.985,H) for x,y in pl]; o=mesh(vs,[tuple(range(2*n,3*n))]+[(i+a*n,(i+1)%n+a*n,(i+1)%n+(a+1)*n,i+(a+1)*n) for a in (0,1) for i in range(n)],m,loc=(0,cy,0)); uv=o.data.uv_layers.new()
    for l in o.data.loops: v=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=(.5+v.x/hx*.499,.5+v.y/hy*.499)
    F=mat('#d8c7a0',.9)
    if n==4:
        for s in(-1,1):
            for i in range(74): y=cy-hy+.02+i*(2*hy-.04)/73; tube([(s*hx,y,.03),(s*(hx+.09),y+random.uniform(-.01,.01),.02),(s*(hx+.19),y+random.uniform(-.025,.025),.008)],.009,F,res=3)
    else:
        for i in range(170): t=i*math.pi/85; r=random.uniform(-.012,.012); tube([(hx*math.cos(t),cy+hy*math.sin(t),.025),((hx+.13)*math.cos(t+r),cy+(hy+.13)*math.sin(t+r),.008)],.009,F,smoothc=False)
    render('rug-'+k)
# ========== 天井 ==========
def ceiling(k,tr=None):
    """平らな天井。y=0 が天井の面、下（-y）が部屋。z=0 が壁"""
    X=9; Z=9; G=metal('gold',.28)
    def cornice(m,gold=False): 
        for a,b,c in ((0,.22,.34),(-.2,0,.2),(-.34,-.2,.1)): box(-X,X,a-.02,b,-.1,c,m,.04)
        if gold: box(-X,X,-.24,-.19,0,.235,G,.015)
    if k=='plain':
        M=noise_mat('#4a405c','#5f5474',1.2,.85,.15); box(-X,X,0,.3,0,Z,M,0); C=mat('#7a6d92',.6); cornice(C); 
        for i in range(-30,31): cube((i*.3,-.12,.2),(.15,.12,.1),C,.02)
        for z in (.75,4.9): box(-X,X,-.03,0,z,z+.08,C,.015)
        for r0,w in ((1.55,.07),(1.38,.035),(.62,.06)): torus((0,-.01,2.75),r0,w,C if w>.04 else G,(math.pi/2,0,0))
        for i in range(16): t=i*math.pi/8; q=ball((1.0*math.cos(t),-.0,2.75+1.0*math.sin(t)),.13,C,(2.1,.35,.8),seg=16); q.rotation_euler=(0,-t,0)
        for s_ in(-1,1):
            for z in(1.15,4.45): box(min(s_*2.1,s_*4.7),max(s_*2.1,s_*4.7),-.03,0,z,z+.05,C,.01)
            for x in(2.1,4.65): box(s_*x-.025,s_*x+.025,-.03,0,1.15,4.5,C,.01)
            plate2=torus((s_*3.4,-.01,2.8),.55,.045,G,(math.pi/2,0,0)); shape([crescent(.36)],.04,G,(s_*3.4,-.03,2.8),1,.005,(math.pi/2,0,0))
    if k=='beam':
        W=wood('#2a1a16','#6a4634',.5,'z'); [box(-9+i*.62,-9+i*.62+.6,0,.2,0,Z,W,.02) for i in range(30)]; W2=wood('#20120e','#573526',.45,'z',.15); [box(i*1.9-.19,i*1.9+.19,-.36,.05,0,Z,W2,.04) for i in range(-4,5)]; [box(-X,X,-.3,.05,z-.13,z+.13,W2,.04) for z in(2.6,5.2)]; box(-X,X,-.42,.05,-.1,.24,wood('#20120e','#573526',.45),.04)
        for i in range(-4,5): box(i*1.9-.2,i*1.9+.2,-.62,-.36,0,.45,W2,.05)
    if k=='vault':
        S=noise_mat('#332f3c','#66607a',2.2,.85,.8,detail=9,dist=.05,vary=.25); D2=noise_mat('#1b1822','#37323f',2.4,.9,.7,detail=9,dist=.05,vary=.3); w=2.5; mesh([(-X,-.7,.0),(X,-.7,.0),(X,1.2,.0),(-X,1.2,.0)],[(0,1,2,3)],D2)
        for i in range(-3,5):
            cx=(i-.5)*w
            for zi in range(12):
                n=11
                for a in range(n):
                    t0=math.pi*a/n+.012; t1=math.pi*(a+1)/n-.012; r0,r1=(1.0,1.45) if zi==0 else (1.12,1.5); z0,z1=(0,.42) if zi==0 else (.44+(zi-1)*.7,.44+zi*.7-.02); q=lambda r,t:(cx+r*1.12*math.cos(t),-.55+r*.92*math.sin(t))
                    a_=[q(r0,t0),q(r0,t1),q(r1,t1),q(r1,t0)]; bevel(mesh([(*p,z0) for p in a_]+[(*p,z1) for p in a_],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],S if zi==0 else D2),.02)
            cube(((i)*w,-.62,.25),(.42,.3,.6),S,.05); cube(((i)*w,-.8,.2),(.3,.16,.45),S,.05)
    if k=='coffer':
        W=wood('#2a1a26','#5e4256',.4,'z',.15); box(-X,X,.28,.4,0,Z,mat('#1d1530',.7),0); s=1.25
        for i in range(-8,9): box(i*s-.13,i*s+.13,0,.3,0,Z,W,.03)
        for j in range(9):
            z=.3+j*s*.72; box(-X,X,0,.3,z-.12,z+.12,W,.03)
            for i in range(-8,8):
                x0,x1,z0,z1=i*s+.17,i*s+s-.17,z+.16,z+s*.72-.16
                for a in ((x0,x1,z0,z0+.04),(x0,x1,z1-.04,z1),(x0,x0+.04,z0,z1),(x1-.04,x1,z0,z1)): box(a[0],a[1],.12,.2,a[2],a[3],G,.01)
                ball(((x0+x1)/2,.27,(z0+z1)/2),.1,G,(1,.6,1),seg=16)
        cornice(W,True)
    if k in('stars','fresco'):
        if k=='stars': box(-X,X,0,.3,0,Z,noise_mat('#101638','#26306a',.9,.7,.1),0)
        else:
            m=pic(T('fresco'),.25,.8,'UV'); o=mesh([(-X,0,Z),(X,0,Z),(X,0,0),(-X,0,0)],[(0,1,2,3)],m); uv=o.data.uv_layers.new(); im=[n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'][0]; im.extension='MIRROR'
            for i,(u,v) in enumerate(((0,1.0),(3,1.0),(3,0),(0,0))): uv.data[i].uv=(u+0.0,v*1.5+.30)
        if k=='stars':
            E=emit('#ffe9b8',1.0); GL=mat('#d8aa58',.45,.25,emit='#c89040',es=.25)
            for _ in range(620): ball((random.uniform(-7,7),-.01,random.uniform(.4,7)),random.choice((.008,.011,.016)),E,seg=8)
            for _ in range(95): a=random.uniform(.05,.12); shape([star(4 if random.random()<.5 else 5,1,.36)],.02,GL if random.random()<.55 else E,(random.uniform(-7,7),-.03,random.uniform(.9,6)),a,.002,(math.pi/2,0,0))
        [torus((0,-.01,2.9),r0,.03,G,(math.pi/2,0,0)) for r0 in((1.25,1.4) if k=='stars' else ())]; [shape([crescent(.8)],.03,GL,(0,-.03,2.9),1,.004,(math.pi/2,0,0)) for _ in range(k=='stars')]; cornice(wood('#1a1628','#40365c',.4),True); box(-X,X,-.05,.02,.62,.68,G,.015)
TOP=18   # 天井を見せるために、部屋の絵を上にのばした分（js/home.js の HOME_TOP と同じ）
def ceil_scene(k,roof):
    reset(); b=1.7 if k in('beam','coffer','vault') else 1; world('#4a3c78',.75*b); area((1.5,-3.5,7.5),(0,3.2,2.2),4,330*b,'#ffdcb0'); area((-5,-2,5),(0,3.2,1.5),3,130,'#b9a6ff')
    if not roof:
        ceiling(k); group([o for o in bpy.data.objects if o.type not in('LIGHT','CAMERA')],P(50,5.2)); front(0,-TOP,100,17 if k in('vault','beam') else 13.5,1000)
    else:
        for s in(1,-1):
            with made() as g: random.seed(4); ceiling(k)
            group(g.objs,P(14 if s>0 else 86,14),(0,0,s*math.pi/4))
        with made() as g: random.seed(5); ceiling(k)
        group(g.objs,P(50,0))   # 屋根裏のまん中の、たいらなところ
        front(0,-TOP,100,42,1000)
    render(f"ceil-{k}{'-r' if roof else ''}")
# ========== 窓 ==========
def arc(cx,cy,r,a0,a1,n=28,ry=None): return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cy-(ry or r)*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def lancet(x0,x1,yb,ys,yt): 
    c=(x0+x1)/2; h=(x1-x0)/2; q=lambda t:(x0+(1-(1-t)**2)*h*(1),ys+(yt-ys)*(t**1.25)); L=[(x0+h*(1-math.cos(t*math.pi/2)**1.2 if True else 0),ys+(yt-ys)*math.sin(t*math.pi/2)) for t in [i/16 for i in range(17)]]
    return [(x0,yb)]+L+[(2*c-x,y) for x,y in L[::-1][1:]]+[(x1,yb)]
WIN={'arch':[[(32,50)]+[(32,28)]+arc(50,28,18,180,0)[1:-1]+[(68,28),(68,50)]],'square':[[(31,49),(31,13),(69,13),(69,49)]],'round':[arc(50,29,17,0,360,64)[:-1]],'small':[[(36,25),(36,11),(64,11),(64,25)]],
 'gothic':[lancet(27,42,50,26,12),lancet(42.5,57.5,50,22,8),lancet(58,73,50,26,12)]}; WIN['stained']=WIN['arch']
def rail(pts,z,w,d,m,closed=True,off=0):
    """窓わく: 点の列に沿って、幅 w・奥行き d の角材をはわせる"""
    pp=[Vector(P(x,y,0)) for x,y in pts]; n=len(pp); L=[]; ct=sum(pp,Vector())/n
    ar=sum(pp[i].x*pp[(i+1)%n].y-pp[(i+1)%n].x*pp[i].y for i in range(n)); sg=1 if ar>0 else -1
    vs=[]
    for i in range(n):
        a=(pp[i]-pp[i-1]).normalized(); b=(pp[(i+1)%n]-pp[i]).normalized(); na=Vector((a.y,-a.x,0))*sg; nb=Vector((b.y,-b.x,0))*sg; m2=(na+nb); m2=m2/max(.4,m2.dot(na)) if m2.length>1e-4 else na
        i0=pp[i]+m2*off; o0=pp[i]+m2*(off+w); vs+=[(i0.x,i0.y,z),(i0.x,i0.y,z+d),(o0.x,o0.y,z+d),(o0.x,o0.y,z)]
    fs=[(i*4+j,((i+1)%n)*4+j,((i+1)%n)*4+(j+1)%4,i*4+(j+1)%4) for i in range(n) for j in range(4)]
    o=mesh(vs,fs,m); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); return bevel(o,min(w,d)*.3,3)
def window(k):
    reset(); room_light(1.15); catcher(-.001); G=metal('gold',.25)
    col={'arch':('#2a1a22','#6d4a52'),'square':('#33201a','#80563c'),'round':('#2a2018','#6d5238'),'stained':('#1d1626','#4a3a5c')}.get(k)
    F=wood(*col,.35) if col else (noise_mat('#4a4656','#8a849a',2.2,.75,.5,detail=9,vary=.1) if k=='gothic' else noise_mat('#3a3640','#6e6878',2.2,.85,.8,detail=9,dist=.05,vary=.1))
    if k=='round': R=metal('bronze',.3)
    for p in WIN[k]:
        rail(p,-.35,.17,.62,F); rail(p,-.35,.06,.5,G if k in('arch','stained','round') else F,off=-.03)
        if k in('arch','stained','gothic'): rail(p,.0,.045,.31,G,off=.15)
        if k!='gothic' and k!='small': rail(p,0,.13,.14,F,off=.17)
        if k=='small': rail(p,0,.3,.16,F,off=.16)
        if k=='round': 
            for i in range(12): a=i*math.pi/6; x,y,_=P(50,29); ball((x+1.83*math.cos(a),y+1.83*math.sin(a),.28),.05,G,seg=12)
    def bar(a,b,r=.05,m=None,z=.07): 
        a,b=P(*a),P(*b); v=Vector(b)-Vector(a); o=cube(((a[0]+b[0])/2,(a[1]+b[1])/2,z),(v.length,r*2,.12),m or F,.02); o.rotation_euler=(0,0,math.atan2(v.y,v.x))
    if k=='arch':
        bar((50,10),(50,50)); bar((32,28),(68,28)); bar((32,39),(68,39),.035); 
        for x in(41,59): bar((x,28),(x,50),.03)
        for a in(45,135): bar((50+7*math.cos(math.radians(a)),28-7*math.sin(math.radians(a))),(50+18*math.cos(math.radians(a)),28-18*math.sin(math.radians(a))),.035)
        rail(arc(50,28,7,180,0),-.17,.07,.1,F) if False else tube([(P(x,y,.07)) for x,y in arc(50,28,7,180,0)],.045,F,smoothc=False); ball(P(50,28,.12),.09,G)
    if k=='square':
        for x in(40.5,50,59.5): bar((x,13),(x,49),.055 if x==50 else .035)
        for y in(25,37): bar((31,y),(69,y),.04)
    if k=='round':
        for a in range(0,180,45): c,s=17*math.cos(math.radians(a)),17*math.sin(math.radians(a)); bar((50-c,29-s),(50+c,29+s),.035)
        tube([P(x,y,0.07) for x,y in arc(50,29,6,0,360,48)[:-1]],.045,G,True,False); 
    if k=='small':
        for x in(43,50,57): tube([P(x,10,0.07),P(x,26,0.07)],.055,mat('#1a1820',.5,.8),smoothc=False)
    if k=='gothic':
        for x0,x1,y in((27,42,30),(42.5,57.5,26),(58,73,30)): bar((x0,y),(x1,y),.035); bar(((x0+x1)/2,y),((x0+x1)/2,50),.035); bar((x0,(y+50)/2),(x1,(y+50)/2),.025); tube([P(x,y2,0.07) for x,y2 in arc((x0+x1)/2,y-5,3.1,0,360,40)[:-1]],.04,G,True,False)
    if k=='stained':
        w=pic(T('stained'),1.05,.15); a,b=P(31.5,50.5,0),P(68.5,9.5,0); a0,b0=P(32,50),P(68,10); o=mesh([(*p,.012) for p in [P(x,y)[:2] for x,y in WIN['arch'][0]]],[tuple(range(len(WIN['arch'][0])))],w); uv=o.data.uv_layers.new()
        for l in o.data.loops: v=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=((v.x-a0[0])/(b0[0]-a0[0]),(v.y-a0[1])/(b0[1]-a0[1]))
    # 窓台
    x0=min(p[0] for q in WIN[k] for p in q); x1=max(p[0] for q in WIN[k] for p in q); y=max(p[1] for q in WIN[k] for p in q)
    if k!='round':
        a=P(x0-3.5,y+.3); b=P(x1+3.5,y+2.2); box(a[0],b[0],b[1],a[1],0,.55,F,.05)
        if k!='small': box(a[0]+.15,b[0]-.15,b[1]-.12,b[1],0,.35,F,.04)
        if k in('arch','stained'): box(a[0]+.02,b[0]-.02,b[1]+.04,b[1]+.08,0,.57,G,.01)
    if k=='stained': pass
    front(20,2,80,58,800); render('win-'+k)
# ========== カーテン（左の半分。右は鏡うつし） ==========
def curtain(k,short):
    reset(6); room_light(1.3); G=metal('gold',.22); H=2.35 if short else 4.9; W=3.0
    # 絵の範囲: 横 30・縦 H*10+3 （左上が 0,0）
    c={'drape':('#4a3078','#7a58b4'),'velvet':('#5a1e38','#8f3a58'),'stars':('#161d48','#2c3876'),'lace':('#e9e2f2','#ffffff')}[k]
    m=cloth(*c,T('m-cstar') if k=='stars' else None,'#e2c274',(.3,.3*W/1.3) if False else (.55,.55/1),coord='UV',alpha=T('m-lace') if k=='lace' else None,sheen='#e8d8ff' if k!='velvet' else '#ffb8cc',rough=.75,weave=90)
    if k=='stars':
        mp=[n for n in m.node_tree.nodes if n.type=='MAPPING'][-1]; mp.inputs['Scale'].default_value=(1.35,H/1.05,1)
    if k=='lace': mp=[n for n in m.node_tree.nodes if n.type=='MAPPING'][-1]; mp.inputs['Scale'].default_value=(3,H/.62,1)
    top=-.16; x0=.32; nu,nv=170,70; wt,tie,wtie,wb={'drape':(.98,.6,.36,.62),'velvet':(1.3,.52,.3,.72),'stars':(.86,2,.8,.8),'lace':(1.05,.62,.42,.8)}[k]; pl={'drape':8,'velvet':8,'stars':7,'lace':9}[k]
    vs=[];uvs=[]
    for j in range(nv+1):
        v=j/nv
        if v<tie: s=v/tie; s=s*s*(3-2*s); w=wt+(wtie-wt)*s**1.4
        else: s=(v-tie)/(1-tie) if tie<1 else 0; w=wtie+(wb-wtie)*(1-(1-s)**2.2)
        if tie>1: w=wt+(wb-wt)*v+.04*math.sin(v*5)
        amp=(.10+.05*v)*(.65 if w<.45 else 1); lx=x0-(.05*math.sin(v*3))+(.0 if tie>1 else .05*math.sin(math.pi*min(1,v/tie)))
        for i in range(nu+1):
            u=i/nu; ph=2*math.pi*pl*u; sag=.0 if tie>1 else .32*u*u*math.sin(math.pi*min(1,v/tie))**2*(1 if v<tie else 0)
            z=.3+amp*(math.sin(ph)+.35*math.sin(ph*2.3+1.7+v*2)+.2*math.sin(ph*.5+v*4)); x=lx+u*w+.03*math.cos(ph)*(1 if w>.5 else .4); y=top-v*(H-.12)-sag*.55+.03*math.cos(ph)*(v>.97)
            vs.append((x,y,z)); uvs.append((u,1-v))
    fs=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
    o=mesh(vs,fs,m,True); uv=o.data.uv_layers.new(); [setattr(uv.data[l.index],'uv',uvs[l.vertex_index]) for l in o.data.loops]
    if k!='lace': s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.02
    # さお・輪・先のかざり
    tube([(.16,-.1,.3),(3.4,-.1,.3)],.052,G,smoothc=False); ball((.13,-.1,.3),.1,G); ball((.02,-.1,.3),.05,G)
    for i in range(pl+1): torus((x0+.03+i*(wt-.06)/pl,-.12,.3),.085,.016,G,(0,math.pi/2+.3,0),32)
    if tie<1 and k!='lace' or k=='lace':
        y=top-tie*(H-.12); cx=x0+wtie/2+.0; torus((cx,y,.3),1,.05,G if k!='lace' else mat('#d9c2ff',.6)).scale=(wtie*.56,1,1) if False else (1,1,1)
        t=bpy.context.object; t.scale=(wtie*.58,.26,1); t.rotation_euler=(math.pi/2-.25,.12,0)
        if k!='lace':
            tube([(cx+.05,y,.56),(cx+.09,y-.14,.58),(cx+.08,y-.24,.58)],.02,G); ball((cx+.08,y-.28,.58),.055,G)
            for q in range(9): a=q*.7; tube([(cx+.08+.03*math.cos(a),y-.31,.58+.03*math.sin(a)),(cx+.08+.055*math.cos(a),y-.52,.58+.05*math.sin(a))],.011,G,smoothc=False)
    if k=='velvet': # 金のふさ（すそ）と上の布かざり
        for i in range(0,nu,3): q=vs[nv*(nu+1)+i]; tube([(q[0],q[1]+.03,q[2]+.02),(q[0],q[1]-.09,q[2]+.02)],.013,G,smoothc=False)
    if k in('drape','velvet','stars'):
        E=[]; 
        for j in range(nv+1): q=vs[j*(nu+1)+nu]; E.append((q[0],q[1],q[2]+.015))
        tube(E,.018,G,smoothc=False)
    h=H*10+3; c2=bpy.data.cameras.new('c'); q=link(bpy.data.objects.new('c',c2)); c2.type='ORTHO'; c2.ortho_scale=max(W,h/10); q.location=(W/2,-h/20+.03,9); sc_=lib.sc; sc_.camera=q; res(420,420*h/30); sc_.render.film_transparent=True; render(f"cur-{k}{'-s' if short else ''}")
# ========== 棚 ==========
def shelf(k):
    reset(8); room_light(1.3); catcher(-.002); area((1.5,1,7),(-3.7,-.4,0),1.5,90,'#ffd9a8')
    d,l={'wood':('#2c1a14','#7a5238'),'white':('#cfc6d8','#f4eff6'),'gothic':('#17111c','#40304a')}[k]; W=wood(d,l,.4 if k!='white' else .45,'x',.12); V=wood(d,l,.4,'y',.12); G=metal('gold',.24); Z=1.0; back=wood(mixhex(d,'#000000',.45),mixhex(l,'#000000',.45),.6,'y',.2) if k!='white' else wood('#8d83a0','#b3a9c4',.6,'y',.1)
    X=lambda x,z=Z:P(x,0,z)[0]; Y=lambda y,z=Z*.5:P(0,y,z)[1]
    xl,xr=X(2,Z),X(24,Z); yt,yb=Y(22.5),P(0,74,0)[1]+.05; box(xl,xr,yb,yt,0,.06,back,0)
    for i in range(1,5): x=xl+(xr-xl)*i/5; box(x-.012,x+.012,yb,yt,.05,.075,mat('#0a070c',.9),0)
    for x in(xl,xr): box(x-.075,x+.075,yb-.05,yt,0,Z,V,.025)
    ys=[Y(38),Y(54),Y(71)]
    for i,y in enumerate(ys):
        box(xl,xr,y-.15,y,.02,Z+(.03 if k!='wood' else 0),W,.025)
        if k=='gothic': box(xl-.05,xr+.05,y-.1,y-.055,Z,Z+.05,G,.012)
    box(xl-.02,xr+.02,yb,ys[2]-.12,0,Z-.06,W,.02); box(xl-.1,xr+.1,yb-.05,yb+.14,0,Z+.06,W,.03) # 台輪
    if k=='gothic':
        a=[(xl-.14,yt-.05)]; cx=(xl+xr)/2; h=1.2; hw=(xr-xl)/2+.14; prof=[(cx-hw*math.cos(t*math.pi/40)**(1.0),yt+h*math.sin(t*math.pi/40)**1.0*(1)) for t in range(21)]; L=[(cx-hw*(1-(i/20))**.75 if True else 0,yt+h*(i/20)**1.15) for i in range(21)]; pg=[(cx-hw,yt-.1)]+L+[(2*cx-x,y) for x,y in L[::-1][1:]]+[(cx+hw,yt-.1)]
        shape([pg],.5,W,(0,0,Z*.6),1,.03); q=lambda s:[(cx+(x-cx)*s,yt-.1+(y-yt+.1)*s+.04) for x,y in pg]; tube([(x,y,Z*.6+.27) for x,y in q(.86)],.026,G,True,False)
        shape([crescent(.3)],.08,G,(cx,yt+.42,Z*.6+.29),1,.02); shape([star(4,1,.3)],.08,G,(cx+.1,yt+.47,Z*.6+.29),.11,.004); ball((cx,yt+h+.1,Z*.6),.1,G); box(xl-.2,xr+.2,yt-.12,yt+.02,0,Z+.12,W,.04); box(xl-.2,xr+.2,yt-.07,yt-.03,Z*.5,Z+.14,G,.01)
        for i in range(3):
            y1=ys[i-1]-.15 if i else yt-.12
            for s in(-1,1): xx=xl+.075 if s<0 else xr-.075; hw2=(xr-xl)/2-.075; pts=[(xx,y1),(xx,y1-.42)]+[(xx-s*hw2*(j/12),y1-.42+.36*math.sin(j/12*math.pi/2)) for j in range(1,13)]+[(xx-s*hw2,y1)]; shape([pts],.05,V,(0,0,Z-.03),1,.008)
        for x in(xl,xr): tube([(x,yb,Z+.02),(x,yt-.12,Z+.02)],.03,G,smoothc=False)
    else:
        box(xl-.16,xr+.16,yt-.02,yt+.09,0,Z+.12,W,.035); box(xl-.1,xr+.1,yt-.1,yt-.01,0,Z+.06,W,.03)
        if k=='white':
            box(xl-.1,xr+.1,yt-.03,yt-.01,.2,Z+.075,G,.006); cx=(xl+xr)/2; pts=[(xl,yt+.05)]+[(xl+(xr-xl)*i/40,yt+.12+.26*math.sin(math.pi*i/40)**2+.12*max(0,1-abs(i-20)/6)) for i in range(41)]+[(xr,yt+.05)]; shape([pts],.12,W,(0,0,Z*.55),1,.02); shape([crescent(.12)],.05,G,(cx,yt+.32,Z*.55+.08),1,.01)
            for y in ys: box(xl+.08,xr-.08,y-.1,y-.06,Z+.02,Z+.045,G,.008)
        else:
            for x in(xl,xr):
                for y in ys: ball((x,y-.07,Z+.005),.035,G,seg=12)
    front(0,4,36,78,560); render('shelf-'+k)
# ========== 照明（光のにじみは tools 側で足す） ==========
def lightfix(k):
    reset(9); room_light(1.15); G=metal('gold',.2); Z=2.0; halo=[]
    def flame(p,s=1,l=6): lathe([(0,0),(.055,.06),(.085,.16),(.06,.32),(.02,.46),(0,.52)],(0,0,0),grad_emit('#ff9a3c','#ffe9a8'),20); o=lib.sc.objects[-1]; o.rotation_euler=(-math.pi/2,0,0); o.location=p; o.scale=(s,)*3; point((p[0],p[1]+.25*s,p[2]+.2),l,'#ffb060')
    def chain(a,b,r=.018): 
        n=int((a[1]-b[1])/.085)+1
        for i in range(n): torus((a[0],a[1]-i*.085,a[2]),.04,.011,G,(0 if i%2 else math.pi/2,math.pi/2 if i%2 else 0,0),20).scale=(1,1,1)
    def rot(g): group(g.objs) if False else None
    if k=='pendant0':
        x,y,z=P(50,10.5,Z); tube([(x,y+2,z),(x,y+.35,z)],.018,mat('#1a1420',.6),smoothc=False)
        o=lathe([(.07,.4),(.1,.34),(.12,.27),(.3,.18),(.5,-.02),(.52,-.05),(.49,-.04),(.28,.13),(.08,.2)],(0,0,0),mat('#5b3d92',.3,0,Coat_Weight=.6)); o.rotation_euler=(-math.pi/2,0,0); o.location=(x,y,z); r=torus((x,y-.05,z),.515,.022,G,(math.pi/2,0,0)); ball((x,y+.36,z),.09,G); ball((x,y-.04,z),.17,emit('#ffe6b0',2.2)); point((x,y-.2,z+.3),30,'#ffd08a')
    if k=='lantern0':
        for x,y in((26,9),(50,12),(74,9)):
            c=P(x,y,Z); I=mat('#2a2028',.45,.7); chain((c[0],c[1]+2,c[2]),(c[0],c[1]+.42,c[2]))
            with made() as g:
                for a in range(6): t=a*math.pi/3; tube([(.2*math.cos(t),-.3,.2*math.sin(t)),(.24*math.cos(t),.18,.24*math.sin(t))],.018,I,smoothc=False)
                for yy,r in((-.32,.25),(-.27,.22),(.19,.27)): o=lathe([(0,0),(r,0),(r,.045),(0,.045)],(0,0,0),I,6,0); o.rotation_euler=(-math.pi/2,0,0); o.location=(0,yy,0)
                o=lathe([(.29,0),(.2,.1),(.08,.2),(.05,.26),(0,.27)],(0,0,0),I,6,0); o.rotation_euler=(-math.pi/2,0,0); o.location=(0,.23,0); torus((0,.54,0),.06,.014,I); ball((0,-.36,0),.05,G)
                o=lathe([(0,-.25),(.08,-.25),(.08,-.05),(0,-.04)],(0,0,0),mat('#f3e4cf',.5,0,emit='#ffb873',es=.5),20); o.rotation_euler=(-math.pi/2,0,0)
                gl=lathe([(.19,-.26),(.225,.18)],(0,0,0),mat('#ffb45a',.2,0,emit='#ff9a3c',es=.55,Alpha=.35),6,0); gl.rotation_euler=(-math.pi/2,0,0)
            e=group(g.objs,c); flame((c[0],c[1]-.06,c[2]),.55,9)
    if k=='garland':
        f=lambda t:P(100*t,3+14*t*2*(1-t*2)*1.0+1 if t<.5 else 3+14*(t*2-1)*(2-t*2)+1,Z); tube([f(i/60) for i in range(61)],.012,mat('#cbb68a',.6),smoothc=False)
        for i in range(17):
            t=(i+.5)/17; p=f(t); big=i%2==0; tube([p,(p[0],p[1]-(.12 if big else .06),p[2])],.007,G,smoothc=False)
            if big: shape([star(5,1,.45)],.05,mat('#ffe7a8',.3,0,emit='#ffdf90',es=1.0),(p[0],p[1]-.3,p[2]),.19,.014,(0,0,random.uniform(-.2,.2)))
            else: ball((p[0],p[1]-.11,p[2]),.05,emit('#fff0c8',1.6),seg=16)
    if k=='moon':
        x,y,z=P(46,18,Z); tube([(x,y+3,z),(x,y+.62,z)],.012,G,smoothc=False); shape([crescent(.62)],.16,mat('#ffeeb8',.35,0,emit='#ffdf90',es=.95),(x,y,z),1,.05); o=shape([crescent(.66)],.05,G,(x,y,z-.07),1,.015); ball((x,y+.63,z),.05,G); tube([(x+.2,y+.45,z),(x+.24,y+.06,z)],.008,G,smoothc=False); shape([star(5,1,.45)],.05,mat('#fff3c8',.3,0,emit='#ffe7a8',es=1.2),(x+.24,y-.04,z),.14,.01)
        for dx,l in((-.45,.75),(.0,1.0),(.42,.7)): tube([(x+dx,y-.3 if dx else y-.55,z),(x+dx,y-l,z)],.006,G,smoothc=False); ball((x+dx,y-l,z),.045,mat('#8a6be0',.05,0,Coat_Weight=1.,emit='#7b4fd0',es=.5))
    if k=='chandelier':
        x,y,z=P(50,17,Z); chain((x,y+2,z),(x,y+.9,z)); o=lathe([(0,-.42),(.05,-.4),(.09,-.32),(.05,-.25),(.16,-.18),(.24,-.08),(.2,.03),(.08,.1),(.06,.3),(.12,.4),(.07,.5),(.05,.75),(.1,.82),(.04,.9),(0,.92)],(0,0,0),G); o.rotation_euler=(-math.pi/2,0,0); o.location=(x,y,z); gem=mat('#7b4fd0',.05,0,Coat_Weight=1.,emit='#7b4fd0',es=.5); ball((x,y-.52,z),.1,gem,(1,1.4,1)); wax=mat('#f3e4cf',.45,0,Subsurface_Weight=.5,Subsurface_Scale=.1,emit='#ffb873',es=.25)
        n=8
        for i in range(n):
            a=2*math.pi*(i+.5)/n; R=1.75; cx,cz=math.cos(a),math.sin(a)*.62; p=lambda r,h:(x+cx*r,y+h,z+cz*r)
            tube([p(.12,0),p(.6,-.28),p(1.2,-.2),p(R,.12),p(R,.22)],.034,G); tube([p(.5,-.22),p(.75,.05),p(.95,-.02),p(.85,-.14)],.02,G)
            o=lathe([(0,0),(.05,.02),(.17,.07),(.15,.09),(.07,.08),(.09,.17),(.07,.18),(0,.17)],(0,0,0),G,32); o.rotation_euler=(-math.pi/2,0,0); o.location=p(R,.2); o=lathe([(.062,.15),(.06,.5),(.03,.52),(0,.5)],(0,0,0),wax,24); o.rotation_euler=(-math.pi/2,0,0); o.location=p(R,.2); flame(p(R,.71),.62,5)
            q=2*math.pi*(i+1)/n; tube([p(R,.2),(x+math.cos((a+q)/2+.0)*R*.93,y-.12,z+math.sin((a+q)/2)*.62*R*.93),(x+math.cos(a+2*math.pi/n)*R,y+.2,z+math.sin(a+2*math.pi/n)*.62*R)],.009,G)
            ball(p(R,.1),.045,gem,(1,1.5,1),seg=16)
            for j in range(1,6): t=j/6; ax=a+2*math.pi/n*t; hh=.2-.32*math.sin(math.pi*t); ball((x+math.cos(ax)*R*.97,y+hh-.02,z+math.sin(ax)*.62*R*.97),.024,mat('#e8dcff',.05,0,Coat_Weight=1.,emit='#cbb8ff',es=.4),seg=10)
    front(0,0,100,30,1200); render('light-'+k)
# ========== 外の景色 ==========
PAL={'yoru':dict(top='#0a0e2c',mid='#2a2a66',low='#6a55a0',far='#3a3570',mida='#241f4c',near='#0f0c22',moon='#fff0c0',ms=1.0,win='#ffc870',cloud='#8f7fc4',stars=1),
 'asa':dict(top='#4a6fae',mid='#a9b8dc',low='#ffd8c0',far='#8f94c0',mida='#626a98',near='#3a3f62',moon='#f6f0ff',ms=.9,win='#ffe0a0',cloud='#ffeadc',stars=0),
 'hiru':dict(top='#3f86cc',mid='#7fb8e6',low='#d6ecf6',far='#7fa6c4',mida='#4f8478',near='#2c5548',moon='#ffffff',ms=.8,win='#ffe9b0',cloud='#ffffff',stars=0),
 'yuu':dict(top='#2f2a66',mid='#a8568a',low='#ffb070',far='#7a4a7c',mida='#4a2c58',near='#21142e',moon='#fff0c8',ms=1.0,win='#ffcf70',cloud='#ffb0a0',stars=.35)}
def scenery(room,tm):
    reset({'study':11,'nook':12,'attic':13,'vault':14}[room]); p=PAL[tm]; S=lib.sc; E=lambda c,s=1:emit(c,s); world('#000000',0)
    fc={}
    def flat(c,hz=.5):
        # 遠くほど、下のほうほど、もやでかすむ色
        if (c,hz) in fc: return fc[c,hz]
        m=bpy.data.materials.new('f'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); N=t.nodes; L=t.links; e=N.new('ShaderNodeEmission'); o=N.new('ShaderNodeOutputMaterial'); L.new(e.outputs[0],o.inputs[0]); g=N.new('ShaderNodeNewGeometry'); sp=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],sp.inputs[0])
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=3.2; n.inputs['Detail'].default_value=8; L.new(g.outputs['Position'],n.inputs['Vector']); ad=N.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.9; L.new(n.outputs[0],ad.inputs[0]); L.new(sp.outputs[1],ad.inputs[2])
        mr=N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-1.25; mr.inputs['From Max'].default_value=1.0; L.new(ad.outputs[0],mr.inputs[0]); r=N.new('ShaderNodeValToRGB'); L.new(mr.outputs[0],r.inputs[0]); r.color_ramp.elements[0].color=lin(mixhex(c,p['mid'],hz*.75)); r.color_ramp.elements[1].color=lin(mixhex(c,p['top'],.18)); a=r.color_ramp.elements.new(.55); a.color=lin(c); L.new(r.outputs[0],e.inputs[0]); fc[c,hz]=m; return m
    def puff(c,k=1):
        # ふちがふわっと消える玉（雲・もや・木の葉のかたまり）
        m=noise_mat(mixhex(c,p['mida'],.35),mixhex(c,p['low'],.3),2.4,1,0).copy(); t=m.node_tree; N=t.nodes; L=t.links; b=bsdf(m); hs=[n for n in N if n.type=='HUE_SAT'][0]; L.new(hs.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.6; lw=N.new('ShaderNodeLayerWeight'); pw=N.new('ShaderNodeMath'); pw.operation='SUBTRACT'; pw.inputs[0].default_value=1; L.new(lw.outputs['Facing'],pw.inputs[1]); q=N.new('ShaderNodeMath'); q.operation='POWER'; q.inputs[1].default_value=2.0; L.new(pw.outputs[0],q.inputs[0]); q2=N.new('ShaderNodeMath'); q2.operation='MULTIPLY'; q2.inputs[1].default_value=k; L.new(q.outputs[0],q2.inputs[0]); L.new(q2.outputs[0],b.inputs['Alpha']); return m
    def mist(y,z,c,k=.35,n=16):
        m=puff(c,k)
        for _ in range(n): ball((random.uniform(-3,3),y+random.gauss(0,.08),z),random.uniform(.35,.7),m,(1.9,.38,.1),seg=24)
    def haze(c0,c1,z,y0,y1):
        k=grad_emit(c0,c1,.999,1).copy(); return k
    # 空
    def sky():
        m=bpy.data.materials.new('sky'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); N=t.nodes; L=t.links; e=N.new('ShaderNodeEmission'); o=N.new('ShaderNodeOutputMaterial'); L.new(e.outputs[0],o.inputs[0]); tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); r=N.new('ShaderNodeValToRGB'); L.new(tc.outputs['Generated'],sp.inputs[0]); L.new(sp.outputs[1],r.inputs[0])
        r.color_ramp.elements[0].color=lin(p['low']); r.color_ramp.elements[0].position=.22; r.color_ramp.elements[1].color=lin(p['top']); a=r.color_ramp.elements.new(.55); a.color=lin(p['mid'])
        n=N.new('ShaderNodeTexNoise'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.5,1.5,1); L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],n.inputs['Vector']); n.inputs['Scale'].default_value=.9; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=.6; cr=N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.5; cr.color_ramp.elements[1].position=.8; cr.color_ramp.elements[1].color=(.62,)*3+(1,); L.new(n.outputs[0],cr.inputs[0])
        mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(cr.outputs[0],mx.inputs[0]); L.new(r.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin(p['cloud']); L.new(mx.outputs[2],e.inputs[0]); mesh([(-6,-5,-6),(6,-5,-6),(6,5,-6),(-6,5,-6)],[(0,1,2,3)],m)
    sky(); W,H=5.0,4.4
    if p['stars']:
        n=int((420 if room=='attic' else 190)*p['stars']); s=E('#fff6e0',1.7); 
        for _ in range(n):
            x=random.uniform(-2.6,2.6); y=random.uniform(-.7,2.3)
            if room=='attic' and random.random()<.65: y=.75+x*.42+random.gauss(0,.34)
            ball((x,y,-5.5),random.choice((.006,.008,.011,.016)),s,seg=6)
        for _ in range(7): shape([star(4,1,.16)],.01,s,(random.uniform(-2.3,2.3),random.uniform(.2,2.1),-5.4),random.uniform(.05,.09),.0)
    # 月
    mx_,my,mr={'study':(1.05,1.12,.52),'nook':(-.95,1.2,.36),'attic':(.95,1.3,.62),'vault':(.55,1.2,.4)}[room]
    mm=noise_mat(mixhex(p['moon'],p['mid'] if tm=='hiru' else '#8a7a70',.42),p['moon'],2.6 if room in('attic','vault') else 3.4,.9,0,pos=(.36,.6)).copy(); bb=bsdf(mm); hs=[n for n in mm.node_tree.nodes if n.type=='HUE_SAT'][0]; mm.node_tree.links.new(hs.outputs[0],bb.inputs['Emission Color']); bb.inputs['Emission Strength'].default_value=p['ms']; bb.inputs['Base Color'].default_value=(0,0,0,1); [mm.node_tree.links.remove(l) for l in list(mm.node_tree.links) if l.to_socket==bb.inputs['Base Color']]
    pt=crescent(mr) if room in('study','nook') else circle(mr); shape([pt],.01,mm,(mx_,my,-5.2),1,0,(0,0,.35 if room!='attic' else 0)); S['halo']=[mx_,my,mr]
    def ridge(z,y,h,c,sd,peak=None,rough=.12):
        random.seed(sd); n=90; a=[random.uniform(0,6.28) for _ in range(6)]; pts=[(-3.2,-3)]
        for i in range(n+1):
            x=-3.2+6.4*i/n; yy=y+h*sum(math.sin(x*(1.3*1.8**k)+a[k])*rough*2.4/(1.7**k) for k in range(5))
            if peak: yy=max(yy,y+peak[1]*max(0,1-abs(x-peak[0])/peak[2])**1.35-(.05 if abs(x-peak[0])<.09 else 0))
            pts.append((x,yy))
        shape([pts+[(3.2,-3)]],.01,flat(c),(0,0,z),1,0)
    def palm(x,y,s,c,z):
        m=flat(c); tube([(x,y,z),(x+.05*s,y+.5*s,z),(x+.16*s,y+1.0*s,z)],.028*s,m,taper=(1.4,1,.7)); tx,ty=x+.16*s,y+s
        for a in (-.5,.05,.5,1.0,1.6,2.15,2.65,3.2,3.65):
            L=.62*s*random.uniform(.85,1.1); f=lambda t:(tx+L*t*math.cos(a),ty+L*t*math.sin(a)-.62*L*t*t); tube([(*f(t/8),z) for t in range(9)],.008*s,m,smoothc=False)
            pl=[]
            for i in range(2,27):
                t=i/27; q=f(t); q2=f(t+.03); ang=math.atan2(q2[1]-q[1],q2[0]-q[0]); l=.2*s*math.sin(math.pi*min(1,t*.86+.12))**.7
                for sg in(1,-1): d=ang+sg*(1.05-.5*t); e=(q[0]+l*math.cos(d),q[1]+l*math.sin(d)-.055*s); w=.0085*s; pl.append([(q[0]-w*math.sin(d),q[1]+w*math.cos(d)),e,(q[0]+w*math.sin(d),q[1]-w*math.cos(d))])
            [shape([x],.004,m,(0,0,z+.001),1,0) for x in pl]
        for q in(-.03,.04): ball((tx+q*s,ty-.03*s,z),.04*s,m,seg=8)
    def house(x,y,w,h,c,z,roof='gable',lit=.6):
        m=flat(c); rh=h*.35 if roof!='flat' else .04; b=[(x-w/2,y),(x-w/2,y+h),(x-w/2-.04,y+h),(x,y+h+rh*1.2),(x+w/2+.04,y+h),(x+w/2,y+h),(x+w/2,y)] if roof=='gable' else ([(x-w/2,y),(x-w/2,y+h),(x-w/2-.08,y+h),(x-w*.22,y+h+rh*.8),(x-w*.16,y+h+rh*1.7),(x+w*.16,y+h+rh*1.7),(x+w*.22,y+h+rh*.8),(x+w/2+.08,y+h),(x+w/2,y+h),(x+w/2,y)])
        shape([b],.01,m,(0,0,z),1,0)
        rf=flat(mixhex(c,p['moon'],.16)); k=[q for q in b if q[1]>=y+h-1e-6]; shape([k],.012,rf,(0,0,z+.004),1,0); shape([[(x+w*.22,y),(x+w*.22,y+h),(x+w/2,y+h),(x+w/2,y)]],.012,flat(mixhex(c,p['moon'],.09)),(0,0,z+.003),1,0)
        for i in range(max(1,int(w/.14))):
            for j in range(max(1,int(h/.17))):
                if random.random()<lit: xx=x-w/2+.07+i*.14; yy=y+.07+j*.17; xx<x+w/2-.05 and yy<y+h-.06 and shape([[(xx-.026,yy),(xx+.026,yy),(xx+.026,yy+.065),(xx,yy+.085),(xx-.026,yy+.065)]],.005,E(p['win'],1.5 if tm in('yoru','yuu') else .75),(0,0,z+.02),1,0)
    if room=='study': # 運河のある古い町と、丸屋根
        ridge(-5,-.72,.5,p['far'],3,(-1.3,.9,1.2)); random.seed(5); lit=.55 if tm in('yoru','yuu') else .3
        x=-2.7
        while x<2.8: w=random.uniform(.3,.55); house(x,-1.25,w,random.uniform(.32,.7),mixhex(p['far'],p['mida'],.6),-4.6,random.choice(('gable','joglo')),lit); x+=w+random.uniform(-.02,.07)
        mist(-.95,-4.65,mixhex(p['far'],p['low'],.4),.22)
        m=flat(mixhex(p['far'],p['mida'],.75)); q=[(-.3,0),(-.3,.32)]+[(-.3*math.cos(t*math.pi/20)*(1+.16*math.sin(t*math.pi/10)),.32+.42*math.sin(t*math.pi/20)) for t in range(1,10)]+[(-.015,.74),(-.012,.92),(.012,.92),(.015,.74)]; q+=[(-a,b) for a,b in q[1:9+2]][::-1]+[(.3,0)]; shape([q],.01,m,(-.45,-.92,-4.55),1.15,0)
        for xx in(-1.02,.12): shape([[(-.045,0),(-.04,.95),(-.07,.95),(-.07,1.0),(-.035,1.0),(-.035,1.12),(0,1.27),(.035,1.12),(.035,1.0),(.07,1.0),(.07,.95),(.04,.95),(.045,0)]],.01,m,(xx,-1.0,-4.55),1,0)
        w=bpy.data.materials.new('w'); sky2=mat(p['mida'],.12,.3,emit=mixhex(p['mid'],p['mida'],.55),es=.8); mesh([(-3.2,-3,-4.3),(3.2,-3,-4.3),(3.2,-1.22,-4.3),(-3.2,-1.22,-4.3)],[(0,1,2,3)],sky2)
        random.seed(8)
        for i in range(70): yy=-1.27-abs(random.gauss(0,.45)); xx=mx_+random.gauss(0,.1+.16*(-1.2-yy)); cube((xx,yy,-4.25),(random.uniform(.05,.24),.012,.01),E(p['moon'],.9),0)
        for i in range(50): cube((random.uniform(-2.6,2.6),-1.25-random.random()*.6,-4.25),(random.uniform(.04,.13),.01,.01),E(p['win'],.8 if tm!='hiru' else .5),0)
        x=-2.8
        while x<-1.1: w=random.uniform(.45,.7); house(x,-2.4,w,random.uniform(.9,1.45),p['near'],-4,random.choice(('gable','joglo')),lit*.8); x+=w
        x=1.75
        while x<2.8: w=random.uniform(.45,.65); house(x,-2.4,w,random.uniform(.8,1.25),p['near'],-4,'joglo',lit*.8); x+=w
        palm(1.35,-2.35,1.05,p['near'],-3.9)
    if room=='nook': # 庭のやしとランタン、ほたる
        ridge(-5,-.6,.6,p['far'],7); ridge(-4.8,-1.0,.5,mixhex(p['far'],p['mida'],.55),9,rough=.17); random.seed(2)
        for x,s in((-1.9,1.35),(-1.2,1.0),(.3,1.1),(1.2,1.45),(2.0,1.15)): palm(x,-1.6,s*1.2,mixhex(p['mida'],p['near'],.35),-4.5)
        mist(-.75,-4.75,mixhex(p['far'],p['low'],.5),.22); mist(-1.15,-4.4,mixhex(p['mida'],p['low'],.4),.16)
        ridge(-4.3,-1.45,.5,p['near'],21,rough=.2)
        random.seed(9)
        for i in range(46):
            x=random.uniform(-2.6,2.6); y=-1.75+random.uniform(-.2,.1); a=random.uniform(.6,2.5); L=random.uniform(.25,.6); c,s_=math.cos(a),math.sin(a); shape([[(x,y),(x+L*.5*c-.06*s_,y+L*.5*s_+.06*c),(x+L*c,y+L*s_),(x+L*.5*c+.06*s_,y+L*.5*s_-.06*c)]],.004,flat(mixhex(p['near'],p['mida'],random.random()*.5)),(0,0,-4.1),1,0)
        for i in range(16): x=random.uniform(-2.5,2.5); y=random.uniform(-1.7,-1.1); [ball((x+.035*math.cos(k*1.257),y+.035*math.sin(k*1.257),-4),.022,flat(mixhex('#e6c9f5',p['mida'],.25)),seg=8) for k in range(5)]; ball((x,y,-3.97),.014,E(p['win'],1),seg=8)
        for x,y in((-1.65,-.55),(.75,-.35),(1.75,-.75)): tube([(x,y+.6,-4),(x,y+.12,-4)],.006,flat(p['near']),smoothc=False); ball((x,y,-4),.1,E(p['win'],1.4 if tm!='hiru' else .9),(.85,1.1,1),seg=16); cube((x,y+.115,-3.95),(.1,.03,.02),flat(p['near']),0); cube((x,y-.115,-3.95),(.08,.025,.02),flat(p['near']),0)
        if tm in('yoru','yuu'): [ball((random.uniform(-2.4,2.4),random.uniform(-1.7,.3),-3.9),random.choice((.012,.018)),E('#e8ff9a',1.7),seg=8) for _ in range(34)]
    if room=='attic': # 雲の海と火山
        ridge(-5,-.85,.4,mixhex(p['far'],p['mid'],.25),3,(-.9,1.35,1.9),.08); ridge(-4.9,-1.0,.4,p['far'],5,(1.7,.75,1.3),.08); random.seed(6)
        for z,y,c in((-4.7,-1.05,mixhex(p['cloud'],p['far'],.55)),(-4.4,-1.4,mixhex(p['cloud'],p['far'],.3)),(-4.1,-1.8,mixhex(p['cloud'],p['far'],.12))):
            m=puff(mixhex(c,p['moon'],.12),.62)
            for i in range(150): r=random.uniform(.1,.34); ball((random.uniform(-3,3),y+random.uniform(-.3,.16)-r*.15,z+random.uniform(-.1,.1)),r,m,(1.35,.8,.6),seg=16)
            mesh([(-3.2,-3,z),(3.2,-3,z),(3.2,y-.3,z),(-3.2,y-.3,z)],[(0,1,2,3)],flat(mixhex(c,p['mida'],.15)))
        area((2,3,2),(0,-1.5,-4.5),2,260 if tm!='yoru' else 170,p['moon']); world(p['mid'],.5); 
        if tm=='yoru' or tm=='yuu': shape([[(-.5,0),(.5,.03),(-.5,.012)]],.004,E('#ffffff',1.5),(-1.35,1.65,-5.3),.7,0,(0,0,-.6))
    if room=='vault': # 地面すれすれの窓: 草と満月と葉
        ridge(-5,-.5,.6,p['far'],17,rough=.16); random.seed(4)
        for i in range(12): x=random.uniform(-2.8,2.8); h=random.uniform(1,1.9); m=flat(mixhex(p['far'],p['mida'],.6)); tube([(x,-2,-4.8),(x+.05,h-1,-4.8)],.05,m); m2=flat(mixhex(mixhex(p['far'],p['mida'],.45),p['moon'],.08)); [ball((x+random.gauss(0,.27),h-.95+random.gauss(0,.24),-4.8+random.uniform(0,.05)),random.uniform(.05,.13),random.choice((m,m,m2)),(1,.8,.3),seg=8) for _ in range(60)]
        mist(-.55,-4.6,mixhex(p['far'],p['low'],.4),.2)
        for z,c,n,L in((-4.4,p['mida'],170,1.75),(-4.1,p['near'],150,1.55)):
            m=flat(c)
            for i in range(n): x=random.uniform(-2.8,2.8); l=L*random.uniform(.5,1.25); b=random.gauss(0,.24); y0=-2.4; shape([[(x-.018,y0),(x+b*.4-.012,y0+l*.6),(x+b,y0+l),(x+b*.4+.014,y0+l*.58),(x+.02,y0)]],.004,m,(0,0,z),1,0)
        for i in range(9): x=random.uniform(-2.4,2.4); y=random.uniform(-.95,-.35); [ball((x+.05*math.cos(k*1.257),y+.05*math.sin(k*1.257),-4),.032,flat(mixhex('#d9c2ff',p['mida'],.2)),seg=8) for k in range(5)]; ball((x,y,-3.97),.02,E(p['win'],1),seg=8)
        [ball((random.uniform(-2.4,2.4),random.uniform(-1.0,.8),-3.9),.014,E('#e8ff9a',1.6),seg=8) for _ in range(20 if tm!='hiru' else 0)]
    c=bpy.data.cameras.new('c'); q=link(bpy.data.objects.new('c',c)); c.type='ORTHO'; c.ortho_scale=W; q.location=(0,0,5); S.camera=q; res(720,720*H/W); S.render.film_transparent=False; S.cycles.samples=max(12,SAMPLES//2); render(f'sky-{room}-{tm}')
# ========== 飾り部屋（100×214。棚 4 段・机 2 段・窓） ==========
def trophy_room(k):
    reset(21); S=lib.sc; world('#4a3c78',.5); H=21.4; Q=lambda px,py:((px-50)/10,(107-py)/10); area((2.5,9,6),(0,7,0),4,420,'#ffdcb0'); area((-4.5,3,7),(0,1,0),3,480,'#b9a6ff'); area((3,-4,7),(0,-6,0),3,480,'#ffdcb0'); G=metal('gold',.26)
    B=lambda x0,y0,x1,y1,z0,z1,m,b=.03:box(Q(x0,0)[0],Q(x1,0)[0],Q(0,y1)[1],Q(0,y0)[1],z0,z1,m,b)
    paper_=cloth('#251738','#3f2b60',T('m-damask'),'#8f6d40',(1.52,2.28)); mesh([(-6,-11,0),(6,-11,0),(6,11,0),(-6,11,0)],[(0,1,2,3)],paper_); W=wood('#21141f','#543848',.35); V=wood('#21141f','#543848',.35,'y'); back=wood('#120b12','#2a1b26',.6,'y',.25)
    B(-5,-3,105,2.2,0,.5,W,.08); B(-5,2.2,105,2.7,0,.4,G,.02)
    # 窓
    sky=mat('#000000'); im=pic(ART_SKY,1.0,1); o=mesh([(*Q(33,43),.012),(*Q(67,43),.012),(*Q(67,3),.012),(*Q(33,3),.012)],[(0,1,2,3)],im); uv=o.data.uv_layers.new(); [setattr(uv.data[i],'uv',v) for i,v in enumerate(((.06,.03),(.94,.03),(.94,.99),(.06,.99)))]
    out=[Q(35,42)]+[Q(50+15*math.cos(math.radians(180-t*4.5)),20-14*math.sin(math.radians(180-t*4.5))) for t in range(41)]+[Q(65,42)]; big=[(-2.2,Q(0,46)[1]),(-2.2,Q(0,.5)[1]),(2.2,Q(0,.5)[1]),(2.2,Q(0,46)[1])]
    shape([big,out],.02,paper_,(0,0,.03),1,0); 
    for r,z,m in((.17,.1,W),(.06,.26,G),(.09,.2,W)): tube([(x*(1.04 if m is W else 1.0),y+(.06 if y>8.7 else 0),z) for x,y in out],r,m,smoothc=False)
    for a,b in(((50,6),(50,42)),((35,22),(65,22)),((35,32),(65,32)),((42.5,22),(42.5,42)),((57.5,22),(57.5,42))): p,q=Q(*a),Q(*b); box(min(p[0],q[0])-.035,max(p[0],q[0])+.035,min(p[1],q[1])-.035,max(p[1],q[1])+.035,.04,.13,W,.015)
    B(32.5,41.6,67.5,44,0,.5,W,.05); B(32.7,43.4,67.3,43.9,0,.53,G,.01)
    # こしかべ
    B(-5,54.5,105,64,0,.14,W,.02); B(-5,54,105,55.6,0,.26,W,.04); B(-5,53.4,105,53.8,0,.2,G,.012)
    # 棚
    B(4,64,96,152,0,.12,back,0); [B(4+i*7.7,66,4.3+i*7.7,150,.1,.135,mat('#08050a',.9),0) for i in range(1,12)]; [B(a,64,b,152,0,1.1,V,.04) for a,b in((3.6,6.4),(93.6,96.4))]; B(2.6,60.6,97.4,64.6,0,1.25,W,.08); B(3,63.6,97,64.1,1.1,1.3,G,.015); B(3.2,149.8,96.8,154,0,1.15,W,.05)
    for r in range(4): y=85.6+r*21.5; B(6,y,94,y+2.3,.1,1.12,W,.03); B(6,y+.9,94,y+1.4,1.1,1.16,G,.012)
    [B(x-.25,64,x+.25,152,1.08,1.17,G,.02) for x in(5,95)]
    # 机
    B(10,155,90,186,0,.12,back,0); [B(a,154,b,197,0,1.0,V,.04) for a,b in((10,13),(87,90))]; B(12,167.8,88,170,.1,1.05,W,.03); B(12,168.6,88,169.1,1.0,1.08,G,.01); B(5,185.8,95,188.6,0,1.35,W,.06); B(5,186.9,95,187.4,1.2,1.38,G,.012); B(7,188.6,93,198,0,1.1,W,.04)
    for i in range(4): x=9+i*21; B(x,189.8,x+19,196.6,1.05,1.16,V,.04); ball((*Q(x+9.5,193.2),1.22),.09,G)
    # 床
    y0=Q(0,197.5)[1]; F=wood('#2a1a1e','#6b4a48',.3)
    with made() as g:
        for r in range(9):
            for c in range(-3,4): box(c*2.6+(r*1.07)%2.6-1.3,c*2.6+(r*1.07)%2.6+1.288,-.06,0,r*.42,r*.42+.41,F,.008)
    group(g.objs,(0,y0,.6),(1.0,0,0)); 
    c=bpy.data.cameras.new('c'); q=link(bpy.data.objects.new('c',c)); c.sensor_fit='HORIZONTAL'; c.sensor_width=36; D2=40; c.lens=36*D2/10*1.0; q.location=(0,0,D2+.9); S.camera=q; res(860,860*2.14); S.render.film_transparent=False; render('trophy-room')
def dress_room(k):
    # きせかえ部屋: 本棚にはさまれた大きな窓と、カーテン
    reset(31); room_light(1.5); area((0,-1,7),(0,-3.5,1),4,160,'#ffd9a8'); G=metal('gold',.24); W=wood('#24161a','#5c3c3a',.4); V=wood('#24161a','#5c3c3a',.4,'y'); y0=-3.7; P_=cloth('#251738','#4a3270',T('m-damask'),'#b98d4c',(1.52,2.28))
    out=[(-1.75,-2.3),(-1.75,1.3)]+[(1.75*math.cos(math.radians(180-t*5)),1.3+1.75*math.sin(math.radians(180-t*5))) for t in range(1,36)]+[(1.75,1.3),(1.75,-2.3)]; shape([[(-9,-4),(-9,6),(9,6),(9,-4)],out],.02,P_,(0,0,0),1,0)
    im=pic(ART_SKY,1.0,1); o=mesh([(-2.2,-2.5,-.3),(2.2,-2.5,-.3),(2.2,3.3,-.3),(-2.2,3.3,-.3)],[(0,1,2,3)],im); uv=o.data.uv_layers.new(); [setattr(uv.data[i],'uv',v) for i,v in enumerate(((.26,.0),(.98,.0),(.98,1),(.26,1)))]
    c=out+[out[0]]
    for r,z,m in((.16,.1,W),(.05,.25,G)): tube([(x*(1.07 if m is W else 1),y+(.09 if y>1.3 and m is W else 0),z) for x,y in c],r,m,smoothc=False)
    for a in(-.88,0,.88): box(a-.035,a+.035,-2.3,1.3 if a else 3.05,.0,.1,W,.01)
    for b in(-1.1,.1,1.3): box(-1.75,1.75,b-.035,b+.035,.0,.1,W,.01)
    tube([(.85*math.cos(t*math.pi/20),1.3+.85*math.sin(t*math.pi/20),.05) for t in range(21)],.035,W,smoothc=False); box(-2.2,2.2,-2.52,-2.32,0,.6,W,.05); box(-2.15,2.15,-2.54,-2.5,0,.62,G,.01); box(-2.7,2.7,y0,-2.54,0,.12,W,.02); box(-2.7,2.7,y0,-3.35,0,.2,W,.04)
    # カーテン
    m=cloth('#4a3078','#7a58b4',rough=.75,weave=90,sheen='#e8d8ff')
    for sd in(-1,1):
        vs=[];nu,nv=120,60
        for j in range(nv+1):
            v=j/nv; t=min(1,v/.62); s_=t*t*(3-2*t); w=1.15-.75*s_**1.4 if v<.62 else .4+.3*(1-(1-(v-.62)/.38)**2.2)
            for i in range(nu+1): u=i/nu; ph=2*math.pi*8*u; vs.append((sd*(2.55-u*w),3.3-v*6.8-(.3*u*u*math.sin(math.pi*t)**2 if v<.62 else 0)*.5,.45+(.10+.05*v)*(math.sin(ph)+.35*math.sin(ph*2.3+1.7+v*2))))
        o=mesh(vs,[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)],m,True); torus((sd*2.33,3.3-.62*6.8,.45),1,.05,G,(math.pi/2-.25,0,0)).scale=(.26,.24,1); tube([vs[j*(nu+1)+nu] for j in range(nv+1)],.02,G,smoothc=False)
    tube([(-2.8,3.36,.45),(2.8,3.36,.45)],.06,G,smoothc=False); [ball((s*2.85,3.36,.45),.13,G) for s in(-1,1)]
    # 本棚
    for sd in(-1,1):
        a,b=(-7.2,-2.75) if sd<0 else (2.75,7.2); box(a,b,y0,5,0,.08,wood('#120b12','#2a1b26',.6,'y',.25),0); hs=1.42
        for x in((a,(a+b)/2,b)): box(x-.07,x+.07,y0,5,0,1.0,V,.03)
        for r in range(6):
            y=y0+.32+r*hs; box(a,b,y-.11,y,0,.96,W,.02); box(a,b,y-.08,y-.04,.9,.975,G,.006)
            for q in range(2):
                x0=a+.1+q*(b-a)/2; x1=x0+(b-a)/2-.2
                if random.random()<.3: books(x0,x0+1.1,y,hs-.22,.2,.8); [box(x0+1.2,x0+1.2+random.uniform(.6,.8),y+t*.16,y+t*.16+.15,.2,.8,mat(random.choice(BOOKC),.6),.03) for t in range(3)]; ball((x0+1.55,y+.66,.5),.17,mat('#8a6be0',.05,0,Coat_Weight=1.,emit='#7b4fd0',es=.4))
                else: books(x0,x1,y,hs-.22,.2,.82)
        box(a,b,y0,y0+.2,0,1.05,W,.03)
    F=wood('#2a1822','#6d4650',.3,'z')
    for i in range(-22,23): [box(i*.42,i*.42+.405,y0-.06,y0,z,z+2.57,F,.008) for z in(-.6+(i%3)*.8-2.6,-.6+(i%3)*.8,-.6+(i%3)*.8+2.6,-.6+(i%3)*.8+5.2)]
    front(-14,4,114,89,960,False); render('dress-room')
ART_SKY=OUT+'/sky-study-yoru.png'
JOBS={}
JOBS['trophy-room']=(trophy_room,0); JOBS['dress-room']=(dress_room,0)
for k in 'damask stripe stars rose moon wood brick books'.split(): JOBS['wall-'+k]=(wall,k)
for k in 'plank amber herring parquet stone check marble startile carpet'.split(): JOBS['floor-'+k]=(floor,k)
for k in 'persia geo moonstar phases chart'.split(): JOBS['rug-'+k]=(rug,k)
for k in 'plain beam vault coffer stars fresco'.split(): JOBS['ceil-'+k]=(ceil_scene,k,False); JOBS['ceil-'+k+'-r']=(ceil_scene,k,True)
for k in WIN: JOBS['win-'+k]=(window,k)
for k in 'drape velvet stars lace'.split(): JOBS['cur-'+k]=(curtain,k,False); JOBS['cur-'+k+'-s']=(curtain,k,True)
for k in 'wood white gothic'.split(): JOBS['shelf-'+k]=(shelf,k)
for k in 'pendant0 lantern0 garland moon chandelier'.split(): JOBS['light-'+k]=(lightfix,k)
for r in 'study nook attic vault'.split():
    for t in PAL: JOBS[f'sky-{r}-{t}']=(scenery,r,t)
if __name__=='__main__':
    import fnmatch,traceback
    for n,j in JOBS.items():
        if any(fnmatch.fnmatch(n,a) for a in sys.argv[1:]):
            try: j[0](*j[1:])
            except Exception: print('NG',n); traceback.print_exc()
