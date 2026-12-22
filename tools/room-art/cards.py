# ---------- 単語カードの絵（cd-*）。items.py が読みこむ。1語1枚とはかぎらない（使い回しは js/zukan.js の ZK_PIC） ----------
def cgl(c,r=.12,**k): return mat(c,r,0,Coat_Weight=1.,**k)                       # つやのある焼き物
def steam(x,z,k=1,y=0):
    s=puffm('#ffffff',.16); [ball((x+.35*k*math.sin(j*1.1),y,z+.75*k*j),(.34+.05*j)*k,s,(1,1,1.5)) for j in range(5)]
def dish(r=4.3,c='#f4ecf8',z=0):
    lathe([(0,z+.1),(r*.45,z+.1),(r*.5,z+.22),(r*.8,z+.42),(r,z+.8),(r*1.01,z+.88),(r*.8,z+.56),(r*.5,z+.4),(0,z+.38)],(0,0,0),cgl(c),72); torus((0,0,z+.86),r*1.0,.05,metal('gold'),seg=96)
def grains(n,f,m,seed=5,s=.17):
    R=random.Random(seed); o0=ball((0,0,-50),s,m,seg=10)
    for _ in range(n): duplicate(o0,f(R),(R.uniform(0,PI),R.uniform(0,PI),R.uniform(0,PI)),(1.9,.8,.8))
def dome(rx,rz,z0,ry=None):
    def f(R):
        a=R.uniform(0,2*PI); t=math.acos(R.uniform(0,1)); return (rx*math.sin(t)*math.cos(a),(ry or rx)*math.sin(t)*math.sin(a),z0+rz*math.cos(t))
    return f
RICE=lambda: mat('#fffaf0',.4,0,Subsurface_Weight=.4,Subsurface_Scale=.12)
def egg(x,y,z,k=1,rot=(0,0,0)):
    with made() as g:
        lathe([(0,0),(1.1,0),(1.22,.08),(1.05,.2),(.6,.27),(0,.3)],(0,0,0),mat('#fffdf8',.25,0,Coat_Weight=.6),48,1,(5,.09)); ball((.05,0,.28),.52,mat('#ffb52e',.12,0,Coat_Weight=1.,Subsurface_Weight=.3,Subsurface_Scale=.1),(1,1,.6))
    return group(g.objs,(x,y,z),rot,k)
def cucumber(x,y,z,r=.62,rot=(0,0,0)):
    with made() as g:
        lathe([(0,0),(r,0),(r,.16),(0,.16)],(0,0,0),mat('#3f7a3c',.4),32,0); lathe([(0,.17),(r*.88,.17)],(0,0,0),mat('#cfe6a0',.4),32,0); [ball((r*.45*math.cos(a),r*.45*math.sin(a),.18),.06,mat('#f2f6d0',.5),(1.6,.8,.4),(0,0,a),seg=8) for a in[i*PI/3 for i in range(6)]]
    return group(g.objs,(x,y,z),rot)
def chili(p,L,ang,c='#d8202c',k=1,bend=.25):
    d=Vector((math.cos(ang),0,math.sin(ang))); q=Vector((-d.z,0,d.x)); P0=Vector(p); m=mat(c,.12,0,Coat_Weight=1.)
    tube([tuple(P0+d*L*t+q*L*bend*t*t) for t in(0,.25,.5,.75,1)],.42*k,m,taper=(.95,1.1,.9,.55,.06)); G=mat('#4f8a3a',.4); ball(p,.44*k,G,(1,1,.7),(0,PI/2-ang,0),seg=20); tube([p,tuple(P0-d*.5*k+q*.05),tuple(P0-d*1.0*k+q*.3*k)],.12*k,G,taper=(1.3,1,.9))
def cd_kopi():
    C=cgl('#3a2468'); G=metal('gold'); lathe([(0,.1),(1.7,.1),(1.8,.25),(3.3,.55),(4.2,.95),(4.25,1.05),(3.2,.74),(0,.5)],(0,0,0),C,72); torus((0,0,1.03),4.22,.055,G,seg=96)
    lathe([(0,.6),(1.9,.6),(2.3,.9),(2.55,2.0),(2.6,4.7),(2.55,4.85),(2.4,4.7),(2.35,2.0),(0,1.4)],(0,0,0),C,72); torus((0,0,4.8),2.52,.07,G,seg=96)
    lathe([(0,4.42),(2.4,4.42)],(0,0,0),mat('#2a120a',.06,0,Coat_Weight=1.),64,0); torus((0,0,4.42),2.28,.09,mat('#9a6034',.3)); tube([(2.5,0,4.1),(3.7,0,4.2),(4.0,0,2.9),(3.4,0,1.9),(2.5,0,1.8)],.24,C); emblem('moon',0,2.75,.95,G,-2.55,.06)
    steam(0,5.6); B=mat('#4a2414',.3,0,Coat_Weight=.6); K=mat('#1c0c08',.6)
    for x,y,a in((-3.0,-2.0,.4),(-2.1,-2.6,-.5),(2.5,-2.5,.9)): ball((x,y,1.05),.48,B,(1.25,.85,.65),(.5,0,a),seg=24); tube([(x-.5*math.cos(a),y-.32-.5*math.sin(a),1.2),(x,y-.38,1.3),(x+.5*math.cos(a),y-.32+.5*math.sin(a),1.2)],.045,K)
def cd_nasi():
    C=cgl('#4a2f8a'); G=metal('gold'); lathe([(0,.1),(1.5,.1),(1.6,.3),(1.45,.7),(2.6,1.4),(3.6,2.8),(4.0,4.3),(4.05,4.4),(3.85,4.35),(3.4,2.9),(0,1.4)],(0,0,0),C,72); torus((0,0,4.38),3.98,.07,G,seg=96); torus((0,0,.35),1.58,.05,G)
    ball((0,0,4.1),3.55,RICE(),(1,1,.72)); grains(900,dome(3.62,2.62,4.12),RICE()); emblem('flower',0,2.75,.8,G,-3.62,.06); [plate([star(4,.26,.08)],.04,G,x,z,-3.4,1,.01) for x,z in((1.6,3.1),(-1.6,3.1))]; steam(0,7.3,.6)
def cd_roti():
    W=wood('#4a2a1c','#a06a42',.4); cube((0,0,.3),(9.2,4.4,.5),W,.2); Cr=noise_mat('#8a4a1c','#dc9a4a',1.2,.45,.15); In=noise_mat('#f0d8a8','#fff2d2',6,.8,.4)
    def sl(x,y,rot,t=.75):   # 食パン1切れ
        prof=[(-1.75,0),(1.75,0),(1.8,.2),(1.7,2.2),(2.1,2.8),(2.05,3.5),(1.4,4.0),(0,4.15),(-1.4,4.0),(-2.05,3.5),(-2.1,2.8),(-1.7,2.2),(-1.8,.2)]
        with made() as g: shape([prof],t,Cr,(0,0,0),1,.12,UP); shape([[(a*.9,b*.92+.16) for a,b in prof]],.08,In,(0,-t/2-.12,0),1,.02,UP)
        group(g.objs,(x,y,.56),rot)
    for i in range(5): sl(-1.5+i*.0-.12*i,1.3-.78*i*.55,(0,0,.18),.42 if i else .9)
    sl(-1.95,-1.2,(-.16,0,.1),.5)
    for x,y,k in((2.3,-.2,1.0),(3.3,-1.2,.72)):
        ball((x,y,.55+.95*k),1.5*k,Cr,(1.15,1,.72),seg=48); [tube([(x+(j*.62-.35)*k,y-1.38*k,.55+1.0*k),(x+(j*.62)*k,y-1.0*k,.55+1.65*k),(x+(j*.62+.35)*k,y-.2*k,.55+2.02*k)],.09*k,In) for j in(-1,0,1)]
def cd_air():
    g=glassy('#dff0ff',.2); lathe([(0,.1),(1.9,.1),(2.05,.3),(2.5,7.6),(2.55,7.7),(2.42,7.6),(1.95,.8),(0,.7)],(0,0,0),g,72); torus((0,0,7.68),2.49,.05,mat('#ffffff',.05,0,Coat_Weight=1.,Alpha=.6),seg=96)
    lathe([(0,.72),(1.92,.72),(2.33,6.2),(0,6.2)],(0,0,0),mat('#6fb8f0',.03,0,Coat_Weight=1.,Alpha=.42,emit='#5aa8f0',es=.12),64,0); lathe([(0,6.22),(2.33,6.22)],(0,0,0),mat('#d8f0ff',.03,0,Coat_Weight=1.,Alpha=.6),64,0)
    ic=mat('#ffffff',.05,0,Coat_Weight=1.,Alpha=.42,emit='#cfe8ff',es=.12); [cube(c,(1.25,1.25,1.25),ic,.18,r) for c,r in(((-.8,-.5,5.7),(.3,.4,.2)),((.75,-.6,5.5),(.5,-.3,.6)),((0,.5,4.6),(.2,.6,.9)))]
    D=mat('#a8d8ff',.02,0,Coat_Weight=1.,Alpha=.75,emit='#8ac8ff',es=.15); R=random.Random(4)
    for _ in range(26): a=R.uniform(-2.6,-.5); z=R.uniform(1.4,7); r=2.0+.075*z; ball((r*math.cos(a),r*math.sin(a),z),R.uniform(.05,.13),D,(1,1,1.3),seg=10)
    [ball((x,y,.16),r,D,(1.3,1,.35),seg=20) for x,y,r in((2.9,-1.5,.42),(3.7,-.9,.24),(-2.8,-1.7,.3))]
def cd_ayam():
    F=noise_mat('#b86a34','#efb06a',2.2,.8,.4,sheen='#ffe0b0'); D=noise_mat('#4a2438','#8a4a58',2.5,.7,.4); R_=mat('#d62c38',.35,0,Coat_Weight=.4); Y=mat('#f0a830',.35); N_=noise_mat('#8a6232','#d8b070',4,.8,.6)
    [torus((0,0,.35+.32*i),2.7+.22*i,.24,N_).__setattr__('scale',(1.15,.85,1)) for i in range(4)]; R=random.Random(2)
    for _ in range(60): a=R.uniform(0,2*PI); r=R.uniform(2.7,3.3); tube([(r*1.15*math.cos(a),r*.85*math.sin(a),R.uniform(.4,1.4)),(1.15*(r+.4)*math.cos(a+.25),.85*(r+.4)*math.sin(a+.25),R.uniform(.3,1.6))],.05,N_)
    ball((.2,0,3.0),2.5,F,(1.18,.95,.9),seg=48); ball((-1.75,-.1,5.0),1.35,F,(1,.95,1.25),seg=40); ball((-2.05,-.15,6.4),1.05,F,seg=40)
    for i,(a,l) in enumerate(((.5,2.5),(.8,3.0),(1.1,3.2),(1.4,2.8))): leaf((2.1,-.1+.12*i,3.3),l,a,D,.3,.1)
    for i,(z,l) in enumerate(((3.9,2.6),(3.3,2.5),(2.75,2.1))): leaf((-.7+.1*i,-2.15-.1*i,z),l,-.25-.05*i,noise_mat('#8a4a26','#cf8a4c',2.5,.7,.4),.36,-.1,.1)
    [ball((-2.4+.5*i,-.15,7.45+.12*(1-abs(i-1))),.36,R_,(1,.6,1.25),seg=16) for i in range(3)]; lathe([(.3,0),(.2,.4),(0,.85)],(-2.95,-.3,6.35),Y,16).rotation_euler=(0,-PI/2,0); [ball((-2.75,-.55+.3*e,5.7),.27,R_,(.7,.6,1.3),seg=14) for e in(0,1)]
    ball((-2.45,-1.02,6.65),.17,mat('#140c10',.05,0,Coat_Weight=1.),seg=16); ball((-2.5,-1.17,6.72),.05,emit('#ffffff',1.2),seg=8)
    [ball((x,y,1.55),.62,mat('#fff2e0',.35),(1,1,1.25),seg=24) for x,y in((-2.9,-1.6),(2.9,-1.5))]
def cd_ikan():
    dish(4.5); [leaf((x,-.6,.75),2.6,a,LEAF(),.3,-1.1,.1) for x,a in((-2.4,2.7),(2.6,.4))]
    with made() as g:
        S=noise_mat('#4a5a9a','#b8c4f0',2.6,.22,.15,metal=.35); n,k=28,24; vs=[]
        h=lambda t:1.55*math.sin(PI*min(1,t**.72*.93+.02))**.85+.12
        for i in range(n+1):
            t=i/n
            for j in range(k): a=2*PI*j/k; vs.append((-3.3+6.0*t,.42*h(t)*math.sin(a),h(t)*math.cos(a)))
        mesh(vs,[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(n) for j in range(k)]+[tuple(range(k))],S,True); F=noise_mat('#6a4ab0','#b090f0',4,.3,.4)
        plate([[(2.5,0),(3.4,.8),(4.5,1.7),(4.05,0),(4.5,-1.7),(3.4,-.8)]],.12,F); plate([[(-1.4,1.3),(-.6,2.3),(.6,2.2),(1.6,1.0),(.4,1.35)]],.12,F); plate([[(-.6,-1.3),(.1,-2.1),(.9,-1.1)]],.12,F); plate([[(-1.0,.0),(.4,.5),(.5,-.6)]],.08,F,0,-.2,-.62)
        G=metal('silver',.3); [tube([(x+.22*math.cos(a),-.64*math.sin(PI*min(1,((x+3.3)/6)**.72*.93+.02))-.02,z+.3*math.sin(a)) for a in[-1.2+.4*q for q in range(7)]],.022,G) for x in(-.2,.35,.9,1.45) for z in(-.55,0,.55) if abs(z)<h((x+3.3)/6)*.6]
        ball((-2.45,-.45,.35),.3,mat('#fff6d8',.1,0,Coat_Weight=1.),(1,.5,1),seg=20); ball((-2.47,-.6,.35),.16,mat('#120c1a',.05,0,Coat_Weight=1.),(1,.5,1),seg=16); tube([(-1.75,-.55,1.0),(-1.5,-.62,.1),(-1.75,-.55,-.9)],.05,F)
    group(g.objs,(-.2,-.5,2.75),(.12,0,0),1.05); L_=mat('#ffe14a',.25,0,Coat_Weight=.6)
    for x,y in((-3.0,-2.4),(3.0,-2.3)):
        with made() as g: lathe([(0,0),(.72,0),(.74,.1),(.7,.2),(0,.2)],(0,0,0),L_,32); lathe([(0,.21),(.6,.21)],(0,0,0),mat('#fff6b8',.3),32,0); [tube([(0,0,.22),(.56*math.cos(a),.56*math.sin(a),.22)],.025,L_,smoothc=False) for a in[i*PI/4 for i in range(8)]]
        group(g.objs,(x,y,.8),(.55,0,0))
def cd_sarapan():
    dish(4.6); Cr=noise_mat('#8a4a1c','#dc9a4a',1.2,.45,.15); In=noise_mat('#e8b868','#fbe2ac',3,.8,.4); prof=[(-1.75,0),(1.75,0),(1.7,2.2),(2.1,2.8),(2.05,3.5),(1.4,4.0),(0,4.15),(-1.4,4.0),(-2.05,3.5),(-2.1,2.8),(-1.7,2.2)]
    for x,y,r in((-1.0,1.6,(-.22,0,.12)),(.6,.9,(-.25,.06,-.1))):
        with made() as g: shape([prof],.5,Cr,(0,0,0),1,.12,UP); shape([[(a*.88,b*.9+.18) for a,b in prof]],.08,In,(0,-.37,0),1,.02,UP)
        group(g.objs,(x,y,.6),r,1.1)
    cube((.7,.35,3.3),(.95,.35,.8),mat('#ffe27a',.25,0,Coat_Weight=.5,Subsurface_Weight=.3,Subsurface_Scale=.1),.12,(-.25,.1,-.1)); egg(-1.3,-1.7,.62,1.35,(.35,0,0)); T=mat('#e0382c',.15,0,Coat_Weight=1.); [ball((x,y,1.1),.55,T,seg=24) for x,y in((1.6,-2.3),(2.7,-1.7))]; [plate([star(5,.3,.1)],.05,mat('#4f8a3a',.5),x,1.62,y,1,.01).__setattr__('rotation_euler',(.3,0,0)) for x,y in((1.6,-2.4),(2.7,-1.8))]; [leaf((x,-1.4,.7),1.5,a,LEAF(),.45,-.5) for x,a in((1.4,.7),(2.4,1.0),(1.9,2.0))]
def cd_siang():
    dish(4.7); Y=noise_mat('#c8862c','#f0c060',4,.6,.4); ball((-.4,.5,.9),2.35,Y,(1,.9,.85)); grains(520,lambda R:(lambda p:(p[0]-.4,p[1]+.5,p[2]))(dome(2.42,2.08,.95,2.2)(R)),mat('#f2c068',.45,0,Subsurface_Weight=.3,Subsurface_Scale=.1)); egg(-.4,-.35,2.75,1.3,(.45,0,0))
    [cucumber(2.4+.45*i,-1.2-.32*i,.95+.05*i,.72,(.7,.15,0)) for i in range(4)]; T=mat('#e0382c',.2,0,Coat_Weight=1.); [ball((x,y,1.0),.6,T,(1,.6,1),seg=20) for x,y in((-3.3,-.9),(-2.7,-1.7))]; K=noise_mat('#e8c8a0','#fff0dc',5,.6,.4)
    for x,y,r in((2.5,1.1,(.1,.5,.2)),(3.2,.7,(.1,.8,-.2))): ball((x,y,2.5),1.35,K,(1,.16,1.25),r,seg=40)
    [chili((-1.9+.2*i,-2.55,.95),1.5,.12+.3*i,c,.5) for i,c in enumerate(('#d8202c','#4f9a3a'))]
def cd_malam():
    dish(4.7,'#3a2a6a'); M=noise_mat('#4a1c0c','#b0602c',2.6,.35,.5); S=mat('#e0c08a',.6)
    for i in range(4):
        y=1.5-.8*i; z=1.15+.42*(3-i); 
        with made() as g: tube([(-3.6,0,0),(3.9,0,0)],.09,S,smoothc=False); [ball((-2.6+1.18*j,0,.05*math.sin(j*2+i)),.72,M,(.92,.85,.8),(0,.3*math.sin(i+j),.2*j),seg=24) for j in range(5)]
        group(g.objs,(-.2,y,z),(0,-.42,.05),.95)
    lathe([(0,.6),(.8,.6),(1.15,.9),(1.3,1.5),(1.2,1.5),(1.05,1.1),(0,1.1)],(2.7,-2.1,0),cgl('#f4ecf8'),40); torus((2.7,-2.1,1.5),1.25,.05,metal('gold')); lathe([(0,1.36),(1.15,1.36)],(2.7,-2.1,0),mat('#8a4a1c',.2,0,Coat_Weight=1.),32,0); [cucumber(-3.0+.6*i,-2.0-.35*i,.95,.62,(.6,.1,0)) for i in range(3)]; [leaf((-3.2,-.3,.9),1.6,a,LEAF(),.4,.1) for a in(1.4,2.0,2.7)]
def cd_menu():
    C=noise_mat('#2c1a50','#4e3488',5,.5,.25); G=metal('gold'); Pg=mat('#f6ead0',.7); ink=mat('#6a4a7a',.6)
    for s in(-1,1):
        with made() as g:
            cube((s*2.15,0,3.6),(4.3,.24,7.0),C,.08); cube((s*2.1,-.17,3.6),(3.85,.1,6.5),Pg,.03); [tube([(s*2.1-1.65,-.24,z),(s*2.1+1.65,-.24,z)],.03,G,smoothc=False) for z in(.75,6.45)]; [tube([(s*2.1+x,-.24,.75),(s*2.1+x,-.24,6.45)],.03,G,smoothc=False) for x in(-1.65,1.65)]
            if s<0: emblem('moon',-2.1,4.4,1.0,G,-.26,.06); text('Menu',-2.1,2.55,1.0,ink,-.24,.03); [plate([star(4,r,r*.28)],.04,G,x,z,-.25,1,.01) for x,z,r in((-.95,5.4,.25),(-3.3,3.5,.2),(-1.05,3.6,.17))]
            else:
                for i in range(4): z=5.55-1.25*i; [ball((1.1,-.26,z),.33,mat(c,.4),(1,.3,1),seg=20) for c in(('#e8b07a','#d8202c','#8a5ad0','#7fb86a')[i],)]; tube([(1.7,-.24,z+.14),(3.3,-.24,z+.14)],.06,ink,smoothc=False); tube([(1.7,-.24,z-.2),(2.7,-.24,z-.2)],.035,ink,smoothc=False)
        group(g.objs,(0,0,.2),(0,0,-s*.38))
    tube([(0,-.1,7.1),(.1,-.7,5),(.05,-.9,1.2)],.05,mat('#c04a78',.6)); tassel(.05,-.95,1.2,1.1,mat('#d0588a',.6))
def cd_pedas():
    dish(3.9,'#3a2a6a'); chili((-2.9,-.6,1.5),4.6,.55,'#e0202c',1.35,.2); chili((3.0,-.9,1.35),4.4,2.55,'#c8141f',1.25,-.2); chili((-.9,-1.5,1.3),3.4,.1,'#f0502a',1.05,.18); chili((-2.0,.5,2.0),3.6,1.0,'#5a9a34',1.0,-.15)
    [flame(x,y,z,k,30) for x,y,z,k in((.3,.4,4.3,1.9),(-1.0,.5,4.5,1.2),(1.5,.5,4.2,1.25))]
def cd_asin():
    g=glassy('#e8f0ff',.24); M=metal('silver',.2); lathe([(0,.1),(1.75,.1),(1.9,.3),(1.75,2.5),(1.4,5.2),(1.35,5.3),(1.3,5.2),(1.6,2.5),(1.7,.4),(0,.35)],(-.9,.3,0),g,8,0); lathe([(0,.4),(1.66,.4),(1.52,3.3),(0,3.45)],(-.9,.3,0),noise_mat('#e8e6f4','#ffffff',14,.9,.8),40,0)
    lathe([(1.45,5.1),(1.55,5.15),(1.55,5.8),(1.4,6.4),(.9,6.95),(0,7.1)],(-.9,.3,0),M,48); torus((-.9,.3,5.2),1.53,.07,metal('gold')); [ball((-.9+.55*math.cos(a),.3+.55*math.sin(a),7.0),.1,mat('#1c1628',.8),(1,1,.5),seg=10) for a in[i*PI/3 for i in range(6)]]; emblem('S',-.9,2.7,.95,metal('gold'),-1.55,.08)
    W=mat('#ffffff',.25,0,Coat_Weight=.6,Subsurface_Weight=.3,Subsurface_Scale=.1); o=lathe([(1.9,.08),(1.3,.5),(.7,1.1),(.2,1.5),(0,1.55)],(2.5,.1,0),noise_mat('#e4e2f2','#ffffff',12,.9,.9),40); R=random.Random(3); c0=cube((0,0,-50),(.2,.2,.2),W,.02)
    for _ in range(170): t=R.random()**.6; a=R.uniform(0,2*PI); r=2.35*t; duplicate(c0,(2.5+r*math.cos(a),.1+r*math.sin(a),max(.12,1.6*(1-t/.82))),(R.uniform(0,3),R.uniform(0,3),R.uniform(0,3)),R.uniform(.7,1.4))
def cd_bungkus():
    L_=noise_mat('#1f5a34','#5fa85a',.9,.35,.25,(1,14,1)); L2=noise_mat('#2a6a3c','#7cc06a',.9,.35,.25,(14,1,1)); W=wood('#4a2a1c','#a06a42',.4); cube((0,0,.25),(9.0,5.4,.42),W,.2)
    n=24; vs=[]                                  # 葉で包んだ山
    pr=[(3.4,2.2,.45),(3.35,2.15,1.2),(2.7,1.7,2.6),(1.6,1.05,3.8),(.5,.45,4.4)]
    for a,b,z in pr: vs+=[(math.copysign(abs(math.cos(t))**.5,math.cos(t))*a,math.copysign(abs(math.sin(t))**.5,math.sin(t))*b,z) for t in[2*PI*i/n for i in range(n)]]
    o=mesh(vs,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(4) for j in range(n)]+[tuple(range(4*n,5*n))],L_,True); s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=2
    o=mesh([(-2.9,-2.3,1.1),(2.9,-2.3,1.1),(1.7,-1.75,2.7),(0,-1.1,4.1),(-1.7,-1.75,2.7)],[(0,1,2,3,4)],L2); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.06; bevel(o,.03)
    St=mat('#e8d4a0',.7); tube([(-3.5,-1.0,.6),(-2.6,-1.35,2.6),(-.9,-1.2,4.2),(0,-1.0,4.5),(.9,-1.2,4.2),(2.6,-1.35,2.6),(3.5,-1.0,.6)],.1,St); tube([(0,-2.4,.5),(0,-2.42,1.4),(0,-1.85,2.9),(0,-1.0,4.5)],.1,St); [tube([(0,-1.1,4.55),(s*.9,-1.3,5.4),(s*1.5,-1.3,4.9),(s*.7,-1.3,4.5),(0,-1.1,4.55)],.09,St) for s in(-1,1)]; [tube([(0,-1.2,4.5),(s*.4,-1.7,3.8),(s*.75,-1.9,3.3)],.08,St) for s in(-1,1)]
    [chili((-3.3+.3*i,-2.3,.7),1.4,.1+.3*i,c,.5) for i,c in enumerate(('#d8202c','#e8602a'))]; flower5((3.3,-2.2,.95),.55,mat('#f2b0d0',.5),tilt=(.9,0,0))
CARDS=[('cd-'+k,'shelf',f) for k,f in(('kopi',cd_kopi),('nasi',cd_nasi),('roti',cd_roti),('air',cd_air),('ayam',cd_ayam),('ikan',cd_ikan),('sarapan',cd_sarapan),('siang',cd_siang),('malam',cd_malam),('menu',cd_menu),('pedas',cd_pedas),('asin',cd_asin),('bungkus',cd_bungkus))]
