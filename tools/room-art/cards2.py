# ---------- 単語カードの絵 その2: 部品セット（動物・人形・月の顔・箱とボール・矢印）。items.py が読みこむ ----------
INK=lambda: mat('#1a1018',.06,0,Coat_Weight=1.)
def on(c,R,sc=(1,1,1),e=.0): return lambda u,v:(c[0]+u*R*sc[0],c[1]-R*sc[1]*math.sqrt(max(0,1-u*u-v*v))-e,c[2]+v*R*sc[2])
def curve(p,pts_,r,m): return tube([p(u,v) for u,v in pts_],r,m)
def face(p,k,mood='smile',cheek='#f08a9a',sp=.34,v=.02,ink=None):
    """顔。p は on() の関数、k は大きさ。mood で目と口を変える"""
    I_=ink or INK(); W=emit('#ffffff',1.1); arc=lambda u0,v0,w,h,n=8:[(u0+w*(2*i/n-1),v0+h*(1-(2*i/n-1)**2)) for i in range(n+1)]; dot=lambda u,v_,r,m=I_,s=(1,.45,1.15): ball(p(u,v_),r*k,m,s,seg=20); t=.055*k
    for s in(-1,1):
        u=s*sp
        if mood in('smile','talk','hungry','hot','rindu','think','sick'): dot(u,v,.17); q=p(u-.03,v+.07); ball((q[0],q[1]-.1*k,q[2]),.055*k,W,seg=10)
        elif mood=='happy': curve(p,arc(u,v-.02,.13,.13),t,I_)
        elif mood in('sleep','bliss'): curve(p,arc(u,v,.14,-.1),t,I_)
        elif mood=='tired': dot(u,v,.17,s=(1,.45,.45)); curve(p,[(u-.15,v+.05),(u+.15,v+.05)],t*1.1,I_)
        elif mood=='bored': dot(u,v-.03,.15,s=(1,.45,.7)); curve(p,[(u-.16,v+.06),(u+.16,v+.06)],t,I_)
        elif mood=='sad': dot(u,v,.17); curve(p,[(u-s*.12,v+.25),(u+s*.12,v+.17)],t,I_)
        elif mood=='angry': dot(u,v,.16); curve(p,[(u-s*.15,v+.13),(u+s*.14,v+.27)],t*1.3,I_)
        elif mood=='scared': ball(p(u,v),.25*k,mat('#ffffff',.2),(1,.4,1.1),seg=20); q=p(u,v); ball((q[0],q[1]-.09*k,q[2]),.09*k,I_,(1,.5,1),seg=12); curve(p,[(u-s*.1,v+.32),(u+s*.12,v+.25)],t,I_)
        if cheek: ball(p(u*1.55,v-.2),.2*k,mat(cheek,.7,0,Alpha=.6),(1,.25,.65),seg=16)
    m={'smile':arc(0,-.25,.13,-.07),'happy':None,'sleep':arc(0,-.27,.07,-.03),'bliss':arc(0,-.25,.13,-.07),'tired':arc(0,-.33,.12,.05),'bored':[(-.13,-.29),(.13,-.27)],'sad':arc(0,-.36,.14,.09),'angry':arc(0,-.35,.14,.08),'rindu':arc(0,-.3,.08,.03),'think':[(-.06,-.28),(.12,-.26)],'sick':[(-.16,-.3),(-.08,-.25),(0,-.31),(.08,-.25),(.16,-.3)],'scared':[(-.2,-.33),(-.12,-.27),(-.04,-.34),(.04,-.27),(.12,-.34),(.2,-.28)]}.get(mood)
    if m: curve(p,m,t,I_)
    else:
        q=p(0,-.27); ball(q,.24*k,mat('#7a1c30',.4),(1.1,.4,.8),seg=24); ball((q[0],q[1]-.07*k,q[2]-.08*k),.13*k,mat('#f07a8a',.4),(1.1,.4,.6),seg=16)
def ellip(c,r,m,s=(1,1,1),rot=None,seg=40): return ball(c,r,m,s,rot,seg)
# ---- 動物 ----
def fur(a,b=None): return noise_mat(a,b or mixhex(a,'#ffffff',.25),3,.8,.25,sheen='#fff0e0')
def critter(x=0,k=1,main='#f0a860',belly='#fff0dc',ear='cat',tail='cat',stripes=None,muz=True,nose='#d0606a',mood='smile',collar='#7a4fd0',y=0):
    with made() as g:
        M=fur(main); B=fur(belly); N_=mat(nose,.2,0,Coat_Weight=.6); C_=(0,-.25,5.35); R=2.35; S=(1.12,.95,.95); p=on(C_,R,S,.02)
        ellip((0,.35,2.1),2.0,M,(1,.92,1.05)); ellip((0,-.55,2.0),1.45,B,(.85,.85,1.0)); [ellip((s*1.0,-1.35,.62),.68,M,(.95,1.25,.8),seg=24) for s in(-1,1)]; [tube([(s*1.35,-.7,3.0),(s*1.35,-1.45,1.9),(s*.75,-1.75,1.1)],.42,M,taper=(1,1,1.1)) for s in(-1,1)]
        ellip(C_,R,M,S)
        for s in(-1,1):
            if ear=='cat':
                for m_,q,dy in((M,1,0),(mat('#f0a0a8',.7),.62,-.3)): o=mesh([(-.85*q,0,0),(.85*q,0,0),(0,.4*q,0),(0,-.3*q,.3*q),(0,0,1.75*q)],[(0,3,4),(3,1,4),(1,2,4),(2,0,4)],m_,True,(s*1.5,-.25+dy,6.75)); o.rotation_euler=(0,s*.32,0); q_=o.modifiers.new('s','SUBSURF'); q_.levels=q_.render_levels=1
            elif ear=='round': ellip((s*1.95,-.05,7.05),.82,M,(1,.55,1)); ellip((s*1.95,-.42,7.02),.52,B,(1,.4,1))
            elif ear=='side': ellip((s*2.65,-.1,5.5),.95,M,(1,.5,1.05)); ellip((s*2.7,-.48,5.5),.6,B,(1,.4,1.05))
            elif ear=='flop': ellip((s*2.35,-.45,5.5),.85,fur(mixhex(main,'#5a3018',.55)),(.62,.5,1.75),(0,-s*.22,0))
            elif ear=='big': ellip((s*3.15,.1,5.5),1.75,M,(1,.22,1.15),(0,0,s*.25)); ellip((s*3.15,-.3,5.45),1.25,mat('#e8a8bc',.8),(1,.15,1.15),(0,0,s*.25))
        if ear=='side': ellip((0,-1.55,5.15),1.55,B,(1.12,.62,1.02))
        if muz: ellip(p(0,-.33),.82,B,(1.25,.6,.8)); q=p(0,-.2); ellip((q[0],q[1]-.42,q[2]),.27,N_,(1.25,.7,.8),seg=20); [tube([(0,q[1]-.5,q[2]-.2),(s*.2,q[1]-.5,q[2]-.45),(s*.5,q[1]-.38,q[2]-.38)],.045,INK()) for s in(-1,1)]
        if muz or ear=='big':
            for s in(-1,1): e=p(s*.36,.08); ball(e,.33,INK(),(1,.5,1.15)); ball((e[0]-.09,e[1]-.17,e[2]+.12),.1,emit('#ffffff',1.1),seg=10); ball(p(s*.6,-.17),.36,mat('#f08a9a',.7,0,Alpha=.55),(1,.25,.6),seg=16)
        if stripes:
            K=fur(stripes); [curve(p,pp,.13,K) for pp in ([(0,.55),(0,.88)],[(-.2,.6),(-.17,.85)],[(.2,.6),(.17,.85)],[(-.92,.1),(-.72,.08)],[(.92,.1),(.72,.08)],[(-.9,-.12),(-.72,-.1)],[(.9,-.12),(.72,-.1)])]
            [tube([(s*1.95,.05,z),(s*1.75,-.75,z+.05),(s*1.35,-1.25,z)],.13,K) for s in(-1,1) for z in(2.1,2.8)]
        if tail=='cat':
            t_=[(1.5,.9,1.0),(2.9,.6,1.0),(3.3,.4,2.4),(2.8,.3,3.5)]; tube(t_,.3,M); stripes and [ellip((a,b,c),.33,fur(stripes),(1,1,.5),(0,.4,0),seg=16) for a,b,c in((3.25,.45,1.9),(3.2,.4,2.7),(2.85,.3,3.4))]
        elif tail=='curl': ellip((1.75,.9,2.6),.95,B,(1,.8,1.1))
        elif tail=='long': tube([(1.4,.9,1.0),(3.1,.7,.8),(3.7,.5,2.2),(3.0,.4,3.1),(2.6,.4,2.5)],.2,M)
        if ear=='big':   # ゾウの鼻と牙
            tube([p(0,-.1),(0,-2.95,4.3),(.1,-3.1,3.0),(.7,-3.2,2.3),(1.35,-3.2,2.7)],.5,M,taper=(1.35,1.15,.95,.8,.7)); [tube([p(s*.27,-.42),(s*.85,-2.9,3.95),(s*.95,-3.1,4.05)],.17,mat('#fffaf0',.2,0,Coat_Weight=.6),taper=(1.2,.9,.4)) for s in(-1,1)]
        if collar: torus((0,-.02,3.55),1.42,.13,mat(collar,.5)); ball((0,-1.52,3.35),.24,metal('gold'))
    return group(g.objs,(x,y,0),(0,0,0),k)
def cd_hewan(): critter(-3.0,.6,'#f0a860','#fff0dc','cat',None,y=.5); critter(2.2,.6,'#9aa4c8','#c4cbe6','big',None,None,False,y=.5); critter(-.5,.68,'#fff6ea','#ffffff','flop',None,y=-1.2)
# ---- 人形 ----
SKIN={'l':'#f6d2b2','m':'#e2b088'}
def hairm(c): return noise_mat(mixhex(c,'#000000',.3),mixhex(c,'#ffffff',.12),1.2,.4,.3,(9,9,1.2),sheen='#cbb4f0')
def doll(x=0,k=1,cl='#5b3fa0',hair='#2a1c2e',style='bob',mood='smile',skin='m',acc=(),y=0,arms='down',cl2='#d9b866',rot=0):
    """積み木みたいな人形。style=short/bob/long/bun/hijab/bald  acc=glasses,tie,book,star,mic,pen,bag,cap,beard"""
    with made() as g:
        Sk=mat(SKIN[skin],.45,0,Subsurface_Weight=.25,Subsurface_Scale=.15); C=noise_mat(cl,mixhex(cl,'#ffffff',.15),3,.7,.15,sheen='#e0d0ff'); G=mat(cl2,.35,.6); H=hairm(hair); c=(0,-.05,5.5); R=1.85; p=on(c,R,(1.02,.95,.97),.02)
        lathe([(0,.1),(1.75,.1),(1.85,.25),(1.72,1.4),(1.35,2.8),(.95,3.7),(.6,4.05),(0,4.1)],(0,0,0),C,48); torus((0,0,.42),1.84,.07,G); ellip(c,R,Sk,(1.02,.95,.97))
        P_={'down':[(1.05,-.1,3.35),(1.75,-.45,2.5),(1.75,-.8,1.75)],'up':[(1.05,-.1,3.35),(2.1,-.4,3.6),(2.55,-.55,4.7)],'front':[(1.05,-.2,3.3),(1.55,-1.0,2.6),(.75,-1.75,2.6)]}
        for s in(-1,1):
            a=arms if arms!='wave' else('up' if s>0 else 'down'); t=[(s*u,v,w) for u,v,w in P_[a]]; tube(t,.36,C); ball(t[-1],.4,Sk,seg=20)
        if style=='hijab': V=noise_mat(hair,mixhex(hair,'#ffffff',.2),2,.7,.1,sheen='#ffffff'); ellip((0,.42,5.68),2.12,V,(1.05,1,1.02)); torus((0,-.75,5.45),1.62,.36,V,(PI/2,0,0)).__setattr__('scale',(1,1.04,1)); lathe([(0,4.5),(1.2,4.3),(1.75,3.6),(1.95,2.9),(1.85,2.85),(0,3.2)],(0,-.05,0),V,40)
        elif style!='bald':
            ellip((0,.42,5.85),1.98,H,(1.05,1,1.0)); [ellip(p(u,.72-.35*u*u),.72,H,(1.0,.42,.62),(0,u*.9,0),seg=24) for u in(-.52,-.02,.5)]
            if style in('bob','long'): [ellip((s*1.72,.0,4.95 if style=='bob' else 4.3),.72,H,(.62,1.1,1.75 if style=='bob' else 2.6),seg=28) for s in(-1,1)]; ellip((0,.95,4.9 if style=='bob' else 4.2),1.6,H,(1.1,.6,1.05 if style=='bob' else 1.6))
            if style=='bun': ellip((0,.5,7.95),.85,H); torus((0,.45,7.4),.55,.13,G)
            if style=='tails': [ellip((s*2.35,.3,5.0),.75,H,(.8,.8,1.7),(0,-s*.25,0),seg=28) for s in(-1,1)]; [ball((s*1.95,.1,6.1),.3,mat('#e06a9a',.4),seg=16) for s in(-1,1)]
        else: [ellip((s*1.7,.3,5.6),.6,H,(.6,1.1,1.1),seg=24) for s in(-1,1)]
        face(p,1.55,mood)
        for a in acc:
            if a=='glasses': [torus((s*.63,p(s*.34,0)[1]-.18,5.55),.46,.055,G,UP) for s in(-1,1)]; tube([(-.17,-1.95,5.6),(.17,-1.95,5.6)],.05,G)
            if a=='tie': plate([[(-.22,0),(.22,0),(.14,-.3),(.32,-1.4),(0,-1.75),(-.32,-1.4),(-.14,-.3)]],.12,mat('#c04050',.5),0,3.6,-1.12).__setattr__('rotation_euler',(PI/2-.24,0,0))
            if a=='bow': [ellip((s*.42,-1.05,3.55),.42,mat('#d0588a',.5),(1.1,.5,.8),(0,-s*.35,0),seg=20) for s in(-1,1)]; ball((0,-1.2,3.55),.2,mat('#a03868',.5),seg=16)
            if a=='book': cube((0,-2.0,2.45),(1.9,.35,1.5),noise_mat('#7a3048','#a04a68',4,.5,.2),.07); emblem('star',0,2.45,.45,metal('gold'),-2.2,.05)
            if a=='beard': ellip(p(0,-.62),.75,H,(1.3,.5,.7)); [tube([p(s*.04,-.2),p(s*.2,-.18),p(s*.34,-.26)],.11,H) for s in(-1,1)]
            if a=='mic': tube([(-2.35,-1.0,2.1),(-1.0,-2.05,4.05)],.14,mat('#2a2436',.3)); 
            if a=='heart': plate([heart(.5)],.18,mat('#e0406a',.3),0,2.6,-1.5)
            if a=='star': plate([star(5,.5,.22)],.15,metal('gold'),0,2.7,-1.42)
            if a=='bag': [cube((0,1.15,2.7),(2.1,.9,2.3),mat('#a02c40',.4,0,Coat_Weight=.4),.25)]; [tube([(s*.7,-.95,3.5),(s*.95,-1.35,2.6),(s*1.1,-1.2,1.8)],.13,mat('#a02c40',.4)) for s in(-1,1)]
    return group(g.objs,(x,y,0),(0,0,rot),k)
def think(x,z,k=1): w=mat('#fff6ea',.5); ellip((x,-.6,z),1.55*k,w,(1.15,.4,.85)); [ball((x-(.95+.4*i)*k,-.6,z-(1.45+.35*i)*k),(.3-.1*i)*k,w,(1,.5,1),seg=16) for i in(0,1)]
def bubble3(x,z,w,h,c='#fff6ea',s=1,y=-.6):
    e=.36*h; pr=[(-w/2+e+e*math.cos(a),h/2-e+e*math.sin(a)) for a in[PI/2+i*PI/16 for i in range(9)]]+[(-w/2+e+e*math.cos(a),-h/2+e+e*math.sin(a)) for a in[PI+i*PI/16 for i in range(9)]]+[(s*w*.12-.25,-h/2),(s*w*.3,-h/2-h*.35),(s*w*.12+.45,-h/2)]+[(w/2-e+e*math.cos(a),-h/2+e+e*math.sin(a)) for a in[-PI/2+i*PI/16 for i in range(9)]]+[(w/2-e+e*math.cos(a),h/2-e+e*math.sin(a)) for a in[i*PI/16 for i in range(9)]]
    return plate([pr],.35,mat(c,.35,0,Coat_Weight=.5),x,z,y,1,.1)
SELF=dict(cl='#4a2f8a',hair='#6a5a9a',style='long',skin='l')     # 「わたし」は Bulan みたいな子
def cd_saya(): doll(**SELF,arms='front',acc=('star',))
def cd_kamu(): doll(cl='#2f6a7a',hair='#5a3420',style='short',arms='wave',mood='happy')
def cd_anda(): doll(cl='#3a3050',hair='#241a24',style='short',acc=('tie',),skin='l')
def cd_dia(): doll(cl='#a04a68',hair='#c08a4a',style='tails',mood='smile',skin='m')
def cd_kita(): doll(-2.0,.8,**SELF); doll(2.0,.8,'#2f6a7a','#5a3420','short','happy'); plate([heart(.75)],.25,mat('#e0406a',.3,0,Coat_Weight=.6),0,7.4,-.5,1,.08)
def cd_kami(): doll(-1.4,.74,**SELF,y=-.4); doll(1.4,.74,'#a04a68','#c08a4a','tails',y=-.4); [torus((0,-.3,.12),3.7+.0*i,.1,metal('gold')) for i in(0,)]
def cd_mereka(): doll(-2.9,.66,'#3a6a4a','#3a2418','short',y=.4); doll(2.9,.66,'#a0602c','#241a24','bun',y=.4); doll(0,.72,'#3a5a9a','#d8a8c8','hijab',y=-.7)
def cd_kalian(): doll(-1.9,.76,'#a0602c','#241a24','bun','happy',arms='wave'); doll(1.9,.76,'#3a5a9a','#5a3420','short','happy',arms='wave')
def cd_teman(): doll(-1.75,.8,'#d0588a','#5a3420','bob','happy',arms='up'); doll(1.75,.8,'#3a8a7a','#e8c0d8','hijab','happy',arms='up')
def cd_guru(): cube((0,1.6,5.3),(9,.3,5.4),mat('#24503f',.8),.05); [cube(c,s,wood(),.05) for c,s in(((0,1.5,8.05),(9.4,.5,.35)),((0,1.5,2.55),(9.4,.5,.35)),((-4.55,1.5,5.3),(.35,.5,5.6)),((4.55,1.5,5.3),(.35,.5,5.6)))]; text('ABC',-2.9,6.9,1.1,mat('#f6f2e8',.9),1.4,.03); doll(1.1,.92,'#6a4a2c','#241a24','short','smile',acc=('glasses','book'),y=-.4)
def cd_pelajar(): doll(cl='#2c3a6a',hair='#3a2418',style='tails',mood='happy',acc=('bag','bow'),arms='wave')
def cd_murid(): doll(-1.8,.78,'#2c3a6a','#241a24','short',acc=('bag',)); doll(1.8,.78,'#2c3a6a','#5a3420','bob',acc=('bag','bow'))
def fam(x,k,w,y=0,**o): A_={'ayah':dict(cl='#3a4a6a',hair='#241a24',style='short',acc=('tie',)),'ibu':dict(cl='#a04a68',hair='#5a3420',style='bun',acc=('bow',)),'kakak':dict(cl='#3a6a5a',hair='#3a2418',style='bob'),'adik':dict(cl='#e0a03c',hair='#3a2418',style='tails',mood='happy'),'kakek':dict(cl='#5a4a3a',hair='#e4e0ea',style='bald',acc=('glasses','beard')),'nenek':dict(cl='#6a4a7a',hair='#dcd6e6',style='bun',acc=('glasses',),mood='happy')}[w]; doll(x,k,y=y,**dict(A_,**o))
def cd_keluarga(): fam(-2.6,.78,'ayah',.5); fam(.2,.74,'ibu',.6); fam(2.8,.6,'kakak'); fam(-.9,.45,'adik',-2.0)
def cd_kakak(): fam(-1.2,.95,'kakak'); fam(2.6,.52,'adik',-.8,mood='smile')
def cd_adik(): fam(1.2,.72,'adik',-.8,arms='wave'); fam(-2.2,.88,'kakak',.6)
def cd_anak(): fam(0,.8,'adik',arms='up'); [ball((x,-1.5,r),r,mat(c,.3,0,Coat_Weight=.8)) for x,r,c in((-3.0,.8,'#d0588a'),(3.1,.6,'#4a7ad0'))]
def cd_penulis(): W=wood('#4a2a1c','#a06a42',.4); doll(0,.95,'#5a4a3a','#241a24','bob',acc=('glasses',),y=1.2,arms='front'); cube((0,-1.6,1.5),(8.6,2.2,.35),W,.08); [cube((s*3.8,-1.6,.7),(.4,1.8,1.4),W,.06) for s in(-1,1)]; cube((0,-1.8,1.75),(2.6,1.7,.06),mat('#fff6e0',.8),.02); [ball((3,-1.6,2.1),.5,mat('#2a1c50',.1,0,Coat_Weight=1.),(1,1,.8))]; tube([(3,-1.6,2.3),(3.3,-1.6,4.2),(3.8,-1.6,5.4)],.3,mat('#f6eaff',.6),taper=(.2,1.2,.3)); [cube((-3.1,-1.6,1.85+.35*i),(1.8,1.3,.33),noise_mat(c,mixhex(c,'#ffffff',.2),4,.5,.2),.05) for i,c in enumerate(('#7a3048','#2f4a6e','#6a5a2a'))]
def mic(x,z,k=1,ang=.5,y=-1):
    with made() as g: lathe([(0,0),(.32,0),(.5,2.6),(.62,2.9),(0,2.9)],(0,0,0),mat('#3a2468',.2,0,Coat_Weight=1.),40); torus((0,0,2.95),.66,.1,metal('gold')); ball((0,0,3.75),.95,noise_mat('#5a5a6a','#e0e0f0',26,.3,.9,metal=.8)); torus((0,0,3.75),.95,.07,metal('gold'))
    group(g.objs,(x,y,z),(0,ang,0),k)
def notes(P_): [emblem('note',x,z,s,metal('gold'),-.8,.1) for x,z,s in P_]
def cd_penyanyi(): doll(0,1,'#a02c60','#3a2418','long','talk',acc=('star',),arms='up',skin='l'); mic(-.9,2.6,.62,-.0,-2.3); notes(((-3.7,7.6,.8),(3.7,6.6,.65)))
def cd_jepang_o(): doll(-.6,.95,'#c04a5a','#1c141c','bob',skin='l',acc=('bow',),arms='wave'); rope((2.9,-.3,.1),(2.9,-.3,7.4),.09,wood()); cube((4.0-.05,-.3,6.4),(2.1,.08,1.45),mat('#ffffff',.7),.01); ball((3.95,-.33,6.4),.42,mat('#c8203a',.6),(1,.12,1))
def cd_nama(): cube((0,0,3.4),(8.6,.4,5.4),mat('#fff6ea',.4,0,Coat_Weight=.5),.35); cube((0,-.16,5.25),(8.6,.3,1.7),mat('#5b3fa0',.35,0,Coat_Weight=.6),.12); text('NAMA',0,5.2,1.15,mat('#ffffff',.4),-.36,.05); emblem('star',-2.7,2.8,1.0,metal('gold'),-.3,.1); [cube((1.2,-.24,z),(w,.08,.18),mat('#8a7aa8',.6),.03) for z,w in((3.3,4.2),(2.3,3.4))]; torus((0,.0,6.4),.45,.1,metal('gold'),UP)
def cd_umur(): lathe([(0,.1),(3.4,.1),(3.4,2.6),(3.1,2.9),(0,2.9)],(0,0,0),mat('#fff0f2',.4,0,Subsurface_Weight=.3,Subsurface_Scale=.2),64); lathe([(0,2.88),(3.35,2.88),(3.5,2.6),(3.42,1.9),(3.3,2.3)],(0,0,0),mat('#d0588a',.35,0,Coat_Weight=.5),64); [ball((3.0*math.cos(a),3.0*math.sin(a),3.0),.33,mat('#ffffff',.4),seg=16) for a in[i*PI/8 for i in range(16)]]; text('5',0,4.7,3.4,mat('#ffd76a',.3,.3,emit='#ffc860',es=.2),-.6,.6); [flame(x,-.6,6.1,1.3,30) for x in(0,)]
# ---- 月の顔（気持ち）----
def shrink(f,k=.88,z=.6):
    with made() as g: f()
    return group(g.objs,(0,0,z),(0,0,0),k)
def mface(mood,c='#ffe08a',extra=None):
    m=noise_mat(mixhex(c,'#c08030',.12),mixhex(c,'#ffffff',.25),1.1,.55,.15,dist=.05).copy(); b=bsdf(m); b.inputs['Emission Color'].default_value=lin(c); b.inputs['Emission Strength'].default_value=.1; C_=(0,0,4.4); ball(C_,3.75,m,(1,.8,1),seg=64); p=on(C_,3.75,(1,.8,1),.03); face(p,2.6,mood,sp=.33); extra and extra(p); return p
def tear(p,u,v,k=1): q=p(u,v); lathe([(0,0),(.3,.12),(.36,.35),(.2,.7),(0,1.05)],(q[0],q[1]-.05,q[2]-.6),mat('#7ac0ff',.03,0,Coat_Weight=1.,emit='#4a9af0',es=.25),24).scale=(k,.6*k,k)
def zzz(): [text('Z',x,z,s,mat('#cbb4ff',.3,0,emit='#b090ff',es=.3),-.8,.2) for x,z,s in((2.9,7.3,1.0),(3.8,8.4,1.4))]
SPK=lambda P_: [plate([star(4,r,r*.28)],.1,STAR(1.),x,z,-1,1,.02) for x,z,r in P_]
STAR=lambda s=.6: mat('#fff0c4',.25,.3,emit='#ffe09a',es=s)
MO={'senang':lambda: mface('happy',extra=lambda p:SPK(((-3.9,7.4,.7),(3.9,7.0,.55)))),
 'sedih':lambda: mface('sad','#a8c0f0',lambda p:tear(p,-.36,-.12)),
 'marah':lambda: mface('angry','#ff8a6a',lambda p:[tube([p(.42,.62),p(.52,.55),p(.5,.42)],.11,mat('#a01828',.4)),tube([p(.74,.42),p(.62,.44),p(.6,.32)],.11,mat('#a01828',.4)),[ball((s*3.4,-.2,7.3+.5*i),.5-.08*i,puffm('#ffffff',.4),seg=20) for s in(-1,1) for i in range(3)]]),
 'takut':lambda: mface('scared','#c0b0f0',lambda p:tear(p,.72,.35,.9)),
 'capek':lambda: mface('tired','#d8cfa8',lambda p:tear(p,.62,.3,.9)),
 'mengantuk':lambda: mface('sleep','#f4dc96',lambda p:zzz()),
 'bosan':lambda: mface('bored','#c8c4b8'),
 'lapar':lambda: mface('hungry','#ffd890',lambda p:(tear(p,.12,-.3,.7),think(3.2,8.2),ellip((3.2,-1.3,8.2),.62,mat('#a0501c',.4),(1.2,.5,.9)))),
 'haus':lambda: mface('tired','#ffb070',lambda p:(tear(p,-.6,.35,.8),think(3.2,8.2),tear(lambda u,v:(3.2,-1.3,8.25),0,0,1.25))),
 'rindu':lambda: mface('rindu','#f6c0d4',lambda p:[plate([heart(s)],.2,mat('#e8407a',.3,0,Coat_Weight=.6),x,z,-1,1,.06) for x,z,s in((3.2,7.8,.75),(4.1,6.6,.45))]),
 'seru':lambda: mface('happy','#ffd060',lambda p:(SPK(((-4,3.2,.5),(4.2,4,.6))),[tube([(x,-.8,z),(x*1.25,-.8,z+.9)],.14,mat(c,.4)) for x,z,c in((-2.8,7.6,'#d0588a'),(-1.2,8.5,'#4a9ad0'),(1.2,8.5,'#7ac06a'),(2.8,7.6,'#9a6ae0'))])),
 'menyenangkan':lambda: mface('happy','#ffc8d8',lambda p:notes(((-3.7,7.7,.8),(3.7,7.5,.8)))),
 'sakit':lambda: mface('sick','#c8d8a0',lambda p:(tube([p(.1,-.29),(1.9,-3.7,2.6)],.16,mat('#ffffff',.2,0,Coat_Weight=1.)),ball((1.95,-3.75,2.55),.24,mat('#e03040',.3),seg=16),ellip((0,-1.0,7.35),1.5,mat('#8ab8f0',.5),(1.3,.9,.42)))),
 'panas':lambda: mface('tired','#ff9a4a',lambda p:([tube([(4.1*math.cos(a),.2,4.4+4.1*math.sin(a)),(4.9*math.cos(a),.2,4.4+4.9*math.sin(a))],.28,mat('#ffb040',.4,0,emit='#ff9020',es=.4),taper=(1.2,.4)) for a in[i*PI/7 for i in range(15) if i not in(10,11)]],tear(p,.6,.35,.9))),
 'cerah':lambda: mface('happy','#ffd84a',lambda p:[tube([(4.1*math.cos(a),.2,4.4+4.1*math.sin(a)),(4.95*math.cos(a),.2,4.4+4.95*math.sin(a))],.3,mat('#ffd040',.4,0,emit='#ffc030',es=.4),taper=(1.2,.4)) for a in[i*PI/7 for i in range(14)]]),
 'maaf':lambda: mface('sad','#e4d8f4'),
 'baik':lambda: mface('smile','#ffe08a',lambda p:plate([[(-1.0,.1),(-.35,-.6),(1.1,1.0),(.85,1.25),(-.35,.0),(-.75,.4)]],.25,mat('#6ac07a',.3),3.2,7.5,-1,1,.05)),
 'lupa':lambda: mface('think','#e8dcc0',lambda p:text('?',2.9,8.0,2.6,mat('#b090ff',.3),-1,.3))}
# ---- 箱とボール（位置）----
def posbox(op=False):
    W=wood('#5a3420','#c08a54',.45); w=3.6
    if not op: cube((0,0,w/2+.1),(w,w,w),W,.1); [cube((0,-w/2-.03,z),(w+.1,.12,.3),metal('gold',.35),.03) for z in(.45,w-.2)]; emblem('moon',0,w/2+.1,.8,metal('gold'),-w/2-.05,.08)
    else: [cube(c,s,W,.08) for c,s in(((0,0,.2),(5,3.4,.3)),((0,1.6,1.8),(5,.25,3.2)),((-2.45,0,1.8),(.25,3.4,3.2)),((2.45,0,1.8),(.25,3.4,3.2)))]; cube((0,-1.62,1.0),(5,.2,1.5),W,.06); emblem('moon',0,1.0,.5,metal('gold'),-1.78,.06)
def pball(x,y,z,r=1.25):
    m=mat('#e04a7a',.15,0,Coat_Weight=1.,emit='#ff5a90',es=.12); ball((x,y,z),r,m); plate([star(5,r*.45,r*.2)],.06,mat('#fff0b0',.3,emit='#ffe08a',es=.4),x,z,y-r*1.0,1,.02)
def cd_dalam(): posbox(True); pball(0,.1,2.6,1.35)
def cd_luar(): posbox(True); pball(4.0,-1.2,1.3,1.1)
def cd_atas(): posbox(); pball(0,0,4.95)
def cd_bawah(): W=wood('#5a3420','#c08a54',.45); cube((0,0,5.1),(7.4,4,.5),W,.1); [cube((s*3.3,y,2.5),(.45,.45,4.9),W,.05) for s in(-1,1) for y in(-1.6,1.6)]; pball(0,-.4,1.4,1.35)
def cd_depan():
    with made() as g: posbox(); pball(.9,-3.0,1.15,1.15)
    group(g.objs,(0,0,.8))
def cd_belakang(): posbox(); pball(1.75,2.9,3.9,1.35)
def cd_samping(): 
    with made() as g: posbox()
    group(g.objs,(-1.6,0,0)); pball(2.4,-.3,1.4,1.35)
def cd_antara():
    for s in(-1,1):
        with made() as g: posbox()
        group(g.objs,(s*3.2,0,0),(0,0,0),.72)
    pball(0,-.4,1.15,1.15)
# ---- 矢印の標識 ----
def sign(poly,c='#4a2f8a',rot=0):
    W=wood('#2a1622','#6a4256',.3,'z'); rope((0,.2,.1),(0,.2,5),.24,W); lathe([(0,.1),(1.6,.1),(1.5,.45),(.4,.6),(0,.6)],(0,.2,0),W); o=lathe([(0,0),(3.3,0),(3.45,.15),(3.3,.4),(0,.4)],(0,0,0),mat(c,.3,0,Coat_Weight=.7),72); o.rotation_euler=UP; o.location=(0,.2,5.9); torus((0,-.2,5.9),3.2,.1,metal('gold'),UP); q=plate([poly],.3,mat('#ffe9b0',.3,.2,emit='#ffd98a',es=.25),0,5.9,-.4,1,.08); q.rotation_euler=(PI/2,rot,0)
ARW=[(-.5,-2.1),(.5,-2.1),(.5,.4),(1.5,.4),(0,2.3),(-1.5,.4),(-.5,.4)]
TURN=[(-1.4,-2.0),(-.5,-2.0),(-.5,-.1),(-.3,.3),(.2,.4),(.6,.4),(.6,-.5),(2.2,.95),(.6,2.3),(.6,1.4),(0,1.4),(-1.0,1.0),(-1.4,.1)]
def stairs(up):
    W=noise_mat('#4a3a6a','#8a78b0',2,.5,.2); [cube((-3.2+1.6*i,0,.55*(i+1)+.05),(1.6,3.2,1.1*(i+1)),W,.06) for i in range(5)]; [cube((-3.2+1.6*i,-.02,1.1*(i+1)+.08),(1.66,3.3,.12),metal('gold',.35),.03) for i in range(5)]
    q=plate([ARW],.35,mat('#ffe9b0',.3,.2,emit='#ffd98a',es=.25),-1.9,6.3,-.8,1.05,.08); q.rotation_euler=(PI/2,PI/4 if up else PI/4+PI,0)
P2=dict(kucing=lambda:critter(),anjing=lambda:critter(main='#e8c49a',belly='#fffaf0',ear='flop',tail='curl',nose='#2a1c20',collar='#c03a50'),gajah=lambda:critter(main='#98a4c8',belly='#c4cce6',ear='big',tail=None,muz=False,collar=None),monyet=lambda:critter(main='#8a5638',belly='#f4d4b0',ear='side',tail='long',nose='#7a4a38',collar=None),harimau=lambda:critter(main='#f09038',belly='#fff4e2',ear='round',tail='cat',stripes='#2a1a20',collar=None),hewan=cd_hewan,
 saya=cd_saya,kamu=cd_kamu,anda=cd_anda,dia=cd_dia,kita=cd_kita,kami=cd_kami,mereka=cd_mereka,kalian=cd_kalian,teman=cd_teman,guru=cd_guru,pelajar=cd_pelajar,murid=cd_murid,keluarga=cd_keluarga,ayah=lambda:fam(0,1,'ayah'),ibu=lambda:fam(0,1,'ibu'),kakak=cd_kakak,adik=cd_adik,kakek=lambda:fam(0,1,'kakek'),nenek=lambda:fam(0,1,'nenek'),anak=cd_anak,penulis=cd_penulis,penyanyi=cd_penyanyi,orang=cd_jepang_o,nama=cd_nama,umur=cd_umur,
 dalam=cd_dalam,luar=cd_luar,atas=cd_atas,bawah=cd_bawah,depan=cd_depan,belakang=cd_belakang,samping=cd_samping,antara=cd_antara,kiri=lambda:sign(ARW,rot=-PI/2),kanan=lambda:sign(ARW,'#8a2f5a',rot=PI/2),lurus=lambda:sign(ARW,'#2f6a5a'),belok=lambda:sign(TURN,'#8a5a1c'),naik=lambda:stairs(1),turun=lambda:stairs(0),**MO)
for _k in('cerah','panas'): P2[_k]=(lambda f:lambda:shrink(f))(P2[_k])
CARDS+=[('cd-'+k,'shelf',f) for k,f in P2.items()]
