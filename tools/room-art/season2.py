# ---------- 季節の行事の追加（行事ごとに2つ） ----------
def GLOW(c='#ffeeb8',e='#ffdf90',k=.55): return mat(c,.25,.3,emit=e,es=k)
def soft(c,r=.5): return mat(c,r,0,Subsurface_Weight=.35,Subsurface_Scale=.2)
def face(x,y,z,k=1,m=None,cheek='#f2a0a8',gap=.42):
    m=m or mat('#1c1420',.2,0,Coat_Weight=1.); [ball((x+s*gap*k,y,z),.13*k,m,(1,.6,1.2),seg=16) for s in(-1,1)]; [ball((x+s*(gap+.3)*k,y+.03*k,z-.28*k),.16*k,mat(cheek,.8),(1,.35,.65),seg=12) for s in(-1,1)]; tube([(x-.14*k,y-.04,z-.2*k),(x,y-.06,z-.28*k),(x+.14*k,y-.04,z-.2*k)],.035*k,m)
def xm_snowman():
    S=mat('#f4f6ff',.6,0,Subsurface_Weight=.5,Subsurface_Scale=.3); G=metal('gold'); B=mat('#1c1420',.3); W=wood('#2a1a1c','#6a4640',.7,'z'); ball((0,0,2.15),2.15,S,(1.08,1,.95)); ball((0,-.05,5.35),1.6,S); face(0,-1.55,5.55,1.15); tube([(0,-1.6,5.25),(0,-2.35,5.12)],.14,mat('#f08a3a',.5),taper=(1,.15))
    c=cloth('#4a2f70','#7a58b4',T('m-stars'),METAL['gold'],(1.6,1.6),rough=.9,weave=18); torus((0,-.02,4.1),1.25,.36,c); o=cube((.95,-1.5,3.1),(.62,.24,1.9),c,.08); o.rotation_euler[1]=-.15; [tassel(.75+.2*i,-1.55,2.2,.55,mat('#cbb0ee',.7)) for i in range(3)]
    lathe([(0,6.6),(1.75,6.6),(1.8,6.72),(1.15,6.8),(1.08,8.3),(.98,8.42),(0,8.42)],(0,0,0),mat('#231a34',.55),64,1).rotation_euler=(.05,.1,0); torus((.68,-.02,6.98),1.12,.12,mat('#a02440',.5),(.05,.1,0)); plate([crescent(.42)],.08,G,.62,7.5,-1.2,1,.02)
    [ball((0,-2.08+.1*abs(z-2.4),z),.15,B,seg=14) for z in(3.0,2.2,1.4)]; [tube([(s*1.8,0,2.9),(s*2.9,-.2,3.9),(s*3.4,-.3,4.6)],.11,W,taper=(1.2,1,.6)) for s in(-1,1)]; [tube([(s*2.95,-.2,3.95),(s*3.5,-.3,3.95)],.07,W) for s in(-1,1)]; bk=mat('#6a1f34',.6); cube((3.1,-1.0,.3),(1.5,1.1,.42),bk,.05); cube((3.0,-1.0,.72),(1.3,1.0,.4),mat('#33437e',.6),.05); [ball((random.uniform(-3.6,3.6),random.uniform(-1.8,-.8),.12),random.uniform(.15,.35),S,(1.3,1,.6),seg=14) for i in range(9)]
def xm_dome():
    G=metal('gold'); lathe([(0,.1),(2.9,.1),(3.0,.35),(2.7,.7),(2.55,1.7),(2.75,1.95),(2.7,2.15),(0,2.15)],(0,0,0),wood('#2a1622','#6a4256',.3),64,1); [torus((0,0,z),r,.07,G) for z,r in((.32,3.0),(2.05,2.74))]; emblem('moon',0,1.1,.5,G,-2.62,.06); S=mat('#f4f6ff',.7,0,Subsurface_Weight=.4,Subsurface_Scale=.2); lathe([(0,2.15),(2.35,2.15),(2.3,2.5),(1.2,2.95),(0,3.05)],(0,0,0),S,48,1); L=noise_mat('#2f6a4a','#5fa078',3,.6,.4)
    for x,y,h in((-1.15,.2,3.0),(1.35,.5,2.3),(-.2,1.0,2.6)):
        for i in range(4): a=2.7+h*i*.23; r=(.95-.2*i)*h/3; lathe([(0,a+h*.36),(r*.5,a+h*.17),(r,a),(r*.8,a-.03),(0,a)],(x,y,0),L,14,0,(7,.12)); lathe([(0,a+h*.37),(r*.42,a+h*.21),(r*.36,a+h*.2),(0,a+h*.3)],(x,y,0),S,14,0)
    star3(-1.15,6.0,.28,GLOW()).location.y=.2; H=wood('#5a3428','#9a6448',.5); cube((.55,-.75,3.35),(1.25,1.0,.95),H,.03); q=mesh([(-.15,-1.4,3.78),(1.25,-1.4,3.78),(1.25,-.1,3.78),(-.15,-.1,3.78),(.55,-1.4,4.55),(.55,-.1,4.55)],[(0,4,5,3),(1,2,5,4),(0,1,4),(3,5,2)],S); q.modifiers.new('s','SOLIDIFY').thickness=.12; [cube((x,-1.27,3.4),(.26,.05,.34),emit('#ffcf6a',1.6),.01) for x in(.28,.82)]; plate([crescent(.62)],.14,GLOW(),1.15,6.35,.2,1,.04)
    for i in range(46):
        a=random.uniform(0,6.28); r=random.uniform(.2,2.2); z=random.uniform(3.6,7.2); ball((r*math.cos(a),r*math.sin(a)*.8,z),random.uniform(.04,.085),mat('#ffffff',.5,0,emit='#ffffff',es=.4),seg=8)
    ball((0,0,4.75),2.95,mat('#eaf0ff',.02,0,Transmission_Weight=1.,IOR=1.02,Coat_Weight=1.,Alpha=.16)); [tube([(-2.93*math.sin(a)*.86,-1.2,4.75+2.93*math.cos(a)*.86) for a in(.5,.8,1.1,1.35)],.07,mat('#ffffff',.3,0,emit='#ffffff',es=.5),taper=(.2,1,1,.2))]
def ny_hagoita():
    W=wood('#b0824e','#e6c290',.5,'z'); G=metal('gold'); P1=[(-.42,.4),(.42,.4),(.5,2.4),(1.75,3.4),(2.15,8.6),(2.0,9.0),(-2.0,9.0),(-2.15,8.6),(-1.75,3.4),(-.5,2.4)]; plate([P1],.36,W,0,0,0,1,.06); plate([[(-1.55,3.75),(1.55,3.75),(1.95,8.55),(-1.95,8.55)]],.1,cloth('#2a2158','#4a3a8c',T('m-stars'),METAL['gold'],(2.2,2.2),rough=.8,weave=20),0,0,-.24,1,.02); plate([[(-1.55,3.75),(1.55,3.75),(1.95,8.55),(-1.95,8.55)],[(-1.46,3.84),(1.46,3.84),(1.85,8.46),(-1.85,8.46)]],.16,G,0,0,-.26,1,.01)
    ball((.5,-.22,7.1),1.05,GLOW('#fff0c0','#ffe3a0',.4),(1,.22,1)); B=wood('#2a1a1c','#6a4640',.7,'z'); tube([(-1.5,-.4,4.0),(-.9,-.5,5.3),(-.95,-.5,6.4),(-1.3,-.45,7.6)],.12,B,taper=(1.2,1,.8,.4)); tube([(-.9,-.5,5.3),(.3,-.5,5.7),(1.3,-.45,5.6)],.09,B,taper=(1,.8,.4)); R=mat('#d23a52',.5); F=mat('#fdf3f6',.5); [flower5((x,-.62,z),r,m,mat('#e8c060',.5)) for x,z,r,m in((-1.15,7.4,.42,R),(-.7,6.4,.46,F),(-1.25,5.6,.36,R),(-.2,5.75,.44,R),(.6,5.85,.42,F),(1.25,5.5,.4,R),(-.75,4.7,.4,F))]
    torus((0,-.02,1.5),.55,.12,mat('#a02440',.6)); ribbon(None,0,2.25,.3,('#a02440','#d8455c')).location.y=-.45; tassel(.0,-.4,.45,1,mat('#a02440',.6)); [tube([(-.45,-.18,z),(.45,-.18,z)],.05,R) for z in(.8,1.05)]
def ny_daruma():
    G=metal('gold'); R=noise_mat('#a81c2c','#e0404c',1.2,.28,.05); ball((0,0,3.3),3.0,R,(1.05,.98,1.02)); lathe([(0,.1),(2.1,.1),(2.3,.35),(2.2,.6),(0,.6)],(0,0,0),wood('#2a1622','#6a4256',.3),48,1); F=soft('#fff0e0'); o=ball((0,-1.35,4.25),1.75,F,(1.15,.98,.9)); B=mat('#1c1420',.3)
    for s in(-1,1): ball((s*.72,-2.95,4.3),.46,mat('#ffffff',.3),(1,.35,1)); ball((s*.72,-3.1,4.28),.24,B,(1,.35,1)); ball((s*.66,-3.2,4.38),.07,mat('#ffffff',.2),seg=10); tube([(s*1.5,-2.45,4.85),(s*1.05,-2.8,5.25),(s*.4,-3.0,5.0)],.17,B,taper=(.4,1.2,.7)); tube([(s*.25,-3.12,3.55),(s*.85,-2.92,3.6),(s*1.4,-2.55,3.2)],.1,B,taper=(1,1,.3)); ball((s*1.25,-2.72,3.85),.24,mat('#f2a0a0',.8),(1,.3,.7),seg=14)
    tube([(-.22,-3.13,3.35),(0,-3.14,3.24),(.22,-3.13,3.35)],.05,B); emblem('moon',0,1.75,.72,G,-2.62,.08).rotation_euler if 0 else None; plate([crescent(.7)],.1,G,0,1.7,-2.72,1,.03).rotation_euler=(PI/2+.45,0,0); [tube([(s*(1.2+.25*k),-2.55+.12*k,2.6),(s*(1.75+.2*k),-2.15+.1*k,2.0),(s*(1.6+.2*k),-2.0+.1*k,1.2)],.06,G) for s in(-1,1) for k in range(3)]; [flower5((s*2.35,-1.75,4.9),.4,mat('#fdf3f6',.5),mat('#e8c060',.5)) for s in(-1,1)]; ball((0,-2.35,5.75),.2,G)
def vd_cushion():
    with made() as g:
        F=cloth('#8a2440','#c84a68',T('m-damask'),'#e88aa4',(2.6,3.9),rough=.75,weave=20,foil_metal=0,sheen='#ffd0dc'); G=metal('gold',.35); h=heart(3.4); r=Matrix_rot(1.25); c0=Vector((0,0,3.95)); n=len(h)
        for sd in(1,-1):
            vs=[];K=14
            for j in range(K+1): k=1-j/K; vs+=[tuple(r@Vector((x*k,(z-.5)*k+.5,sd*1.25*math.sqrt(1-k**2.6)))+c0) for x,z in h]
            mesh(vs,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(K) for i in range(n)],F,True)
        tube([tuple(r@Vector((x,z,0))+c0) for x,z in h],.13,G,closed=True,smoothc=False); plate([crescent(.8)],.1,G,0,4.35,-1.75,1,.03).rotation_euler=(1.25,0,0)
        P1=cloth('#d88aa0','#f6c4d2',rough=.8,weave=20); ribbon(None,2.3,5.9,.35,('#d07a94','#f4b8c8')).location.y=-1.4
    c=Vector((0,0,3.95)); t=-.75; group(g.objs,tuple(Vector((0,0,2.5))-mathutils.Matrix.Rotation(t,3,'X')@c),(t,0,0))   # 床に置いて、ななめ上から見たところ
def Matrix_rot(a): return mathutils.Matrix.Rotation(a,3,'X')
def vd_mobile():
    G=metal('gold'); rope((0,0,8.6),(0,0,10.2),.025,CORD()); torus((0,0,8.35),1.75,.09,G,(.25,0,0)); [rope((0,0,9.3),(1.72*math.cos(a),1.72*math.sin(a)*.95,8.35+.4*math.sin(a)),.018,CORD()) for a in(0,PI,PI/2,-PI/2)]; plate([heart(1.25)],.5,cloth('#8a2440','#c84a68',rough=.8,weave=20,sheen='#ffd0dc'),0,4.6,0,1,.12); plate([heart(1.0),heart(.93)],.75,G,0,4.62,0,1,.01); rope((0,0,9.3),(0,0,5.4),.018,CORD())
    for x,z,c,k in((-1.72,6.1,'#eaa0b4',.62),(1.72,5.6,'#eaa0b4',.62),(-1.2,3.2,'#c84a68',.5),(1.25,2.7,'#f6d0da',.5)): rope((x,0,8.35),(x,0,z+.3),.014,CORD()); plate([heart(k)],.28,soft(c),x,z,0,1,.07); ball((x,0,z-k-.3),.09,G,seg=12)
    [(rope((x,0,8.3),(x,0,z),.012,CORD()),star3(x,z,.27,GLOW())) for x,z in((-.75,7.3),(.8,7.0),(0,2.4))]
def hina_tsurushi():
    G=metal('gold'); R=cloth('#a02440','#d0486a',rough=.8,weave=20); rope((0,0,8.9),(0,0,10.2),.03,CORD()); torus((0,0,8.5),2.0,.17,R,(.22,0,0)); [rope((0,0,9.6),(2.0*math.cos(a),1.9*math.sin(a),8.5),.02,CORD()) for a in(0,PI,PI/2,-PI/2)]; ribbon(None,0,9.3,.28,('#a02440','#d8455c'))
    C=['#f2a9c4','#fbf0c8','#9fd6b4','#c0a4ec','#e0607a','#9ab6f6']; i=0
    for x,y in((-2.0,0),(-.95,-1.0),(0,-1.8),(1.0,-1.0),(2.0,0)):
        rope((x,y,8.4),(x,y,1.7),.018,CORD())
        for k in range(4):
            z=7.3-k*1.75-.25*(abs(x)<1.5); m=cloth(mixhex(C[i%6],'#000000',.12),C[i%6],rough=.8,weave=26); t=i%4
            if t==0: ball((x,y,z),.47,m); [torus((x,y,z),.475,.03,mat(C[(i+3)%6],.6),(0,PI/2,a)) for a in(0,1.05,2.1)]
            elif t==1: flower5((x,y,z),.55,m,G)
            elif t==2: ball((x,y,z+.15),.36,m); ball((x+.32,y,z+.38),.2,m,seg=12); ball((x-.32,y,z+.38),.2,m,seg=12); ball((x,y,z-.35),.38,mat(C[(i+2)%6],.8)); face(x,y-.35,z+.18,.35)
            else: plate([heart(.45)],.3,m,x,z,y,1,.09)
            i+=1
        tassel(x,y,1.7,1,mat('#d8455c',.6))
def hina_bonbori():
    K=mat('#1c1018',.25,0,Coat_Weight=1.); G=metal('gold'); lathe([(0,.1),(1.7,.1),(1.75,.35),(1.4,.6),(.4,.8),(.22,1.2),(.2,4.4),(.5,4.7),(1.2,4.9),(1.3,5.05),(0,5.05)],(0,0,0),K,6,0); [torus((0,0,z),r,.05,G) for z,r in((.35,1.72),(5.02,1.27),(2.7,.24))]; m=mat('#fff0dc',.6,0,emit='#ffcf9a',es=.55); lathe([(1.15,5.05),(1.75,6.4),(1.75,7.4),(1.25,8.5)],(0,0,0),m,6,0)
    for i in range(6): a=i*PI/3; tube([(r*math.cos(a),r*math.sin(a),z) for r,z in((1.2,5.05),(1.8,6.4),(1.8,7.4),(1.3,8.5))],.07,K,smoothc=False)
    lathe([(0,8.5),(1.35,8.5),(1.38,8.7),(.9,8.85),(0,8.9)],(0,0,0),K,6,0); torus((0,0,8.68),1.36,.04,G); ball((0,0,9.1),.22,G); P1=soft('#f29ab8'); B=wood('#2a1a1c','#6a4640',.7,'z'); tube([(-.9,-1.58,5.6),(-.2,-1.65,6.5),(.8,-1.6,7.5)],.06,B); [flower5((x,-1.75,z),r,P1,mat('#d05a80',.5)) for x,z,r in((-.7,5.9,.3),(-.15,6.7,.36),(.45,7.05,.3),(.8,7.65,.26),(-.6,6.7,.24))]; [rope((s*1.5,-.7,8.6),(s*1.6,-.9,6.6),.05,mat('#a02440',.6)) for s in(-1,1)]; [tassel(s*1.6,-.9,6.6,1.6,mat('#a02440',.6)) for s in(-1,1)]; point((0,-3,6.6),50,'#ffc080',.5)
def hanami_basket():
    G=metal('gold'); W=noise_mat('#7a5634','#c29a68',2,.7,.6,(9,9,9)); [rope((0,0,10.2),(1.9*math.cos(a),1.9*math.sin(a),5.0),.04,CORD()) for a in(-.5,PI+.5,PI/2)]; [torus((0,0,3.3+.28*i),1.25+.13*i,.17,W) for i in range(7)]; lathe([(0,3.2),(1.3,3.2)],(0,0,0),W,32,0); [tube([((1.27+.13*j)*1.06*math.cos(a),(1.27+.13*j)*1.06*math.sin(a),3.2+.28*j) for j in range(7)],.06,W) for a in[i*PI/10 for i in range(20)]]
    M=[soft('#f8c4d6'),soft('#fbdde8'),soft('#f0a4c0')]; C=mat('#c84a78',.5); L=LEAF()
    for i in range(64): a=random.uniform(0,6.28); r=random.uniform(0,2.0); flower5((r*math.cos(a),r*math.sin(a)*.8-.35,5.35+1.2*math.cos(r*.7)+random.gauss(0,.12)),random.uniform(.36,.52),random.choice(M),C,5,(PI/2-.5+random.uniform(-.4,.3),0,random.uniform(-.6,.6)))
    for x in(-1.9,-1.1,1.2,2.0):
        Q=[(x*.8,-1.2,5.2),(x*1.15,-1.6,4.2),(x*1.2,-1.6,1.9+abs(x)*.4)]; tube(Q,.05,mat('#5a3a34',.7)); [flower5((x*1.17+random.gauss(0,.12),-1.75,4.7-t*2.6),.3,random.choice(M),C) for t in(.1,.28,.46,.64,.82,1.0)]
    ribbon(None,0,3.1,.33,('#8a5ab0','#c0a0e8')).location.y=-2.0
def hanami_dango():
    P_=mat('#5a7a9a',.14,0,Coat_Weight=1.); lathe([(0,.1),(2.0,.1),(2.1,.3),(3.9,.7),(4.0,.9),(3.8,.95),(0,.55)],(0,0,0),mat('#33437e',.14,0,Coat_Weight=1.),72,1); torus((0,0,.92),3.92,.06,metal('gold')); W=wood('#b0824e','#e6c290',.5,'z')
    for i,x in enumerate((-1.9,0,1.9)):
        t=(-.12,0,.12)[i]; f=lambda h:(x+math.sin(t)*h,-.2,1.0+h); tube([f(-.1),f(7.2)],.1,W,smoothc=False); [ball(f(h),1.02,soft(c,.4),(1,1,.95)) for h,c in((1.6,'#a8cf8a'),(3.5,'#fff6ea'),(5.4,'#f6b0c6'))]
    F=soft('#f8c4d6'); [flower5((x,-2.7,1.15),.5,F,mat('#c84a78',.5),5,(.9,0,r)) for x,r in((-2.4,0),(2.0,.6))]; leaf((.6,-2.7,1.05),1.6,.25,LEAF(),.4,.9)
def tsuyu_teru():
    rope((0,0,7.6),(0,0,10.2),.04,CORD()); W=cloth('#dcdcf2','#ffffff',rough=.8,weave=30,sheen='#ffffff'); n=12; pr=[(0,8.0)]+[(1.5*math.sin(t),6.55+1.5*math.cos(t)) for t in(.35,.7,1.05,1.4,1.75,2.1,2.4,2.62)]+[(.78,5.05),(1.05,4.3),(1.55,3.3),(2.15,2.2),(2.45,1.6)]; lathe(pr,(0,0,0),W,96,1)
    vs=[];q=144
    for j in range(13):
        v=j/12
        for i in range(q): a=2*PI*i/q; r=.8+1.75*v**.85; r*=1+(.13*v)*math.cos(a*n); vs.append((r*math.cos(a),r*math.sin(a),5.0-3.6*v-.22*v*math.cos(a*n)))
    mesh(vs,[(j*q+i,j*q+(i+1)%q,(j+1)*q+(i+1)%q,(j+1)*q+i) for j in range(12) for i in range(q)],W,True); torus((0,0,5.02),.86,.13,mat('#7a58b4',.5)); ribbon(None,0,5.0,.36,('#5a3f94','#9a7ad4')).location.y=-1.0; face(0,-1.47,6.55,1.15); plate([crescent(.45)],.08,metal('gold'),1.1,2.9,-2.0,1,.02); D=glassy('#a8ccff',.6)
    for x,z in((-2.3,6.9),(2.35,6.2),(-2.5,4.2),(2.55,4.0)): lathe([(0,.6),(.08,.35),(.2,.08),(.17,-.1),(0,-.18)],(x,-.3,z),D,20,1)
def tsuyu_frog():
    F=noise_mat('#4f9a5a','#8fd080',1.5,.3,.05); Bm=soft('#e8f4c8',.4); L=noise_mat('#2f6a4c','#5fa878',2,.45,.15); lathe([(0,.25),(3.6,.35),(3.8,.5),(3.6,.55),(0,.4)],(0,0,0),L,64,1); ball((0,0,2.0),1.75,F,(1.05,.95,.95)); ball((0,-.75,1.9),1.3,Bm,(1,.8,1)); ball((0,-.2,4.05),1.75,F,(1.2,.95,.8)); [ball((s*1.05,-.5,5.2),.68,F) for s in(-1,1)]; K=mat('#1c1420',.15,0,Coat_Weight=1.)
    for s in(-1,1): ball((s*1.05,-.95,5.25),.42,mat('#fffbe8',.2,0,Coat_Weight=1.),(1,.6,1)); ball((s*1.02,-1.17,5.24),.25,K,(1,.5,1.1)); ball((s*.95,-1.3,5.34),.07,mat('#ffffff',.2),seg=10); ball((s*1.5,-1.35,3.95),.28,mat('#f2a0a0',.8),(1,.4,.7),seg=14); ball((s*1.7,-.9,.85),.85,F,(1.1,1.2,.55)); [ball((s*1.7+d,-1.85,.6),.2,F,seg=12) for d in(-.4,0,.4)]
    tube([(-1.1,-1.63,3.85),(-.5,-1.87,3.6),(.0,-1.9,3.72),(.5,-1.87,3.6),(1.1,-1.63,3.85)],.055,K); tube([(1.3,-1.0,2.5),(1.9,-1.5,3.0),(2.2,-1.5,3.4)],.27,F); G=metal('gold'); tube([(2.25,-1.6,2.3),(2.25,-1.6,8.0)],.08,G); n=8; vs=[(2.0,-.9,9.35)]; q=64
    U=cloth('#5a3f94','#8f70cc',T('m-stars'),METAL['gold'],(2.0,2.0),rough=.4,weave=40)
    with made() as g:
        vs=[]
        for j in range(17):
            v=j/16
            for i in range(q): a=2*PI*i/q; r=3.1*math.sin(v*1.35)/math.sin(1.35); d=abs(math.sin(a*n/2)); vs.append((r*math.cos(a)*(1-.03*(1-d)),r*math.sin(a),2.0*(math.cos(v*1.35)-math.cos(1.35))/(1-math.cos(1.35))+.18*v*v*(1-d)*-1+.0))
        mesh(vs,[(j*q+i,j*q+(i+1)%q,(j+1)*q+(i+1)%q,(j+1)*q+i) for j in range(16) for i in range(q)],U,True).modifiers.new('s','SOLIDIFY').thickness=.05; ball((0,0,2.1),.15,G)
    group(g.objs,(1.0,-.6,7.1),(.12,.14,0),.95)
def tana_fuki():
    G=metal('gold'); rope((0,0,9.2),(0,0,10.2),.03,CORD()); ball((0,0,8.1),1.25,mat('#4a3a8c',.8)); C=[soft(c) for c in('#f2a9c4','#fbeec0','#b79be8','#8fb4ee')]
    for i in range(80):
        t=(i+.5)/80; ph=math.acos(1-2*t); th=i*2.4; d=Vector((math.sin(ph)*math.cos(th),math.sin(ph)*math.sin(th),math.cos(ph)))
        if d.y<.4: flower5(tuple(Vector((0,0,8.1))+d*1.35),.36,C[i%4],G,5,tuple(d.to_track_quat('Z','Y').to_euler()))
    torus((0,0,6.75),1.45,.1,G); P1=['#e88aac','#f4d888','#a684dc','#7aa4ea','#8fd0a8']
    for i in range(20):
        a=2*PI*i/20; x,y=1.42*math.cos(a),1.42*math.sin(a); L=random.uniform(4.4,5.4); vs=[]; tx,ty=-math.sin(a)*.2,math.cos(a)*.2; ph=random.uniform(0,6)
        for j in range(25): v=j/24; w=.2*v*math.sin(v*7+ph); cx,cy=x*(1+.12*v)+w*math.cos(a),y*(1+.12*v)+w*math.sin(a); vs+=[(cx-tx,cy-ty,6.75-L*v),(cx+tx,cy+ty,6.75-L*v)]
        mesh(vs,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(24)],soft(P1[i%5],.6),True)
    [star3(x,z,.27,GLOW()).__setattr__('location',(x,-1.9,z)) for x,z in((-.8,5.2),(.6,4.2),(-.2,3.0))]
def tana_jar():
    G=metal('gold'); lathe([(0,.15),(2.2,.15),(2.5,.45),(2.55,4.6),(2.2,5.6),(1.5,6.2),(1.45,6.8),(1.6,6.95),(1.5,7.0)],(0,0,0),glassy('#cfe0ff',.22),64,1); lathe([(0,7.9),(1.1,7.85),(1.35,7.3),(1.3,6.6),(0,6.6)],(0,0,0),noise_mat('#8a6440','#c89c6a',6,.9,.5),32,1); torus((0,0,6.45),1.52,.09,G); I=[mat(c,.5,0,emit=c,es=.55) for c in('#ffe7a0','#a8c8ff','#d8b8ff','#ffffff')]
    for i in range(3): lathe([(0,.35+i*1.3),(2.38,.35+i*1.3),(2.38,.35+i*1.3+1.3),(0,.35+i*1.3+1.3)],(0,0,0),mat(('#1c1f5a','#3a3690','#6a58b8')[i],.35,0,emit=('#1c1f5a','#3a3690','#6a58b8')[i],es=.25,Alpha=.85),48,0)
    for i in range(110): t=random.uniform(-1,1); x=t*2.2; z=2.4+t*1.35+random.gauss(0,.35); y=-math.sqrt(max(.05,2.42**2-x*x)); (star3(x,z,random.uniform(.13,.24),I[i%4],.05).__setattr__('location',(x,y,z)) if i%5==0 else ball((x,y,z),random.uniform(.03,.08),I[i%4],seg=8))
    ribbon(None,0,6.0,.42,('#33437e','#7a9ae0')).location.y=-1.9; rope((1.2,-1.8,5.7),(1.9,-2.5,4.4),.03,G); plate([[(-.4,0),(.4,0),(.4,-1.6),(-.4,-1.6)]],.05,noise_mat('#efd48a','#fbeec0',2,.8),1.95,4.4,-2.65,1,.01); emblem('star',1.95,3.7,.25,G,-2.72,.04)
def matsuri_furin():
    G=metal('gold'); rope((0,0,8.4),(0,0,10.2),.03,CORD()); ball((0,0,8.45),.2,mat('#a02440',.4)); lathe([(.3,8.2),(1.1,8.05),(1.85,7.3),(2.05,6.3),(1.85,5.5),(1.7,5.35),(1.75,5.3)],(0,0,0),glassy('#c4e4ff',.32),64,1); torus((0,0,5.33),1.73,.06,mat('#7ab4f0',.1,0,Coat_Weight=1.)); R=mat('#e0384a',.2,0,Coat_Weight=1.)
    def fish(x,y,z,k,d,m): ball((x,y,z),.42*k,m,(1.35,.35,.85)); [ball((x-d*(.75+.12*e)*k,y,z+.22*e*k),.3*k,m,(1.2,.15,.5),(0,d*e*.6,0),16) for e in(-1,1)]; ball((x+d*.32*k,y-.14*k,z+.08*k),.06*k,mat('#1c1420',.2),seg=10)
    fish(-.45,-1.95,6.9,1.05,1,R); fish(.65,-1.9,6.0,.85,-1,mat('#f28a3a',.2,0,Coat_Weight=1.)); [tube([(-1.5+i*.75,-1.65-.25*(1-abs(i-2)/2),5.7+.1*(i%2)),(-1.15+i*.75,-1.7-.25*(1-abs(i-1.5)/2),5.82)],.035,mat('#4a8ae0',.3)) for i in range(4)]
    rope((0,0,8.1),(0,0,4.1),.025,CORD()); ball((0,0,5.2),.3,mat('#7ab4f0',.1,0,Coat_Weight=1.)); plate([[(-.65,0),(.65,0),(.65,-3.0),(-.65,-3.0)]],.05,noise_mat('#e4dcf6','#ffffff',2,.8),0,4.1,0,1,.01); emblem('moon',0,3.2,.42,G,-.06,.04); [tube([(-.45,-.06,2.1+i*.28),(-.15,-.06,2.2+i*.28),(.15,-.06,2.1+i*.28),(.45,-.06,2.2+i*.28)],.035,mat('#4a8ae0',.4)) for i in range(2)]; tassel(0,0,1.0,.9,mat('#a02440',.6))
def matsuri_bowl():
    G=metal('gold'); lathe([(0,.1),(1.7,.1),(1.85,.3),(0,.35)],(0,0,0),G,48,1); lathe([(0,.35),(1.6,.35),(2.9,1.3),(3.35,2.9),(3.0,4.5),(2.3,5.5),(2.35,5.8),(2.6,6.1)],(0,0,0),glassy('#d8ecff',.1),72,1); vs=[]; q=120
    for i in range(q): a=2*PI*i/q; r=2.65+.22*math.sin(a*10); vs+=[(2.3*math.cos(a),2.3*math.sin(a),5.65),(r*math.cos(a),r*math.sin(a),6.15+.22*math.sin(a*10))]
    mesh(vs,[(2*i,2*((i+1)%q),2*((i+1)%q)+1,2*i+1) for i in range(q)],mat('#6aa8f0',.1,0,Coat_Weight=1.,Alpha=.7),True); lathe([(0,.45),(1.55,.45),(2.78,1.35),(3.2,2.9),(2.95,4.35),(0,4.35)],(0,0,0),mat('#8ec4f0',.1,0,Alpha=.1,emit='#7ab4f0',es=.1),64,1); [ball((random.uniform(-1.9,1.9),random.uniform(-1.6,.6),.75+random.uniform(0,.2)),.24,mat(random.choice(('#c8d8f4','#a8b8e8','#ffffff','#d8c0f4')),.2),(1.2,1,.7),seg=14) for i in range(34)]
    W_=mat('#4f9a5a',.5); [tube([(x,.5,.8),(x+.3,.4,2.0),(x-.2,.5,3.1),(x+.15,.5,3.9)],.1,W_,taper=(1,1,.8,.3)) for x in(-2.0,-1.6,1.9)]
    def fish(x,y,z,k,d,c):
        m=noise_mat(c,mixhex(c,'#ffd0a0',.4),1,.25,.03); ball((x,y,z),.62*k,m,(1.3,.7,.9)); [ball((x-d*(1.15+.1*abs(e))*k,y+.05,z+.3*e*k),.55*k,m,(1.15,.12,.45),(0,d*e*.55,0),20) for e in(-1,0,1)]; ball((x,y,z+.55*k),.3*k,m,(1.2,.15,.8),seg=14); ball((x+d*.52*k,y-.36*k,z+.12*k),.11*k,mat('#ffffff',.2),seg=12); ball((x+d*.55*k,y-.44*k,z+.12*k),.065*k,mat('#1c1420',.2),seg=10)
    fish(-.7,-1.5,3.2,1.05,1,'#d8283c'); fish(1.15,-1.2,2.1,.85,-1,'#f07828'); [ball((x,-1.7,z),r,mat('#ffffff',.1,0,Alpha=.6),seg=12) for x,z,r in((.55,3.5,.1),(.7,3.8,.13),(.6,4.1,.08))]
def merdeka_tumpeng():
    lathe([(0,.1),(2.0,.1),(2.2,.3),(4.1,.75),(4.25,1.0),(4.05,1.05),(0,.7)],(0,0,0),noise_mat('#8a6236','#d0a468',5,.7,.5),72,1); [leaf((0,-.2,1.05),4.0,a,noise_mat('#2f7a42','#6ab860',2,.35,.15),.34,.35) for a in(.12,.42,2.72,3.02)]; m=noise_mat('#e8b020','#ffd858',9,.6,.5); lathe([(0,7.7),(.28,7.5),(2.15,1.6),(2.1,1.1),(0,1.1)],(0,-.1,0),m,72,1); lathe([(0,8.15),(.34,7.0),(.55,6.6),(.5,6.55),(0,7.0)],(0,-.1,0),noise_mat('#2f7a42','#6ab860',2,.35,.15),24,0); R=mat('#d8343c',.35,0,Coat_Weight=.4)
    for a in range(12):
        t=a*PI/6+PI/12; x,y=2.85*math.cos(t),2.5*math.sin(t)-.1; k=a%4
        if k==0: ball((x,y,1.45),.55,mat('#fff8ec',.4),(1.2,.9,.8)); ball((x,y-.25,1.62),.3,mat('#f6b030',.4),(1,.8,.7))
        elif k==1: [ball((x+dx,y,1.35+dz),.33,noise_mat('#8a4a24','#c8803c',4,.5,.4),seg=16) for dx,dz in((-.3,0),(.3,0),(0,.35))]
        elif k==2: [cube((x+.15*i-.3,y+.1*i,1.4+.05*i),(.16,.5,.6),noise_mat('#5a9a4a','#c4e090',3,.4),.04) for i in range(5)]
        else: flower5((x,y-.1,1.6),.5,R,mat('#f6d060',.5),6,(.7,0,0))
    W=wood('#b0824e','#e6c290',.5,'z'); tube([(.0,-.1,7.6),(.0,-.1,9.7)],.05,W,smoothc=False); [cube((.62,-.1,z),(1.2,.05,.4),mt,.01) for z,mt in((9.45,mat('#d8343c',.7)),(9.05,mat('#fffaf4',.7)))]
def merdeka_angklung():
    B=noise_mat('#a8783c','#e4bc7c',1,.35,.08,(3,3,.3)); D=mat('#4a2c18',.6); R=mat('#c8303a',.6); W_=mat('#fff6ee',.7)
    for z,r in((1.0,.17),(8.6,.17)): tube([(-3.7,0,z),(3.7,0,z)],r,B,smoothc=False)
    [tube([(x,.0,.6),(x,.0,9.1)],.16,B,smoothc=False) for x in(-3.4,3.4,.95)]; tube([(-3.4,0,5.0),(.95,0,5.0)],.1,B,smoothc=False)
    for x,h,r in((-2.2,6.6,.52),(-.35,5.5,.45),(2.15,4.6,.4)):
        lathe([(0,1.35),(r,1.35),(r*1.03,1.45),(r,1.6),(r,h*.62),(r*.98,h*.62+.05)],(x,-.1,0),B,40,0); vs=[]; n=24
        for i in range(n+1): a=PI*i/n; vs+=[(x+r*math.cos(a),-.1+r*math.sin(a),1.4),(x+r*math.cos(a),-.1+r*math.sin(a),1.4+h)]
        mesh(vs,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],B,True).modifiers.new('s','SOLIDIFY').thickness=.08; tube([(x-r*.9,-.05,1.4+h),(x,.35,1.4+h+.45),(x+r*.9,-.05,1.4+h)],.06,B); [torus((x,-.1,z),r*1.04,.05,D,seg=40) for z in(1.75,h*.55)]
    [torus((x,0,z),.2,.07,(R if (i+j)%2 else W_),seg=24) for i,x in enumerate((-3.4,.95,3.4)) for j,z in enumerate((8.25,8.1,7.95,1.35,1.5))]; ribbon(None,-3.4,8.9,.32,('#a81c2c','#d8343c')).location.y=-.3; ribbon(None,3.4,8.9,.32,('#d8d0d0','#fffaf6')).location.y=-.3
def tsuki_usagi():
    W_=noise_mat('#e4def0','#ffffff',8,.85,.3,sheen='#ffffff'); P1=soft('#f4b8c4'); ball((0,.2,2.1),2.1,W_,(1.05,1,.98)); ball((0,-.55,4.75),1.6,W_,(1.08,.95,.95)); [(ball((s*.62,-.2,7.2),.52,W_,(.85,.6,2.6),(0,s*.13,0)),ball((s*.62,-.48,7.15),.32,P1,(.8,.35,2.6),(0,s*.13,0))) for s in(-1,1)]; R=mat('#7a1c34',.12,0,Coat_Weight=1.); face(0,-2.02,4.85,1.25,R,gap=.55); [ball((s*1.15,-1.55,1.0),.62,W_,(.9,1.2,.65)) for s in(-1,1)]; [ball((s*1.0,-1.75,2.75),.5,W_,(1.2,1,.8)) for s in(-1,1)]; ball((0,-2.3,2.85),.75,GLOW('#fff0c0','#ffe3a0',.35)); ball((0,-.2,3.65),1.0,cloth('#33437e','#5a70c0',T('m-stars'),METAL['gold'],(1.4,1.4),rough=.7),(1.35,1.2,.35)); ribbon(None,0,3.6,.33,('#5a3f94','#9a7ad4')).location.y=-1.45; [ball((x,-1.3,.5),.5,soft('#fff8ec',.4)) for x in(2.4,3.3)]; ball((2.85,-1.35,1.25),.5,soft('#fff8ec',.4)); plate([crescent(.4)],.08,metal('gold'),.95,5.95,-1.35,1,.02)
def tsuki_window():
    W=wood('#2a1622','#6a4256',.3); G=metal('gold'); torus((0,0,5.2),3.75,.36,W,UP,96); torus((0,-.32,5.2),3.5,.06,G,UP,96); o=lathe([(0,0),(3.55,0)],(0,.15,5.2),mat('#1c1f58',.8,0,emit='#1c1f58',es=.5),72,0); o.rotation_euler=UP; ball((.7,.0,6.1),1.75,GLOW('#fff0c0','#ffe3a0',.55),(1,.06,1)); [ball((.7+dx,-.12,6.1+dz),r,mat('#e8cf90',.8),(1,.1,1),seg=20) for dx,dz,r in((-.6,.4,.32),(.5,-.5,.42),(.3,.75,.2),(-.4,-.7,.2))]; F=noise_mat('#c8b078','#f2e4bc',4,.9,.3); S=mat('#b89a5a',.7)
    for x,h,b in((-2.4,3.6,.9),(-1.7,4.6,1.0),(-1.0,3.3,1.0),(-2.0,2.6,.7)):
        z0=2.2; tube([(x,-.3,z0),(x+.15,-.35,z0+h*.5),(x+b*.4,-.35,z0+h*.8)],.045,S)
        for i in range(24): t=i/23; a=(x+.15+(b*.4-.15)*t,-.35,z0+h*.55+h*.28*t); s=random.choice((-1,1)); l=random.uniform(.6,1.0)*(1-.3*t); tube([a,(a[0]+b*.2+s*l*.2,-.4,a[2]+l*.6),(a[0]+b*.55+s*l*.3,-.42,a[2]+l*.65)],.03,F,taper=(1,1.2,.5))
    C=mat('#7a74b4',.9,0,emit='#5a54a0',es=.3); [ball((x,-.2,z),r,C,(1.9,.12,.55)) for x,z,r in((1.6,4.3,.75),(2.3,4.0,.6),(-.2,3.6,.6))]; tube([(-3.0,-.35,2.95),(0,-.4,2.75),(3.0,-.35,2.95)],.1,W); W2=mat('#ffffff',.8)
    [(ball((x,-.55,3.35),.42,W2,(1.15,.7,.85)),ball((x-d*.38,-.6,3.75),.27,W2),[ball((x-d*(.38+.1*e),-.55,4.12),.09,W2,(1,.7,2.6),(0,e*.15,0),12) for e in(-1,1)]) for x,d in((.6,1),(1.7,-1))]; [tassel(s*1.2,0,1.25,1.5,mat('#5a3f94',.6)) for s in()]
def batik_gunungan():
    G=metal('gold',.3); W=wood('#5a3420','#9a683c',.5,'z'); R=[(0,9.9),(.35,8.9),(1.0,7.7),(1.9,6.5),(2.65,5.2),(2.95,4.0),(2.75,3.0),(2.2,2.35),(1.6,2.1)]; P1=[(x,z) for x,z in R]+[(-x,z) for x,z in R[::-1][:-1]]; import_c=lambda k,dz:[(x*k,(z-4.6)*k+4.6+dz) for x,z in P1]; plate([P1],.16,noise_mat('#6a2230','#a03a44',1.5,.5,.1),0,0,0,1,.03); plate([P1,import_c(.93,0)],.26,G,0,0,0,1,.02); plate([import_c(.86,0),import_c(.84,0)],.24,G,0,0,0,1,.005); tube([(0,-.05,.2),(0,-.05,9.0)],.09,W,smoothc=False); tube([(0,-.2,2.4),(0,-.25,7.9)],.13,G,taper=(1.4,.4))
    for s in(-1,1):
        for z,l,k in((3.6,1.75,1.0),(4.7,1.7,.95),(5.7,1.25,.8),(6.6,.8,.6)): tube([(0,-.22,z-.4),(s*l*.6,-.24,z+.05),(s*l,-.24,z+.0),(s*l*1.02,-.24,z-.35*k),(s*l*.78,-.24,z-.32*k)],.055,G); [ball((s*l*t,-.2,z+.2+.12*(i%2)),.17*k,mat(('#3f8a6a','#e0a040','#4a6ac0')[i%3],.4),(1.3,.5,.8),seg=12) for i,t in enumerate((.3,.55,.85))]
        tube([(s*.35,-.24,2.5),(s*1.2,-.26,2.6),(s*1.9,-.24,3.0),(s*1.75,-.24,3.3)],.07,G)
    emblem('moon',0,8.0,.42,GLOW(),-.2,.08); cube((0,-.25,2.95),(1.0,.2,.85),mat('#33437e',.5),.03); plate([[(-.75,0),(0,.65),(.75,0)]],.14,G,0,3.38,-.28,1,.02); cube((0,-.37,2.85),(.3,.08,.55),GLOW(),.01); lathe([(0,.1),(1.9,.1),(2.0,.4),(1.6,.75),(0,.85)],(0,0,0),W,48,1); torus((0,0,.4),1.98,.06,G)
def batik_canting():
    G=metal('gold'); Cu=noise_mat('#a85a2c','#e8a068',2,.25,.05,metal=1); lathe([(0,.1),(1.9,.1),(2.5,.6),(2.75,1.5),(2.6,2.2),(2.85,2.45),(2.7,2.5),(2.4,2.2),(0,1.9)],(-1.0,0,0),noise_mat('#5a4a5c','#8a7a90',3,.7,.4),64,1); lathe([(0,2.05),(2.38,2.05)],(-1.0,0,0),mat('#d89a3c',.12,0,Coat_Weight=1.,emit='#c87a20',es=.25),48,0); [ball((-1.0+x,y,2.05),r,mat('#f0c070',.1,0,Coat_Weight=1.),(1,1,.25),seg=14) for x,y,r in((-.8,-.6,.25),(.6,-.9,.18),(.2,.5,.3))]
    d=Vector((.62,0,.78)).normalized(); o=Vector((-1.0,-.5,2.7)); W=wood('#8a5a34','#d0a070',.4); tube([tuple(o+d*t) for t in(.7,3.0,6.6)],.2,W,taper=(.8,1.15,.75)); b=o+d*.3; ball(tuple(b),.62,Cu,(1.1,.9,.85)); torus(tuple(b+Vector((0,0,.4))),.42,.06,Cu); tube([tuple(b+Vector((-.45,0,-.05))),tuple(b+Vector((-.95,0,-.0))),tuple(b+Vector((-1.15,0,-.35)))],.08,Cu,taper=(1.2,.9,.6)); torus(tuple(o+d*1.0),.24,.06,G,(0,.67,0))
    F=cloth('#1c2c5c','#34508c',T('m-kawung'),'#f0e2c0',(1.7,1.7),rough=.85,weave=26,foil_metal=0,sheen='#b8c8ff',axes='xz'); lathe([(0,0),(1.0,0),(1.05,.1),(1.05,3.9),(1.0,4.0),(.55,4.0),(.5,3.8),(0,3.8)],(3.0,.4,.1),F,48,0); tube([(3.0,-.68,.2),(3.02,-.72,2.0),(3.0,-.68,3.95)],.04,mat('#f0e2c0',.7)); torus((3.0,.4,2.1),1.1,.09,G); ribbon(None,3.0,2.1,.28,('#8a5a2c','#d0a060')).location.y=-.85
def hw_bats():
    G=metal('gold'); K=noise_mat('#1c1430','#3a2c5c',3,.7,.2,sheen='#8a6ae0'); rope((0,0,8.7),(0,0,10.2),.03,CORD()); plate([crescent(1.3)],.3,GLOW(),.1,7.7,0,1,.08)
    def bat(x,z,k,y=0):
        W=[(0,.2),(.5,.55),(1.1,.95),(1.9,.75),(1.75,.35),(1.65,-.1),(1.3,.12),(1.0,-.25),(.7,.0),(.4,-.35),(0,-.2)]; 
        for s in(-1,1): plate([[(s*a*k,b*k) for a,b in W]],.06,K,x,z,y,1,.01).rotation_euler=(PI/2,0,s*-.25)
        ball((x,y-.05,z),.42*k,K,(.85,.8,1.05)); [plate([[(-.12*k,0),(.12*k,0),(s*.06*k,.36*k)]],.1,K,x+s*.2*k,z+.32*k,y-.05,1,.02) for s in(-1,1)]; [ball((x+s*.15*k,y-.38*k,z+.08*k),.075*k,emit('#ffd76a',1.6),seg=10) for s in(-1,1)]; [plate([[(-.04*k,0),(.04*k,0),(0,-.12*k)]],.03,mat('#ffffff',.4),x+s*.07*k,z-.12*k,y-.38*k,1,0) for s in(-1,1)]
    for x,z,k in((-1.25,5.4,.88),(1.25,4.5,.88),(-.7,2.9,.8)): rope((x,0,7.6),(x,0,z+.3),.015,CORD()); bat(x,z,k)
    tube([(-1.9,0,7.4),(0,0,7.0),(1.9,0,7.4)],.07,wood('#2a1a1c','#6a4640',.7)); [(rope((x,0,7.25),(x,0,z),.015,CORD()),star3(x,z,.28,GLOW('#ffc890','#f08a32',.6))) for x,z in((1.8,6.3),(-1.9,3.8),(.9,2.5),(0,5.9))]; O=noise_mat('#c0541a','#f08c34',1.2,.32,.12); rope((1.7,0,7.3),(1.7,0,3.2),.015,CORD()); [ball((1.7+.2*math.cos(a),.2*math.sin(a),2.8),.38,O,(.7,.7,.9)) for a in[i*PI/3 for i in range(6)]]; tube([(1.7,0,3.1),(1.75,0,3.4)],.07,mat('#5a8a4c',.6))
def hw_cauldron():
    K=noise_mat('#1a1622','#3c3448',3,.4,.35,metal=.6); G=metal('gold'); [tube([(1.9*math.cos(a),1.9*math.sin(a),1.4),(2.2*math.cos(a),2.2*math.sin(a),.2)],.28,K,taper=(1.2,.7)) for a in(-.9,PI+.9,PI/2)]; lathe([(0,.8),(1.6,.9),(2.8,1.9),(3.1,3.2),(2.75,4.5),(2.55,4.8),(2.95,5.1),(2.95,5.35),(2.6,5.35),(2.4,4.9),(0,4.8)],(0,0,0),K,72,1); torus((0,0,5.25),2.93,.12,G); emblem('moon',0,3.1,.85,G,-3.08,.08); [torus((s*3.1,0,4.1),.55,.12,G,(0,PI/2,0)) for s in(-1,1)]
    P1=mat('#8a4fe0',.12,0,emit='#8a4fe0',es=.6,Coat_Weight=1.); lathe([(0,5.2),(2.5,5.15)],(0,0,0),P1,48,0); Q=mat('#b48af6',.08,0,emit='#a06af0',es=.5,Coat_Weight=1.); [ball((x,y,z),r,Q,seg=24) for x,y,z,r in((-1.4,-1.0,5.35,.6),(-.3,-1.6,5.4,.5),(.9,-1.2,5.45,.75),(1.7,-.6,5.3,.5),(.1,-.3,5.7,.7),(-.9,.2,5.5,.55),(-1.0,-.6,7.0,.32),(.6,-.5,7.7,.24),(.1,-.4,8.7,.17),(1.3,-.4,6.9,.2))]; [tube([(x,-2.9,5.2),(x,-3.05,4.6),(x,-3.05,z)],.17,Q,taper=(1.2,1,1.25)) for x,z in((-.95,3.9),(1.35,4.2))]; [star3(x,z,r,GLOW()) for x,z,r in((-1.9,7.9,.3),(1.9,8.2,.36),(-.6,9.3,.22))]; W=wood('#5a3a28','#a07048',.5,'z'); tube([(1.0,.5,5.2),(2.6,.6,9.0)],.17,W); point((0,-3.5,7),40,'#a070ff',.6)
def sp_balloons():
    G=metal('gold'); C=[('#b89af0',0,8.0,-.3),('#f2b0cc',-1.95,7.1,0),('#8fb0f4',1.95,7.2,0),('#fbe6ac',-.95,5.7,-.9),('#dcc8ff',1.1,5.6,-.9)]; knot=(0,-.2,1.5)
    for c,x,z,y in C: m=mat(c,.12,0,Coat_Weight=1.,Subsurface_Weight=.25,Subsurface_Scale=.3); lathe([(0,1.55),(.75,1.4),(1.2,.75),(1.25,.05),(.95,-.75),(.4,-1.35),(.1,-1.55),(.2,-1.72),(0,-1.7)],(x,y,z),m,48,1); tube([(x,y,z-1.7),(x*.55,y*.6,(z+1.3)/2.4),knot],.022,G); tube([(x-.75,y-.92,z+.35),(x-.6,y-.93,z+.8),(x-.3,y-.88,z+1.1)],.06,mat('#ffffff',.3,0,emit='#ffffff',es=.4),taper=(.3,1,.3))
    [emblem(e,x,z,.55,G,y-1.24,.05) for e,(c,x,z,y) in zip(('moon','star','heart','spark','star'),C)]; cube((0,0,.75),(1.7,1.5,1.3),cloth('#4a3078','#7a58b4',T('m-stars'),METAL['gold'],(1.4,1.4),rough=.7),.05); [cube((0,0,.75),s,G,.02) for s in((.24,1.54,1.34),(1.74,.24,1.34))]; ribbon(None,0,1.65,.38,('#c89a44','#f0d08a')).location.y=-.3
def sp_gifts():
    G=metal('gold'); D=[((-1.25,.3,1.4),(3.4,2.8,2.7),('#4a3078','#7a58b4'),'m-stars','#efd08a'),((1.9,-.1,1.0),(2.4,2.2,1.9),('#d88aa8','#f8c8da'),'m-cstar','#ffffff'),((-.9,.1,3.75),(2.5,2.1,1.8),('#33437e','#6a88d4'),'m-cstar','#efd08a')]
    for (c,s,cl,p,f),rb in zip(D,(('#c89a44','#f0d08a'),('#7a58b4','#b79be8'),('#e4dcf6','#ffffff'))):
        m=cloth(*cl,T(p),f,(1.6,1.6),rough=.6,weave=30,axes='xz',foil_metal=0); R=cloth(*rb,rough=.45,weave=40); cube(c,s,m,.05); top=c[2]+s[2]/2; cube((c[0],c[1],top),(s[0]+.18,s[1]+.18,.5),m,.05); cube((c[0],c[1],c[2]+.03),(.42,s[1]+.1,s[2]+.02),R,.02); cube((c[0],c[1],top),(.44,s[1]+.24,.54),R,.02); cube((c[0],c[1],top),(s[0]+.24,.44,.54),R,.02); ribbon(None,c[0],top+.75,.42,rb).location.y=c[1]-.5
    rope((2.6,-1.3,1.9),(3.2,-1.9,1.1),.025,G); plate([[(-.38,0),(.38,0),(.38,-.95),(0,-1.2),(-.38,-.95)]],.06,mat('#fff4e0',.7),3.2,1.2,-2.0,1,.01); emblem('moon',3.2,.7,.24,G,-2.07,.03); [star3(x,z,r,GLOW()) for x,z,r in((1.7,5.4,.34),(2.7,4.2,.24),(-3.1,5.0,.28))]
SEASON2=[('decor-xm-snowman','shelf',xm_snowman),('decor-xm-dome','shelf',xm_dome),('decor-ny-hagoita','wall',ny_hagoita),('decor-ny-daruma','shelf',ny_daruma),('decor-vd-cushion','shelf',vd_cushion),('decor-h-vd-mobile','ceiling',vd_mobile),('decor-h-tsurushi','ceiling',hina_tsurushi),('decor-ev-bonbori','shelf',hina_bonbori),('decor-h-sakura','ceiling',hanami_basket),('decor-ev-sanshoku','shelf',hanami_dango),('decor-h-teru','ceiling',tsuyu_teru),('decor-ev-kaeru','shelf',tsuyu_frog),('decor-h-fuki','ceiling',tana_fuki),('decor-ev-milkyway','shelf',tana_jar),('decor-h-furin','ceiling',matsuri_furin),('decor-ev-kingyo','shelf',matsuri_bowl),('decor-ev-tumpeng','shelf',merdeka_tumpeng),('decor-ev-angklung','shelf',merdeka_angklung),('decor-ev-usagi','shelf',tsuki_usagi),('decor-ev-tsukimado','wall',tsuki_window),('decor-ev-gunungan','shelf',batik_gunungan),('decor-ev-canting','shelf',batik_canting),('decor-h-bats','ceiling',hw_bats),('decor-ev-cauldron','shelf',hw_cauldron),('decor-ev-balloon','shelf',sp_balloons),('decor-ev-gifts','shelf',sp_gifts)]
