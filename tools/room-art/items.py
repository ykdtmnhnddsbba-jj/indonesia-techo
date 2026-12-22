import os
# 月下図書室 小物の絵（置き物・吊るすもの・実績の飾り・行事の家具）
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *; import lib
from svgelements import Path
CL={'plum':('#4a2f70','#6a4898'),'night':('#1f2a5c','#33437e'),'rose':('#6e3352','#9a5577'),'sage':('#35544f','#557a74'),'ink':('#29233a','#443a5c')}
PI=math.pi; UP=(PI/2,0,0)
def pts(d,n=70):
    p=Path(d); out=[]
    for sub in p.as_subpaths():
        q=Path(sub); L=q.length() or 1; out.append([(float(q.point(i/n).x),-float(q.point(i/n).y)) for i in range(n)])
    return out
def el(cx,cy,rx,ry,rot=0,n=40): c,s=math.cos(rot),math.sin(rot); return [(cx+rx*math.cos(t)*c-ry*math.sin(t)*s,cy+rx*math.cos(t)*s+ry*math.sin(t)*c) for t in [2*PI*i/n for i in range(n)]]
EMB={'moon':"M4 -16a16 16 0 1 0 12 26a13 13 0 1 1 -12 -26Z",'spark':"M0 -17C2 -4 4 -2 17 0C4 2 2 4 0 17C-2 4 -4 2 -17 0C-4 -2 -2 -4 0 -17Z",'quill':"M12 -16C-2 -12 -10 0 -12 15C-6 4 2 -2 6 -4C2 -2 -2 0 -4 2C2 -6 8 -10 12 -16Z",'heart':"M0 14C-18 2 -14 -14 -5 -13C-2 -13 0 -10 0 -8C0 -10 2 -13 5 -13C14 -14 18 2 0 14Z",'flame':"M0 -16C6 -6 11 0 9 7C7 13 -7 13 -9 7C-11 0 -4 -4 0 -16Z",'crown':"M-15 10L-15 -6L-7 2L0 -12L7 2L15 -6L15 10Z",'cat':"M-13 14C-15 2 -14 -6 -12 -15L-5 -8Q0 -10 5 -8L12 -15C14 -6 15 2 13 14Z"}
def emblem(k,x,z,s,m,y=0,d=.12,eye=None):
    """しるし。s は半径くらい"""
    q=s/17; F=lambda polys,dd=d,yy=0,mm=None:shape([[(a*q,b*q) for a,b in p] for p in polys],dd,mm or m,(x,y-yy,z),1,min(.02,s*.03),UP)
    if k in EMB: 
        F(pts(EMB[k],120))
        if k=='cat': [F([el(sx*5,-1,2,2.6)],d+.03,.0,eye or mat('#241a34',.4)) for sx in(-1,1)]
        if k=='quill': tube([(x-12*q,y-d*.6,z-16*q),(x-2*q,y-d*.6,z-1*q),(x+11*q,y-d*.6,z+15*q)],.7*q,m)
    elif k=='star': F([star(5,17,7.4)])
    elif k=='full':
        F([circle(15)]); [ball((x+a*q,y-d*.55,z+b*q),r*q,eye or mat('#a98548',.5,.6),(1,.12,1),seg=16) for a,b,r in((-5,4,3.6),(5,-5,4.4),(6,6,2.2),(-3,-8,1.8))]
    elif k=='book':
        for sg in(-1,1): F([[(sg*a,-b) for a,b in ((.8,-9),(5,-11.5),(10,-12),(16,-10),(16,12),(10,10),(5,10.5),(.8,13))]])
        [tube([(x+sg*4*q,y-d*.6,z+(5-i*5)*q),(x+sg*13*q,y-d*.6,z+(6-i*5)*q)],.5*q,eye or mat('#241a34',.5),smoothc=False) for sg in(-1,1) for i in range(3)]
    elif k=='flower': [F([el(0,8.5,5.2,8.6)]) and None for _ in ()]; [shape([[(a*q,b*q) for a,b in el(8.6*math.cos(t),8.6*math.sin(t),8.2,5,t)]],d,m,(x,y-.01*i,z),1,.02,UP) for i,t in enumerate([PI/2+j*2*PI/5 for j in range(5)])]; ball((x,y-d*.7,z),4*q,eye or mat('#f3e2b0',.4),(1,.5,1),seg=16)
    elif k=='key': tube([(x+6.5*q*math.cos(t)-7*q,y,z+7*q+6.5*q*math.sin(t)) for t in [2*PI*i/32 for i in range(32)]],1.8*q,m,True); tube([(x-2.5*q,y,z+2.5*q),(x+14*q,y,z-14*q)],1.7*q,m,smoothc=False); [tube([(x+a*q,y,z-a*q),(x+(a-4)*q,y,z-(a+4)*q)],1.6*q,m,smoothc=False) for a in(8,13)]
    elif k=='note': [ball((x-6*q,y,z-10*q),6*q,m,(1,.4,.75),(0,.3,0),seg=20)]; F([[(-1.5,14),(1.5,14),(1.5,-10),(-1.5,-10)]]); F(pts("M1.5 -14Q10 -12 11 -4Q6 -9 1.5 -8Z",50))
    elif k=='planet': ball((x,y-d*.4,z),9.5*q,m,(1,.5,1)); o=torus((x,y-d*.4,z),16*q,1.5*q,m,(PI/2,0,0)); o.scale=(1,.32,1); o.rotation_euler=(PI/2,-.32,0)
    else: text(k,x,z,s*1.5,m,y,d)
def text(t,x,z,s,m,y=0,d=.1):
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.size=s; cu.extrude=d/2; cu.bevel_depth=.012; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.font=bpy.data.fonts.load(FONT); cu.materials.append(m); o=link(bpy.data.objects.new('t',cu)); o.location=(x,y,z); o.rotation_euler=UP; return o
FONT=os.environ.get('ART_FONT','/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf')
gem=lambda c='#7b4fd0',e=.4: mat(c,.05,0,Coat_Weight=1.,emit=c,es=e)
glassy=lambda c='#dfe8ff',a=.22: mat(c,.03,0,Coat_Weight=1.,Alpha=a,Specular_IOR_Level=1.0)
def plate(pl,d,m,x=0,z=0,y=0,s=1,bev=.03): return shape(pl if isinstance(pl[0][0],(tuple,list)) else [pl],d,m,(x,y,z),s,bev,UP)
def flame(x,y,z,s=1,l=8): o=lathe([(0,0),(.055,.06),(.085,.16),(.06,.32),(.02,.46),(0,.52)],(x,y,z),grad_emit('#ff9a3c','#ffe9a8'),20); o.scale=(s*1.6,)*3; point((x,y-.3,z+.4*s),l,'#ffb060')
def wax(c='#f3e4cf'): return mat(c,.45,0,Subsurface_Weight=.5,Subsurface_Scale=.15,emit='#ffb873',es=.22)
def leaf(p,L,ang,m,w=.35,tilt=0,curl=.25):
    """葉っぱ1枚（根もと p、長さ L、向き ang [xz面]、手前へのたおれ tilt）"""
    n=8; vs=[]
    for i in range(n+1):
        t=i/n; hw=w*L*math.sin(PI*min(1,t*.92+.04))**.8; 
        for s in(-1,0,1): vs.append((s*hw,-abs(s)*hw*.35-0,t*L)) 
    vs=[(x,y+curl*L*(z/L)**2*-1,z) for x,y,z in vs]; fs=[(i*3+j,i*3+j+1,i*3+j+4,i*3+j+3) for i in range(n) for j in range(2)]
    o=mesh(vs,fs,m,True,p); o.rotation_mode='XYZ'; o.rotation_euler=(tilt,PI/2-ang,0); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.02; return o
LEAF=lambda: noise_mat('#2f5a48','#6f9f82',3,.5,.1,vary=.3)
def flower5(p,r,m,c=None,n=5,tilt=(PI/2,0,0)):
    with made() as g:
        for i in range(n):
            a=2*PI*i/n+PI/2; ball((r*.62*math.cos(a),r*.62*math.sin(a),0),r*.5,m,(1.05,.72,.28),(0,-.0,a),seg=16)
        ball((0,0,r*.12),r*.24,c or mat('#e8c060',.5),seg=12)
    return group(g.objs,p,tilt)
def rose(p,r,c,tilt=(.95,0,0)):
    m=noise_mat(mixhex(c,'#000000',.25),mixhex(c,'#ffffff',.12),3,.55,.05,sheen='#ffc0cc')
    with made() as g:
        for ring,(n,R,h) in enumerate(((3,.2,.62),(4,.38,.55),(5,.6,.42),(6,.82,.25))):
            for i in range(n):
                a=2*PI*(i+ring*.5)/n; vs=[];k=6
                for u in range(k+1):
                    for v in range(k+1): 
                        b=a+(u/k-.5)*2*PI/n*1.35; rr=r*(R*.55+R*.5*(v/k)**1.6); vs.append((rr*math.cos(b),rr*math.sin(b),r*(h*(v/k)-.25)-(u/k-.5)**2*r*.35))
                o=mesh(vs,[(u*(k+1)+v,u*(k+1)+v+1,(u+1)*(k+1)+v+1,(u+1)*(k+1)+v) for u in range(k) for v in range(k)],m,True); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=r*.05
        ball((0,0,r*.12),r*.2,m)
    return group(g.objs,p,tilt)
def rope(a,b,r=.03,m=None): return tube([a,b],r,m or metal('gold'),smoothc=False)
def tassel(x,y,z,s=1,m=None):
    m=m or metal('gold',.35); ball((x,y,z),.13*s,m)
    for i in range(16): a=i*PI/8; tube([(x+.05*s*math.cos(a),y+.05*s*math.sin(a),z-.08*s),(x+.12*s*math.cos(a),y+.12*s*math.sin(a),z-.62*s)],.02*s,m,smoothc=False)
# ---------- 舞台 ----------
def stage(kind):
    reset(7); hang=kind=='ceiling'; flat=kind=='wall' or hang; w=6 if hang else 10.4; h=10 if hang else 10.4
    world('#6a5a9a',.45); area((-7,-10,12),(0,0,5),4,1700,'#fff0d8'); area((9,-5,8),(0,0,5),2,1000,'#b7a0ff'); area((0,9,10),(0,0,5),5,900,'#ffd9a0'); f=area((-3,-14,8),(0,0,5),15,430,'#fff2e0')
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); c.type='ORTHO'; c.ortho_scale=max(w,h); lib.sc.camera=o; lib.sc.render.film_transparent=True
    if flat: o.location=(0,-30,5); look(o,(0,0,5)); res(300 if hang else 440,500 if hang else 440)
    else:
        o.location=(0,-30,5+30*math.tan(math.radians(10))); look(o,(0,0,5)); res(440,440)
# ---------- 実績の飾り ----------
def base_wood(w=2.4,h=1.5): W=wood('#2a1622','#6a4256',.3); G=metal('gold'); lathe([(0,.1),(w,.1),(w+.05,.25),(w,.5),(w*.88,.58),(w*.82,.9),(w*.8,h),(0,h)],(0,0,0),W); torus((0,0,.62),w*.86,.05,G)
def trophy(metal_='gold',shape_='cup',emb=None):
    M=metal(metal_,.18); base_wood(); D=mat({'gold':'#6e4c18','silver':'#4a4a66','bronze':'#5a3418'}[metal_],.4,.8); cube((0,-1.98,1.12),(1.5,.12,.42),M,.04)
    lathe([(0,1.5),(1.25,1.5),(1.3,1.62),(1.0,1.8),(.5,2.1),(.3,2.5),(.42,2.75),(.42,2.9),(.26,3.05),(.24,3.5),(0,3.5)],(0,0,0),M)
    if shape_ in('cup','tall'):
        if shape_=='cup': pr=[(0,3.4),(.5,3.5),(1.3,4.0),(2.05,5.0),(2.35,6.3),(2.4,7.6),(2.55,7.85),(2.42,7.9),(2.2,7.6),(2.1,6.3),(1.7,5.2),(0,4.2)]; R,zt,ze=2.38,7.7,6.1
        else: pr=[(0,3.4),(.4,3.5),(1.0,3.9),(1.45,4.8),(1.55,6.2),(1.75,8.0),(2.0,9.0),(2.12,9.15),(1.98,9.2),(1.6,8.0),(1.4,6),(0,4.5)]; R,zt,ze=1.8,8.4,6.7
        lathe(pr,(0,0,0),M,64); torus((0,0,zt-.55),R*(.99 if shape_=='cup' else .97),.05,M)
        for s in(-1,1):
            tube([(s*R*.95,0,zt-.45),(s*(R+1.0),0,zt-.1),(s*(R+1.35),0,zt-1.1),(s*(R+.75),0,zt-2.1),(s*R*.78,0,zt-2.6)],.16,M,taper=(1,1.1,1.2,1,.8)); ball((s*(R+1.3),0,zt-.3),.2,M); tube([(s*(R+.9),0,zt-1.9),(s*(R+1.2),0,zt-2.4),(s*(R+.8),0,zt-2.6)],.09,M)
        if emb: 
            yy=-R*(.93 if shape_=='cup' else .92); r=.95 if shape_=='tall' else 1.2; o=lathe([(0,0),(r,0),(r+.12,.05),(r+.06,.13),(r-.05,.1),(0,.07)],(0,0,0),M); o.rotation_euler=UP; o.location=(0,yy+.02,ze); o=lathe([(0,.075),(r-.06,.1)],(0,0,0),mat('#33205c' if metal_=='gold' else '#1f2a5c' if metal_=='silver' else '#3b1f2c',.3)); o.rotation_euler=UP; o.location=(0,yy-.02,ze); emblem(emb,0,ze,r*.72,M,yy-.14,.1)
    if shape_=='star': rope((0,0,3.3),(0,0,5.8),.3,M); ball((0,0,4.6),.42,M,(1,1,.7)); plate([star(5,2.9,1.35)],.75,M,0,6.6,0,1,.12); plate([star(5,1.9,.88)],.95,gem('#b79be6',.15) if metal_=='silver' else metal('gold',.1),0,6.6,0,1,.08); [ball((2.9*math.cos(PI/2+i*2*PI/5),0,6.6+2.9*math.sin(PI/2+i*2*PI/5)),.17,M) for i in range(5)]
    if shape_=='moon': plate([crescent(2.9)],.8,M,-.1,6.6,0,1,.16); plate([star(5,.95,.43)],.4,mat('#ffe7a8',.3,.3,emit='#ffdf90',es=.6),.95,7.0,0,1,.05); rope((.95,0,9.0),(.95,0,7.9),.025,M); ball((.95,0,9.05),.09,M); [plate([star(4,.35,.1)],.1,metal('silver'),x,z,-.2,1,.01) for x,z in((2.3,8.3),(2.1,5.6))]
def shield(metal_,cloth_,shape_,emb):
    M=metal(metal_,.2); c=CL[cloth_]; F=cloth(*c,T('m-stars') if shape_!='arch' else T('m-stripe'),METAL[metal_],(3.4,3.4),axes='xy',rough=.55); cz=5.5
    if shape_=='round': o1=circle(3.9); o2=circle(3.25); cz=5.2
    elif shape_=='arch': f=lambda k:[(-3.5*k,-4.1*k)]+[(3.5*k*math.cos(PI-t*PI/40),.6+3.5*k*math.sin(t*PI/40)) for t in range(41)]+[(3.5*k,-4.1*k)]; o1,o2=f(1),f(.83); cz=5.0
    else: f=lambda k:[(x*k,z*k+.2*(1-k)) for x,z in pts("M-3.6 -4.1Q-1.8 -3.6 0 -4.3Q1.8 -3.6 3.6 -4.1V0Q3.4 3.4 0 4.9Q-3.4 3.4 -3.6 0Z",120)[0]]; o1,o2=f(1),f(.84); cz=5.3
    with made() as g:
        plate([o1],.55,M,0,0,0,1,.12); plate([o2],1.0,F,0,0,0,1,.03); plate([o2,[(x*.965,z*.965) for x,z in o2]],1.06,M,0,0,0,1,.015)
        ez=-.5 if shape_=='arch' else 0; emblem(emb,0,ez,1.75,M,-.58,.24)
        for x,z in((-1.9,1.9),(1.9,1.9),(0,-2.75)): (shape_!='arch' or z>0) and plate([star(4,.3,.09)],.1,M,x,z+(ez if z>0 else 0),-.56,1,.01)
        n=8 if shape_=='round' else 0; [ball((3.58*math.cos(i*PI/4),-.3,3.58*math.sin(i*PI/4)),.17,M,seg=16) for i in range(n)]
        if shape_!='round': [ball((x,-.3,z),.16,M,seg=16) for x,z in((-3.15,-.2),(3.15,-.2))]
    group(g.objs,(0,0,cz-.1),(-.12,0,0)); cube((0,.5,.35),(3.0,1.6,.35),wood('#2a1622','#6a4256',.3),.08)
def T(n): return f'{TEX}/{n}.png'
def tapestry(cl,emb,pat,metal_='gold'):
    M=metal(metal_ or 'gold',.25); c=CL[cl]; tex={'stars':('m-stars',(3.2,3.2)),'dots':('m-cstar',(2.2,2.2)),'stripe':('m-stripe',(1.4,1.4))}[pat]; F=cloth(*c,T(tex[0]),METAL[metal_ or 'gold'],tex[1],rough=.85,weave=22)
    nx,nz=48,60; vs=[]
    zb=lambda x:1.75+(-.0 if 0 else 0)+1.25*abs(x)/2.9*1.0-.0
    for j in range(nz+1):
        for i in range(nx+1): x=-2.9+5.8*i/nx; z0=zb(x); z=9.05+(z0-9.05)*j/nz; v=j/nz; vs.append((x*(1-.015*math.sin(v*5)),z,.10*math.sin(x*2.3+.6)*(.35+v)+.05*math.sin(x*5+v*3)*v))
    fs=[(j*(nx+1)+i,(j+1)*(nx+1)+i,(j+1)*(nx+1)+i+1,j*(nx+1)+i+1) for j in range(nz) for i in range(nx)]; o=mesh(vs,fs,F,True); o.rotation_euler=UP
    s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.06; f=lambda x:.10*math.sin(x*2.3+.6)
    P_=lambda x,z:(x,-(.10*math.sin(x*2.3+.6)*(.35+(9.05-z)/7.3)+.05*math.sin(x*5+(9.05-z)/7.3*3)*(9.05-z)/7.3)-.07,z)
    for k,r in((.93,.05),(.86,.022)):
        L=[(-2.9*k,8.9)]+[(-2.9*k,8.9-i*.5) for i in range(1,12)]+[(-2.9*k,zb(2.9)+.45*(1-k)*4)]+[(-2.9*k+2.9*k*i/8,zb(2.9)+(1.75-zb(2.9))*i/8+(1-k)*4.0*.6) for i in range(1,9)]; R=[(-x,z) for x,z in L[::-1][1:]]; tube([P_(x,z) for x,z in L+R],r,M,smoothc=False)
    emblem(emb,0,5.6,1.55,M,-.24,.12); torus((0,-.17,5.6),2.0,.045,M,UP); [ball((2.0*math.cos(i*PI/8),-.18,5.6+2.0*math.sin(i*PI/8)),.07,M,seg=10) for i in range(16)]
    W=wood('#2a1622','#6a4256',.3); tube([(-3.4,0,9.2),(3.4,0,9.2)],.15,W,smoothc=False); [ball((s*3.5,0,9.2),.27,M) for s in(-1,1)]; [torus((x,0,9.12),.23,.05,M,(0,PI/2,0),24) for x in(-2.5,-1.25,0,1.25,2.5)]
    tube([(-3.2,0,9.3),(0,.1,9.95),(3.2,0,9.3)],.035,M,smoothc=False)
    n=46
    for i in range(n+1): x=-2.88+5.76*i/n; z=zb(x); tube([(x,-.05,z+.03),(x+random.uniform(-.02,.02),-.06,z-.4)],.022,M,smoothc=False)
    tassel(0,-.06,1.25,1.1,M)
def frame(emb='full',cl='night'):
    G=metal('gold',.25); W,H=3.1,3.7; c=CL[cl]; cz=5
    for w,d,y,m in((.75,.5,0,G),(.42,.68,0,wood('#2a1622','#6a4256',.3)),(.16,.8,0,G)): 
        q=lambda k:[(-W-k,-H-k),(W+k,-H-k),(W+k,H+k),(-W-k,H+k)]; plate([q(w),q(w-.2 if w>.3 else 0)],d,m,0,cz,0,1,.05)
    for sx in(-1,1):
        for sz in(-1,1): ball((sx*(W+.55),-.25,cz+sz*(H+.55)),.32,G,(1,.6,1)); tube([(sx*(W+.55),-.3,cz+sz*(H-.4)),(sx*(W+.75),-.36,cz+sz*(H+.2)),(sx*(W+.2),-.36,cz+sz*(H+.75)),(sx*(W-.4),-.3,cz+sz*(H+.55))],.07,G)
    m=cloth(*c,None,rough=.7,weave=30) if emb!='map' else noise_mat('#1a2150','#33437e',1,.7,.1); cube((0,.1,cz),(2*W,.1,2*H),m,0); y=0
    if emb=='map':
        for r in(2.6,1.7,.8): torus((0,y,cz),r,.022,G,UP)
        [rope((2.8*math.cos(a),y,cz+2.8*math.sin(a)),(-2.8*math.cos(a),y,cz-2.8*math.sin(a)),.012,G) for a in(.3,.3+PI/3,.3+2*PI/3)]
        L=[(-2.1,-2.0),(-.8,.1),(.6,-.8),(2.0,2.1)]; S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=.8); [rope((*[L[i][0]],y-.03,cz+L[i][1]),(L[i+1][0],y-.03,cz+L[i+1][1]),.025,mat('#cbb4f0',.5)) for i in range(3)]; [plate([star(4,.42,.12)],.08,S,a,cz+b,y-.05,1,.01) for a,b in L+[(-1.7,2.3),(1.4,-2.7)]]; [ball((random.uniform(-2.8,2.8),y,cz+random.uniform(-3.4,3.4)),.04,S,seg=8) for _ in range(60)]
    else:
        S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=.8); mm=noise_mat('#c9b37a','#fff0c0',1.6,.8,.15).copy(); hs=[n for n in mm.node_tree.nodes if n.type=='HUE_SAT'][0]; b=bsdf(mm); mm.node_tree.links.new(hs.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.5
        ball((.3,-.0,cz+.9),1.75,mm,(1,.12,1),seg=48); [ball((random.uniform(-2.8,2.8),y,cz+random.uniform(-1.5,3.4)),.035,S,seg=8) for _ in range(45)]
        for z,cc in((-1.4,mixhex(c[0],'#000000',.1)),(-2.2,mixhex(c[0],'#000000',.35))): plate([[(-3.1,-3.7-z)]+[(x/5,.35*math.sin(x*.32+z)+.2*math.sin(x*.8+z*3)) for x in range(-15,17)]+[(3.1,-3.7-z)]],.06,mat(cc,.8),0,cz+z,-.02+z*.02,1,0)
    pg=[(-1.0,0),(-.55,.45),(0,.75),(.55,.45),(1.0,0)]; plate([pg],.4,G,0,cz+H+.6,-.1,1,.06); plate([crescent(.26)],.15,mat('#33205c',.3),0,cz+H+.9,-.35,1,.02)
def clock():
    W=wood('#2a1622','#74495e',.28,'z'); G=metal('gold',.22); f=lambda k,b,t:[(-2.35*k,b)]+[(2.35*k*math.cos(PI-i*PI/30),t+2.35*k*math.sin(i*PI/30)) for i in range(31)]+[(2.35*k,b)]
    plate([f(1,1.1,6.6)],1.6,W,0,0,.4,1,.12); plate([f(1.12,1.0,6.6),f(.96,1.3,6.6)],1.9,W,0,0,.4,1,.08); cube((0,.2,1.05),(5.7,2.4,.55),W,.12); cube((0,.2,.72),(5.0,2.1,.3),G,.06)
    o=lathe([(0,0),(1.75,0),(1.95,.1),(1.9,.28),(1.7,.22),(1.68,-.1),(0,-.1)],(0,0,0),G); o.rotation_euler=UP; o.location=(0,-.5,6.55); o=lathe([(0,.13),(1.68,.2)],(0,0,0),mat('#f3e9d8',.5)); o.rotation_euler=UP; o.location=(0,-.51,6.55); D=mat('#33205c',.4)
    for i in range(12): a=i*PI/6; cube((1.4*math.sin(a),-.72,6.55+1.4*math.cos(a)),(.07 if i%3 else .12,.05,.24 if i%3 else .38),D,.01,(0,a,0))
    plate([[(-.09,-.2),(-.05,1.0),(0,1.2),(.05,1.0),(.09,-.2)]],.05,D,0,6.55,-.8,1,.01).rotation_euler=(PI/2,-.0,0); o=plate([[(-.1,-.2),(-.06,.75),(0,.95),(.06,.75),(.1,-.2)]],.05,D,0,6.55,-.86,1,.01); o.rotation_euler=(PI/2,PI*.33,0); ball((0,-.9,6.55),.13,G)
    plate([[(-1.75,1.65),(-1.75,4.3),(1.75,4.3),(1.75,1.65)]],.1,mat('#120c18',.6),0,0,-.42,1,.0); plate([[(-1.85,1.55),(-1.85,4.4),(1.85,4.4),(1.85,1.55)],[(-1.7,1.7),(-1.7,4.25),(1.7,4.25),(1.7,1.7)]],.2,G,0,0,-.45,1,.03)
    rope((.25,-.6,4.3),(.5,-.6,2.6),.05,G); o=lathe([(0,0),(.55,0),(.6,.08),(.5,.16),(0,.2)],(0,0,0),G); o.rotation_euler=UP; o.location=(.53,-.6,2.45); plate([crescent(.3)],.05,mat('#33205c',.3),.53,2.45,-.83,1,.01)
    plate([crescent(.62)],.3,G,0,9.55,0,1,.06); [ball((s*2.45,-.1,6.75),.22,G) for s in(-1,1)]
def candle3():
    # サンプルの燭台（同じ作り）
    G=metal('gold',.2); k=2.05
    with made() as g:
        lathe([(0,0),(1.05,0),(1.1,.05),(1.05,.1),(.8,.14),(.74,.2),(.5,.27),(.28,.36),(.16,.5),(.13,.62),(.26,.7),(.28,.78),(.14,.86),(.1,1.0),(.12,1.3),(.2,1.42),(.22,1.5),(.12,1.58),(.09,1.75),(.1,2.0),(.24,2.1),(.26,2.18),(.12,2.26),(.1,2.4),(0,2.42)],(0,0,0),G,64,2)
        for x,z,h in((1.2,1.98,.85),(-1.2,1.98,.85),(0,2.36,1.0)):
            lathe([(0,0),(.1,.02),(.36,.12),(.4,.18),(.36,.2),(.18,.17),(.2,.36),(.23,.4),(.17,.41),(0,.38)],(x,0,z),G,64,2); lathe([(0,.3),(.135,.3),(.135,.3+h*.5),(.13,.3+h),(.105,.33+h),(.06,.3+h),(0,.29+h)],(x,0,z),wax(),48,2); lathe([(.012,.28+h),(.012,.4+h),(0,.41+h)],(x,0,z),mat('#1a1010',.9),12); lathe([(0,.36+h),(.055,.42+h),(.085,.52+h),(.06,.68+h),(.02,.82+h),(0,.88+h)],(x,0,z),grad_emit('#ff9a3c','#ffe9a8'),32,2)
        for s in(1,-1):
            for p in ([(0,1.45),(.45,1.0),(1.2,1.25),(1.2,2.0)],[(.62,1.17),(.95,1.1),(.98,1.5),(.72,1.45)],[(.3,1.27),(.1,1.6),(.42,1.85),(.5,1.6)]):
                cu=bpy.data.curves.new('a','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.058; cu.bevel_resolution=6; cu.resolution_u=24; sp=cu.splines.new('BEZIER'); sp.bezier_points.add(1); a,b=sp.bezier_points; a.co=(s*p[0][0],0,p[0][1]); a.handle_right=(s*p[1][0],0,p[1][1]); a.handle_left=a.co; b.co=(s*p[3][0],0,p[3][1]); b.handle_left=(s*p[2][0],0,p[2][1]); b.handle_right=b.co; cu.materials.append(G); link(bpy.data.objects.new('a',cu))
            for x,z in((.72,1.45),(.5,1.6)): ball((s*x,0,z),.085,G)
        ball((0,-.17,1.46),.17,gem(),(1,.6,1.25))
    group(g.objs,(0,0,.12),scale=k); [point((x*k,-.4,z*k),40,'#ffb060') for x,z in((1.2,3.5),(-1.2,3.5),(0,4.0))]
def hourglass():
    W=wood('#2a1622','#74495e',.28); G=metal('gold'); 
    for z in(.15,8.7): lathe([(0,0),(2.5,0),(2.6,.12),(2.6,.42),(2.35,.55),(2.2,.62),(0,.62)],(0,0,z),W); torus((0,0,z+.3),2.6,.06,G)
    for i in range(4): a=PI/4+i*PI/2; lathe([(0,0),(.16,0),(.2,.3),(.12,.6),(.12,3.3),(.24,3.6),(.24,3.9),(.12,4.2),(.12,6.9),(.2,7.3),(.16,7.9),(0,7.9)],(2.0*math.cos(a),2.0*math.sin(a),.77),G,20)
    S=mat('#e7c98a',.6,0,emit='#d9a850',es=.25); lathe([(0,.85),(1.45,.85),(1.55,1.3),(1.35,1.7),(.6,2.5),(0,2.95)],(0,0,0),S); lathe([(0,4.8),(.14,4.85),(.9,5.8),(1.3,6.5),(0,6.35)],(0,0,0),S); rope((0,0,2.9),(0,0,4.85),.03,S)
    lathe([(1.5,.78),(1.75,1.1),(1.72,2.0),(1.1,3.4),(.18,4.65),(.18,4.85),(1.1,6.1),(1.72,7.4),(1.75,8.3),(1.5,8.65)],(0,0,0),glassy(),64); [plate([star(4,.28,.09)],.05,mat('#fff4cc',.3,0,emit='#ffe7a8',es=1),x,z,-1.2,1,.01) for x,z in((-.5,1.5),(.5,1.9),(.1,6.0))]
def quill():
    I=mat('#1c1530',.08,0,Coat_Weight=1.); G=metal('gold'); lathe([(0,.1),(1.9,.1),(2.1,.3),(2.15,1.4),(1.9,2.3),(1.1,2.8),(.95,3.2),(1.2,3.45),(1.0,3.5),(.8,3.2),(0,3.0)],(-.7,0,0),I,64); torus((-.7,0,3.0),1.0,.09,G); torus((-.7,0,.4),2.1,.07,G); emblem('moon',-.7,1.4,.75,G,-2.12,.08)
    a=(-.6,0,2.9); b=(2.9,0,9.7); n=60; V=noise_mat('#d8c8ec','#ffffff',4,.7,.05); f=lambda t:(a[0]+(b[0]-a[0])*t+.55*math.sin(PI*t),0,a[2]+(b[2]-a[2])*t); tube([f(i/12) for i in range(13)],.05,mat('#c9b48a',.4),taper=[1.2-.9*i/12 for i in range(13)])
    for i in range(16,n*2):
        t=i/(n*2); q=f(t); q2=f(t+.01); an=math.atan2(q2[2]-q[2],q2[0]-q[0]); w=1.25*math.sin(PI*min(1,(t-.12)*1.12+.02))**.6 if t<.98 else .2
        for s in(-1,1): d=an+s*(.95-.5*t); L=w*random.uniform(.88,1)*(1 if s>0 else .75); tube([q,(q[0]+L*.55*math.cos(d),-.03*s,q[2]+L*.55*math.sin(d)),(q[0]+L*math.cos(d-s*.3),-.06,q[2]+L*math.sin(d-s*.3))],.036,V,res=3)
def globe():
    G=metal('gold'); base_wood(1.9,1.0); lathe([(0,1),(.7,1),(.5,1.3),(.22,1.6),(.3,1.8),(.18,2.1),(0,2.2)],(0,0,0),G); 
    m=noise_mat('#1c2a66','#5f9a92',.55,.35,.12,pos=(.49,.53)); ball((0,0,5.5),2.75,m,seg=64)
    with made() as g:
        torus((0,0,0),3.15,.1,G,UP,96); [ball((0,0,s*3.0),.16,G) for s in(-1,1)]; torus((0,0,0),2.78,.03,G); 
        for lz in(1.4,-1.4): torus((0,0,lz),math.sqrt(2.77**2-1.4**2),.018,G)
    group(g.objs,(0,0,5.5),(0,.41,0)); rope((0,0,2.1),(0,0,2.45),.16,G); S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=1)
    for x,z in((-1.2,6.8),(.8,7.2),(1.5,5.0),(-.5,4.3),(-1.9,5.2)): y=-math.sqrt(max(0,2.78**2-x*x-(z-5.5)**2)); plate([star(4,.3,.09)],.05,S,x,z,y-.03,1,.01)
def teacup():
    C=mat('#f4ecf8',.12,0,Coat_Weight=1.,Subsurface_Weight=.2,Subsurface_Scale=.2); G=metal('gold'); lathe([(0,.1),(1.6,.1),(1.7,.25),(3.2,.6),(4.0,1.0),(4.05,1.1),(3.1,.78),(1.6,.48),(0,.45)],(0,0,0),C,72); torus((0,0,1.08),4.02,.055,G,seg=96)
    lathe([(0,.6),(1.1,.6),(1.2,.75),(1.0,.95),(1.5,1.3),(2.4,2.3),(2.75,3.6),(2.95,4.9),(3.0,4.95),(2.85,4.9),(2.6,3.6),(2.2,2.4),(0,1.5)],(0,0,0),C,72); torus((0,0,4.93),2.93,.06,G,seg=96); lathe([(0,4.35),(2.72,4.35)],(0,0,0),mat('#7a3f1c',.05,0,Coat_Weight=1.),64,0)
    tube([(2.75,0,4.2),(3.9,0,4.45),(4.2,0,3.3),(3.3,0,2.4),(2.4,0,2.35)],.2,C); emblem('moon',0,3.15,.95,G,-2.68,.06); [plate([star(4,.26,.08)],.04,G,x,z,-2.55,1,.01) for x,z in((1.35,3.8),(-1.35,3.7))]; st=puffm('#ffffff',.16)
    [ball((.35*math.sin(z*1.3),0,z),.35+.05*(z-5),st,(1,1,1.5)) for z in (5.6,6.3,7.0,7.8,8.6)]
def puffm(c,k):
    m=mat(c,1,0,emit=c,es=.5).copy(); t=m.node_tree; N=t.nodes; L=t.links; b=bsdf(m); lw=N.new('ShaderNodeLayerWeight'); s=N.new('ShaderNodeMath'); s.operation='SUBTRACT'; s.inputs[0].default_value=1; L.new(lw.outputs['Facing'],s.inputs[1]); p=N.new('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2.5; L.new(s.outputs[0],p.inputs[0]); q=N.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=k; L.new(p.outputs[0],q.inputs[0]); L.new(q.outputs[0],b.inputs['Alpha']); return m
def crystal():
    G=metal('gold'); lathe([(0,.1),(2.1,.1),(2.2,.3),(1.9,.55),(1.3,.8),(1.0,1.2),(1.2,1.7),(1.75,2.1),(1.65,2.2),(0,1.9)],(0,0,0),G,64); 
    for i in range(3): a=-PI/2+i*2*PI/3; tube([(1.3*math.cos(a),1.3*math.sin(a),1.9),(2.0*math.cos(a),2.0*math.sin(a),2.6),(2.35*math.cos(a),2.35*math.sin(a),3.3)],.12,G,taper=(1.4,1,.6))
    m=noise_mat('#3a1f78','#b48cf0',.5,.05,0,pos=(.3,.7)).copy(); b=bsdf(m); b.inputs['Coat Weight'].default_value=1; hs=[n for n in m.node_tree.nodes if n.type=='HUE_SAT'][0]; m.node_tree.links.new(hs.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.45; ball((0,0,5.3),2.85,m,seg=64); S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=1.2)
    y=lambda x,z:-math.sqrt(max(0,2.86**2-x*x-(z-5.3)**2)); plate([crescent(.95)],.06,S,-.1,5.4,-2.95,1,.02); [plate([star(4,r,r*.3)],.04,S,x,z,y(x,z)-.03,1,.005) for x,z,r in((-1.5,6.6,.32),(1.4,4.2,.3),(1.2,6.7,.22),(-1.6,4.3,.2),(.7,5.9,.22))]
def starjar():
    lathe([(0,.15),(2.3,.15),(2.65,.4),(2.75,1.2),(2.75,5.6),(2.5,6.5),(1.75,7.1),(1.6,7.4),(1.6,7.9),(1.75,8.0)],(0,0,0),glassy('#dfe8ff',.2),64); lathe([(0,7.5),(1.45,7.5),(1.55,8.0),(1.65,8.9),(0,8.95)],(0,0,0),noise_mat('#7a5436','#b98a5a',6,.9,.5)); S=[mat(c,.3,0,emit=c,es=e) for c,e in(('#ffd873',.8),('#ffeeb0',1.0),('#d9c2ff',.7))]
    for i in range(46): a=random.uniform(0,2*PI); r=2.15*math.sqrt(random.random()); z=.65+abs(random.gauss(0,1))*1.1; o=plate([star(5,1,.5)],.28,S[i%3 if i%5 else 2],r*math.cos(a),min(z,4.2),r*math.sin(a)*.9,random.uniform(.32,.55),.09); o.rotation_euler=(PI/2+random.uniform(-.6,.6),random.uniform(-1,1),random.uniform(-.6,.6))
    [ball((random.uniform(-1.8,1.8),random.uniform(-1.4,1.4),random.uniform(2.5,6)),.05,S[1],seg=8) for _ in range(26)]; point((0,0,2.6),60,'#ffd98a',.5); G=metal('gold'); torus((0,0,7.3),1.68,.1,G); tube([(.6,-1.62,7.3),(1.0,-1.9,6.6),(1.2,-2.1,6.0)],.04,G); plate([star(5,.5,.23)],.1,G,1.25,5.6,-2.85,1,.03)
def musicbox():
    R=mat('#8a3f62',.25,0,Coat_Weight=.7); G=metal('gold'); cube((0,0,2.1),(6.4,4.2,3.0),R,.18); [cube((0,0,z),(6.7,4.5,.32),G,.08) for z in(.45,3.62)]; [ball((sx*2.9,sy*1.9,.2),.32,G) for sx in(-1,1) for sy in(-1,1)]
    cube((0,2.0,5.4),(6.4,.4,3.5),R,.12,(-.22,0,0)); cube((0,1.72,5.42),(5.6,.1,2.8),mat('#3a1b2d',.8),.02,(-.22,0,0)); cube((0,1.66,5.42),(4.6,.06,2.1),mat('#c9d0ee',.03,1),.02,(-.22,0,0)); emblem('note',0,2.05,.95,G,-2.16,.1)
    for s in(-1,1): tube([(s*2.7,-2.13,1.1),(s*2.2,-2.13,1.5),(s*2.7,-2.13,2.0),(s*2.2,-2.13,2.5),(s*2.7,-2.13,3.0)],.05,G)
    lathe([(0,3.75),(1.0,3.75),(1.0,3.9),(.3,3.95),(.16,4.1),(.13,4.3),(0,4.3)],(0,-.2,0),G); plate([crescent(.85)],.22,mat('#ffeeb8',.3,.4,emit='#ffdf90',es=.4),0,5.3,-.2,1,.06); plate([star(5,.3,.14)],.1,G,.42,5.5,-.2,1,.02)
    tube([(3.2,-.4,2.1),(3.75,-.4,2.1),(3.8,-.4,2.7)],.08,G); ball((3.8,-.4,2.85),.2,G); [emblem('note',x,z,.5,G,-.6,.06) for x,z in((-2.6,8.6),(2.4,9.0))]
def moonlamp():
    m=noise_mat('#cbb27c','#fff4d0',.9,.8,.35,pos=(.35,.6)).copy(); hs=[n for n in m.node_tree.nodes if n.type=='HUE_SAT'][0]; b=bsdf(m); m.node_tree.links.new(hs.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.4; ball((0,0,5.7),2.8,m,seg=64); W=wood('#2a1622','#74495e',.3); lathe([(0,.1),(1.8,.1),(1.9,.3),(1.7,.6),(.9,.9),(.6,1.4),(.75,2.0),(1.2,2.7),(1.35,3.2),(1.1,3.3),(0,3.0)],(0,0,0),W,64); G=metal('gold'); torus((0,0,3.2),1.25,.07,G); torus((0,0,.45),1.86,.06,G); point((0,-2,2.2),30,'#ffe0a0')
def plant(): 
    L=LEAF(); P_=mat('#4a2f70',.3,0,Coat_Weight=.5); G=metal('gold'); lathe([(0,.1),(1.5,.1),(1.6,.3),(2.1,3.0),(2.3,3.15),(2.3,3.5),(2.0,3.5),(1.9,3.2),(0,3.1)],(0,0,0),P_,64); torus((0,0,3.35),2.3,.08,G); emblem('moon',0,1.75,.7,G,-1.95,.08); lathe([(0,3.2),(1.9,3.15)],(0,0,0),noise_mat('#1a1012','#3a2622',9,.95,.8),32,0)
    for i in range(26): a=random.uniform(.25,PI-.25); leaf((random.uniform(-.9,.9),random.uniform(-.9,.9),3.1),random.uniform(1.8,3.2),a,L,.17,random.uniform(-.5,.7),.35)
    F=mat('#fbe9a0',.5,0,Subsurface_Weight=.3,Subsurface_Scale=.2,emit='#ffe08a',es=.25)
    for x,z,y in((-2.0,7.0,-.6),(0.1,8.6,-.2),(2.1,7.3,-.6),(-.95,5.9,-1.4),(1.1,5.8,-1.5)): tube([(x*.2,0,3.2),(x*.65,y*.4,(z+3)/2+.3),(x,y,z)],.06,L.copy() if 0 else mat('#4a7a5c',.6)); flower5((x,y-.1,z),.95,F,mat('#e0a040',.5),4,(PI/2-.25,0,random.uniform(-.3,.3)))
def lantern(h=0):
    I=mat('#2a2230',.4,.8); G=metal('gold'); lathe([(0,.1),(1.9,.1),(1.95,.3),(1.75,.55),(1.6,.9),(0,.95)],(0,0,0),G,6,0); lathe([(1.75,7.2),(1.95,7.35),(1.6,7.7),(.7,8.5),(.35,8.8),(0,8.85)],(0,0,0),G,6,0)
    for i in range(6): a=i*PI/3; tube([(1.55*math.cos(a),1.55*math.sin(a),.9),(1.7*math.cos(a),1.7*math.sin(a),7.3)],.1,G,smoothc=False)
    lathe([(1.45,.95),(1.6,7.25)],(0,0,0),mat('#ffb45a',.1,0,emit='#ff9a3c',es=.3,Alpha=.22),6,0); lathe([(0,.95),(.6,.95),(.62,3.6),(.5,3.7),(0,3.5)],(0,0,0),wax()); flame(0,0,3.7,1.7,160); torus((0,0,9.35),.5,.07,G,UP); [plate([star(5,.42,.19)],.08,G,1.0*s,z,-1.62,1,.02) for s,z in((-.0,6.4),)]
def catbed():
    c=CL['plum']; F=cloth(*c,T('m-stars'),METAL['gold'],(3,3),rough=.9,weave=18); D=cloth('#2a1d3c','#3d2c56',rough=.95,weave=18); torus((0,0,1.35),3.35,1.05,F,seg=96).scale=(1,.8,1); lathe([(0,1.2),(2.6,1.3),(3.0,1.6)],(0,0,0),D).scale=(1,.8,1); K=noise_mat('#0c0912','#2a2236',9,.75,.35,sheen='#8a7ab8'); E=mat('#ffd76a',.1,0,emit='#ffc040',es=.6)
    ball((.45,.1,2.45),1.75,K,(1.25,.95,.82)); ball((-1.35,-.55,3.15),1.05,K,(1.05,.92,.92)); [mesh([(-.36,0,0),(.36,0,0),(0,.32,0),(0,-.3,0),(0,0,.95)],[(0,3,4),(3,1,4),(1,2,4),(2,0,4)],K,True,(-1.35+s*.6,-.6,3.8)).__setattr__('rotation_euler',(0,s*.28,0)) for s in(-1,1)]
    [tube([(-1.35+s*.65,-1.47,3.13),(-1.35+s*.42,-1.54,3.0),(-1.35+s*.2,-1.52,3.13)],.045,E) for s in(-1,1)]; ball((-1.35,-1.55,2.82),.09,mat('#c98a9a',.4),(1.2,.7,.8)); tube([(2.3,.0,2.2),(2.5,-1.2,2.0),(1.2,-1.75,2.0),(-.1,-1.7,2.1),(-.6,-1.5,2.25)],.3,K,taper=(1.1,1.1,1,.9,.6)); [ball((-.9+s*.3-.6,-1.35,2.1),.33,K,(1,1.3,.7)) for s in(-1,1)]
    G=metal('gold'); torus((-1.3,-.62,2.45),.82,.07,G,(.25,.1,0)); ball((-1.4,-1.5,2.35),.14,G)
def telescope():
    W=wood('#3a2418','#8a5a3a',.35,'z'); G=metal('gold'); N_=mat('#24306a',.25,0,Coat_Weight=.6); top=(0,0,5.2)
    for x,y in((-2.4,-.9),(2.4,-.9),(0,1.8)): tube([top,(x,y,.15)],.16,W,smoothc=False,taper=(1.1,.8)); ball((x,y,.2),.18,G)
    torus((0,.0,2.7),.95,.05,G); ball(top,.42,G)
    with made() as g:
        for a,b,r,m in((-3.6,2.6,.72,N_),(2.4,4.1,.88,G),(-4.2,-3.5,.5,G),(-3.75,-3.45,.82,G),(-.3,.15,.79,G),(1.2,1.4,.78,G)): o=lathe([(0,a),(r*.96,a),(r,a+.06),(r,b-.06),(r*.96,b),(0,b)],(0,0,0),m,48,1)
        lathe([(0,4.12),(.75,4.12)],(0,0,0),mat('#8fb0ff',.02,0,Coat_Weight=1.,emit='#6a8af0',es=.3),32,0); [plate([star(4,.3,.09)],.05,G,.0,z,-.75,1,.01) for z in(-2.4,-1.2,.7,2.0)]
    group(g.objs,(0,-.1,5.9),(-.12,1.0,0)); S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=1.1); [plate([star(4,r,r*.28)],.05,S,x,z,0,1,.01) for x,z,r in((-3.4,8.6,.5),(-2.2,9.5,.3),(-4.2,7.2,.25))]
def brooch():
    G=metal('gold'); F=cloth('#4a2f70','#7a55b0',rough=.6,weave=30)
    for s in(-1,1): o=plate([[(-.75,0),(.75,0),(.85,-4.6),(0,-3.9),(-.85,-4.6)]],.1,F,s*.7,5.0,.2,1,.03); o.rotation_euler=(PI/2,-s*.28,0); 
    o=lathe([(0,0),(2.5,0),(2.8,.12),(2.75,.35),(2.35,.4),(2.2,.28),(0,.3)],(0,0,0),G,72); o.rotation_euler=UP; o.location=(0,0,5.9); o=lathe([(0,.3),(2.15,.3)],(0,0,0),mat('#33205c',.08,0,Coat_Weight=1.),64,0); o.rotation_euler=UP; o.location=(0,-.02,5.9); emblem('star',0,5.9,1.45,G,-.5,.25); [ball((2.55*math.cos(i*PI/8),-.42,5.9+2.55*math.sin(i*PI/8)),.17,mat('#fff6e6',.15,0,Coat_Weight=1.) if i%2 else gem(),seg=16) for i in range(16)]
def ribbon(cl='rose',x=0,z=5.4,k=1.0,c=None):
    c=c or CL[cl]; F=cloth(*c,rough=.45,weave=40,sheen='#ffd0e0'); G=metal('gold')
    with made() as g:
        for s in(-1,1):
            vs=[];n=30;w=10
            for i in range(n+1):
                t=i/n; a=t*2*PI; X=s*(2.05-2.05*math.cos(a)); Y=.75*math.sin(a); H=.45+1.55*math.sin(a/2)**.8
                for j in range(w+1): v=j/w*2-1; vs.append((X,Y+.12*math.sin(v*5+t*3)*math.sin(a/2),v*H+.25*math.sin(a/2)))
            o=mesh(vs,[(i*(w+1)+j,i*(w+1)+j+1,(i+1)*(w+1)+j+1,(i+1)*(w+1)+j) for i in range(n) for j in range(w)],F,True); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.07
            vs=[]
            for i in range(13):
                t=i/12
                for j in range(9): v=j/8*2-1; vs.append((s*(.3+1.5*t)+v*(.4+.55*t),-.3-.14*math.sin(v*4+t*5),-t*4.6-(.65*(1-abs(v)) if i==12 else 0)*-1))
            o=mesh(vs,[(i*9+j,i*9+j+1,(i+1)*9+j+1,(i+1)*9+j) for i in range(12) for j in range(8)],F,True); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.06
        cube((0,-.4,.05),(1.3,1.5,1.35),F,.35); plate([crescent(.42)],.12,G,0,.05,-1.22,1,.03)
    return group(g.objs,(x,0,z),scale=k)
def key():
    G=metal('gold'); 
    with made() as g:
        torus((0,0,2.7),1.5,.3,G,UP); emblem('moon',0,2.7,.85,G,0,.2); [ball((1.5*math.cos(a),0,2.7+1.5*math.sin(a)),.36,G) for a in(PI/2,0,PI)]; lathe([(0,-4.6),(.24,-4.5),(.24,.3),(.45,.5),(.45,.7),(.28,.8),(.28,1.0),(.45,1.15),(0,1.3)],(0,0,0),G); [cube((.65,0,z),(1.1,.28,.5),G,.05) for z in(-4.0,-3.1)]; cube((1.1,0,-3.55),(.28,.28,.6),G,.05); ball((0,-.33,.6),.22,gem())
    group(g.objs,(-.2,0,5.4),(0,.6,0)); F=cloth('#4a2f70','#7a55b0',rough=.5); tube([(1.7,.1,8.3),(3.4,.1,8.9),(3.6,0,7.2),(2.7,-.1,5.8),(3.1,0,4.6)],.13,F); tassel(3.12,0,4.4,1.7)
def watch():
    G=metal('gold'); 
    with made() as g:
        o=lathe([(0,0),(2.9,0),(3.3,.2),(3.35,.6),(3.1,.85),(2.85,.8),(2.75,.5),(2.7,.2),(0,.2)],(0,0,0),G,72); o.rotation_euler=UP; o=lathe([(0,.62),(2.74,.62)],(0,0,0),mat('#f6eedd',.4),64,0); o.rotation_euler=UP; D=mat('#33205c',.4)
        for i in range(12): a=i*PI/6; i%3 and ball((2.2*math.sin(a),-.66,2.2*math.cos(a)),.1,D,seg=12)
        for t,a in(('XII',0),('III',PI/2),('VI',PI),('IX',3*PI/2)): text(t,2.1*math.sin(a),2.1*math.cos(a),.72,D,-.66,.03)
        plate([crescent(.62)],.03,G,0,-.75,-.67,1,.01); plate([[(-.09,-.3),(-.05,1.7),(0,1.95),(.05,1.7),(.09,-.3)]],.05,D,0,0,-.76,1,.01); o=plate([[(-.12,-.3),(-.07,1.1),(0,1.3),(.07,1.1),(.12,-.3)]],.05,D,0,0,-.72,1,.01); o.rotation_euler=(PI/2,1.0,0); ball((0,-.8,0),.14,G)
        lathe([(0,3.2),(.35,3.2),(.45,3.5),(.45,3.9),(.3,4.0),(0,4.0)],(0,-.4,0),G); torus((0,-.4,4.5),.6,.1,G,UP)
    group(g.objs,(-.3,0,4.0),(-.08,0,0)); f=lambda t:(-.3+3.6*t+.4*math.sin(t*6),-.4,8.9+.4*math.sin(t*3)-4.4*t**2.5); [torus(f(i/26),.17,.04,G,(PI/2 if i%2 else 0,i*.5,.5*(i%2)),20) for i in range(27)]
def hairpin():
    G=metal('gold'); rope((-3.9,0,.8),(1.3,0,6.6),.13,G); ball((-3.95,0,.75),.15,G); plate([star(5,2.3,1.05)],.35,G,1.7,7.0,0,1,.12); plate([star(5,1.3,.6)],.5,mat('#ffeeb8',.2,.5,emit='#ffdf90',es=.3),1.7,7.0,0,1,.08); ball((1.7,-.3,7.0),.35,gem()); 
    for x,z,l in((.6,5.5,2.4),(1.7,5.8,3.4),(2.8,5.6,2.6)): [torus((x,0,z-i*.17),.08,.02,G,(PI/2 if i%2 else 0,0,0),14) for i in range(int(l/.17))]; plate([star(5,.42,.2)],.1,G,x,z-l-.35,0,1,.03) if x==1.7 else ball((x,0,z-l-.2),.24,gem('#9a7be0' if x<1 else '#e0a9c6'),(1,1,1.4))
    [flower5((x,-.35,z),.5,mat('#e6d0fa',.5)) for x,z in((.35,6.0),(.75,6.6))]
def pendant():
    G=metal('gold'); f=lambda t:(-3.8+7.6*t,.2,9.7-5.2*math.sin(PI*t)**.9*1.0); [torus(f(i/60),.12,.032,G,(PI/2 if i%2 else 0,i*.3,.4),14) for i in range(61)]; torus((0,0,4.65),.28,.07,G,UP); emblem('moon',0,2.75,1.9,G,0,.42); ball((.75,-.1,2.9),.42,gem('#8a5fe0',.5)); torus((.75,-.1,2.9),.44,.06,G,UP); [ball((-1.55+1.6*(1-math.cos(a)),-.24,2.75+1.62*math.sin(a)),.07,mat('#ffffff',.05,0,Coat_Weight=1.),seg=10) for a in(-.7,-.35,0,.35,.7)]
def crown_(metal_='gold'):
    G=metal(metal_); F=cloth('#4a2f70','#7a55b0',rough=.8); C=mat('#fff6e6',.15,0,Coat_Weight=1.); n=8; ball((0,0,2.8),2.75,F,(1.0,1.0,.95)); N=160; vs=[]
    for i in range(N): a=2*PI*i/N; k=abs(((a*n/(2*PI))%1)-.5)*2; h=2.6+3.0*(k**1.7); r=lambda z:3.0+.16*(z-1); [vs.append(((r(z)+o)*math.sin(a),-(r(z)+o)*math.cos(a),z)) for o in(0,-.14) for z in(1.0,h)]
    fs=[]; 
    for i in range(N): j=(i+1)%N; a=lambda i,k:i*4+k; fs+=[(a(i,0),a(j,0),a(j,1),a(i,1)),(a(i,3),a(j,3),a(j,2),a(i,2)),(a(i,1),a(j,1),a(j,3),a(i,3)),(a(i,0),a(i,2),a(j,2),a(j,0))]
    mesh(vs,fs,G); lathe([(2.95,.6),(3.2,.65),(3.25,.9),(3.12,1.2),(3.12,1.8),(3.27,2.05),(3.18,2.2),(2.95,2.2)],(0,0,0),G,72)
    for i in range(n): a=2*PI*i/n; p=(3.72*math.sin(a),-3.72*math.cos(a)); ball((p[0]*1.0,p[1]*1.0,5.75),.27,C if i else gem('#ffeeb8',.6)); q=a+PI/n; ball((3.2*math.sin(q),-3.2*math.cos(q),1.5),.33,gem('#c0405c' if i%2 else '#3f5fd0',.35),(1,1,.8)); ball((3.2*math.sin(a),-3.2*math.cos(a),1.5),.24,gem('#7b4fd0',.4))
    emblem('moon',0,3.6,.75,G,-3.5,.14); [tube([(3.4*math.sin(a),-3.4*math.cos(a),4.2),(2.2*math.sin(a),-2.2*math.cos(a),6.6),(0,0,7.1)],.12,G) for a in[2*PI*(i+0)/4 for i in range(4)]]; ball((0,0,7.3),.38,G); emblem('star',0,8.4,.8,G,0,.25)
def tiara():
    G=metal('silver',.12); f=lambda t,h=0,k=1:(4.1*k*math.sin(t),-3.0*math.cos(t)+2,1.6+1.2*math.cos(t)*0+h); T0=[-1.35+2.7*i/40 for i in range(41)]; tube([f(t) for t in T0],.16,G); tube([f(t,.65) for t in T0],.07,G); D=mat('#eef2ff',.02,0,Coat_Weight=1.,emit='#cfd8ff',es=.3)
    [ball(f(t,.33),.15,D,seg=12) for t in T0[1::2]]
    for i,t in enumerate([-1.05,-.7,-.35,0,.35,.7,1.05]):
        h=[1.5,2.2,3.0,4.6,3.0,2.2,1.5][i]; a=f(t-.17,.65); b=f(t+.17,.65); c=f(t,h+.65); tube([a,(a[0]*.6+c[0]*.4+.2*(c[0]-b[0]),a[1],a[2]+h*.5),c],.085,G); tube([b,(b[0]*.6+c[0]*.4+.2*(c[0]-a[0]),b[1],b[2]+h*.5),c],.085,G); ball((c[0],c[1]-.05,c[2]+.15),.2,D if i!=3 else G); ball((c[0]*1.0,c[1]-.02,1.6+.65+h*.4),.22+.1*(i==3),gem('#8a5fe0' if i%2 else '#b9a0ff',.45),(1,.7,1.4))
    emblem('star',0,7.6,.85,G,f(0)[1],.18)
# ---------- インテリア ----------
def bookstack(v=0):
    G=metal('gold',.3); L=[('#4a3070',6.6,5.0,1.25,.05),('#2f4a72',5.8,4.6,1.0,-.12),('#7a3450',6.0,4.7,1.1,.16),('#3f6152',5.0,4.2,.95,-.2)] if not v else [('#2a1d2e',7.0,5.2,1.6,-.04),('#5a2a24',6.2,4.8,1.35,.12),('#24344a',5.6,4.6,1.2,-.15)]; z=.12
    for i,(c,w,d,h,r) in enumerate(L):
        with made() as g:
            m=noise_mat(mixhex(c,'#000000',.2),mixhex(c,'#ffffff',.08),4,.5,.25 if not v else .7,detail=8); [cube((0,0,k),(w,d,.14),m,.05) for k in(.07,h-.07)]; o=cube((0,-d/2+.12,h/2),(w,.34,h),m,.14); cube((0,.1,h/2),(w-.35,d-.35,h-.2),noise_mat('#c9b48a','#efe0c0',30,.9,.6,(.05,.05,3)),.02)
            for x in(-w*.38,-w*.3,w*.3,w*.38): cube((x,-d/2-.06,h/2),(.1,.06,h*.98),G,.02)
            if not v: cube((0,-d/2-.05,h/2),(w*.34,.04,h*.45),G,.02)
            else:
                emblem(['moon','spark','star'][i],0,h/2,h*.32,G,-d/2-.09,.05)
                for sx in(-1,1): [cube((sx*(w/2-.25),sy*(d/2-.3)-.02,k),(.56,.6,.2),G,.05) for sy in(-1,) for k in(.08,h-.08)]
        group(g.objs,(random.uniform(-.2,.2),0,z),(0,0,r)); z+=h
    if not v: 
        o=cube((.3,-.1,z+.12),(3.6,2.6,.12),mat('#efe0c0',.8),.02,(0,0,.3)); tube([(1.6,-1.2,z+.2),(2.6,-2.6,z-.5),(2.7,-2.8,z-2.2)],.05,mat('#b04a6a',.6)); lathe([(0,0),(.8,0),(.85,.1),(.3,.2),(.2,.5),(0,.5)],(-.4,0,z+.18),G); lathe([(0,.4),(.32,.4),(.32,1.6),(0,1.55)],(-.4,0,z+.18),wax()); flame(-.4,0,z+1.85,1.0,40)
    else: ball((0,0,z+1.35),1.3,gem('#8a5fe0',.35)); lathe([(0,0),(1.0,0),(1.05,.12),(.7,.3),(.8,.45),(0,.4)],(0,0,z),G)
def floorlamp(cl):
    G=metal('gold'); c=CL[cl]; F=cloth(*c,T('m-stars') if cl=='night' else T('m-damask'),METAL['gold'],(1.6,1.6) if cl=='night' else (1.2,1.8),axes='xz',rough=.8,foil_metal=0); b=bsdf(F); b.inputs['Emission Strength'].default_value=.5; hs=[n for n in F.node_tree.nodes if n.type=='MIX'][-1]; F.node_tree.links.new(hs.outputs[2],b.inputs['Emission Color'])
    lathe([(0,.1),(1.7,.1),(1.75,.25),(1.4,.45),(.5,.6),(.25,.9),(.14,1.2),(.14,3.0),(.26,3.15),(.26,3.35),(.13,3.5),(.13,6.2),(0,6.2)],(0,0,0),G,48); prof=[(2.75,5.9),(2.45,6.5),(1.95,7.4),(1.55,8.4),(1.4,9.3)]; lathe(prof,(0,0,0),F,96,1,(12,.02)); torus((0,0,5.92),2.76,.07,G); torus((0,0,9.3),1.42,.07,G); lathe([(0,9.3),(.1,9.35),(.18,9.55),(.08,9.75),(0,9.8)],(0,0,0),G)
    [tube([(2.74*math.cos(a),2.74*math.sin(a),5.9),(2.74*math.cos(a),2.74*math.sin(a),5.35)],.03,G,smoothc=False) for a in[i*2*PI/90 for i in range(90)]]; [ball((2.74*math.cos(a),2.74*math.sin(a),5.3),.06,G,seg=8) for a in[i*2*PI/30 for i in range(30)]]
    point((0,0,6.4),230,'#ffd08a',.5); point((0,-1.5,5.0),40,'#ffd08a',.4); tube([(.6,-1.0,5.8),(.6,-1.0,4.7)],.02,G,smoothc=False); (plate([star(5,.3,.14)],.08,G,.6,4.4,-1.0,1,.02) if cl=='night' else ball((.6,-1,4.55),.15,G))
def vase(cl,fl,kind='five'):
    c=CL[cl]; G=metal('gold'); lathe([(0,.1),(1.0,.1),(1.1,.25),(.95,.45),(1.7,1.3),(1.95,2.3),(1.6,3.4),(.95,4.1),(.85,4.5),(1.15,4.9),(1.05,4.92),(.7,4.5),(0,4.0)],(0,0,0),mat(c[0],.12,0,Coat_Weight=1.),64); torus((0,0,4.9),1.12,.06,G); torus((0,0,.3),1.08,.06,G); torus((0,0,4.05),.98,.05,G); emblem('moon' if cl=='night' else 'spark',0,2.3,.75,G,-1.98,.06); S=mat('#4a7a5c',.6); L=LEAF(); M=mat(fl,.5,0,Subsurface_Weight=.3,Subsurface_Scale=.2)
    if kind=='five':
        for x,z,y in((-2.3,7.2,-.4),(-.9,8.6,-.1),(.8,7.6,-.9),(2.3,8.0,-.3),(-1.3,6.3,-1.1),(1.9,6.2,-.9),(.1,6.5,-1.3)): tube([(x*.12,0,4.4),(x*.5,y*.4,(z+4.6)/2),(x,y,z)],.055,S); flower5((x,y,z),.82,M,None,5,(PI/2-.3,0,random.uniform(-.4,.4)))
        [leaf((0,-.2,4.6),random.uniform(1.6,2.4),a,L,.24,random.uniform(-.2,.6)) for a in(.3,.8,2.3,2.8,1.5,.55,2.6)]
    else:
        B=mat('#4a2c26',.8)
        for P_ in ([(0,0,4.3),(-.6,0,6.3),(-1.9,0,8.0),(-2.6,0,9.3)],[(0,0,4.3),(.6,0,6.1),(2.0,-.1,7.2),(3.3,0,7.9)],[(-.6,0,6.3),(.3,-.2,7.8),(.5,0,9.4)]):
            tube(P_,.11,B,taper=[1.2,1,.7,.4][:len(P_)]); 
            for i in range(17): t=random.uniform(.38,1)*(len(P_)-1); k=min(int(t),len(P_)-2); q=[P_[k][j]+(P_[k+1][j]-P_[k][j])*(t-k) for j in range(3)]; flower5((q[0]+random.gauss(0,.3),q[1]-.35+random.uniform(-.2,.2),q[2]+random.gauss(0,.3)),random.uniform(.38,.55),M,mat('#d05a80',.5),5,(PI/2+random.uniform(-.4,.2),0,random.uniform(-.5,.5)))
def cushion(cl,emb):
    c=CL[cl]; F=cloth(*c,T('m-damask') if cl=='plum' else T('m-stars'),mixhex(c[1],'#ffffff',.18) if cl=='plum' else METAL['gold'],(2.6,3.9) if cl=='plum' else (3,3),rough=.7,weave=20,foil_metal=0 if cl=='plum' else 1); G=metal('gold',.35); n=40; vs=[]; H=3.5
    with made() as g:
        for sd in(1,-1):
            vs=[]
            for i in range(n+1):
                for j in range(n+1):
                    u,v=2*i/n-1,2*j/n-1; pin=1-.13*(1-u*u)*abs(v)**3-.0; pin2=1-.13*(1-v*v)*abs(u)**3; t=((1-u**4)*(1-v**4))**.5; vs.append((H*u*pin2,H*v*pin*.92,sd*1.25*t+.05*math.sin(9*u+3*v)*t*(1-t)))
            mesh(vs,[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(n) for j in range(n)],F,True)
        e=[]; 
        for k in range(4):
            for i in range(20): t=2*i/20-1; p=[(t,-1),(1,t),(-t,1),(-1,-t)][k]; u,v=p; e.append((H*u*(1-.13*(1-v*v)*abs(u)**3),H*v*(1-.13*(1-u*u)*abs(v)**3)*.92,0))
        tube(e,.09,G,True,False)
        for sx in(-1,1):
            for sy in(-1,1):
                ball((sx*H*1.02,sy*H*.94,0),.2,G); [tube([(sx*H*1.03,sy*H*.95,0),(sx*(H*1.03+.75*math.cos(a)),sy*(H*.95+.75*math.sin(a)),random.uniform(-.1,.1))],.03,G,smoothc=False) for a in[.3+.12*i for i in range(9)]]
        s=1.35; o=shape([[(a*s/17,b*s/17) for a,b in p] for p in (pts(EMB['moon'],120) if emb=='moon' else [star(5,17,7.4)])],.1,G,(0,0,1.27),1,.03)
    group(g.objs,(0,0,2.3),(.5,0,.32),.97)   # 床に置いて、ななめ上から見たところ
def mirror():
    G=metal('gold',.2); o=lathe([(2.35,0),(2.6,0),(2.95,.15),(3.0,.4),(2.8,.55),(2.5,.5),(2.35,.3)],(0,0,0),G,96); o.rotation_euler=UP; o.scale=(1,1.36,1); o.location=(0,0,4.75); m=bpy.data.materials.new('mi'); mm=pic_grad('#2a2f66','#b9a6e8'); o=lathe([(0,.25),(2.45,.25)],(0,0,0),mm,64,0); o.rotation_euler=UP; o.scale=(1,1.36,1); o.location=(0,0,4.75)
    [ball((2.8*math.cos(a),-.5,4.75+2.8*1.36*math.sin(a)),.13,G,seg=12) for a in[i*PI/18 for i in range(36)]]; emblem('moon',0,9.15,.8,G,-.3,.25); [tube([(s*.7,-.3,8.75),(s*1.5,-.3,9.2),(s*2.1,-.3,8.6),(s*1.6,-.3,8.3)],.11,G) for s in(-1,1)]; [tube([(s*.3,-.3,.75),(s*1.2,-.3,.45),(s*1.7,-.3,1.1),(s*1.3,-.3,1.25)],.1,G) for s in(-1,1)]; ball((0,-.4,.75),.3,gem()); W=mat('#ffffff',.5,0,emit='#ffffff',es=.6,Alpha=.35); plate([[(-1.5,.6),(-1.1,.6),(.5,3.0),(-.1,3.0)]],.01,W,0,4.4,-.3,1,0); plate([[(-.8,.0),(-.62,.0),(.95,2.4),(.75,2.4)]],.01,W,0,4.4,-.3,1,0); [plate([star(4,r,r*.25)],.02,mat('#ffffff',.5,0,emit='#fff4cc',es=1),x,z,-.32,1,.0) for x,z,r in((1.0,3.0,.45),(1.4,3.9,.22))]
def pic_grad(a,b): return grad_emit(a,b,.95,.8)
# ---------- 天井から吊るすもの（横 -3〜3、縦 0〜10、上から糸） ----------
CORD=lambda: mat('#cbb68a',.6)
def h_plant():
    L=LEAF(); P_=mat('#5b3d92',.3,0,Coat_Weight=.5); G=metal('gold'); [rope((x,y,6.0),(0,0,8.3),.035,CORD()) for x,y in((-1.65,0),(1.65,0),(0,-1.4),(0,1.4))]; rope((0,0,8.3),(0,0,10.2),.045,CORD()); ball((0,0,8.3),.13,G); lathe([(0,4.0),(.7,4.0),(1.35,4.5),(1.7,5.4),(1.8,6.0),(1.6,6.0),(1.5,5.5),(0,5.4)],(0,0,0),P_,64); torus((0,0,5.98),1.75,.07,G); emblem('moon',0,5.0,.5,G,-1.62,.05); S=mat('#4a7a5c',.6)
    for i in range(15):
        a=-PI*(i+.5)/15; r=1.7; x0,y0=r*math.cos(a),r*math.sin(a); Lh=random.uniform(1.6,5.3) if abs(x0)>.6 else random.uniform(.6,1.4); q=[(x0*.6,y0*.6,6.0),(x0*1.08,y0*1.08,6.05)]+[(x0*(1.14+.06*math.sin(k*1.7+i)),y0*1.12,6.05-Lh*k/6) for k in range(1,7)]; tube(q,.03,S)
        for k in range(int(Lh/.33)): t=(k+.6)*.33; leaf((x0*1.14,y0*1.12-.05,6.05-t),random.uniform(.42,.62),random.choice((-.5,PI+.5))+random.uniform(-.35,.35),L,.36,random.uniform(-.2,.5),.2)
    [leaf((random.uniform(-1.1,1.1),random.uniform(-1,.6),5.9),random.uniform(.8,1.3),random.uniform(.3,2.8),L,.34,random.uniform(-.4,.5)) for _ in range(34)]
def star3(x,z,r,m,d=.1): return plate([star(5,r,r*.46)],d,m,x,z,0,1,min(.04,r*.12))
def h_mobile():
    G=metal('gold'); GL=mat('#ffeeb8',.3,.2,emit='#ffdf90',es=.45); rope((0,0,8.3),(0,0,10.2),.025,CORD()); tube([(-2.4,0,7.85),(0,0,8.3),(2.4,0,7.85)],.07,G); [ball((s*2.4,0,7.85),.13,G) for s in(-1,1)]; rope((0,0,8.3),(0,0,5.6),.018,CORD()); plate([crescent(1.35)],.3,GL,0,4.3,0,1,.08)
    for x,zt,z,k in((-2.3,7.85,5.2,'s'),(2.3,7.85,5.7,'s'),(-1.2,8.1,6.5,'b'),(1.2,8.1,6.2,'b'),(-1.75,8.0,2.9,'b2'),(1.75,8.0,3.2,'s2')):
        rope((x,0,zt),(x,0,z+.2),.014,CORD()); star3(x,z,.62 if k=='s' else .4,GL if k=='s' else G) if k[0]=='s' else ball((x,0,z),.25 if k=='b' else .2,gem('#9a7be0' if x<0 else '#e0a9c6'))
    rope((.35,0,3.0),(.35,0,2.0),.014,CORD()); star3(.35,1.6,.42,G)
def h_chime():
    G=metal('gold'); S=metal('silver',.12); rope((0,0,8.6),(0,0,10.2),.03,CORD()); lathe([(0,8.75),(.2,8.7),(.9,8.35),(1.75,7.9),(1.8,7.75),(1.6,7.75),(0,8.0)],(0,0,0),G,48); 
    for i in range(7): a=i*2*PI/7+.35; x,y=1.4*math.cos(a),1.4*math.sin(a); l=[2.6,3.4,2.2,3.0,3.7,2.4,3.1][i]; rope((x,y,7.8),(x,y,7.1),.015,CORD()); tube([(x,y,7.1),(x,y,7.1-l)],.14,S,smoothc=False); ball((x,y,7.1),.15,G)
    rope((0,0,7.8),(0,0,2.6),.02,CORD()); lathe([(0,5.1),(.6,5.1),(.6,5.3),(0,5.3)],(0,0,0),wood('#3a2418','#8a5a3a')); star3(0,2.1,.75,mat('#ffeeb8',.3,.2,emit='#ffdf90',es=.45),.16); rope((0,0,1.5),(0,0,1.0),.015,CORD()); ball((0,0,.75),.26,gem(),(1,1,1.4))
def h_dream():
    G=metal('gold'); C=mat('#e6dcf4',.7); rope((0,0,8.8),(0,0,10.2),.03,CORD()); torus((0,0,6.7),2.1,.13,wood('#3a2430','#8a6078'),UP,96); [torus((2.1*math.cos(a),0,6.7+2.1*math.sin(a)),.15,.04,G,(0,-a+PI/2,0) if 0 else (PI/2,0,0),16) for a in[i*PI/6 for i in range(12)]]
    for k,(R,r2) in enumerate(((2.05,1.45),(1.45,.95),(.95,.5))):
        for i in range(12): a=(i+k*.5)*PI/6; [rope((R*math.cos(a),0,6.7+R*math.sin(a)),(r2*math.cos(a+s*PI/12),0,6.7+r2*math.sin(a+s*PI/12)),.017,C) for s in(-1,1)]
    ball((0,-.05,6.7),.36,gem()); torus((0,0,6.7),.5,.025,C,UP); [ball((1.45*math.cos(a),-.03,6.7+1.45*math.sin(a)),.08,gem('#e0a9c6'),seg=10) for a in[PI/12+i*PI/6*2 for i in range(6)]]
    V=[noise_mat('#cdb9e6','#ffffff',4,.8,.05),noise_mat('#6a4a9a','#a98ad8',4,.8,.05)]
    for x,zt,zb,m in((-1.45,5.1,2.4,V[1]),(0,4.55,1.2,V[0]),(1.45,5.1,2.4,V[1])):
        rope((x,0,zt),(x,0,zb+1.9),.02,CORD()); ball((x,0,zb+2.0),.14,G); ball((x,0,zb+2.3),.1,gem()); tube([(x,0,zb+1.9),(x+.05,0,zb-1.0)],.02,C)
        for i in range(48): t=i/48; w=.5*math.sin(PI*min(1,t*.95+.08))**.6; z=zb+1.8-2.6*t; [tube([(x,0,z),(x+s*w*.6,-.03,z-.18),(x+s*w,-.03,z-.5)],.022,m,res=2) for s in(-1,1)]
def h_lantern():
    G=metal('gold'); rope((0,0,8.4),(0,0,10.2),.045,G); torus((0,0,8.3),.22,.05,G,UP); 
    A=mat('#ffc870',.25,0,emit='#ffb040',es=.75); n=5
    with made() as g:
        R,r,d=2.35,1.1,1.0; o=[(R*math.cos(PI/2+i*PI/5) if i%2==0 else r*math.cos(PI/2+i*PI/5),R*math.sin(PI/2+i*PI/5) if i%2==0 else r*math.sin(PI/2+i*PI/5)) for i in range(10)]
        vs=[(x,0,z) for x,z in o]+[(0,-d,0),(0,d,0)]; mesh(vs,[(i,(i+1)%10,10) for i in range(10)]+[((i+1)%10,i,11) for i in range(10)],A); [rope(vs[i],vs[(i+1)%10],.075,G) for i in range(10)]; [rope(vs[i],vs[10],.055,G) for i in range(10)]; ball(vs[10],.24,G); [ball(vs[i],.15,G) for i in range(0,10,2)]; [ball(((vs[i][0]+vs[10][0]*0)*.55,-.53*1.0-.0,vs[i][2]*.55),.09,mat('#fff4cc',.3,0,emit='#fff0c0',es=1.2),seg=10) for i in range(0,10,2)]
    group(g.objs,(0,0,5.6)); tassel(0,0,2.75,2.0); rope((0,0,3.3),(0,0,2.8),.03,G); point((0,-2.5,5.6),30,'#ffc870')
def h_cage():
    G=metal('gold'); rope((0,0,9.2),(0,0,10.2),.045,G); torus((0,0,8.95),.28,.06,G,UP); f=lambda t:(1.95*math.sin(min(1,t*1.0)*PI/2)**.85,8.6-3.0*(1-math.cos(min(1,t)*PI/2)))
    for i in range(16): a=i*PI/8; tube([(f(t/8)[0]*math.cos(a),f(t/8)[0]*math.sin(a),f(t/8)[1]) for t in range(9)]+[(1.95*math.cos(a),1.95*math.sin(a),3.0)],.04,G,smoothc=False)
    [torus((0,0,z),1.95,r,G,seg=96) for z,r in((5.6,.07),(4.3,.04))]; lathe([(0,2.6),(1.9,2.6),(2.15,2.75),(2.15,3.0),(1.95,3.1),(0,3.05)],(0,0,0),G,64); ball((0,0,8.65),.25,G); lathe([(0,2.6),(.7,2.45),(.25,2.1),(.15,1.8),(0,1.75)],(0,0,0),G); lathe([(0,3.05),(.62,3.05),(.7,3.15),(.4,3.25),(0,3.2)],(0,0,0),G); lathe([(0,3.2),(.42,3.2),(.42,4.7),(.33,4.8),(0,4.65)],(0,0,0),wax()); flame(0,0,4.8,1.15,90); L=LEAF()
    for i in range(24): a=i*2.4; z=3.1+i*.09; p=(1.98*math.cos(a),1.98*math.sin(a)-.03,z); p[1]<.4 and (leaf(p,.6,random.uniform(.2,2.9),L,.35,.3),i%3==0 and flower5((p[0],p[1]-.12,p[2]+.15),.3,mat('#e6d0fa',.5)))
# ---------- 行事の家具 ----------
PINE=lambda: noise_mat('#1c4030','#4a8060',4,.6,.1,vary=.3)
def needles(p,R,m,n=26,L=.5): 
    for _ in range(n): v=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized(); q=Vector(p)+v*R*.5; e=q+v*L; o=tube([tuple(q),tuple(e)],.028,m,smoothc=False,taper=(1.4,.3)); 
def xm_wreath():
    m=PINE(); src=[]
    for i in range(330): a=random.uniform(0,2*PI); b=random.uniform(0,2*PI); r=3.0+.55*math.cos(b); p=(r*math.cos(a),-.55*math.sin(b),5.1+r*math.sin(a)); d=a+PI/2+random.uniform(-.9,.9); leaf(p,random.uniform(.8,1.15),d,m,.24,random.uniform(-.1,.8),.2)
    G=metal('gold'); R=mat('#c02f45',.12,0,Coat_Weight=1.); [[ball((3.0*math.cos(a)+dx,-1.0,5.1+3.0*math.sin(a)+dz),.24,R,seg=20) for dx,dz in((0,0),(.42,.12),(.18,-.38))] for a in(.35,1.25,2.2,2.95,3.75,5.6)]; [ball((3.05*math.cos(a),-.95,5.1+3.05*math.sin(a)),.36,m2) for a,m2 in((.8,G),(1.75,mat('#6a4898',.1,.6)),(2.6,G),(3.35,mat('#6a4898',.1,.6)),(5.95,G))]
    plate([crescent(1.25)],.25,mat('#ffeeb8',.25,.6,emit='#ffdf90',es=.35),0,5.2,-.2,1,.07); rope((0,-.1,7.6),(0,-.1,6.4),.02,G); star3(.55,5.3,.35,G); ribbon(None,0,2.25,.52,('#7a1f38','#b0405c')).location.y=-1.2; S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=1.6); [ball((3.0*math.cos(a)+random.gauss(0,.3),-1.05,5.1+3.0*math.sin(a)+random.gauss(0,.3)),.065,S,seg=8) for a in[i*.42 for i in range(15)]]
def xm_candles():
    G=metal('gold'); lathe([(0,.1),(3.9,.1),(4.2,.35),(4.1,.45),(3.6,.35),(0,.3)],(0,0,0),G,72).scale=(1,.62,1); W=wax('#f6ecdc')
    for x,h,r in((-2.0,3.6,.72),(0,5.2,.78),(1.9,2.9,.72)): lathe([(0,.3),(r,.3),(r,h*.6),(r*.98,h),(r*.8,h+.1),(r*.6,h-.05),(0,h-.1)],(x,0,0),W,48); flame(x,0,h+.05,1.5,70); torus((x,0,.75),r+.02,.07,G)
    m=PINE(); [leaf((x+random.uniform(-.3,.3),-1.1+random.uniform(-.3,.4),.45),random.uniform(.8,1.3),random.uniform(-.1,PI+.1),m,.2,random.uniform(.2,.9)) for x in[-3.2+.11*i for i in range(58)]]; R=mat('#c02f45',.12,0,Coat_Weight=1.); [ball((x,-1.6,.6+random.uniform(0,.25)),.2,R,seg=16) for x in(-2.9,-2.6,-1.0,-.7,.9,1.2,2.7,3.0)]; star3(0,2.6,.42,G).location.y=-.82
def xm_stocking():
    F=cloth('#6a1c34','#9a3a54',T('m-stars'),METAL['gold'],(3.2,3.2),rough=.95,weave=14); G=metal('gold'); Wf=noise_mat('#d8cce4','#ffffff',7,.95,.9)
    p=pts("M-1.9 -3.2H1.7V.6Q1.7 1.7 2.9 2.2Q4.4 2.9 3.6 4.1Q2.6 5.2 .6 4.3L-.9 3.5Q-1.9 2.9 -1.9 1.5Z",140); o=plate(p,1.0,F,-.2,5.0,0,1,.42); o.data.bevel_resolution=6; C=cloth('#33205c','#52388a',rough=.9,weave=14)
    [ball((-.1+x*.42,random.uniform(-.55,-.25) if 0 else -.35*math.cos(x*.5),8.3+random.uniform(-.25,.25)),.52,Wf,seg=20) for x in range(-5,6) for _ in range(2)]; torus((-1.8,0,9.1),.35,.06,G,UP); plate([crescent(.7)],.14,G,-.3,6.7,-.75,1,.04); star3(.15,4.6,.42,G).location.y=-.78; star3(1.7,1.95,.4,G).location.y=-.75
    for x,z,c in((.9,9.0,'#efe0c0'),): tube([(x,.1,8.0),(x,.1,9.2),(x+.35,.1,9.6),(x+.75,.1,9.3)],.17,mat('#f3e6ee',.3)); [torus((x,.1,8.3+i*.3),.13,.06,mat('#c02f45',.3),(.5,0,0),16) for i in range(4)]
    leaf((-.6,-.1,8.5),1.2,2.0,PINE(),.35); leaf((-.3,-.1,8.5),1.3,1.5,PINE(),.35)
def xm_tree():
    m=PINE(); W=wood('#2a1a16','#6a4634'); lathe([(0,.15),(1.3,.15),(1.45,.3),(1.75,1.6),(1.85,1.7),(1.8,1.85),(0,1.8)],(0,0,0),mat('#5b3d92',.3,0,Coat_Weight=.5)); G=metal('gold'); torus((0,0,1.75),1.82,.07,G); rope((0,0,1.7),(0,0,3),.3,W); emblem('moon',0,1.0,.42,G,-1.62,.05)
    for tier in range(9):
        z=2.0+tier*.78; R=3.3*(1-tier/9.6); n=int(34*(1-tier/11))
        for i in range(n): a=2*PI*i/n+tier; x,y=math.cos(a),math.sin(a); 
        for i in range(n*2):
            a=2*PI*i/(n*2)+tier*.7+random.uniform(-.1,.1); k=random.uniform(.55,1); r=R*k; d=Vector((math.cos(a),math.sin(a),-.42)); p0=Vector((math.cos(a)*r*.25,math.sin(a)*r*.25,z+1.05)); p1=p0+d.normalized()*r*.9; 
            tube([tuple(p0),tuple(p1)],.16,m,smoothc=False,taper=(1.6,.25))
            if math.sin(a)<.25: [tube([tuple(p0.lerp(p1,t)),tuple(p0.lerp(p1,t)+Vector((random.gauss(0,.2),-.12,random.uniform(-.38,-.05)))+d*.22)],.05,m,smoothc=False,taper=(1.3,.2)) for t in(.35,.55,.7,.85,.95)]
    C=[mat('#c02f45',.1,.3,Coat_Weight=1.),G,mat('#8a6be0',.1,.3,Coat_Weight=1.)]; S=mat('#fff4cc',.3,0,emit='#ffe7a8',es=1.8)
    for i in range(30): z=2.3+6.2*(i/30); R=3.1*(1-(z-2.1)/7.6)+.08; a=-PI/2+math.sin(i*2.4)*1.25; ball((R*math.cos(a),R*math.sin(a)-.15,z),.26-.004*i,C[i%3],seg=20)
    for i in range(80): z=2.2+6.4*random.random(); R=3.2*(1-(z-2.1)/7.6)+.15; a=random.uniform(-PI,0); ball((R*math.cos(a),R*math.sin(a)-.1,z),.06,S,seg=8)
    tube([((3.2*(1-(z-2.1)/7.6)+.18)*math.cos(z*3.1),(3.2*(1-(z-2.1)/7.6)+.18)*math.sin(z*3.1),z) for z in[2.4+i*.05 for i in range(115)]],.045,G,smoothc=False); plate([crescent(.8)],.22,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.7),0,9.45,0,1,.06); point((0,-3,9.2),15)
def ny_kadomatsu():
    B=noise_mat('#4f8a4a','#94bf74',1,.35,.05,(3,3,.3)); I=mat('#eef0c8',.6); G=metal('gold'); St=noise_mat('#a8843f','#e0c078',1,.8,.5,(9,9,.4)); lathe([(0,.1),(1.9,.1),(2.05,2.9),(1.95,3.1),(0,3.1)],(0,0,0),St,72,1,(36,.018))
    for z in(.7,1.6,2.5): [torus((0,0,z+d),2.02+.02*z,.075,noise_mat('#8a6a34','#d8b868',9,.8,.6,(1,1,9)),seg=72) for d in(0,.15)]
    for x,y,h in((-.85,-.2,5.9),(.1,.35,7.7),(.95,-.25,5.1)):
        r=.58; n=40; vs=[]; top=lambda a:h+1.0*(-math.sin(a)*-1)*-0.0+ (1.05*(1+math.sin(a))/2*1.6)
        for i in range(n): a=2*PI*i/n; c,s=math.cos(a),math.sin(a); vs+=[(x+r*c,y+r*s,2.6),(x+r*c,y+r*s,top(a)),(x+r*.78*c,y+r*.78*s,top(a)-.0+0),(x+r*.78*c,y+r*.78*s,h-.8)]
        o=mesh(vs,[(i*4,((i+1)%n)*4,((i+1)%n)*4+1,i*4+1) for i in range(n)],B,True); mesh(vs,[(i*4+k,((i+1)%n)*4+k,((i+1)%n)*4+k+1,i*4+k+1) for i in range(n) for k in(1,2)],I); [torus((x,y,z),r+.01,.045,B) for z in(4.1,5.7) if z<h]
    m=PINE()
    for x,z in((-2.0,4.2),(2.0,4.2),(-1.5,3.5),(1.5,3.4),(-2.4,5.2),(2.35,5.1),(0,3.6)): needles((x,-1.0,z),.2,m,60,.85); rope((x*.4,-.6,3.0),(x,-1.0,z),.07,wood('#2a1a16','#6a4634'))
    F=mat('#fdf3f6',.5,0,Subsurface_Weight=.3,Subsurface_Scale=.1); [flower5((x,-1.75,z),.42,f_,None,5,(PI/2-.1,0,0)) for x,z,f_ in((-1.1,3.6,F),(1.15,3.9,mat('#d0405c',.5)),(-.2,3.35,mat('#d0405c',.5)),(.55,3.25,F),(-1.75,4.4,mat('#d0405c',.5)))]; [ball((x,-1.7,z),.13,mat('#d0302c',.1,0,Coat_Weight=1.),seg=12) for x,z in((.2,3.75),(.4,3.9),(.05,3.95))]; ribbon(None,0,1.85,.36,('#b02338','#d8455c')).location.y=-2.2; plate([crescent(.55)],.12,metal('gold'),2.6,8.6,0,1,.03)
def ny_mochi():
    W=wood('#8a5a34','#d0a070',.5); R=mat('#b02338',.4); cube((0,0,1.0),(4.2,3.4,1.7),W,.06); cube((0,0,2.05),(6.4,4.8,.3),W,.05); [cube((0,s*2.35,2.35),(6.4,.12,.5),W,.03) for s in(-1,1)]; [cube((s*3.15,0,2.35),(.12,4.8,.5),W,.03) for s in(-1,1)]; o=lathe([(0,0),(.62,0),(.62,.1),(0,.1)],(0,0,0),mat('#3a2418',.9)); o.rotation_euler=UP; o.location=(0,-1.68,1.05)
    P_=mat('#ffffff',.85); [plate([[(-1.9,0),(0,1.7),(1.9,0),(0,-1.7)]],.03,P_,0,2.35,-2.45,1,0)]; plate([[(-2.0,0),(0,1.8),(2.0,0),(0,-1.8)],[(-1.75,0),(0,1.55),(1.75,0),(0,-1.55)]],.03,R,0,2.35,-2.47,1,0)
    M=mat('#fffaf2',.45,0,Subsurface_Weight=.5,Subsurface_Scale=.4); lathe([(0,2.3),(2.1,2.3),(2.75,2.8),(2.7,3.5),(2.0,4.0),(0,4.15)],(0,0,0),M,64,2); lathe([(0,4.05),(1.5,4.05),(2.0,4.5),(1.95,5.05),(1.4,5.5),(0,5.6)],(0,0,0),M,64,2); lathe([(0,5.5),(.5,5.5),(1.0,5.9),(1.08,6.5),(.8,7.0),(.3,7.15),(0,7.05)],(0,0,0),noise_mat('#e07a18','#f8a840',12,.4,.25),48,2); [leaf((0,0,7.05),1.3,a,LEAF(),.33,.1) for a in(.35,2.6)]; rope((0,0,7.0),(0,0,7.35),.07,mat('#4a7a3c',.6))
    G=metal('gold'); tube([(-1.3,-1.6,5.4),(-1.9,-2.2,4.4),(-2.2,-2.6,3.2)],.06,R); tube([(1.3,-1.6,5.4),(1.9,-2.2,4.4),(2.2,-2.6,3.2)],.06,P_); plate([crescent(.5)],.1,G,0,8.6,0,1,.03)
def ny_shime():
    S=noise_mat('#a8843f','#ecd08c',2,.8,.5,(12,12,2)); 
    for k in range(3):
        L=[]
        for i in range(91): t=i/90; a=PI*1.12+t*PI*1.76*-1 ; a=-PI/2+.35+t*(2*PI-.7); r=2.35; w=.34*(.5+.6*math.sin(PI*t)); ph=t*34+k*2*PI/3; rr=r+w*math.cos(ph); L.append((rr*math.cos(a),w*math.sin(ph),6.0+rr*math.sin(a)))
        tube(L,.42,S,smoothc=False,taper=[.55+.6*math.sin(PI*i/90) for i in range(91)])
    for s in(-1,1): [tube([(s*.6,-.1,3.9),(s*(1.0+.05*i),-.1,2.6),(s*(.9+.13*i),-.1,.7+random.uniform(-.1,.1))],.055,S) for i in range(10)]
    P_=mat('#ffffff',.85)
    for sx in(-1.5,1.5):
        z=4.0
        for i in range(4): cube((sx+(.18 if i%2 else -.18),-.55-.02*i,z-.42*i*1.15),(.75,.03,.6),P_,.0,(0,0,.0))
    m=PINE(); [needles((x,-.6,z),.2,m,60,.8) for x,z in((-1.0,4.4),(1.0,4.4),(-.5,5.0),(.5,5.0))]; lathe([(0,-.8),(.5,-.8),(1.0,-.4),(1.08,.2),(.8,.7),(.3,.85),(0,.75)],(0,-1.0,4.4),noise_mat('#e07a18','#f8a840',12,.4,.25),48,2); [leaf((0,-1.0,5.1),1.1,a,LEAF(),.33,.1) for a in(.4,2.7)]; F=mat('#d0405c',.5); [flower5((x,-1.3,z),.5,f_) for x,z,f_ in((-1.35,3.6,F),(1.35,3.6,mat('#fdf3f6',.5)),(-1.75,4.6,mat('#fdf3f6',.5)),(1.8,4.7,F))]; G=metal('gold'); plate([crescent(1.0)],.2,mat('#ffeeb8',.25,.6,emit='#ffdf90',es=.35),0,6.9,-.2,1,.06); rope((0,-.1,8.6),(0,-.1,7.9),.02,G); tassel(0,-1.2,3.0,1.6,mat('#b02338',.6)); rope((0,0,8.7),(0,0,9.8),.04,mat('#b02338',.6))
def vd_garland():
    G=metal('gold'); f=lambda x:7.0+.085*x*x; tube([(x/4,0,f(x/4)) for x in range(-20,21)],.045,CORD(),smoothc=False); [ribbon(None,s*4.6,f(4.6)+.0,.25,('#8a2f4c','#c05a78')) for s in(-1,1)]
    H=[(-3.7,1.0,'#b8304c'),(-1.95,1.2,'#eaa0b4'),(0,1.45,'#8a2440'),(1.95,1.2,'#eaa0b4'),(3.7,1.0,'#b8304c')]
    for x,s,c in H: z=f(x)-.55-s; rope((x,0,f(x)),(x,0,z+s*.7),.02,CORD()); plate([heart(s)],.42,cloth(mixhex(c,'#000000',.12),c,rough=.9,weave=16,sheen='#ffd0dc'),x,z,0,1,.07).data.bevel_resolution=5; plate([heart(s*.8),heart(s*.75)],.6,G,x,z+.02,-.02,1,.01); ball((x,-.05,f(x)-.1),.13,G)
    [(rope((x,0,f(x)),(x,0,f(x)-l),.016,CORD()),star3(x,f(x)-l-.3,.32,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.5))) for x,l in((-2.85,.5),(-.95,.35),(.95,.35),(2.85,.5))]; [ball((x,0,3.1+.3*abs(x)),.12,gem('#e0a9c6'),seg=12) for x in ()]
def vd_choco():
    B=cloth('#6a1c34','#9a3a54',rough=.6,weave=30); D=cloth('#efd0dc','#fff0f4',rough=.8); G=metal('gold'); C=['#3a1c10','#5a2e1a','#efe0c8','#7a3040']
    with made() as g:
        h=[(x*4.0,z*4.0-.3) for x,z in heart(1)]; shape([h],1.3,B,(0,0,.65),1,.1); shape([[(x*.9,z*.9) for x,z in h]],.1,D,(0,0,1.44),1,.02); shape([h,[(x*.93,z*.93) for x,z in h]],1.6,B,(0,0,.8),1,.05); shape([[(x*1.02,z*1.02) for x,z in h],h],.14,G,(0,0,.75),1,.03)
        P_=[(-2.0,1.4,'r'),(-.75,1.25,'h'),(.75,1.25,'s'),(2.0,1.4,'r'),(-1.35,.1,'s'),(0,-.05,'r'),(1.35,.1,'h'),(-.7,-1.25,'r'),(.7,-1.25,'s'),(0,-2.35,'h')]
        for i,(x,y,k) in enumerate(P_):
            m=mat(C[i%4],.22,0,Coat_Weight=.5); o=lathe([(0,0),(.6,0),(.72,.28),(.66,.3),(0,.1)],(x,y,1.48),mat('#e8c8a0',.7),24,0,(12,.04)); 
            if k=='r': ball((x,y,1.75),.5,m,(1,1,.75)); [tube([(x-.35,y+d,2.0),(x+.35,y+d+.1,2.0)],.035,mat('#fff4e0',.4)) for d in(-.2,0,.2)]
            elif k=='h': shape([heart(.52)],.5,m,(x,y,1.72),1,.1)
            else: cube((x,y,1.72),(.8,.8,.55),m,.1); shape([star(5,.28,.13)],.06,G,(x,y,2.02),1,.01)
    group(g.objs,(0,0,4.0),(.98,0,0)); ribbon(None,0,.9,.33,('#d07a94','#f4b8c8')).location.y=-3.6; cube((0,.6,.5),(3,2,.8),B,.1)
def vd_roses():
    lathe([(0,.15),(1.3,.15),(1.5,.4),(1.25,1.6),(1.15,2.8),(1.4,4.0),(1.75,4.7),(1.7,4.72)],(0,0,0),glassy('#cfd8ff',.3),64,1,(8,.03)); lathe([(0,.3),(1.35,.4),(1.15,1.6),(1.08,2.9),(0,2.9)],(0,0,0),glassy('#9ab4f0',.25)); S=mat('#3a6b4c',.6); L=LEAF()
    for x,y,z,c,r in((0,-.3,8.6,'#c02f45',1.05),(-1.9,-.4,7.6,'#e0607a',.95),(1.9,-.4,7.7,'#c02f45',.95),(-1.1,-1.3,6.2,'#f0a8ba',.95),(1.0,-1.4,6.3,'#e0607a',.95),(-2.6,-.2,5.9,'#c02f45',.8),(2.6,-.2,6.0,'#f0a8ba',.8)): tube([(-x*.2,0,.6),(x*.25,0,4.2),(x,y,z-.4)],.08,S); rose((x,y,z),r,c); [leaf((x*.75,y*.7,z-.9),1.2,a,L,.34,.4) for a in(.1+random.random()*.4,PI-.1-random.random()*.4)]
    G=metal('gold'); torus((0,0,2.85),1.2,.09,mat('#b0405c',.5)); ribbon(None,0,2.8,.3,('#8a2f4c','#c05a78')).location.y=-1.35
# ---------- 季節の行事（お花見〜ハロウィン） ----------
def ev_sakura():
    c=CL['plum']; G=metal('gold'); lathe([(0,.1),(1.25,.1),(1.35,.25),(1.7,.9),(1.75,1.6),(1.2,2.5),(.6,3.1),(.52,3.9),(.75,4.3),(.68,4.32),(.42,3.9),(0,3.5)],(0,0,0),mat('#6a4a9c',.12,0,Coat_Weight=1.),64); torus((0,0,4.3),.72,.06,G); torus((0,0,.28),1.36,.06,G); emblem('moon',0,1.5,.6,G,-1.76,.06)
    B=wood('#2a1a1c','#6a4640',.7,'z'); M=mat('#f8c4d6',.5,0,Subsurface_Weight=.35,Subsurface_Scale=.2); M2=mat('#fbdde8',.5,0,Subsurface_Weight=.35,Subsurface_Scale=.2); C=mat('#c84a78',.5)
    for Q in ([(0,0,3.6),(-.3,0,5.2),(-1.5,0,6.7),(-2.6,0,7.6),(-3.6,0,9.0)],[(-.3,0,5.2),(.9,-.1,6.4),(1.7,0,7.7),(3.2,0,8.6)],[(-1.5,0,6.7),(-.9,.1,8.0),(-.7,0,9.5)],[(.9,-.1,6.4),(2.4,-.2,6.7),(3.6,-.2,6.5)]):
        tube(Q,.15,B,taper=[1.3,1.1,.8,.6,.35][-len(Q):]); n=len(Q)-1
        for i in range(13):
            t=random.uniform(.55 if n==4 else .3,1)*n; k=min(int(t),n-1); q=[Q[k][j]+(Q[k+1][j]-Q[k][j])*(t-k) for j in range(3)]; flower5((q[0]+random.gauss(0,.33),q[1]-.35+random.uniform(-.25,.2),q[2]+random.gauss(0,.3)),random.uniform(.42,.62),random.choice((M,M,M2)),C,5,(PI/2+random.uniform(-.4,.2),0,random.uniform(-.5,.5)))
    [ball((x,y,.12),.17,M,(1.3,.9,.25),(0,0,r),12) for x,y,r in((-2.3,-.9,.4),(2.1,-1.2,1.2),(2.8,-.3,2.0))]
def ev_sasa():
    G=metal('gold'); B=noise_mat('#3f7a48','#86b86c',1,.35,.05,(3,3,.3)); L=mat('#5fa566',.5,0,Subsurface_Weight=.2,Subsurface_Scale=.1); L2=mat('#3f8052',.5); c=CL['night']
    lathe([(0,.1),(1.35,.1),(1.5,.25),(1.75,1.9),(1.85,2.0),(1.75,2.15),(1.5,2.1),(1.4,1.7),(0,1.7)],(0,0,0),mat(c[0],.14,0,Coat_Weight=1.),64); torus((0,0,2.02),1.8,.07,G); torus((0,0,.3),1.52,.06,G); emblem('moon',0,1.1,.5,G,-1.68,.06)
    bend=lambda z:(.035*max(0,z-5)**2,0,z); tube([bend(1.6+i*.5) for i in range(18)],.2,B,taper=[1.2-.055*i for i in range(18)]); [torus(bend(z),.2,.045,B) for z in(3.0,4.6,6.1,7.5,8.7)]
    tips=[]
    for z,d,l in((9.3,1,2.0),(8.5,-1,2.8),(7.5,1,2.7),(6.4,-1,3.1),(5.2,1,3.0),(4.2,-1,2.5)):
        a=bend(z); Q=[a,(a[0]+d*l*.5,-.35,z+.55),(a[0]+d*l,-.6,z+.05)]; tube(Q,.06,B); tips.append((Q,d))
        for t in(.3,.5,.68,.84,1.0):
            u=1-t; p=[u*u*Q[0][j]+2*u*t*Q[1][j]+t*t*Q[2][j] for j in range(3)]
            for e in(.45,-.55): leaf(p,random.uniform(.95,1.35),(0 if d>0 else PI)+d*(e+random.uniform(-.2,.2))-.25*d,random.choice((L,L2)),.17,random.uniform(-.1,.4))
    paper=[('#f2a9c4','#fbd3e2'),('#8fb4ee','#c4dcff'),('#efd48a','#fbeec0'),('#b79be8','#dccbff'),('#9fd6b4','#d2f0dc'),('#f4f0ff','#ffffff')]
    for i,(Q,d) in enumerate(tips):
        x,y,z=Q[2]; x-=d*.45; y-=.25; zt=z-.35; cc=paper[i]; rope((x,y,z+.12),(x,y,zt),.02,G); plate([[(-.36,0),(.36,0),(.36,-1.75),(-.36,-1.75)]],.035,noise_mat(*cc,2,.8),x,zt,y,1,.006).rotation_euler[1]=random.uniform(-.12,.12); emblem('star' if i%2 else 'moon',x,zt-.55,.19,G,y-.05,.03)
    star3(bend(10.2)[0]+.0,10.35,.62,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.6))
    for x,z in((-1.15,5.9),(1.55,6.6)): star3(x,z,.27,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.6)).location.y=-.9
def ev_flag():
    G=metal('gold'); f=lambda x:7.2+.075*x*x; tube([(x/4,0,f(x/4)) for x in range(-18,19)],.055,CORD(),smoothc=False); R=cloth('#a81c2c','#d8343c',rough=.8,weave=26,sheen='#ffb0b0'); W=cloth('#e4ddd8','#fffaf4',rough=.85,weave=26,sheen='#ffffff')
    for i,x in enumerate((-3.45,-1.72,0,1.72,3.45)):
        w,h=.74,1.5; zt=f(x)-.05; tilt=.15*x; 
        with made() as g:
            for a,b,m in((0,.5,R),(.5,1,W)):
                n,k=16,12; vs=[]
                for j in range(k+1):
                    v=a+(b-a)*j/k
                    for q in range(n+1): u=-1+2*q/n; vs.append((u*w,-.05-.13*math.sin(u*3.4+i)*(.25+v)-.0,-v*h*1.65-(.42*(1-abs(u))*(v-.5)*2 if v>.5 else 0)))
                o=mesh(vs,[(j*(n+1)+q,(j+1)*(n+1)+q,(j+1)*(n+1)+q+1,j*(n+1)+q+1) for j in range(k) for q in range(n)],m,True); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.05
            tube([(-w*1.04,0,.02),(w*1.04,0,.02)],.05,G,smoothc=False); ball((0,-.05,-h*1.65-.55),.11,G)
        group(g.objs,(x,0,zt),(0,-tilt*.9,0))
    for s in(-1,1): ribbon(None,s*4.45,f(4.45),.25,('#a81c2c','#d8343c'))
    [star3(x,f(x)-.42,.26,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.5)) for x in(-2.58,-.86,.86,2.58)]
def ev_dango():
    W=wood('#8a5a34','#d0a070',.5); G=metal('gold'); D=mat('#fff8ec',.42,0,Subsurface_Weight=.5,Subsurface_Scale=.35); cube((-.5,0,1.0),(3.9,3.2,1.7),W,.06); cube((-.5,0,2.05),(5.8,4.4,.3),W,.05); [cube((-.5,s*2.15,2.35),(5.8,.12,.5),W,.03) for s in(-1,1)]; [cube((-.5+s*2.85,0,2.35),(.12,4.4,.5),W,.03) for s in(-1,1)]; plate([crescent(.45)],.08,G,-.5,1.0,-1.66,1,.02)
    P_=mat('#ffffff',.85); plate([[(-1.5,.42),(1.5,.42),(0,-1.25)]],.03,P_,-.5,2.05,-2.26,1,0); plate([[(-1.5,.42),(1.5,.42),(0,-1.25)],[(-1.22,.3),(1.22,.3),(0,-1.05)]],.03,mat('#b02338',.5),-.5,2.05,-2.29,1,0)
    r=.82
    for lv,(n,z) in enumerate(((3,3.05),(2,4.2),(1,5.35))):
        [ball((-.5+(i-(n-1)/2)*1.62,(j-(n-1)/2)*1.45-.1,z),r,D) for i in range(n) for j in range(n)]
    S=mat('#b89a5a',.7); F=noise_mat('#c8b078','#f2e4bc',4,.9,.3); lathe([(0,.1),(.55,.1),(.8,.8),(.75,1.8),(.42,2.5),(.5,2.7),(0,2.6)],(3.25,.2,0),mat(CL['plum'][0],.12,0,Coat_Weight=1.),48); torus((3.25,.2,2.68),.48,.05,G)
    for dx,h,b in((-.5,9.2,-1.5),(.05,9.9,-.5),(.45,9.0,.7),(.2,7.9,1.3)):
        tube([(3.25,.2,2.5),(3.25+dx*.4,.2,5.6),(3.25+dx,.2,h-1.5)],.045,S)
        for i in range(26): t=i/25; a=(3.25+dx,.2,h-1.6+t*.9); s=random.choice((-1,1)); l=random.uniform(.9,1.5)*(1-.35*t); tube([a,(a[0]+b*.35+s*l*.22,.2+random.uniform(-.2,.2),a[2]+l*.7),(a[0]+b*.75+s*l*.38,.2+random.uniform(-.3,.3),a[2]+l*.72)],.035,F,taper=(1,1.3,.5))
    [tube([(3.25,.2,2.5),(3.25+d*.6,-.1,4.8),(3.25+d*1.35,-.2,z)],.06,mat('#7a9a5a',.6),taper=(1,.9,.2)) for d,z in((-1,5.0),(1,5.3),(-.6,6.4))]
def ev_batik():
    G=metal('gold'); F=cloth('#1c2c5c','#34508c',T('m-kawung'),'#f0e2c0',(2.0,2.0),rough=.85,weave=26,foil_metal=0,sheen='#b8c8ff'); E=cloth('#6a3a1c','#9a5e30',T('m-stripe'),'#efd9a8',(.7,.7),rough=.85,weave=26,foil_metal=0)
    y_=lambda x,v:-(.16*math.sin(x*2.1+.5)*(.35+v)+.07*math.sin(x*4.7+v*3)*v)
    for z0,z1,m in((9.0,8.1,E),(8.1,2.6,F),(2.6,1.7,E)):
        nx,nz=56,36; vs=[]
        for j in range(nz+1):
            z=z0+(z1-z0)*j/nz; v=(9-z)/7.3
            for i in range(nx+1): x=-2.9+5.8*i/nx; vs.append((x*(1-.02*v),z,-y_(x,v)))
        o=mesh(vs,[(j*(nx+1)+i,(j+1)*(nx+1)+i,(j+1)*(nx+1)+i+1,j*(nx+1)+i+1) for j in range(nz) for i in range(nx)],m,True); o.rotation_euler=UP; s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.06
    for z in(8.1,2.6): v=(9-z)/7.3; tube([((-2.9+5.8*i/40)*(1-.02*v),y_(-2.9+5.8*i/40,v)-.07,z) for i in range(41)],.045,G,smoothc=False)
    W=wood('#2a1622','#6a4256',.3); tube([(-3.4,0,9.15),(3.4,0,9.15)],.16,W,smoothc=False); [ball((s*3.5,0,9.15),.28,G) for s in(-1,1)]; [torus((x,0,9.07),.24,.05,G,(0,PI/2,0),24) for x in(-2.5,-1.25,0,1.25,2.5)]; tube([(-3.2,0,9.25),(0,.1,9.95),(3.2,0,9.25)],.035,G,smoothc=False)
    C=mat('#efd9a8',.8)
    for i in range(48): x=-2.8+5.6*i/47; tube([(x*.98,y_(x,1),1.72),(x*.98+random.uniform(-.05,.05),y_(x,1),1.05)],.03,C,smoothc=False)
def ev_lantern():
    G=metal('gold'); O=noise_mat('#c0541a','#f08c34',1.2,.32,.12,(1,1,.4)); K=emit('#ffcf6a',1.7); n=120; R=lambda a,z:(2.95*(1-abs(math.cos(a*5))**6*.13))*math.sqrt(max(0,1-((z-2.75)/2.5)**2))
    vs=[]; m_=40
    for j in range(m_+1):
        ph=PI*j/m_; z=2.75-2.5*math.cos(ph); z2=z-(.55*max(0,(math.sin(ph)<.5)*(.5-math.sin(ph))*2) if j>m_/2 else -.4*max(0,.5-math.sin(ph)))
        for i in range(n): a=2*PI*i/n; r=2.95*math.sin(ph)**.8*(1-.11*(1-abs(math.sin(a*5)))**2.2); vs.append((r*math.cos(a),r*.92*math.sin(a),z2))
    body=mesh(vs,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(m_) for i in range(n)],O,True)
    # 顔（にっこり。こわくない）: カボチャの面にそわせた光る板
    def face(P2,m,push,k=1):
        P2=[(cx,cz) for cx,cz in P2]; o=shape([P2],.12,m,(0,0,0),1,.02); bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); q=mesh([(0,0,0)],[],m); q.data=me; me.materials.clear(); me.materials.append(m)
        for v in me.vertices: x,z,d=v.co.x,v.co.y,v.co.z; r=2.95*max(.2,1-((z-2.75)/2.6)**2)**.42; v.co=(x,-.92*math.sqrt(max(.1,r*r-x*x))*.985-push-d*.5,z)
        return q
    dark=mat('#4a1c08',.7)
    def fine(P2,s=3): 
        out=[]; 
        for a,b in zip(P2,P2[1:]+P2[:1]): out+=[(a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6) for i in range(6)]
        return out
    for s in(-1,1):
        e=[(s*1.02+.5*math.cos(t*PI/12),3.25+(.62 if math.sin(t*PI/12)>0 else .2)*math.sin(t*PI/12)) for t in range(24)]; face([(s*1.02+(x-s*1.02)*1.22,3.27+(z-3.25)*1.22) for x,z in e],dark,.0); face(e,K,.05)
    up=[(x/10,2.05+.30*(x/10)**2*.55) for x in range(-16,17)]; lo=[(x/10,1.15+.72*(x/16)**2*1.0+.0) for x in range(16,-17,-1)]; M=up+lo; face([(x*1.07,1.75+(z-1.75)*1.17) for x,z in M],dark,.0); face(M,K,.05)
    tube([(0,0,4.7),(.1,0,5.5),(.65,-.1,6.2),(1.2,-.1,6.3)],.36,noise_mat('#3a5a2c','#7a9a4c',2,.6,.4,(6,6,.6)),taper=(1.5,1,.8,.75)); [leaf((.1,-.3,5.1),1.6,a,LEAF(),.42,.3) for a in(2.7,.15)]; tube([(-.1,-.3,5.0),(-1.0,-.7,5.7),(-1.5,-.8,5.2),(-1.9,-.8,5.7),(-2.2,-.7,5.4)],.06,mat('#5a8a4c',.6))
    # 小さな魔女の帽子と月
    H=cloth(*CL['plum'],T('m-stars'),METAL['gold'],(2.4,2.4),rough=.85,weave=18)
    with made() as g: lathe([(0,0),(2.0,0),(2.05,.08),(1.15,.2),(.95,.5),(.6,1.6),(.28,2.6),(.05,3.1),(0,3.1)],(0,0,0),H,64,1); torus((0,0,.38),1.08,.13,mat('#d8772a',.5)); plate([crescent(.42)],.08,G,0,.75,-1.12,1,.02)
    group(g.objs,(-1.0,-.1,5.0),(.08,-.3,0)); star3(-2.0,8.35,.3,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.6)); point((0,-4.6,2.6),60,'#ffb050',.6)
# ---------- 一覧 ----------
I={}
def A(id,kind,fn,*a): I[id]=(kind,fn,a)
for i,a in {'tp-moon':('plum','full','stars'),'tp-book':('night','book','stripe'),'tp-flower':('rose','flower','dots'),'tp-star':('sage','star','stars'),'tp-cat':('ink','cat','stars'),'tp-crown':('plum','crown','stripe','gold'),'decor-tp-note':('night','note','dots','silver'),'decor-tp-planet':('sage','planet','stars'),'decor-tp-heart':('rose','heart','stars','gold')}.items(): A(i,'wall',tapestry,*a)
A('fr-map','wall',frame,'map','night'); A('clock','wall',clock); A('decor-frame','wall',frame,'full','plum'); A('decor-map','wall',frame,'map','ink'); A('decor-mirror','wall',mirror)
for i,a in {'tr-first':('bronze','cup','book'),'tr-10':('bronze','tall','10'),'tr-20':('silver','cup','20'),'tr-30':('silver','tall','30'),'tr-perfect':('silver','star'),'tr-word':('gold','tall','quill'),'tr-lv':('gold','cup','crown'),'tr-all':('gold','moon'),'tr-fullmoon':('gold','star')}.items(): A(i,'shelf',trophy,*a)
for i,a in {'sh-1':('bronze','plum','heater','moon'),'sh-2':('bronze','night','round','star'),'sh-3':('silver','sage','arch','cat'),'sh-4':('silver','rose','heater','key'),'sh-5':('gold','night','round','quill'),'sh-6':('gold','plum','arch','full'),'sh-50':('violet','ink','heater','spark')}.items(): A(i,'shelf',shield,*a)
for i,f in {'ac-brooch':brooch,'ac-ribbon':ribbon,'ac-key':key,'ac-hairpin':hairpin,'ac-pendant':pendant,'ac-watch':watch,'ac-tiara':tiara,'ac-crown':crown_,'candle':candle3,'hourglass':hourglass,'quill':quill,'teacup':teacup,'musicbox':musicbox,'crystal':crystal,'starjar':starjar,'moonlamp':moonlamp,'globe':globe,'plant':plant,'lantern':lantern,'catbed':catbed,'telescope':telescope,'decor-books':bookstack,'decor-xm-candles':xm_candles,'decor-xm-tree':xm_tree,'decor-ny-kadomatsu':ny_kadomatsu,'decor-ny-mochi':ny_mochi,'decor-vd-choco':vd_choco,'decor-vd-roses':vd_roses}.items(): A(i,'shelf',f)
A('decor-books2','shelf',bookstack,1); A('decor-lamp','shelf',floorlamp,'rose'); A('decor-lamp2','shelf',floorlamp,'night'); A('decor-vase','shelf',vase,'night','#d9c2ff'); A('decor-vase2','shelf',vase,'rose','#f8c8dc','sakura'); A('decor-cushion','shelf',cushion,'plum','moon'); A('decor-cushion2','shelf',cushion,'night','star')
for i,f in {'decor-h-plant':h_plant,'decor-h-mobile':h_mobile,'decor-h-chime':h_chime,'decor-h-dream':h_dream,'decor-h-lantern':h_lantern,'decor-h-cage':h_cage}.items(): A(i,'ceiling',f)
for i,f in {'decor-xm-wreath':xm_wreath,'decor-xm-stocking':xm_stocking,'decor-ny-shime':ny_shime,'decor-vd-garland':vd_garland}.items(): A(i,'wall',f)
import mathutils
def ev_hina():
    G=metal('gold',.3); R=cloth('#a01f34','#c8384c',rough=.95,weave=20,sheen='#ffb0b8'); W=wood('#1c1018','#4a2430',.25); SK=mat('#fff0e4',.4,0,Subsurface_Weight=.4,Subsurface_Scale=.15); H=mat('#17121c',.32); L=mat('#2a1a26',.4); P1=mat('#f8c0d2',.5,0,Subsurface_Weight=.3,Subsurface_Scale=.1)
    cube((0,0,.55),(9.2,4.6,.9),W,.06); cube((0,0,1.12),(9.0,4.5,.28),R,.06); tube([(-4.5,-2.28,1.0),(4.5,-2.28,1.0)],.05,G,smoothc=False); [emblem('flower',x,.55,.27,G,-2.33,.05) for x in(-3,0,3)]
    # 金びょうぶ
    F=noise_mat('#a87c34','#e8c47a',1.1,.42,.12,metal=.55); xs=[-4.2,-2.1,0,2.1,4.2]
    for i in range(4):
        x0,x1=xs[i],xs[i+1]; y0,y1=(1.9,1.3) if i%2 else (1.3,1.9); q=mesh([(x0,y0,1.25),(x1,y1,1.25),(x1,y1,7.3),(x0,y0,7.3)],[(0,1,2,3)],F); m=q.modifiers.new('s','SOLIDIFY'); m.thickness=.1; tube([(x0,y0-.07,1.25),(x1,y1-.07,1.25),(x1,y1-.07,7.3),(x0,y0-.07,7.3)],.07,W,closed=True,smoothc=False)
    plate([crescent(.55)],.06,mat('#fff2cc',.4),0,6.55,1.15,1,.02)
    def doll(x,cols,lady):
        for i,(c,c2) in enumerate(cols[::-1]):
            k=1-.09*i; lathe([(0,1.25),(1.55*k,1.25),(1.62*k,1.5+.2*i),(1.25*k,2.5+.1*i),(.72*k+.03*i,3.75),(.35,4.25),(0,4.3)],(x,-.15-.14*i,0),cloth(c,c2,T('m-cstar') if i==len(cols)-1 else None,METAL['gold'],(1.5,1.5),rough=.7,weave=30),56,1).scale=(1,.72,1)
        C=cloth(*cols[0],T('m-cstar'),METAL['gold'],(1.4,1.4),rough=.7,weave=30)
        for s in(-1,1):  # そで
            ball((x+s*1.05,-.75,2.5),.85,C,(.95,.5,1.0),(0,s*.55,0)); [tube([(x+s*.35,-1.22-.03*j,2.95-.13*j),(x+s*.95,-1.25-.03*j,2.1-.13*j),(x+s*1.5,-1.0,1.7-.1*j)],.055,mat(cols[(j+1)%len(cols)][1],.7)) for j in range(3)]
        [tube([(x+s*.5,-.62-.05*j,4.1-.12*j),(x,-1.0-.05*j,3.35-.12*j)],.085,mat(c,.7),smoothc=False) for j,c in enumerate(('#fff8f4',cols[1][1],cols[-1][1])) for s in(-1,1)]
        ball((x,-.25,4.95),.82,SK,(.95,.9,1.02)); ball((x,-.02,5.12),.9,H,(1.0,.9,1.0)); 
        fr=[(x-.62,-.78,5.15),(x-.3,-.99,5.4),(x,-1.02,5.46),(x+.3,-.99,5.4),(x+.62,-.78,5.15)]; tube(fr,.16,H)
        [tube([(x+s*.44,-.93,4.98),(x+s*.29,-1.0,4.93),(x+s*.15,-1.0,4.98)],.03,H) for s in(-1,1)]; ball((x,-.99,4.66),.055,mat('#d0384c',.4),(1.3,.6,.8),seg=12); [ball((x+s*.45,-.88,4.76),.13,mat('#f8b4b4',.8),(1,.3,.7),seg=12) for s in(-1,1)]
        if lady:
            [tube([(x+s*.72,-.35,5.1),(x+s*.86,-.35,4.4),(x+s*.78,-.55,3.5)],.17,H,taper=(1.2,1,.5)) for s in(-1,1)]; plate([[(-.55,0),(.55,0),(.62,.35),(.3,.28),(0,.72),(-.3,.28),(-.62,.35)]],.06,G,x,5.78,-.55,1,.02); ball((x,-.62,6.02),.09,gem('#e0709a'),seg=12); [tassel(x+s*.6,-.6,5.72,.7) for s in(-1,1)]
            fan=[(0,0)]+[(1.0*math.cos(a),1.0*math.sin(a)) for a in[PI*(.12+.76*i/16) for i in range(17)]]; plate([fan],.06,mat('#f6dfb0',.5),x,2.35,-1.5,.95,.01); [rope((x,-1.55,2.35),(x+.93*math.cos(PI*(.12+.76*i/6)),-1.55,2.35+.93*math.sin(PI*(.12+.76*i/6))),.02,G) for i in range(7)]; flower5((x,-1.6,2.95),.27,P1,None,5)
        else:
            lathe([(0,5.75),(.5,5.75),(.52,6.1),(.3,6.35),(0,6.38)],(x,-.1,0),H,32,1); tube([(x,.1,6.1),(x+.02,.15,6.8),(x+.05,.2,7.25)],.12,H,taper=(1.2,1,.9)); torus((x,-.1,5.85),.53,.04,G); plate([[(-.16,0),(.16,0),(.2,1.5),(-.2,1.5)]],.05,wood('#8a5a34','#d0a070',.5,'z'),x,2.2,-1.5,1,.01)
    doll(-1.75,[('#241f5a','#3d3a8c'),('#e8e0f4','#ffffff'),('#6a4aa0','#8a68c4')],False); doll(1.75,[('#a02440','#c8405c'),('#f2b8cc','#fcd8e4'),('#e8d8a0','#fbf0c8'),('#6a9a7a','#94c4a0')],True)
    B=wood('#2a1a1c','#6a4640',.7,'z')
    for s in(-1,1):
        x=s*3.85; lathe([(0,1.25),(.38,1.25),(.5,1.55),(.4,2.0),(.25,2.2),(0,2.2)],(x,-.9,0),mat('#6a4a9c',.12,0,Coat_Weight=1.),32); torus((x,-.9,2.2),.26,.035,G)
        for e,h in((-.35,4.7),(.3,4.2),(0,5.2)): tube([(x,-.9,2.1),(x+e*.4,-.9,3.2),(x+e,-.9,h)],.05,B); [flower5((x+e*t+random.gauss(0,.12),-1.05,2.1+(h-2.1)*t),random.uniform(.25,.33),P1,mat('#d05a80',.5),5,(PI/2-.2,0,random.uniform(-.5,.5))) for t in(.55,.75,.9,1.02)]
def ev_ajisai():
    c=CL['night']; G=metal('gold'); lathe([(0,.1),(1.35,.1),(1.5,.25),(1.95,2.3),(2.1,2.4),(2.1,2.75),(1.9,2.8),(1.75,2.4),(0,2.4)],(0,0,0),mat(c[0],.14,0,Coat_Weight=1.),64); torus((0,0,2.75),2.02,.06,G); torus((0,0,.3),1.5,.06,G); emblem('moon',0,1.4,.55,G,-1.86,.06); L=LEAF(); S=mat('#4a7a5c',.6)
    for x,z,a,l in((-1.3,3.2,2.75,2.7),(1.3,3.2,.4,2.7),(-.9,2.9,3.3,2.2),(.9,2.9,-.15,2.2),(-1.5,4.3,2.4,2.5),(1.5,4.3,.75,2.5),(-.3,3.0,2.1,2.0),(.4,3.0,1.0,2.0)): leaf((x,-.7,z),l,a,L,.5,.35)
    dew=glassy('#dcecff',.55)
    for x,y,z,r,cs in((0,.5,7.0,1.6,('#8f7fe0','#b0a2f2')),(-1.95,-.1,5.5,1.55,('#6f8fe4','#9ab6f6')),(1.95,-.1,5.6,1.55,('#b382dc','#d4acf0')),(0,-1.0,4.75,1.5,('#7fb4ea','#aed4f8'))):
        tube([(x*.2,y*.3,2.5),(x*.6,y*.6,3.8),(x,y,z-.5)],.12,S); ball((x,y,z),r*.86,mat('#4a4a8c',.8)); Ms=[mat(mixhex(cs[0],cs[1],t),.55,0,Subsurface_Weight=.25,Subsurface_Scale=.1) for t in(0,.35,.7,1)]; Y=mat('#fff2c0',.5); n=72
        for i in range(n):
            t=(i+.5)/n; ph=math.acos(1-1.75*t); th=i*2.39996; d=Vector((math.sin(ph)*math.cos(th),math.sin(ph)*math.sin(th),math.cos(ph)))
            if d.y>.35: continue
            e=(d.to_track_quat('Z','Y')@mathutils.Quaternion((0,0,1),random.uniform(0,1.57))).to_euler(); flower5(tuple(Vector((x,y,z))+d*r*random.uniform(.92,1.04)),r*random.uniform(.25,.3),random.choice(Ms),Y,4,tuple(e))
    for x,y,z in((-2.6,-1.55,6.0),(.55,-2.6,5.2),(2.5,-1.6,6.4),(-.5,-1.2,7.6),(-2.7,-1.4,3.7),(2.9,-1.4,3.9)): ball((x,y,z),.15,dew,seg=16)
def ev_chochin():
    G=metal('gold'); K=mat('#1c1420',.4); f=lambda x:8.3+.05*x*x; tube([(x/4,.1,f(x/4)) for x in range(-19,20)],.055,CORD(),smoothc=False)
    RD=('#c8303a','#ff8a5a',.75); CR=('#e8c088','#fff0c4',.8)
    for i,(x,k) in enumerate(((-3.5,.82),(-1.2,1.0),(1.2,1.0),(3.5,.82))):
        a,b,e=RD if i%2==0 else CR; z0=f(x)-.35; h=3.3*k; r=1.08*k; P2=[]; n=60
        for j in range(n+1): t=j/n; P2.append((r*(.5+.5*math.sin(PI*t)**.6)*(1+.022*math.cos(t*2*PI*10)),z0-.3*k-h*t))
        m=noise_mat(mixhex(a,'#000000',.1),mixhex(a,b,.35),1.5,.7,.05); bs=[q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'][0]; bs.inputs['Emission Color'].default_value=lib.lin(mixhex(a,b,.6)); bs.inputs['Emission Strength'].default_value=.38
        lathe(P2,(x,0,0),m,64,0); [torus((x,0,z0-.3*k-h*(j+.5)/10),r*(.5+.5*math.sin(PI*(j+.5)/10)**.6)*1.0,.018,mat(mixhex(a,'#000000',.45),.7),seg=48) for j in range(10)]
        for z in(z0-.2*k,z0-.4*k-h): lathe([(0,z-.16*k),(r*.6,z-.16*k),(r*.6,z+.16*k),(0,z+.16*k)],(x,0,0),K,48,0); torus((x,0,z-.15*k),r*.61,.035,G)
        rope((x,.05,f(x)),(x,0,z0),.04,G); emblem(('moon','star','flower','moon')[i],x,z0-.3*k-h*.5,.5*k,G if i%2==0 else mat('#b02c38',.5),-r*1.03,.06); tassel(x,0,z0-.6*k-h,.95*k,mat('#b02c38' if i%2 else '#e8c070',.6))
    for x in(-2.35,0,2.35): star3(x,f(x)-.5,.26,mat('#ffeeb8',.25,.4,emit='#ffdf90',es=.6))
def ev_cake():
    G=metal('gold'); C=mat('#fdf0f2',.45,0,Subsurface_Weight=.4,Subsurface_Scale=.2); V=mat('#cbb0ee',.4,0,Subsurface_Weight=.3,Subsurface_Scale=.2); W_=mat('#fffaf6',.4,0,Subsurface_Weight=.4,Subsurface_Scale=.2)
    lathe([(0,.1),(1.5,.1),(1.55,.25),(.6,.6),(.42,1.3),(.7,1.75),(3.6,1.95),(3.75,2.12),(3.55,2.16),(0,2.1)],(0,0,0),mat('#f6f0fa',.15,0,Coat_Weight=1.),72,1); torus((0,0,2.1),3.68,.06,G); torus((0,0,.25),1.52,.05,G)
    def tier(r,z0,z1):
        lathe([(0,z0),(r-.05,z0),(r,z0+.08),(r,z1-.2),(r-.18,z1),(0,z1)],(0,0,0),C,72,1); n=round(r*4.6)
        # クリームのたれ
        vs=[];q=144
        for i in range(q): a=2*PI*i/q; l=.32+.30*(.5+.5*math.cos(a*n))**1.5; vs+=[((r-.5)*math.cos(a),(r-.5)*math.sin(a),z1+.08),((r+.0)*math.cos(a),(r+.0)*math.sin(a),z1+.05),((r+.11)*math.cos(a),(r+.11)*math.sin(a),z1-.15),((r+.10)*math.cos(a),(r+.10)*math.sin(a),z1-l),((r-.02)*math.cos(a),(r-.02)*math.sin(a),z1-l-.1)]
        mesh(vs,[(i*5+k,((i+1)%q)*5+k,((i+1)%q)*5+k+1,i*5+k+1) for i in range(q) for k in range(4)],V,True); lathe([(0,z1+.08),(r-.45,z1+.08)],(0,0,0),V,72,0)
        for i in range(int(r*9)): a=2*PI*i/int(r*9); ball((( r+.05)*math.cos(a),(r+.05)*math.sin(a),z0+.12),.17,W_,seg=12)
    tier(2.9,2.15,4.3); tier(1.8,4.38,6.1)
    for i in range(1,6): emblem('star' if i%2 else 'moon',2.98*math.sin((i-3)*.42),3.05,.3,G,-2.98*math.cos((i-3)*.42)-.02,.05)
    def berry(x,y,z,k): lathe([(0,0),(.3,.04),(.42,.25),(.3,.62),(.1,.85),(0,.88)],(x,y,z),mat('#d0283c',.2,0,Coat_Weight=.6),24,1).scale=(k,k,k); [leaf((x,y-.05,z+.03),.28*k,t,LEAF(),.4,.3) for t in(.3,2.8)]
    for i in range(9): a=2*PI*i/9-PI/2+.17; lathe([(0,0),(.33,.05),(.36,.2),(.2,.36),(.06,.52),(0,.55)],(2.35*math.cos(a),2.35*math.sin(a),4.34),W_,16,1,(6,.12)); berry(2.35*math.cos(a+.35),2.35*math.sin(a+.35),4.36,.85)
    plate([crescent(1.0)],.22,mat('#ffe9a8',.3,.3,emit='#ffdf90',es=.35),.0,7.35,-.1,1,.06); tube([(-.35,-.1,6.1),(-.35,-.1,6.7)],.05,G,smoothc=False); star3(.42,7.55,.3,G)
    for x,c in((-1.15,'#b79be8'),(1.15,'#f2a9c4')): lathe([(0,6.1),(.13,6.1),(.13,7.5),(0,7.55)],(x,-.3,0),wax(c),20,0); [torus((x,-.3,6.3+.3*j),.135,.025,G,(.35,0,0),20) for j in range(4)]; flame(x,-.3,7.52,1.15,45)
    berry(-.75,-1.1,6.14,.85); berry(.7,-1.15,6.14,.85)
def small(f,k):  # はみ出すものを少し小さく
    with made() as g: f()
    group(g.objs,(0,0,0),(0,0,0),k)
for i,k,f in(('decor-ev-hina','shelf',ev_hina),('decor-ev-ajisai','shelf',ev_ajisai),('decor-ev-chochin','wall',ev_chochin),('decor-ev-cake','shelf',ev_cake),('decor-ev-sakura','shelf',ev_sakura),('decor-ev-sasa','shelf',lambda: small(ev_sasa,.91)),('decor-ev-flag','wall',lambda: small(ev_flag,.9)),('decor-ev-dango','shelf',ev_dango),('decor-ev-batik','wall',ev_batik),('decor-ev-lantern','shelf',ev_lantern)): A(i,k,f)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'season2.py')).read(),'season2.py','exec'))  # 行事ごとの追加分
for i,k,f in SEASON2: A(i,k,f)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'kazari.py')).read(),'kazari.py','exec'))  # 実績の飾りの追加分
for i,k,f in KAZARI: A(i,k,f)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cards.py')).read(),'cards.py','exec'))  # 単語カードの絵
for _f in('cards2.py','cards3.py'):
    _p=os.path.join(os.path.dirname(os.path.abspath(__file__)),_f)
    if os.path.exists(_p): exec(compile(open(_p).read(),_f,'exec'))
for i,k,f in CARDS: A(i,k,f)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'guests.py')).read(),'guests.py','exec'))  # 今夜のお客さま
for i,k,f in GUESTS: A(i,k,f)
if __name__=='__main__':
    import fnmatch,traceback
    ids=[n for n in I if any(fnmatch.fnmatch(n,a) for a in sys.argv[2:])]; k,n=map(int,sys.argv[1].split('/'))
    for i in ids[k::n]:
        try: lib.SCALE=float(os.environ.get('ART_SCALE','1'))*(1.45 if 'it-'+i in BIGPIC else 1); stage(I[i][0]); I[i][1](*I[i][2]); render('it-'+i)
        except Exception: print('NG',i); traceback.print_exc()
