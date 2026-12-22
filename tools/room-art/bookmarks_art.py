# しおり1枚ごとの絵（bookmarks.py が読みこむ）。x は -2.3〜2.3、z は 1〜15
# ---------- ふつう ----------
@bm('crescent','#4a3a86','#1c1538',pat='m-stars',pk=5,patc='#8a74c4')
def _():
    G=metal('gold',.2); plate([crescent(2.05)],.6,G,-.05,9.4,-.4,1,.12); st(.75,9.75,.62); tube([(.75,-.35,11.6),(.75,-.35,10.3)],.02,G); [st(x,z,r,None,4) for x,z,r in((-1.5,13.2,.4),(1.5,5.6,.45),(-1.2,4.9,.28))]; cloud(-.75,2.4,.95,'#9a88d4'); cloud(.8,1.5,1.05,'#7565b4',y=-.55,seed=4)
@bm('key','#54467e','#1e1836',pat='m-rose',pk=6,patc='#7a68a8')
def _():
    G=metal('gold',.2); z=11.2; torus((0,-.55,z),1.45,.26,G,UP); emblem('moon',0,z,.85,G,.55,.2); [ball((1.45*math.cos(a),-.55,z+1.45*math.sin(a)),.36,G) for a in(PI/2,0,PI)]
    o=lathe([(0,-7.6),(.26,-7.5),(.26,-.3),(.5,0),(.5,.2),(.3,.35),(.3,.6),(.5,.75),(0,1.0)],(0,-.55,9.0),G); [cube((.75,-.55,q),(1.25,.3,.5),G,.06) for q in(2.2,3.3)]; cube((1.2,-.55,2.75),(.32,.3,.55),G,.05); ball((0,-1.0,9.0),.28,gem('#8a5fe0',.5)); [st(x,q,r,None,4) for x,q,r in((-1.4,6.4,.4),(1.5,7.4,.3),(-1.5,3.2,.26))]
@bm('candle','#6a4630','#24140c')
def _():
    G=metal('gold'); at(lambda:(lathe([(0,0),(2.6,0),(2.9,.35),(2.5,.45),(1.0,.6),(.6,1.2),(.9,1.6),(1.3,1.9),(1.25,2.2),(0,2.2)],(0,0,0),G,64),torus((2.9,0,1.1),.75,.16,G,UP)),-.25,2.0,.62,0,dep=.5)
    lathe([(0,3.2),(.62,3.2),(.62,8.6),(.52,8.9),(.36,8.75),(0,8.7)],(-.25,-.8,0),wax('#fff0dc'),48); [tube([(-.25+x,-1.38,8.7),(-.25+x*1.15,-1.42,8.7-l)],.11,wax('#fff0dc'),taper=(.8,1.2)) for x,l in((-.3,1.3),(.12,2.1),(.42,.8))]
    flame(-.25,-.8,8.75,2.6,60); [ring(-.25,10.1,r,.03,mat('#ffd890',.4,0,emit='#ffc060',es=e)) for r,e in((1.35,.7),(1.95,.35))]; dust(26,z0=9,z1=14.6,m=mat('#ffd890',.4,0,emit='#ffc870',es=.9))
@bm('cat','#8468ba','#33264e')
def _():
    moon(.2,9.9,2.05); K=noise_mat('#0c0912','#2a2236',5,.45,.12,sheen='#a890e0'); Y=mat('#ffd860',.1,0,Coat_Weight=1.,emit='#ffc830',es=.6); z=5.2
    ball((0,-1.0,z+1.3),1.35,K,(1,.5,1.15)); ball((0,-1.1,z+2.6),1.0,K,(.95,.5,1.0)); ball((0,-1.3,z+4.1),1.02,K,(1.08,.6,.92)); [plate([[(-.42,0),(.42,0),(s*.22,1.05)]],.2,K,s*.62,z+4.65,-1.25,1,.08) for s in(-1,1)]; [plate([[(-.2,0),(.2,0),(s*.1,.55)]],.1,mat('#8a5a7a',.7),s*.62,z+4.78,-1.42,1,.03) for s in(-1,1)]
    [ball((s*.42,-1.88,z+4.2),.25,Y,(1,.4,.9),seg=20) for s in(-1,1)]; [ball((s*.42,-1.99,z+4.2),.1,mat('#0a0810',.2),(.5,.3,1.7),seg=12) for s in(-1,1)]; ball((0,-1.96,z+3.86),.08,mat('#e0a0b4',.4),(1.2,.6,.8),seg=12)
    [tube([(s*.15,-1.95,z+3.8),(s*.75,-1.9,z+3.8+d),(s*1.25,-1.7,z+3.75+d*2)],.014,mat('#d8cce8',.5)) for s in(-1,1) for d in(-.08,.06)]; [ball((s*.4,-1.55,z+.25),.36,K,(.9,.8,.7)) for s in(-1,1)]; tube([(1.0,-1.0,z+.35),(1.9,-1.0,z+.5),(2.0,-1.0,z+1.7),(1.55,-1.0,z+2.3)],.2,K,taper=(1.2,1,.9,.6)); torus((0,-1.1,z+3.2),.72,.09,mat('#8a3f62',.5),(.12,0,0)); ball((0,-1.65,z+2.98),.16,metal('gold'))
    for i,c in enumerate(('#7a3450','#33508a','#5a3f94')): cube((.06*(-1)**i,-.8,z-.35-.72*i),(4.0-.25*(i%2),1.0,.66),noise_mat(mixhex(c,'#000000',.2),c,4,.5,.2),.08); [cube((x,-1.33,z-.35-.72*i),(.09,.05,.62),metal('gold'),.02) for x in(-1.4,-1.2,1.2,1.4)]
    dust(24,z0=11.5,z1=15); st(-1.55,13.3,.36,None,4)
@bm('full','#33467e','#121a3a')
def _():
    G=metal('gold'); moon(0,9.6,1.95); ring(0,9.6,2.2,.045); [st(2.2*math.cos(a),9.6+2.2*math.sin(a),.2,G,4,-.4) for a in(PI/2,PI/2+2.1,PI/2-2.1)]; cloud(-.8,7.2,.85,'#7f92d0',y=-.95); cloud(.95,3.0,.95,'#5a6cb0'); cloud(-.75,2.0,1.1,'#46568e',y=-.55,seed=5); dust(40,z0=5,z1=15)
@bm('newmoon','#3a2c56','#0d0916',edge='silver')
def _():
    V=mat('#b79be6',.3,0,emit='#a47cf0',es=1.3); ball((0,-.3,9.4),1.75,noise_mat('#0b0812','#2c2342',1.4,.5,.4,dist=.1),(1,.3,1),seg=64); ring(0,9.4,1.8,.06,V,-.35); ring(0,9.4,2.15,.02,metal('silver')); [ball((2.15*math.cos(a),-.3,9.4+2.15*math.sin(a)),.09,metal('silver'),seg=12) for a in[i*PI/6 for i in range(12)]]
    S=mat('#e0d4ff',.3,0,emit='#cbb4ff',es=.9); [st(x,z,r,S,4) for x,z,r in((-1.4,13.4,.32),(1.3,12.7,.42),(1.5,5.4,.36),(-1.3,4.3,.48),(.5,2.7,.3))]; dust(36,z0=1.5,z1=15,m=S)
@bm('stars','#34489a','#0f1640',edge='silver')
def _():
    G=metal('gold',.18); S=metal('silver',.18); st(0,9.2,1.95,G,y=-.45,rot=.12); st(-1.25,12.9,.75,S,rot=-.2); st(1.3,5.6,.95,S,rot=.3); st(-1.3,4.7,.6,G,rot=.1); st(1.35,12.6,.42,G); st(.1,2.9,.65,S,rot=-.25)
    P1=mat('#cfe0ff',.3,0,emit='#b8d0ff',es=.9); dust(75,m=P1); [st(x,z,.26,P1,4) for x,z in((.35,14.1),(-1.7,7.0),(1.8,7.7),(-.4,6.2))]
@bm('feather','#6c5690','#2a1e40')
def _(): at(quill,-.35,8.4,.68,5.2,-.24); dust(18,z0=10,z1=15); st(-1.4,12.6,.4,None,4); st(1.5,4.1,.3,None,4); tube([(-1.6,-.3,3.0),(-.6,-.3,3.5),(-.2,-.3,2.6),(.5,-.3,3.3),(1.5,-.3,2.6)],.05,metal('gold'),taper=(.3,1.3,.7,1.3,.2))
@bm('book','#7e5a3c','#2c1c10',edge='bronze')
def _():
    G=metal('gold',.3); L=noise_mat('#4a1e1a','#8e4430',3,.5,.7,detail=9,dist=.05); cube((.12,-.35,8.8),(4.0,.55,6.0),noise_mat('#c9a872','#f2e0b4',20,.9,.5,(.1,1,4)),.05); cube((0,-.75,8.9),(4.1,.35,6.2),L,.14); cube((-1.85,-.8,8.9),(.5,.45,6.25),noise_mat('#38140f','#6a2e20',3,.5,.7),.16)
    o=[(-1.4,-2.75),(1.75,-2.75),(1.75,2.75),(-1.4,2.75)]; q=[(-1.25,-2.6),(1.6,-2.6),(1.6,2.6),(-1.25,2.6)]; plate([o,q],.08,G,0,8.9,-.94,1,.02); ring(.18,8.9,1.15,.06,G,-.95); emblem('moon',.18,8.9,.78,G,-.96,.14); [st(.18,8.9+s*1.85,.34,G,4,-.95) for s in(-1,1)]
    [plate([[(0,0),(-.85*sx,0),(0,-.85*sz)]],.14,G,.0+sx*2.0+(0 if sx>0 else .72),8.9+sz*3.05,-.96,1,.04) for sx in(1,) for sz in(-1,1)]; [cube((-1.85,-1.02,z),(.54,.08,.12),G,.03) for z in(6.7,7.9,9.9,11.1)]; cube((1.95,-.8,8.9),(.4,.6,.9),G,.08); R=mat('#a03048',.5); tube([(.6,-.4,5.9),(.62,-.5,4.6),(.75,-.4,3.2)],.13,R); dust(16,z0=12.6,z1=15); st(-1.2,13.3,.36,None,4); st(1.2,3.6,.3,None,4)
@bm('rain','#46697e','#14242f',edge='silver')
def _():
    W=mat('#bfe4ff',.03,.15,Coat_Weight=1.,emit='#6fb4e0',es=.12); S=metal('silver')
    for x,z,k in((0,9.6,1.9),(-1.35,12.6,.9),(1.4,13.0,.65),(1.45,6.9,1.0),(-1.5,6.6,.75),(-.35,5.2,.55),(.55,14.2,.45)): o=lathe([(0,1.3),(.1,1.0),(.3,.5),(.52,.02),(.58,-.3),(.42,-.66),(0,-.82)],(x,-.4,z),W,40,1); o.scale=(k,k*.45,k); ball((x-.2*k,-.4-.24*k,z-.12*k),.08*k,mat('#ffffff',.2,0,emit='#ffffff',es=.7),(.7,.4,1.9),seg=12); tube([(x,-.25,z+1.5*k),(x,-.25,z+2.3*k)],.018,S)
    for r in(.6,1.2,1.85): o=torus((0,-.35,2.7),r,.055,S); o.rotation_euler=(1.22,0,0)
    o=lathe([(0,.55),(.12,.2),(.35,0),(0,0)],(0,-.5,2.75),W,24)
@bm('wave','#3f6098','#101c36',edge='silver')
def _():
    moon(.8,12.3,1.15); S=metal('silver',.25); C=['#7ab0ea','#4c82cc','#315ea8','#1f4282','#122a5a']
    hills([((lambda x,i=i:8.9-1.55*i+(.45 if i==0 else .3)*math.sin(x*(1.9+.12*i)+i*1.9)+.16*math.sin(x*4.3+i)),noise_mat(mixhex(c,'#000000',.15),mixhex(c,'#9cd0ff',.22),1.5,.25,.15),S) for i,c in enumerate(C)]); F=mat('#eaf6ff',.6); R=random.Random(2)
    for i in range(34): x=R.uniform(-2.2,2.2); ball((x,-.5,8.9+.45*math.sin(x*1.9)+.16*math.sin(x*4.3)+R.uniform(0,.35)),R.uniform(.04,.12),F,seg=10)
    dust(26,z0=10.5,z1=15)
def violet(x,z,r,m,y=-.6):
    D=mat('#3a1e60',.6)
    with made() as g:
        for a,L,W in((.38,1.0,.42),(-.38,1.0,.42),(1.75,.85,.36),(-1.75,.85,.36),(PI,.95,.5)): o=petal(r*L,r*W,m,.12 if a==PI else 0,.2); o.rotation_euler=(0,0,a); o.location=(0,0,.04*(abs(a)>1))
        ball((0,-.02,.1),r*.13,mat('#ffd24a',.4,emit='#ffc83a',es=.3),seg=12); [tube([(0,-.1*r,.13),(.12*k*r,-.5*r,.2)],.018*r,D) for k in(-1,0,1)]; [tube([(s*.1*r,0,.12),(s*.45*r,-.06*r,.16)],.018*r,D) for s in(-1,1)]
    return group(g.objs,(x,y,z),UP)
def heartleaf(x,z,s,rot,m,y=-.4): o=plate([heart(s)],.1,m,x,z,y,1,.05); o.rotation_euler=(PI/2+.1,rot,0); tube([(x-.7*s*math.sin(rot),y-.1,z-.8*s*math.cos(rot)),(x+.5*s*math.sin(rot),y-.1,z+.4*s*math.cos(rot))],.025*s+.01,mat('#a8d8a8',.6)); return o
@bm('violet','#63488a','#281a3c')
def _():
    P1=pm('#7a50c0','#c8a8f4'); S=mat('#5a9a62',.6); L=noise_mat('#2c6444','#6cb47c',2,.4,.15)
    for x,z,x0,r in((0,10.9,0,1.5),(-1.25,8.1,-.2,1.1),(1.3,7.9,.25,1.15),(.9,13.4,.1,.7)): tube([(x0,-.35,2.8),((x+x0)*.55,-.35,(z+2.8)/2),(x,-.4,z)],.075,S); violet(x,z,r,P1)
    for x,z,s,a in((-1.25,4.4,.95,.7),(1.25,4.3,.95,-.7),(0,3.3,1.15,0)): heartleaf(x,z,s,a,L)
    dust(14,z0=9,z1=15)
@bm('clover','#44785a','#16301f')
def _():
    L=noise_mat('#3f9a5c','#a4e8b0',1.6,.4,.1); L2=noise_mat('#2a6a42','#62a874',1.6,.5,.1); S=mat('#7cc88c',.5); W=mat('#d8f8dc',.6)
    def cl(x,z,r,m,n=4,rot=0,y=-.4):
        for i in range(n):
            a=2*PI*i/n+rot; o=plate([[(p*r*.62,q*r*.62+r*.56) for p,q in heart(1)]],.16,m,x,z,y-.02*i,1,.07); o.rotation_euler=(PI/2,a,0); tube([(x+.12*r*math.sin(a),y-.12,z+.12*r*math.cos(a)),(x+.85*r*math.sin(a),y-.12,z+.85*r*math.cos(a))],.022*r+.008,W)
    tube([(0,-.35,9.8),(.25,-.35,6.5),(-.2,-.35,2.2)],.1,S); cl(0,10.0,1.75,L,4,PI/4,-.6); 
    for x,z,r in((-1.4,4.7,.85),(1.4,5.6,.8),(1.2,2.7,.7),(-1.2,2.3,.65)): cl(x,z,r,L2,3,.3*x)
    [ball((x,-1.0,z),.14,mat('#f0fff8',.03,0,Coat_Weight=1.,Alpha=.75),(1,.6,1),seg=16) for x,z in((-.8,10.9),(.9,9.4),(.55,11.2))]; dust(16,z0=12,z1=15); st(-1.4,13.6,.34,None,4)
@bm('ribbon','#efe6fa','#b8a6d2')
def _(): at(lambda:ribbon('plum',0,5.4,1),0,9.0,.5,4.6,dep=.75,y=-.8); P1=mat('#ffffff',.12,0,Coat_Weight=1.); [ball((x,-.3,z),.15,P1,seg=16) for x,z in[(-2.0+.4*i,13.2-.22*math.sin(PI*i/10)*3) for i in range(11)]]; [ball((x,-.3,z),.15,P1,seg=16) for x,z in[(-2.0+.4*i,3.4-.66*math.sin(PI*i/10)) for i in range(11)]]; [st(x,z,r,metal('gold'),4) for x,z,r in((-1.5,5.2,.34),(1.5,5.0,.28),(1.4,11.9,.3))]
@bm('lamp','#54427a','#1c142c')
def _(): tube([(0,-.4,14.9),(0,-.4,12.4)],.045,metal('gold')); at(lantern,0,8.8,.72,5,dep=.5); plate([crescent(.7)],.14,STAR(.4),-1.45,14.0,-.3,1,.05); [st(x,z,r,None,4) for x,z,r in((1.5,13.6,.32),(-1.5,4.2,.25),(1.5,3.3,.34))]; dust(22,z0=1.4,z1=15); cloud(0,1.5,1.2,'#6a589a')
@bm('owl','#80542a','#2a180a',edge='bronze')
def _():
    moon(.3,11.9,1.75); F=noise_mat('#7a5630','#c89e64',3,.8,.3); Fl=noise_mat('#d8b880','#fbe8c0',4,.8,.3); Y=mat('#ffb830',.1,0,Coat_Weight=1.,emit='#ffa820',es=.35); K=mat('#140e0c',.1,0,Coat_Weight=1.); ball((0,-.7,7.6),1.6,F,(1.02,.55,1.45)); ball((0,-1.1,7.0),1.2,Fl,(.95,.5,1.35)); ball((0,-.9,10.1),1.5,F,(1.1,.6,.88))
    for s in(-1,1): ball((s*.66,-1.5,10.1),.78,Fl,(1,.35,1)); ball((s*.62,-1.78,10.1),.5,Y,(1,.3,1)); ball((s*.62,-1.92,10.1),.27,K,(1,.3,1)); ball((s*.62-.1,-2.02,10.22),.07,mat('#ffffff',.2,emit='#ffffff',es=.6),seg=10); plate([[(-.35,0),(.4,0),(s*.45,1.0)]],.2,F,s*1.1,10.95,-.9,1,.08); ball((s*1.5,-.9,7.4),.62,noise_mat('#5a3c20','#94683a',3,.8,.4),(.6,.6,2.4),(0,s*.12,0)); [tube([(s*(.3+d),-1.4,5.4),(s*(.3+d),-1.6,5.0),(s*(.3+d),-1.4,4.7)],.09,mat('#e0a040',.4)) for d in(-.18,0.02,.22)]
    lathe([(0,-.45),(.16,-.1),(.2,.12),(0,.25)],(0,-1.95,9.7),mat('#e09a30',.3),16); [[tube([(x-.16,-1.68+.12*abs(x)+.05*r,8.3-.55*r),(x,-1.74+.12*abs(x)+.05*r,8.12-.55*r),(x+.16,-1.68+.12*abs(x)+.05*r,8.3-.55*r)],.03,mat('#9a6e3c',.7)) for x in([-.6,-.2,.2,.6] if r%2 else [-.4,0,.4])] for r in range(5)]
    bark([(-2.3,4.4),(-.8,4.95),(.8,4.8),(2.3,5.3)],.3); [lf(x,z,1.1,a) for x,z,a in((-1.7,4.5,-1.2),(1.7,5.0,-1.0),(1.4,5.1,-2.0),(-1.3,4.7,-2.2))]; dust(16,z0=1.5,z1=4); dust(14,z0=13.4,z1=15,seed=8)
# ---------- 章（月の満ち欠け） ----------
def chapter(i):
    fr=[0,.25,.5,.75,1,.75][i]; G=metal('gold',.2); z=10.2; R=1.75; ball((0,-.3,z),R,noise_mat('#171226','#352a52',1.4,.6,.4,dist=.1),(1,.28,1),seg=64); M=noise_mat('#d8bf84','#fff2cc',1.2,.5,.3,dist=.08).copy(); b=bsdf(M); b.inputs['Emission Color'].default_value=lin('#ffe6a8'); b.inputs['Emission Strength'].default_value=.3
    if fr==1: moon(0,z,R+.02,y=-.32)
    elif fr>0:
        s=1 if i<5 else -1; vs=[]; n,k=48,16
        for a in range(n+1):
            t=PI/2-PI*a/n
            for c in range(k+1): u=(1-2*fr)+(2*fr)*c/k; x=u*math.cos(t); zz=math.sin(t); vs.append((s*x*R*1.01,-.3-.285*R*math.sqrt(max(0,1-x*x-zz*zz))-.015,z+zz*R*1.01))
        mesh(vs,[(a*(k+1)+c,a*(k+1)+c+1,(a+1)*(k+1)+c+1,(a+1)*(k+1)+c) for a in range(n) for c in range(k)],M,True)
    ring(0,z,2.1,.05,G)
    for j in range(6): a=PI/2+(j-2.5)*-.5; on=j<=i; (st(2.1*math.cos(a),z+2.1*math.sin(a),.23,G,5,-.35) if on else ball((2.1*math.cos(a),-.3,z+2.1*math.sin(a)),.08,G,seg=12))
    words(f'第{i+1}章',0,4.9,1.45,G); [tube([(-1.7,-.28,q),(1.7,-.28,q)],.03,G) for q in(6.2,3.6)]; [st(0,q,.3,G,4) for q in(6.2,3.6)]; dust(22,z0=1.3,z1=3.2); dust(14,z0=12.6,z1=14.8,seed=9)
for _i,_c in enumerate(('#473a7c','#643f86','#48609a','#7a4c80','#3a5a80','#584878')): bm(f'ch{_i+1}',_c,'#171226',form='arch')(lambda i=_i:chapter(i))
# ---------- 月（季節の花など） ----------
YL='#f6c83e'
def sprig(Q,n,r,m,nn=5,W=.5,notch=0,point=0,c=YL,seed=1,t0=.15,sp=.3,bud=None,stamen=7,hc=None):
    """枝にそって花をちらす"""
    R=random.Random(seed); used=[]
    for i in range(n):
        t=t0+(1-t0)*(i+.5)/n; x,z=along(Q,t); x+=R.uniform(-sp,sp); z+=R.uniform(-sp,sp); x=max(-1.95,min(1.95,x))
        if any((x-a)**2+(z-b)**2<(1.15*r)**2 for a,b in used): x=max(-1.95,min(1.95,x+(.9*r if i%2 else -.9*r)))
        used.append((x,z))
        if bud and i%4==3: ball((x,-.75,z),r*.38,bud,(1,.8,1.1),seg=16)
        else: bloom(x,z,r*R.uniform(.82,1.1),m,nn,W,notch,.2,point,c,-.78-.14*(i%5),(R.uniform(-.25,.25),0,R.uniform(-.25,.25)),stamen,1,R.uniform(0,6),hc)
def camellia(x,z,r,m,y=-.6):
    bloom(x,z,r,m,6,.62,.1,.22,0,YL,y,(0,0,0),0,1); bloom(x,z,r*.74,m,5,.62,.1,.42,0,YL,y-.12*r,(0,0,.3),0,1)
    with made() as g:
        for i in range(30): a=i*2.4; q=.05+.17*math.sqrt(i/30); tube([(q*.6*math.cos(a),q*.6*math.sin(a),0),(q*math.cos(a),q*math.sin(a),.4)],.02,mat('#ffeec0',.5)); ball((q*1.08*math.cos(a),q*1.08*math.sin(a),.42),.04,mat('#f6b820',.4,emit='#f6b820',es=.2),seg=8)
    group(g.objs,(x,y-.2*r,z),UP,r*1.05)
@bm('m1','#7e2c42','#2a0c16',form='round')
def _():
    G=noise_mat('#1f5038','#58a070',1.5,.18,.1); P1=pm('#c01c38','#f0566a',1.4); bark([(-1.9,2.0),(-.6,4.8),(.2,8.0),(-.4,13.8)],.16); bark([(-.6,4.8),(1.0,6.0),(1.8,6.3)],.1)
    [lf(x,z,l,a,G,.34) for x,z,l,a in((-.3,9.2,2.3,2.6),(.4,9.0,2.3,.4),(-.2,7.6,2.3,-2.5),(.6,7.6,2.1,-.6),(-.4,13.0,1.6,.9),(-.4,12.6,1.6,2.4),(1.0,5.9,1.6,.9),(-.9,4.4,1.8,2.7),(-.9,3.9,1.7,-.4),(1.5,4.0,1.2,-1.6))]
    camellia(0,8.6,1.85,P1); camellia(1.05,4.9,1.15,P1); ball((-.45,-.6,13.2),.5,P1,(.9,.7,1.15)); [st(x,z,.26,None,4) for x,z in((1.5,12.6),(-1.6,6.0))]
@bm('m2','#80466e','#2c1428')
def _():
    P1=pm('#ee86ae','#ffd6e6'); Q=[(-1.9,1.8),(-.7,5.0),(-.9,8.4),(.5,11.4),(.7,14.4)]; bark(Q,.2); Q2=[(-.75,5.2),(.8,6.4),(1.8,8.6)]; bark(Q2,.12); Q3=[(-.7,8.9),(-1.6,11.0),(-1.7,13.0)]; bark(Q3,.1)
    [sprig(q,n,r,P1,5,.62,0,-.6,seed=s,bud=pm('#d8507e'),sp=.32,stamen=10) for q,n,r,s in((Q,7,.78,3),(Q2,4,.7,5),(Q3,3,.55,2))]; dust(14,z0=1.5,z1=5)
@bm('m3','#66783a','#222c10')
def _():
    Y=pm('#f2c21c','#fff27a'); S=mat('#8cc060',.6); L=noise_mat('#4a8a3a','#a8d878',2,.5,.1); R=random.Random(4)
    for x,z,k in((0,12.4,1.15),(-1.3,9.3,.95),(1.3,9.8,1.0),(-.1,7.0,.8)):
        tube([(x*.15,-.35,1.8),(x*.5,-.35,z*.5+.6),(x,-.35,z)],.075,S)
        for i in range(17): a=i*2.4; q=k*.95*math.sqrt(i/17); bloom(x+q*math.cos(a),z+q*math.sin(a)*.85,.37*k,Y,4,.72,0,.2,-.4,'#d8a010',-.6-.25*(1-q/k),(R.uniform(-.3,.3),0,R.uniform(-.3,.3)),0,1,R.uniform(0,2))
        [ball((x+R.uniform(-.25,.25)*k,-.7,z+k*(.95+.13*j)),.11,L,seg=10) for j in range(3)]
    [lf(x,z,l,a,L,.24) for x,z,l,a in((0,3.0,2.2,.7),(0,2.6,2.2,2.5),(0,5.0,1.7,2.3),(.1,4.6,1.8,.9),(0,1.9,1.8,.2),(0,1.9,1.8,2.95))]
    for x,z,a in((1.5,13.7,.3),(-1.5,12.9,-.4)):
        with made() as g: [plate([el(s*.26,.16,.24,.36,-s*.7)],.04,mat('#fffbe0',.6),0,0,0,1,.02) for s in(-1,1)]; [plate([el(s*.17,-.2,.16,.22,s*.6)],.04,mat('#fff0a8',.6),0,0,0,1,.02) for s in(-1,1)]; tube([(0,-.05,-.3),(0,-.05,.28)],.035,mat('#5a4020',.6)); [tube([(0,-.05,.28),(s*.12,-.05,.5)],.012,mat('#5a4020',.6)) for s in(-1,1)]
        group(g.objs,(x,-.6,z),(0,a,0),1.25)
@bm('m4','#7e5490','#281a34')
def _():
    P1=pm('#f6a8c8','#fff0f6'); P2=pm('#fbd0e0','#ffffff'); Q=[(2.1,14.0),(.6,12.2),(-.4,9.6),(-1.4,7.6),(-1.6,5.6)]; bark(Q,.2); Q2=[(.4,11.9),(1.1,9.4),(1.4,7.2)]; bark(Q2,.11); Q3=[(.6,12.2),(-1.0,13.0),(-1.8,13.1)]; bark(Q3,.1); B_=pm('#e06a98')
    [sprig(q,n,r,m,5,.5,.2,0,'#f08ab0',seed=s,sp=.38,stamen=8,bud=B_,hc='#d85a88') for q,n,r,s,m in((Q,9,.8,1,P1),(Q2,5,.72,6,P2),(Q3,4,.66,8,P2))]
    R=random.Random(9)
    for i in range(13): x,z=R.uniform(-1.9,1.9),R.uniform(1.6,6.2); o=petal(.42,.2,P1,.22,.3); o.location=(x,-.4,z); o.rotation_euler=(PI/2,R.uniform(0,6),0)
@bm('m5','#4a8a5e','#17321f')
def _():
    L=noise_mat('#4aa04e','#c4f08e',1.2,.35,.1); V=mat('#e4ffc0',.6); Q=[(-.5,1.6),(.1,5.4),(-.1,9.6),(.2,13.0)]; bark(Q,.12,mat('#8a7a4a',.6))
    def l(x,z,n,a):
        o=plate([[(n*.34*math.sin(PI*(i/24))**.8*(1-.35*i/24)*s,n*i/24) for s,rr in((1,range(25)),(-1,range(24,-1,-1))) for i in rr]],.1,L,x,z,-.45,1,.05); o.rotation_euler=(PI/2,PI/2-a,0); d=(math.cos(a),math.sin(a)); w=(-d[1],d[0]); p=lambda u,v=0:(x+d[0]*u*n+w[0]*v*n,-.55,z+d[1]*u*n+w[1]*v*n)
        tube([p(.0),p(.92)],.03,V,smoothc=False,taper=(1.4,.3)); [tube([p(u),p(u+.13,s*(.21-.12*u))],.017,V,smoothc=False) for u in(.2,.35,.5,.65) for s in(-1,1)]
    for t,n in((.14,1.9),(.36,2.3),(.6,2.2),(.82,1.7)): x,z=along(Q,t); l(x,z,n,.55); l(x,z+.5,n,PI-.55)
    l(.2,12.9,1.6,PI/2); [ball((x,-.78,z),.13,mat('#f4fff4',.03,0,Coat_Weight=1.,Alpha=.8),(1,.6,1),seg=14) for x,z in((1.2,7.6),(-1.0,10.9),(.9,4.4))]; dust(14,z0=1.4,z1=15)
def hydra(x,z,R0,cs,seed=1,k=.52,n=34):
    R=random.Random(seed); ms=[pm(c,mixhex(c,'#ffffff',.55)) for c in cs]
    for i in range(n): a=i*2.4; q=R0*math.sqrt((i+.5)/n); d=math.sqrt(max(0,1-(q/R0)**2*.9)); bloom(x+q*math.cos(a),z+q*math.sin(a)*.92,k*R.uniform(.9,1.1),ms[(i+int(a))%len(ms)],4,.74,0,.12,-.5,'#fff2c0',-.45-.9*d*.8,(-.5*math.sin(a)*q/R0,0,.5*math.cos(a)*q/R0),0,1,R.uniform(0,2))
@bm('m6','#46529a','#161b3c',edge='silver')
def _():
    L=noise_mat('#2c6a4c','#7cc490',1.6,.35,.2); tube([(0,-.3,9),(.1,-.3,5),(-.2,-.3,1.8)],.12,mat('#6aa870',.6)); [lf(x,z,l,a,L,.38) for x,z,l,a in((0,7.6,2.3,-.5),(0,7.6,2.3,PI+.5),(0,4.4,2.2,.35),(0,4.0,2.2,PI-.35))]; hydra(0,10.0,1.75,('#6f8cf0','#8f7ce8','#a8b8ff')); W=mat('#d8f0ff',.03,0,Coat_Weight=1.,Alpha=.85)
    [ball((x,-.6,z),.15,W,(1,.6,1.1),seg=14) for x,z in((-1.2,7.0),(1.4,7.2),(1.0,5.0),(-.9,5.0))]; [tube([(x,-.24,z),(x,-.24,z-.7)],.018,W) for x,z in((-1.7,14.2),(-.6,13.4),(.9,14.0),(1.8,13.0),(-1.9,3.4),(1.5,2.9),(.6,2.2))]
def milky(cs=('#a48cf0','#7fa8f8','#f0b8e0'),seed=2,n=190,x0=1.9,x1=-1.9):
    R=random.Random(seed); ms=[mat(c,.3,0,emit=c,es=e) for c,e in((cs[0],.7),(cs[1],.7),(cs[2],.6),('#ffffff',1.2),('#fff0c0',1.1))]
    for i in range(n): z=R.uniform(1.2,15); c=x1+(x0-x1)*((z-1)/14)+.35*math.sin(z*.8); x=c+R.gauss(0,.55); abs(x)<2.15 and ball((x,-.25,z),R.choice((.03,.04,.05,.06,.09)),ms[R.randrange(5)],seg=8)
    for q in range(10):
        w=1.3-.125*q; vs=[]; n_=40
        for i in range(n_+1): z=1.0+14*i/n_; c=x1+(x0-x1)*((z-1)/14)+.35*math.sin(z*.8); w_=w*min(1,i/9,(n_-i)/9)**.6; vs+=[(max(-2.25,c-w_),-.215-.004*q,z),(min(2.25,c+w_),-.215-.004*q,z)]
        mesh(vs,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(n_)],mat(cs[q%2],.9,0,emit=cs[q%2],es=.4,Alpha=.055))
@bm('m7','#2c3a86','#0a0e30',edge='silver')
def _(): milky(); st(-1.2,12.2,.85,metal('silver',.18),4,-.5); st(-1.2,12.2,.5,None,4,-.6,.78); st(1.2,4.6,.95,metal('gold',.18),4,-.5); st(1.2,4.6,.55,None,4,-.6,.78); dust(40,m=mat('#ffffff',.3,0,emit='#dfe6ff',es=1.)); [st(x,z,.24,None,4) for x,z in((-1.6,8.2),(1.6,8.8),(-1.5,2.6))]
@bm('m8','#5a86c0','#1c3258')
def _():
    Y=pm('#f0a010','#ffe050',1.6); L=noise_mat('#3a7a3a','#8cc868',1.6,.5,.2); tube([(0,-.35,9),(.15,-.35,5),(-.1,-.35,1.2)],.17,L); [lf(x,z,l,a,L,.42) for x,z,l,a in((.1,5.4,2.0,.45),(.1,4.4,2.0,PI-.45),(0,2.4,1.7,.3),(0,2.0,1.7,PI-.3))]
    bloom(0,10.0,2.15,Y,15,.21,0,.1,.6,'#6a3a18',-.5,stamen=0); bloom(0,10.0,1.85,Y,15,.21,0,.2,.6,'#6a3a18',-.58,stamen=0,rot=.2); ball((0,-.75,10.0),1.0,noise_mat('#2a160a','#5a3416',3,.8,.4),(1,.3,1)); D=(mat('#8a5424',.5),mat('#d8942c',.5),mat('#3a2010',.6))
    for i in range(120): a=i*2.39996; q=.96*math.sqrt(i/120); ball((q*math.cos(a),-.75-.3*math.sqrt(1-q*q*.95),10+q*math.sin(a)),.055,D[0 if i<50 else 1 if i>88 else 2],seg=8)
    cloud(-1.1,13.4,.62,'#e4ecff',y=-.25); cloud(1.35,13.0,.45,'#d4e0fa',y=-.25,seed=2)
def susuki(x,z0,h,b,m=None,s=1,y=-.5,seed=1):
    R=random.Random(seed); S=mat('#cfae6a',.7); F=m or noise_mat('#cfb47a','#fff2cc',4,.9,.2); tube([(x,y,z0),(x+b*.15,y,z0+h*.5),(x+b*.45,y,z0+h*.8)],.045,S); a0=(x+b*.45,z0+h*.8)
    for i in range(34): t=i/33; a=(a0[0]+b*.25*t,a0[1]+h*.2*t); l=s*R.uniform(.9,1.4)*(1-.35*t); d=R.choice((-.35,.2,.6)); g=1 if b>0 else -1; tube([(a[0],y,a[1]),(a[0]+g*l*(.25+d*.3),y-R.uniform(0,.2),a[1]+l*.5),(a[0]+g*l*(.6+d*.45),y-R.uniform(0,.2),a[1]+l*.38)],.035,F,taper=(1,1.3,.4),res=3)
def dango(x,z,r,y=-1.0): D=mat('#fff8ec',.42,0,Subsurface_Weight=.5,Subsurface_Scale=.3); [ball((x+(i-(n-1)/2)*r*1.95,y,z+j*r*1.66),r,D,(1,.8,1)) for j,n in enumerate((4,3,2,1)) for i in range(n)]
def sanbo(x,z,w,y=-.9): W=wood('#8a5a34','#dcae7c',.5); G=metal('gold'); cube((x,y,z-.75),(w*.62,.9,1.3),W,.05); cube((x,y,z-.05),(w,1.2,.26),W,.05); plate([crescent(.32)],.06,G,x,z-.75,y-.5,1,.02)
@bm('m9','#3f4a88','#12153a')
def _(): moon(.35,11.9,1.75); sanbo(-.1,3.0,3.7); dango(-.1,3.55,.46); [susuki(x,1.4,h,b,None,1,-.35,s) for x,h,b,s in((1.6,8.3,-1.3,1),(1.9,6.6,-.8,2),(-1.95,7.0,.9,3))]; cloud(-1.0,9.3,.62,'#7f88c8',y=-.8); dust(18,z0=9.5,z1=15)
MAPLE=[(0,1.0),(.1,.62),(.2,.66),(.22,.42),(.36,.62),(.42,.5),(.78,.72),(.62,.4),(.72,.34),(.5,.2),(1.0,.1),(.66,-.06),(.7,-.16),(.42,-.16),(.58,-.5),(.3,-.36),(.06,-.32)]
def maple(x,z,r,rot,c,y=-.45):
    p=MAPLE+[(-a,b) for a,b in MAPLE[:0:-1]]; o=plate([p],.05,noise_mat(mixhex(c,'#400808',.25),mixhex(c,'#ffd860',.35),1.6/max(r,.5),.45,.1),x,z,y,r,.025); o.rotation_euler=(PI/2,rot,0); f=lambda a,b:(x+r*(a*math.cos(rot)+b*math.sin(rot)),y-.07,z+r*(-a*math.sin(rot)+b*math.cos(rot))); V=mat('#ffe0a0',.5); [tube([f(0,-.3),f(a,b)],.014*r+.006,V,smoothc=False,taper=(1.4,.3)) for a,b in((0,.85),(.62,.58),(-.62,.58),(.8,.08),(-.8,.08),(.44,-.4),(-.44,-.4))]; tube([f(0,-.3),f(.05,-.65),f(.2,-.95)],.03*r+.01,mat('#a04020',.6))
@bm('m10','#8c3a28','#2c0f08',edge='bronze')
def _(): [maple(*a) for a in((0,9.2,2.0,.15,'#e2401c'),(-1.1,12.9,1.0,-.5,'#f08028'),(1.25,12.4,.85,.7,'#c8202a'),(1.2,5.4,1.1,-.6,'#f2a02c'),(-1.15,4.6,1.05,.6,'#d83020'),(.3,2.6,.85,.1,'#f07824'),(-1.6,2.2,.5,1.3,'#f2b03c'))]; dust(16,z0=1.4,z1=15)
def ginkgo(x,z,r,rot,c='#f2b81c',y=-.45):
    p=[(.05,0)]+[(math.sin(t)*(1+.03*math.sin(t*22)),math.cos(t)*(1+.03*math.sin(t*22))*.98) for t in[1.25-(1.17)*i/18 for i in range(19)]]+[(0,.66)]; p=p+[(-a,b) for a,b in p[-2::-1]]; o=plate([p],.05,noise_mat(mixhex(c,'#a06a08',.2),mixhex(c,'#fff490',.5),1.4/max(r,.6),.45,.1),x,z,y,r,.025); o.rotation_euler=(PI/2,rot,0); f=lambda a,b:(x+r*(a*math.cos(rot)+b*math.sin(rot)),y-.07,z+r*(-a*math.sin(rot)+b*math.cos(rot))); V=mat('#c08a18',.6); [tube([f(.03*math.sin(t),.1),f(.93*math.sin(t),.9*math.cos(t))],.008*r+.004,V,smoothc=False) for s in(-1,1) for t in[s*(.2+.16*i) for i in range(7)]]; tube([f(0,.08),f(-.06,-.45),f(-.2,-.85)],.04*r,mat('#d8a828',.5),taper=(1.4,1,.8))
@bm('m11','#76682e','#28220c')
def _(): [ginkgo(*a) for a in((0,8.6,2.0,.12),(-1.1,12.6,1.05,-.5),(1.2,12.2,.85,.6),(1.2,5.2,1.0,-.7),(-1.1,3.9,1.15,.55),(.75,2.4,.8,.1),(-1.7,7.0,.5,-1.2))]; dust(16,z0=1.4,z1=15)
def crystal(x,z,r,m,y=-.45,rot=0,w=.055):
    for i in range(6):
        a=i*PI/3+PI/6+rot; d=(math.cos(a),math.sin(a)); f=lambda u,v=0:(x+r*(d[0]*u-d[1]*v),y,z+r*(d[1]*u+d[0]*v)); tube([f(.0),f(1)],w*r,m,smoothc=False,taper=(1.2,.7)); ball(f(1.02),.075*r,m,seg=12)
        for u,l in((.36,.18),(.58,.27),(.78,.17)): [tube([f(u),f(u+l*.72,s*l)],w*r*.75,m,smoothc=False,taper=(1,.5)) for s in(-1,1)]
    plate([[(r*.25*math.cos(i*PI/3+rot),r*.25*math.sin(i*PI/3+rot)) for i in range(6)]],.14,m,x,z,y,1,.04); ball((x,y-.12,z),.1*r,mat('#ffffff',.1,0,Coat_Weight=1.,emit='#d8ecff',es=.5),seg=16)
ICE=lambda: mat('#d4e8ff',.12,.55,Coat_Weight=1.,emit='#9cc8f8',es=.18)
@bm('m12','#46659c','#14213f',edge='silver')
def _(): I=ICE(); [crystal(x,z,r,I,-.45,t) for x,z,r,t in((0,9.3,2.05,0),(-1.2,13.2,.8,.2),(1.3,12.8,.6,.4),(1.2,5.3,1.0,.1),(-1.2,4.3,.85,.3),(.6,2.5,.65,0))]; dust(60,m=mat('#ffffff',.4,0,emit='#ffffff',es=.6))
# ---------- 行事 ----------
def rays(x,z,r0,r1,n,m,y=-.23,a0=0,a1=2*PI):
    for i in range(n): a=a0+(a1-a0)*i/n; w=.05 if i%2 else .09; R1=r1 if i%2==0 else (r0+r1)/2; q=[(x+R*math.cos(a+d),z+R*math.sin(a+d)) for R,d in((r0,-w),(R1,-w*.35),(R1,w*.35),(r0,w))]; plate([[(max(-2.2,min(2.2,p)),h) for p,h in q]],.05,m,0,0,y,1,.01)
@bm('e0101','#f2a884','#5a3462',form='cut')
def _():
    G=metal('gold',.2); rays(0,8.6,2.0,5.6,22,mat('#ffd98a',.35,.5,emit='#ffc870',es=.25)); ball((0,-.25,8.6),1.75,mat('#ff7a4a',.45,0,emit='#ff6a3a',es=.45),(1,.2,1),seg=64); ring(0,8.6,1.8,.05,G); W=noise_mat('#d8e0f8','#ffffff',2,.7,.2)
    f=lambda x:7.6-1.25*abs(x)**1.12 if abs(x)>.42 else 7.12; F=noise_mat('#3a3a7c','#5e62ac',1.5,.6,.3); hills([(f,F,None),(lambda x:3.9+.25*math.sin(x*2+1),noise_mat('#4a3a86','#7a62b8',1.5,.5,.2),G),(lambda x:2.7+.25*math.sin(x*2.2+3),noise_mat('#33286a','#5a4a98',1.5,.5,.2),G)]); plate([[(-1.02,6.35),(-.42,7.16),(.42,7.16),(1.02,6.35),(.62,6.6),(.34,6.2),(0,6.6),(-.34,6.2),(-.62,6.6)]],.1,W,0,0,-.36,1,.03)
    [cloud(x,z,k,'#ffe4d4',y=-.75,seed=s) for x,z,k,s in((-1.1,5.0,.75,1),(1.2,4.6,.65,2))]; [cloud(x,z,k,'#ffd8c8',y=-.3,seed=s) for x,z,k,s in((1.2,13.4,.62,2),(-1.3,12.6,.5,1))]
def heart3(x,z,s,m,rim=None,y=-.45):
    h=heart(s); vs=[]; K=12; n=len(h)
    for j in range(K+1): k=1-j/K; vs+=[(x+p*k,y-.42*s*math.sqrt(1-k**2.4),z+q*k) for p,q in h]
    mesh(vs,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(K) for i in range(n)],m,True)
    if rim: tube([(x+p,y,z+q) for p,q in h],.06*s+.02,rim,closed=True,smoothc=False)
@bm('e0214','#8e4462','#341424',form='cut',pat='m-rose',pk=3,patc='#a85c7a')
def _():
    G=metal('gold',.2); heart3(0,9.2,1.95,mat('#e0406e',.16,0,Coat_Weight=1.,Subsurface_Weight=.2,Subsurface_Scale=.3),G); [heart3(x,z,s,mat(c,.2,0,Coat_Weight=1.),None) for x,z,s,c in((-1.2,12.9,.62,'#f6a0b8'),(1.25,13.4,.42,'#ffd0dc'),(1.2,5.4,.68,'#f6a0b8'),(-1.25,4.8,.5,'#e0406e'),(.3,3.0,.55,'#ffd0dc'))]; P1=mat('#fff4f0',.12,0,Coat_Weight=1.); [ball((p*1.18,-.35,9.2+q*1.18-.05),.09,P1,seg=12) for p,q in heart(1.95,34)]; [st(x,z,.28,None,4) for x,z in((1.6,11.8),(-1.6,6.6),(-.8,2.4))]
@bm('e0423','#7e5a3c','#2c1c10',form='cut')
def _():
    W=wood('#3a2214','#8a5c38',.4); G=metal('gold',.3); C=['#5a3f94','#8a2f44','#2f4a86','#3f7050','#a06a28','#7a3a70','#2a6a78']; R=random.Random(6)
    for r,z in enumerate((11.0,7.6,4.2)):
        cube((0,-.6,z-.15),(4.6,.9,.28),W,.05); x=-2.05; j=0
        while x<1.75:
            w=R.uniform(.42,.68); h=R.uniform(2.0,2.8); 
            if x+w>2.15: break
            c=C[(j+r*3)%7]; m=noise_mat(mixhex(c,'#000000',.2),mixhex(c,'#ffffff',.15),4,.45,.25)
            with made() as g:
                cube((0,0,h/2),(w*.94,.7,h),m,.09); [cube((0,-.36,q*h),(w*.9,.04,.06),G,.01) for q in(.14,.2,.8,.86)]; w>.5 and st(0,h*.5,.18,G,4,-.38)
            lean=j==5; group(g.objs,(x+w/2+(.12 if lean else 0),-.6,z),(0,-.14 if lean else 0,0)); x+=w+(.4 if lean else 0); j+=1
    moon(0,14.4,.62,y=-.3); [st(x,z,.22,None,4) for x,z in((-1.4,14.2),(1.4,14.4))]; cube((-1.0,-.7,2.95),(1.9,.8,.4),noise_mat('#6a2434','#a84858',4,.5,.2),.08); cube((-.95,-.7,2.55),(2.1,.85,.4),noise_mat('#2f4a86','#5070b0',4,.5,.2),.08); cube((0,-.6,2.2),(4.6,.9,.26),W,.05); lathe([(0,2.35),(.3,2.35),(.36,2.45),(.42,3.1),(.38,3.15),(0,3.0)],(1.1,-.7,0),mat('#e8dcf4',.15,0,Coat_Weight=1.),32); torus((1.55,-.7,2.8),.17,.05,mat('#e8dcf4',.15,0,Coat_Weight=1.),UP,24)
def bamboo(x0,z0,x1,z1,r=.13,n=7):
    B_=noise_mat('#3f8a4c','#a0d880',1,.35,.05,(3,3,.3)); f=lambda t:(x0+(x1-x0)*t+.35*math.sin(PI*t),-.35,z0+(z1-z0)*t); tube([f(i/16) for i in range(17)],r,B_,taper=[1.2-.5*i/16 for i in range(17)]); [torus(f(i/n),r*1.15,.03,mat('#d0f0a8',.5),(0,0,0),24) for i in range(1,n)]; return f
def bleaf(x,z,a,k=1,seed=0):
    R=random.Random(seed); [lf(x,z,k*R.uniform(1.0,1.35),a+d,noise_mat('#2f7a48','#8ad080',2,.4,.1),.15,-.5-.04*i) for i,d in enumerate((-.5,0,.5))]
def tanzaku(x,z,c,emb='star',h=2.3,w=.42,rot=0,y=-.75):
    G=metal('gold'); 
    with made() as g: plate([[(-w,0),(w,0),(w,-h),(-w,-h)]],.05,noise_mat(c,mixhex(c,'#ffffff',.45),2,.7,.05),0,0,0,1,.01); plate([[(-w,0),(w,0),(w,-h),(-w,-h)],[(-w+.06,-.06),(w-.06,-.06),(w-.06,-h+.06),(-w+.06,-h+.06)]],.07,G,0,0,-.01,1,.005); emblem(emb,0,-h*.35,w*.55,G,-.06,.05); [tube([(0,-.06,-h*.55-.25*i),(0,-.06,-h*.55-.25*i-.12)],.025,G) for i in range(3)]; tube([(0,0,0),(.06,.1,.35),(0,.15,.6)],.025,G); torus((0,-.03,-.08),.05,.02,G,UP,16)
    return group(g.objs,(x,y,z),(0,rot,0))
@bm('e0707','#2f3c86','#0c1034',form='cut')
def _():
    dust(60,m=mat('#ffffff',.3,0,emit='#e4e8ff',es=1.)); bamboo(-1.7,1.2,.9,15.0); [bleaf(x,z,a,1.1,s) for s,(x,z,a) in enumerate(((.7,14.2,-.5),(.5,13.0,3.3),(.2,10.8,-.3),(-.1,9.0,3.4),(-.6,6.8,-.4),(-1.0,4.8,-.6),(.75,14.6,2.6)))]
    [tanzaku(*a) for a in((1.35,12.0,'#e86a9a','star',2.4,.44,.08),(-1.1,10.6,'#f2c84a','moon',2.4,.44,-.06),(1.2,8.1,'#5a9ae8','spark',2.4,.44,-.05),(.2,5.6,'#a47ae0','star',2.4,.44,.06),(1.5,4.4,'#5cc094','moon',2.0,.38,.03))]; st(-1.4,13.2,.45,None,4)
def flag(x,z,w,h,y=-.6,pole=6.2):
    G=metal('gold'); tube([(x,y,z-pole),(x,y,z+.25)],.09,wood('#4a2c1c','#9a6a44',.4,'z'),smoothc=False); ball((x,y,z+.4),.2,G)
    for a,b,c in((0,.5,('#b81420','#f03a40')),(.5,1,('#e8e0dc','#ffffff'))):
        n,k=40,10; vs=[(x+w*i/n,y-.22*math.sin(i/n*7.5-.3)*(i/n)**.5-.02,z-h*(a+(b-a)*j/k)+.16*math.sin(i/n*7.5+.9)*(i/n)) for j in range(k+1) for i in range(n+1)]; o=mesh(vs,[(j*(n+1)+i,(j+1)*(n+1)+i,(j+1)*(n+1)+i+1,j*(n+1)+i+1) for j in range(k) for i in range(n)],cloth(*c,rough=.6,weave=24,sheen='#ffffff'),True); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.04
def jasmine(x,z,r,y=-.6): bloom(x,z,r,pm('#f0ece0','#ffffff'),6,.4,0,.15,.3,YL,y,(0,0,0),0,1)
@bm('e0817','#d8464e','#6a1620',form='cut')
def _():
    flag(-1.75,12.6,3.7,2.9,pole=8.6); L=noise_mat('#2f7a48','#8ad080',2,.4,.1); [lf(x,z,1.5,a,L,.34) for x,z,a in((-.2,3.6,2.7),(.2,3.6,.4),(0,3.2,-1.2),(1.2,2.6,-.4),(-1.2,2.8,3.4))]; [jasmine(x,z,r) for x,z,r in((0,3.7,.95),(1.3,2.7,.65),(-1.25,2.8,.65),(1.3,5.2,.5))]; [st(x,z,r,metal('gold')) for x,z,r in((1.0,7.4,.42),(.1,6.4,.26),(1.7,14.2,.26),(-.2,14.4,.32),(.9,14.0,.18))]
def parang(c1,c2,g='#f0dca8'):
    """ななめの波もようのバティック（パラン）"""
    G=mat(g,.6); D=mat(c1,.7); E=mat(c2,.6); lim=lambda p:[(max(-2.27,min(2.27,a)),b) for a,b in p]
    for i in range(-3,9):
        z=1.4+i*2.15; f=lambda x,d=0:(z+(x+2.27)*1.0+d); L=[x/10-2.27 for x in range(0,46)]
        for d,m,w in((0,G,.045),(.5,G,.045)): q=[(x,-.23,f(x,d)) for x in L if 1.1<f(x,d)<14.9]; len(q)>2 and tube(q,w,m,smoothc=False)
        for j in range(9):
            x=-2.0+j*.5; h=f(x,1.33)
            if 1.9<h<14.3 and abs(x)<1.95: o=plate([pts("M0 -.62C.42 -.5 .42 -.05 .1 .08C-.12 .16 -.1 .34 .1 .42C-.3 .56 -.46 .2 -.24 -.02C-.08 -.2 .1 -.3 0 -.62Z",50)[0]],.05,E if j%2 else G,x,h,-.23-.07*(j%2),1.0,.02); ball((x+.02,-.33,h+.02),.06,G if j%2 else E,seg=10)
        for j in range(12):
            x=-2.05+j*.375; h=f(x,.25)
            if 1.3<h<14.7: ball((x,-.23,h),.085,E,(1,.5,1),seg=10)
@bm('e1002','#8a5832','#3a200e',form='cut')
def _(): parang('#4a2a14','#d88a3a')
def pumpkin(x,z,r,face_=True,y=-.8,c=('#d8601a','#ffa040')):
    M=noise_mat(*c,1.5,.35,.12); [ball((x+math.sin(a)*r*.62,y+.1*abs(a),z),r*(.62-.06*abs(a)),M,(.78,.5,1.28),(0,0,0),40) for a in(-1.25,-.65,0,.65,1.25)]; tube([(x,y,z+r*.72),(x+.05*r,y,z+r*1.05),(x+.35*r,y,z+r*1.25)],.13*r,noise_mat('#3f6a30','#86b060',3,.6,.3),taper=(1.4,1,.9)); tube([(x+.1*r,y,z+r*.85),(x-.5*r,y-.1,z+r*1.05),(x-.75*r,y-.1,z+r*.8),(x-.95*r,y-.1,z+r*.95)],.035*r,mat('#7ab050',.5))
    if face_: E=mat('#ffe070',.4,0,emit='#ffc030',es=1.4); yy=y-.36*r; [plate([[(-.2*r,-.13*r),(.2*r,-.13*r),(-s*.04*r,.24*r)]],.12,E,x+s*.4*r,z+.22*r,yy,1,.02) for s in(-1,1)]; plate([[(-.09*r,-.05*r),(.09*r,-.05*r),(0,.1*r)]],.12,E,x,z+.0*r,yy-.03,1,.01); plate([[(a*r,b*r) for a,b in((-.6,.02),(-.4,-.12),(-.3,-.02),(-.18,-.17),(0,-.2),(.18,-.17),(.3,-.02),(.4,-.12),(.6,.02),(.4,-.32),(.22,-.4),(.12,-.28),(0,-.43),(-.22,-.4),(-.4,-.32))]],.12,E,x,z-.2*r,yy,1,.015)
def bat(x,z,s,rot=0,m=None):
    h=[(0,.1),(.1,.3),(.17,.14),(.3,.12),(.55,.42),(1.05,.3),(1.2,-.12),(.95,-.02),(.75,-.24),(.52,-.06),(.3,-.28),(.12,-.16),(0,-.34)]; o=plate([h+[(-a,b) for a,b in h[-2:0:-1]]],.06,m or mat('#150e20',.6),x,z,-1.0,s,.02); o.rotation_euler=(PI/2,rot,0)
@bm('e1031','#8c4a24','#2a1008',form='cut')
def _(): pumpkin(0,7.6,2.05); pumpkin(-1.15,3.2,.95,False,y=-1.0,c=('#c84a18','#f08838')); pumpkin(1.15,2.9,.85,True,y=-1.0); [bat(*a) for a in((-.9,12.6,.85,-.15),(1.2,13.8,.62,.2),(1.1,11.3,.5,-.1))]; dust(18,z0=10.5,z1=15); [st(x,z,.24,None,4) for x,z in((-1.6,14.1),(1.8,5.2))]
@bm('e1225','#357050','#12301e',form='cut')
def _(): at(xm_tree,0,6.9,.68,5.2,0,-.7,.4,seed=7); dust(50,m=mat('#ffffff',.5,0,emit='#ffffff',es=.6),seed=5); S=noise_mat('#d8e4f8','#ffffff',3,.7,.3); hills([(lambda x:3.0+.25*math.sin(x*1.7+1),S,None),(lambda x:2.2+.2*math.sin(x*2+3),S,None)]); [(cube((x,-1.0,z+w/2),(w,.5,w*.9),mat(c,.35),.05),cube((x,-1.05,z+w/2),(w*.18,.52,w*.93),metal('gold'),.02),ribbon(None,x,z+w*1.02,.1,(d,d)).__setattr__('location',(x,-1.15,z+w*1.02))) for x,z,w,c,d in((-1.3,2.6,.95,'#b02c40','#f0d080'),(1.25,2.5,.85,'#5a3f94','#f0d080'))]; crystal(-1.3,13.4,.7,ICE()); crystal(1.35,12.6,.55,ICE(),rot=.3)
# ---------- 連続日数 ----------
def royal(edge,gm):
    M=metal(edge,.16); D=metal(edge,.42)
    for z,s in((14.0,1),(3.6,-1)): st(0,z,.62,M,4,-.35); [tube([(e*.6,-.3,z),(e*1.3,-.3,z+.35*s),(e*1.9,-.3,z-.15*s),(e*1.6,-.3,z-.55*s),(e*1.25,-.3,z-.3*s)],.065,M,taper=(1.4,1.2,1,.8,.5)) for e in(-1,1)]; ball((0,-.5,z),.2,gm,seg=20)
    ring(0,9.0,2.15,.08,M,-.3); [ball((2.15*math.cos(a),-.35,9+2.15*math.sin(a)),.12,gm if i%4==0 else M,seg=16) for i,a in enumerate([PI/2+i*PI/8 for i in range(16)])]
@bm('s7','#a9b2cc','#59627e',edge='silver',form='notch',pat='m-moon',pk=6,patc='#c4cbe0')
def _(): royal('silver',gem('#6a8af0',.4)); plate([crescent(1.6)],.5,metal('silver',.14),-.05,9.0,-.45,1,.12); st(.65,9.25,.5,metal('silver',.14),y=-.5); words('7',0,5.6,1.3,metal('silver',.16))
@bm('s30','#d2a24a','#7a5218',form='notch',pat='m-moon',pk=6,patc='#ecc878')
def _(): royal('gold',gem('#d0284a',.3)); M=mat('#fff0c8',.14,.7,Coat_Weight=1.,emit='#ffdf90',es=.25); rays(0,9,1.7,2.05,24,metal('gold',.16)); plate([crescent(1.6)],.5,M,-.05,9.0,-.45,1,.12); st(.65,9.25,.5,M,y=-.5); words('30',0,5.6,1.3,M)
@bm('s100','#efe2f6','#8868c4',form='notch',pat='m-stars',pk=5,patc='#fff6d8')
def _(): royal('gold',gem('#8a5fe0',.5)); rays(0,9,1.55,2.05,32,mat('#fff0c0',.3,.4,emit='#ffe49a',es=.7)); ball((0,-.4,9),1.5,mat('#fffaf0',.12,0,Coat_Weight=1.,Sheen_Weight=.6,Sheen_Tint='#c8a8ff',Subsurface_Weight=.4,Subsurface_Scale=.4,emit='#fff0d0',es=.22),(1,.4,1),seg=64); plate([crescent(.95)],.14,metal('gold',.14),0,9,-1.0,1,.05); words('100',0,5.6,1.3,mat('#2a1060',.9)); [st(x,z,.3,metal('gold'),4) for x,z in((-1.6,12.2),(1.6,12.2),(-1.7,5.0),(1.7,5.0))]
# ---------- イベント限定（campaign.js） ----------
def holly(x,z,L,a,y=-.55):
    p=[];n=6
    for i in range(n+1): t=i/n; p.append((.03+.27*math.sin(PI*t)**.7,t)); i<n and p.append((.13+.13*math.sin(PI*(t+.5/n)),t+.5/n))
    p[-1]=(0,1.06); o=plate([p+[(-u,v) for u,v in p[-2::-1]]],.05,noise_mat('#1f5a3a','#68b078',1.6,.18,.1),x,z,y,L,.03); o.rotation_euler=(PI/2+.12,PI/2-a,0); tube([(x+.05*L*math.cos(a),y-.1,z+.05*L*math.sin(a)),(x+.95*L*math.cos(a),y-.1,z+.95*L*math.sin(a))],.02*L,mat('#bfe8b8',.5),smoothc=False)
def berry3(x,z,r,y=-.95): R=mat('#d0243c',.1,0,Coat_Weight=1.); [ball((x+a*r,y,z+b*r),r,R,seg=24) for a,b in((-.95,-.4),(.95,-.4),(0,1.0))]
def snowdust(n=46,s=5): dust(n,m=mat('#ffffff',.5,0,emit='#ffffff',es=.6),r=(.03,.08),seed=s)
@bm('xm-candle','#8e3048','#2c0e18',form='peak')
def _():
    G=metal('gold'); W=wax('#fff0dc')
    for x,h,y in((-1.35,7.2,-.8),(0,9.6,-1.0),(1.35,5.9,-.8)): lathe([(0,2.6),(.58,2.6),(.58,h-.3),(.5,h),(.34,h-.12),(0,h-.16)],(x,y,0),W,48); flame(x,y,h-.15,2.0,40); ring(x,h+.75,.95,.022,mat('#ffd890',.4,0,emit='#ffc060',es=.6)); [tube([(x+d,y-.55,h-.2),(x+d*1.1,y-.58,h-.2-l)],.09,W,taper=(.8,1.2)) for d,l in((-.25,.9),(.18,1.4))]
    m=PINE(); R=random.Random(4); [leaf((R.uniform(-1.9,1.9),-1.5+R.uniform(-.2,.2),2.5+R.uniform(-.2,.3)),R.uniform(.7,1.15),R.uniform(.1,PI-.1),m,.2,R.uniform(.2,.7)) for _ in range(46)]; st(0,13.3,.85,metal('gold',.16),5); [st(x,z,r,None,4) for x,z,r in((-1.4,12.2,.36),(1.45,11.4,.3))]; snowdust(34); holly(-.1,2.4,1.7,PI-.1,-2.0); holly(.1,2.4,1.7,.1,-2.0); berry3(0,2.45,.32,-2.3)
@bm('xm-holly','#3f7a5c','#12301e',form='peak')
def _(): [holly(0,8.4,2.15,a) for a in(.35,PI-.35)]; [holly(0,8.2,1.9,a) for a in(-.75,PI+.75)]; berry3(0,8.3,.46); I=ICE(); crystal(0,12.7,1.25,I); crystal(-1.2,4.4,.85,I,rot=.2); crystal(1.25,3.6,.65,I,rot=.4); crystal(.1,2.2,.42,I); crystal(1.5,10.9,.4,I); snowdust(50)
@bm('ny-ume','#a02c40','#380a14',form='peak')
def _():
    R=pm('#e0304c','#ff8a90'); W_=pm('#fff4f0','#ffffff'); Q=[(1.9,1.8),(.8,5.0),(1.0,8.2),(-.4,11.0),(-.7,13.8)]; bark(Q,.2); Q2=[(.9,6.2),(-.9,7.2),(-1.8,8.8)]; bark(Q2,.12); Q3=[(.3,9.6),(1.3,11.0),(1.6,12.8)]; bark(Q3,.1)
    sprig(Q,6,.85,W_,5,.62,0,-.6,seed=3,sp=.25,stamen=10); sprig(Q2,4,.75,R,5,.62,0,-.6,seed=5,sp=.2,stamen=10); sprig(Q3,3,.62,R,5,.62,0,-.6,seed=2,sp=.2,stamen=8); G=metal('gold'); [tube([(-2.0,-.25,z),(-1.2,-.25,z+.25),(-.4,-.25,z),(.3,-.25,z+.2)],.05,G,taper=(.3,1,1,.3)) for z in(4.4,3.9,3.4)]; dust(20,z0=1.5,z1=15,m=G)
@bm('ny-sun','#383474','#d8707a',form='peak')
def _():
    G=metal('gold',.2); plate([crescent(1.0)],.3,STAR(.35),-.6,12.7,-.35,1,.08); [st(x,z,r,None,4) for x,z,r in((1.2,13.0,.34),(1.6,11.2,.24),(-1.8,10.6,.26))]; dust(24,z0=9.8,z1=14.6); rays(0,6.0,1.8,4.4,14,mat('#ffc878',.4,.4,emit='#ffb860',es=.3),a0=0,a1=PI*14/13); ball((0,-.25,6.0),1.6,mat('#ffb050',.4,0,emit='#ff9040',es=.6),(1,.2,1),seg=64); ring(0,6.0,1.65,.05,G); S=metal('gold',.3)
    hills([(lambda x,i=i:5.6-1.25*i+.2*math.sin(x*2.4+i*2),noise_mat(mixhex(c,'#000000',.1),mixhex(c,'#ffc0b0',.25),1.5,.25,.15),S) for i,c in enumerate(('#a05888','#74488c','#4c3878'))]); cloud(-1.2,8.6,.55,'#ffd0c8',y=-.5); cloud(1.25,8.0,.6,'#ffd8d0',y=-.5,seed=2)
@bm('vd-heart','#9a4260','#381222',form='peak')
def _():
    heart3(0,10.4,1.9,cloth('#c03058','#ec7090',T('m-lace'),'#ffc8d8',(1.5,1.5),coord='Generated',rough=.7,weave=30,foil_metal=0),metal('gold',.2)); at(lambda:ribbon(None,0,5.4,1,('#e898b0','#ffe0ea')),0,6.2,.46,4.4,0,-.8,.7); [heart3(x,z,s,mat(c,.2,0,Coat_Weight=1.)) for x,z,s,c in((-1.4,3.3,.5,'#ffc0d0'),(1.35,3.6,.42,'#f07898'),(0,2.4,.6,'#f07898'))]; P1=mat('#fff4f0',.12,0,Coat_Weight=1.); [ball((p*1.17,-.35,10.4+q*1.17-.05),.085,P1,seg=12) for p,q in heart(1.9,34)]; [st(x,z,.26,None,4) for x,z in((-1.7,13.0),(1.7,12.8),(1.7,7.9),(-1.7,8.0))]
@bm('vd-choco','#7e4430','#28100a',edge='bronze',form='peak')
def _():
    C=mat('#4a2010',.18,0,Coat_Weight=.8); C2=mat('#6a3420',.2,0,Coat_Weight=.8); cube((0,-.4,5.6),(3.6,.5,6.2),C,.12); [cube((x,-.7,z),(1.55,.22,1.3),C2,.14) for x in(-.86,.86) for z in(3.4,4.85,6.3,7.75)]
    R=mat('#e0243c',.16,0,Coat_Weight=1.,Subsurface_Weight=.2,Subsurface_Scale=.2); S=mat('#ffe08a',.4); L=noise_mat('#2f7a3a','#8ad070',2,.4,.1)
    def berry(x,z,k,rot=0,dip=True):
        with made() as g:
            lathe([(0,-1.5),(.3,-1.36),(.8,-.6),(1.08,.2),(.95,.75),(.45,1.0),(0,1.0)],(0,0,0),R,48,1); [ball((1.0*(1.02-.5*max(0,-z_)/1.4)*math.sin(a)*(.98 if z_>-.4 else .8),-1.0*(1.02-.5*max(0,-z_)/1.4)*math.cos(a)*(.98 if z_>-.4 else .8),z_),.055,S,(.7,.7,1.3),seg=8) for j,z_ in enumerate((.55,.15,-.25)) for a in[(i-3)*.42+.2*(j%2) for i in range(7)]]
            dip and lathe([(0,-1.6),(.36,-1.42),(.88,-.6),(1.0,-.42),(.9,-.4),(0,-.4)],(0,0,0),C,48,1); [leaf((0,-.2,.9),.95,a,L,.24,.55,.3) for a in(.1,.75,1.5,2.3,3.0)]; tube([(0,0,.95),(.1,0,1.5)],.08,L)
        group(g.objs,(x,-1.1,z),(0,rot,0),(k,k*.6,k))
    berry(-.75,10.6,1.15,.2); berry(.95,9.7,.95,-.25,False); at(lambda:ribbon(None,0,5.4,1,('#d8708c','#ffc0d0')),0,5.8,.4,4.6,0,-1.1,.6); [heart3(x,z,s,mat('#ffb0c4',.2,0,Coat_Weight=1.)) for x,z,s in((-1.5,13.2,.35),(1.4,12.9,.45))]; dust(12,z0=12,z1=14.8)
@bm('ev-sakura','#5a3a72','#1c1028',form='peak')
def _():
    moon(-.35,11.0,1.85,glow=.35,y=0); P1=pm('#f8aac8','#fff0f6'); B_=pm('#e06a98'); D=wood('#1c1018','#5a3840',.7,'z'); Q=[(2.1,3.0),(1.6,6.4),(1.3,9.2),(.2,11.6),(-1.4,12.8)]; bark(Q,.24,D); Q2=[(1.4,8.6),(-.2,8.9),(-1.7,7.8)]; bark(Q2,.12,D); Q3=[(1.7,5.6),(.4,5.6),(-.7,4.6)]; bark(Q3,.1,D)
    [sprig(q,n,r,P1,5,.5,.2,0,'#f08ab0',seed=s,sp=.3,stamen=8,bud=B_,hc='#d85a88') for q,n,r,s in((Q,7,.72,4),(Q2,5,.68,6),(Q3,4,.62,8))]; R=random.Random(12)
    for i in range(12): x,z=R.uniform(-1.9,1.2),R.uniform(1.4,7); o=petal(.4,.2,P1,.22,.3); o.location=(x,-.4,z); o.rotation_euler=(PI/2,R.uniform(0,6),0)
@bm('ev-tanabata','#2c4296','#0c1236',edge='silver',form='peak')
def _(): milky(('#7fc0ff','#a0a8ff','#d0f0ff'),seed=5,x0=-1.1,x1=1.1); [tube([(x,-.3,z),(x,-.3,z+t)],.025,metal('silver')) for x,z,t in((-1.15,8.6,2.2),(1.15,11.0,2.0))]; tanzaku(-1.15,8.6,'#5a9aec','moon',4.2,.82,.03); tanzaku(1.15,11.2,'#f0a0c0','star',4.2,.82,-.03); st(0,13.2,.6,metal('silver',.16),4,-.5); st(0,13.2,.36,None,4,-.6,.78); st(-1.5,12.0,.3,None,4); st(1.6,4.8,.34,None,4); dust(30,m=mat('#ffffff',.3,0,emit='#dfe6ff',es=1.))
@bm('ev-merdeka','#a02830','#340c10',form='peak')
def _():
    R=cloth('#b81420','#f03a40',rough=.6,weave=24,sheen='#ffffff'); W_=cloth('#e8e0dc','#ffffff',rough=.6,weave=24,sheen='#ffffff'); G=metal('gold',.2)
    for z in(12.6,3.9):
        f=lambda x:z+.13*x*x; tube([(x/8,-.4,f(x/8)) for x in range(-18,19)],.045,G,smoothc=False)
        for x in(-1.7,-.57,.57,1.7): t=f(x)-.04; plate([[(-.44,0),(.44,0),(.33,-.55),(-.33,-.55)]],.05,R,x,t,-.5,1,.015); plate([[(-.33,-.55),(.33,-.55),(0,-1.5)]],.05,W_,x,t,-.5,1,.015); ball((x,-.5,t-1.6),.08,G,seg=12)
    [flag_x(s,R,W_,G) for s in(-1,1)]; st(0,5.75,.55,G,y=-1.1); [st(x,z,r,G) for x,z,r in((-1.7,5.6,.28),(1.7,5.6,.28),(0,10.6,.34))]; dust(18,z0=1.4,z1=15,m=G)
def flag_x(s,R,W_,G):
    """ななめに交わる2本の旗"""
    with made() as g:
        tube([(0,0,-2.4),(0,0,2.9)],.08,wood('#4a2c1c','#9a6a44',.4,'z'),smoothc=False); ball((0,0,3.0),.17,G)
        for a,b,m in((0,.5,R),(.5,1,W_)): n,k=30,8; w,h=1.75,1.7; vs=[(s*w*i/n,-.05-.14*math.sin(i/n*7)*(i/n)**.5,2.75-h*(a+(b-a)*j/k)+.1*math.sin(i/n*7+.9)*(i/n)) for j in range(k+1) for i in range(n+1)]; o=mesh(vs,[(j*(n+1)+i,(j+1)*(n+1)+i,(j+1)*(n+1)+i+1,j*(n+1)+i+1) for j in range(k) for i in range(n)],m,True); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.04
    group(g.objs,(s*.1,-.7-.15*(s>0),7.7),(0,s*.3,0))
@bm('ev-tsukimi','#4a3c78','#171028',form='peak')
def _(): moon(-.2,10.4,2.0,glow=.4,y=0); [susuki(x,1.0,h,b,noise_mat('#d0a860','#fff0c0',4,.9,.2),1.1,-.75-.05*s,s) for x,h,b,s in((.3,9.0,-1.1,1),(.7,10.6,.55,2),(1.35,7.4,-.7,3),(-.3,6.4,-.9,4),(-1.5,5.0,.6,5))]; cloud(1.2,8.2,.6,'#8a78b8',y=-.45); cloud(-1.2,12.8,.45,'#8a78b8',y=-.7,seed=2); dust(22,z0=4,z1=14.8); L=mat('#8aa060',.6); [tube([(x,-.5,1.0),(x+d*.5,-.6,2.6),(x+d*1.3,-.6,z)],.055,L,taper=(1,.9,.2)) for x,d,z in((-.6,-1,2.6),(0,.9,3.4),(.9,.8,2.8),(-1.2,.5,3.6),(1.5,-.8,3.2),(-.2,-.6,3.9))]
@bm('ev-batik','#3a64a6','#142a54',form='peak',pat='m-kawung',pk=1.5,patc='#f1e6cc')
def _():
    G=metal('gold',.2)
    N=cloth('#14284e','#28487e',rough=.7,weave=30); plate([circle(1.75)],.1,N,0,8.6,-.36,1,.02); ring(0,8.6,1.75,.07,G,-.44); ring(0,8.6,1.5,.02,G,-.44); C=pm('#f1e0b8','#ffffff')
    for i in range(8): a=i*PI/4; o=petal(1.25,.34,C if i%2 else pm('#6a9ae0','#c0dcff'),0,.12,.5); o.location=(0,-.48-.04*(i%2),8.6); o.rotation_euler=(PI/2,a,0)
    ball((0,-.65,8.6),.32,G,(1,.6,1)); [ball((1.62*math.cos(i*PI/8),-.46,8.6+1.62*math.sin(i*PI/8)),.06,G,seg=10) for i in range(16)]
@bm('ev-pumpkin','#54307a','#180a26',form='peak')
def _(): moon(.45,11.3,1.75,glow=.4,y=0); K=mat('#120a1c',.7); bat(-.3,11.9,.95,-.15,K); bat(1.2,10.6,.6,.2,K); bat(-1.5,13.0,.5,-.1,K); pumpkin(0,5.0,2.0,c=('#d0561a','#ff9c3c')); hills([(lambda x:3.1+.2*math.sin(x*2),noise_mat('#1c0e2c','#432a62',1.5,.7,.3),None)]); D=wood('#120a14','#3a2434',.7,'z'); bark([(-2.2,7.2),(-1.6,8.6),(-1.9,10.2),(-1.2,11.0)],.12,D); bark([(-1.7,9.0),(-.9,9.4)],.06,D); [st(x,z,.24,None,4) for x,z in((-1.0,10.0),(1.7,8.2),(-1.7,5.0))]; dust(20,z0=8,z1=15)
@bm('ev-hina','#9a5068','#3a1424',form='peak')
def _():
    P1=pm('#f27aa4','#ffd0e0'); L=noise_mat('#4a9a4a','#b4e080',2,.4,.1); Q=[(-1.7,1.6),(-.4,4.8),(-.6,8.0),(.6,10.6),(.4,13.6)]; bark(Q,.18); Q2=[(-.4,5.6),(1.0,6.6),(1.6,8.4)]; bark(Q2,.1); Q3=[(-.4,8.6),(-1.5,10.0),(-1.6,11.8)]; bark(Q3,.09)
    for q,s in((Q,0),(Q2,1),(Q3,2)): [lf(*along(q,t),1.15,a,L,.15,-.45) for t,a in((.35,.5),(.5,2.4),(.75,.7),(.97,1.9),(.97,1.1),(.62,-.2))]
    [sprig(q,n,r,P1,5,.46,0,.75,seed=s,sp=.22,stamen=12,c='#ffd060',bud=pm('#e0507e'),hc='#c83468') for q,n,r,s in((Q,6,.92,3),(Q2,3,.78,5),(Q3,3,.7,2))]; [plate([[(-.3,0),(0,.42),(.3,0),(0,-.42)]],.1,mat(c,.6),x,2.6,-.4,1,.04) for x,c in((.2,'#f49ab8'),(.95,'#fff6ea'),(1.7,'#a8d48a'))]; dust(12,z0=3.5,z1=15)
@bm('ev-tsuyu','#48489a','#141436',edge='silver',form='peak')
def _():
    U=mat('#8c74dc',.25,0,Coat_Weight=.6); U2=mat('#b8a4f4',.25,0,Coat_Weight=.6); S=metal('silver',.2); top=13.2
    for i in range(6):
        a,b=-1.45+2.9*i/6,-1.45+2.9*(i+1)/6; p=[]; g=lambda t,v:(1.7*math.sin(t)/math.sin(1.45)*v**.75,-.35-.5*math.cos(t)*v**.8,top-2.1*v**1.6)
        vs=[g(a+(b-a)*k/8,j/14) for j in range(15) for k in range(9)]; vs=[(x,y,z+(.28*math.sin(PI*(q%9)/8) if q//9==14 else .28*math.sin(PI*(q%9)/8)*((q//9)/14)**4)) for q,(x,y,z) in enumerate(vs)]; mesh(vs,[(j*9+k,j*9+k+1,(j+1)*9+k+1,(j+1)*9+k) for j in range(14) for k in range(8)],U if i%2 else U2,True)
        i and tube([g(a,j/14) for j in range(15)],.03,S)
    tube([(0,-.6,top+.45),(0,-.6,6.6),(.15,-.6,6.1),(.5,-.6,6.1),(.62,-.6,6.6)],.07,S); W=mat('#d0ecff',.03,.1,Coat_Weight=1.,emit='#80b8f0',es=.2)
    L=noise_mat('#2c6a4c','#7cc490',1.6,.35,.2); [lf(x,z,1.7,a,L,.38) for x,z,a in((-.8,3.0,PI-.2),(.8,2.7,.1),(-.2,2.4,-1.9),(.4,2.4,-1.0))]; hydra(-.75,4.2,1.25,('#8f8cf0','#b48cf0','#a8c0ff'),2,.42,26); hydra(1.1,3.3,1.0,('#f0a0d0','#c08cf0','#d8b0ff'),3,.4,20)
    R=random.Random(8)
    for i in range(18): x,z=(R.uniform(-2.1,2.1),R.uniform(13.7,15)) if i<6 else (R.choice((-1,1))*R.uniform(1.75,2.1),R.uniform(6.4,12.4)); o=lathe([(0,.62),(.05,.4),(.13,.12),(.13,-.05),(0,-.16)],(x,-.35,z),W,16,1); o.scale=(1,.6,1)
def lampion(x,z,w,h,a,b,emb,y=-.8):
    G=metal('gold'); K=mat('#1c1420',.4); m=noise_mat(a,mixhex(a,b,.4),1.5,.7,.05).copy(); q=bsdf(m); q.inputs['Emission Color'].default_value=lin(mixhex(a,b,.6)); q.inputs['Emission Strength'].default_value=.5; f=lambda t:w*(.52+.48*math.sin(PI*t)**.6)
    lathe([(f(i/60)*(1+.02*math.cos(i/60*2*PI*9)),z+h/2-h*i/60) for i in range(61)],(x,y,0),m,64,0,None,.5); [torus((x,y,z+h/2-h*(i+.5)/9),f((i+.5)/9)*1.005,.022,mat(mixhex(a,'#000000',.45),.7),seg=48).__setattr__('scale',(1,.5,1)) for i in range(9)]
    for e in(-1,1): o=lathe([(0,-.16),(w*.6,-.16),(w*.6,.16),(0,.16)],(x,y,z+e*(h/2+.1)),K,40,0,None,.5); o=torus((x,y,z+e*(h/2+.1)),w*.61,.035,G); o.scale=(1,.5,1)
    emblem(emb,x,z,w*.52,G if b!='#fff0c4' else mat('#c02c38',.5),y-w*.52,.05); tube([(x,y,z+h/2+.2),(x,y,z+h/2+1.0)],.035,G); tassel(x,y,z-h/2-.25,1.1*w,mat('#e8c070',.6))
@bm('ev-matsuri','#34488c','#0e1430',form='peak')
def _():
    for x,z,r,c in((-.7,12.0,1.35,'#ffc860'),(1.2,10.2,1.0,'#ff90b8'),(-1.4,8.8,.7,'#8fd0ff')):
        m=mat(c,.4,0,emit=c,es=1.1); [[tube([(x+r*q*math.cos(a),-.25,z+r*q*math.sin(a)) for q in((.25,.62) if j%2 else (.4,.95))],.028,m,smoothc=False),ball((x+r*(1.06 if j%2==0 else .74)*math.cos(a),-.26,z+r*(1.06 if j%2==0 else .74)*math.sin(a)),.055,m,seg=8)] for j,a in enumerate([k*PI/10 for k in range(20)])]
    tube([(x/8,-.7,8.1+.12*(x/8)**2) for x in range(-18,19)],.04,mat('#cbb68a',.6),smoothc=False); lampion(-1.15,5.9,1.0,2.6,'#d0303a','#ff8a5a','moon'); lampion(1.15,5.9,1.0,2.6,'#e8c088','#fff0c4','star'); lampion(0,3.2,.8,2.0,'#e07828','#ffc060','flower',-1.1); dust(26,z0=7.6,z1=15)
@bm('ev-special','#6a50a0','#20163a',form='peak',pat='m-stars',pk=5,patc='#8068b8')
def _():
    plate([crescent(1.75)],.5,metal('gold',.16),-.05,10.3,-.45,1,.12); at(lambda:ribbon(None,0,5.4,1,('#b490ec','#f0e0ff')),0,7.0,.5,4.6,0,-1.0,.7); P1=mat('#fff8ff',.12,0,Coat_Weight=1.); [ball((x,-.35,z),.14,P1,seg=16) for x,z in[(-2.0+.4*i,3.6-.9*math.sin(PI*i/10)) for i in range(11)]]; st(.75,10.7,.58,None,5,-.5); ball((0,-.45,2.35),.26,gem('#9a6cf0',.5),(1,.6,1.3)); [st(x,z,r,None,4) for x,z,r in((-1.6,13.0,.34),(1.5,12.9,.4),(-1.7,5.0,.26),(1.7,5.2,.3))]
