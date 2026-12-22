# 月下図書室 しおりの絵（61枚）。形は items.py・lib.py の道具を使いまわす
#   python bookmarks.py 0/3 'bm-*'   → out/bm-….png（360×1200）。post.py の 'bm' で WebP にする
import sys,os
from items import *; import lib
import fnmatch,traceback
FONTJ=os.environ.get('ART_FONTJ',HERE+'/mincho.ttf')   # サイトの明朝（fonts/mincho-a.woff2 を ttf にしたもの）
B={}                                                   # id → (上の色, 下の色, ふち, 形, 地の柄, 描く関数)
def bm(id,c0,c1,edge='gold',form='round',pat=None,patc=None,pk=3.2):
    def d(f): B['bm-'+id]=(c0,c1,edge,form,pat,patc,pk,f); return f
    return d
Z0,Z1=.25,17.0; CZ=(Z0+Z1)/2; HW=2.8                    # しおりの紙は 幅5.6 × 高さ16.75（単位は絵の1/10）
def outline(form,g=0):
    """しおりの外の形。g だけ内がわ"""
    w=HW-g; a=Z0-CZ+g; b=Z1-CZ-g; n=10
    def arc(cx,cy,r,t0,t1): return [(cx+r*math.cos(t0+(t1-t0)*i/n),cy+r*math.sin(t0+(t1-t0)*i/n)) for i in range(n+1)]
    r=max(.12,.6-g*.8)
    if form=='arch':
        h=3.0-g*.4; top=[(w*math.cos(t),b-h+h*math.sin(t)) for t in [PI/2*i/20 for i in range(21)]]; return arc(-w+r,a+r,r,PI,1.5*PI)+arc(w-r,a+r,r,-PI/2,0)+top+[(-x,y) for x,y in top[-2::-1]]
    if form=='peak':
        h=1.9-g*.25; top=[(w*(1-t),b-h+h*(t+.09*math.sin(2*PI*t))) for t in [i/20 for i in range(21)]]; return arc(-w+r,a+r,r,PI,1.5*PI)+arc(w-r,a+r,r,-PI/2,0)+top+[(-x,y) for x,y in top[-2::-1]]
    if form=='notch':
        k=.75; return [q for cx,cy,t0 in((w,a,PI),(w,b,-PI/2),(-w,b,0),(-w,a,PI/2)) for q in arc(cx,cy,k,t0,t0-PI/2)]
    if form=='cut':
        k=.95-g*.4; return [(-w+k,a),(w-k,a),(w,a+k),(w,b-k),(w-k,b),(-w+k,b),(-w,b-k),(-w,a+k)]
    return arc(-w+r,a+r,r,PI,1.5*PI)+arc(w-r,a+r,r,-PI/2,0)+arc(w-r,b-r,r,0,PI/2)+arc(-w+r,b-r,r,PI/2,PI)
def field(c0,c1,pat,patc,pk,metalic=0,rough=.62):
    """上から下へ色が変わる、布ばりの地。pat は箔の柄"""
    m=noise_mat('#ffffff','#ffffff',1.2,rough,.0,sheen='#d8c8ff').copy(); t=m.node_tree; N=t.nodes; L=t.links; b=bsdf(m); b.inputs['Sheen Weight'].default_value=.25; b.inputs['Metallic'].default_value=metalic
    tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sp.inputs[0]); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-8.2; mr.inputs[2].default_value=8.2; L.new(sp.outputs[1],mr.inputs[0])
    n=[x for x in N if x.type=='TEX_NOISE'][0]; ad=N.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.5; ad.inputs[2].default_value=-.25; L.new(n.outputs[0],ad.inputs[0]); a2=N.new('ShaderNodeMath'); L.new(ad.outputs[0],a2.inputs[0]); L.new(mr.outputs[0],a2.inputs[1])
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=lin(c1); r.color_ramp.elements[1].color=lin(c0); L.new(a2.outputs[0],r.inputs[0]); out=r.outputs[0]
    w=N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=16; L.new(tc.outputs['Object'],w.inputs['Vector']); bp=[x for x in N if x.type=='BUMP'][0]; bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.02; L.new(w.outputs[0],bp.inputs['Height'])
    if pat:
        mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/pk,1/pk,1); mp.inputs['Location'].default_value=(.5,.5,0); L.new(tc.outputs['Object'],mp.inputs[0]); im=N.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(T(pat),check_existing=True); im.image.colorspace_settings.name='Non-Color'; L.new(mp.outputs[0],im.inputs[0])
        mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(im.outputs[0],mx.inputs[0]); L.new(out,mx.inputs[6]); mx.inputs[7].default_value=lin(patc or METAL['gold']); out=mx.outputs[2]
        mm=N.new('ShaderNodeMath'); mm.operation='MULTIPLY'; mm.inputs[1].default_value=.75; L.new(im.outputs[0],mm.inputs[0]); L.new(mm.outputs[0],b.inputs['Metallic'])
    L.new(out,b.inputs['Base Color']); return m
CORDC={k:c for c,ks in {'#c83848':'e0817 e1225 m1 ev-merdeka xm-candle','#e07fa4':'e0214 m2 m4 vd-heart ev-sakura','#e08838':'e1031 m10 e1002 ev-matsuri','#e8c060':'e0101 m11 m3 ny-ume ny-sun ev-tsukimi m9 s30','#6fb080':'m5 clover xm-holly','#f4f0ff':'m12 ev-batik ev-tanabata','#c85870':'vd-choco ev-hina','#5fa0e0':'m8 wave'}.items() for k in ks.split()}   # ひもの色
def card(id,c0,c1,edge,form,pat,patc,pk):
    M=metal(edge,.24); i=outline(form,.27); shape([outline(form),i],.42,M,(0,0,CZ),1,.07,UP)
    shape([i],.40,field(c0,c1,pat,patc,pk),(0,0,CZ),1,.01,UP)
    shape([outline(form,.44),outline(form,.50)],.44,M,(0,0,CZ),1,.008,UP)
    # ひもの穴と、ひも・ふさ
    zt=Z1-{'arch':1.35,'peak':1.55}.get(form,1.05); torus((0,-.22,zt),.27,.09,M,UP,40); ball((0,-.2,zt),.2,mat('#07050c',.9),(1,.3,1),seg=20); c=mat(CORDC.get(id) or {'gold':'#8a68c8','silver':'#7f8fd0','bronze':'#a05a70'}.get(edge,'#8a68c8'),.55,0,Sheen_Weight=.5)
    tube([(0,-.25,zt),(.16,-.5,zt+.6),(-.1,-.35,Z1+.3),(0,-.2,Z1+.95)],.085,c); ball((0,-.2,Z1+1.05),.24,M,seg=20); torus((0,-.2,Z1+1.3),.13,.05,M,seg=24)
    for i in range(26): a=(i/25-.5)*1.25; tube([(a*.12,-.2+.06*math.cos(i*2.4),Z1+1.25),(a*.55,-.2+.1*math.cos(i*2.4),Z1+2.0),(a*1.0,-.2,Z1+2.72-.35*a*a)],.045,c,taper=(1,1,.7))
def at(f,x=0,z=8.8,k=.5,c=5.0,rot=0,y=-.5,dep=.6,seed=None):
    """items.py の小物（高さ約10、まん中 c）を、しおりの上におく"""
    if seed is not None: random.seed(seed)
    with made() as g: f()
    for o in g.objs:
        if o.type=='LIGHT': o.data.energy*=k*k*.8
    e=group(g.objs,(0,0,-c)); 
    p=link(bpy.data.objects.new('e',None)); e.parent=p; p.location=(x,y,z); p.scale=(k,k*dep,k); p.rotation_euler=(0,rot,0); return p
# ---------- 部品 ----------
STAR=lambda s=.6: mat('#fff0c4',.25,.3,emit='#ffe09a',es=s)
def st(x,z,r,m=None,n=5,y=-.3,rot=0): o=plate([star(n,r,r*(.46 if n==5 else .2))],.12,m or STAR(),x,z,y,1,min(.05,r*.14)); o.rotation_euler=(PI/2,rot,0); return o
def dust(n,x0=-2.1,x1=2.1,z0=1.2,z1=15,m=None,r=(.025,.06),seed=3):
    R=random.Random(seed); m=m or STAR(.8)
    for _ in range(n): ball((R.uniform(x0,x1),-.24,R.uniform(z0,z1)),R.uniform(*r),m,seg=8)
def cloud(x,z,k=1,c='#8f7fc4',y=-.35,seed=1):
    """もこもこの雲。下は平ら"""
    m=noise_mat(c,mixhex(c,'#ffffff',.25),1.5,.8,.05,sheen='#ffffff'); f=-1 if seed%2 else 1
    for t,r,d in((-1.05,.42,0),(-.42,.72,.12),(.38,.6,.2),(1.0,.38,.06),(-.05,.45,.3)): ball((x+f*t*k,y-d*k,z+r*k*.72),r*k,m,(1.08,.4,1),seg=40)
    cube((x,y,z+.12*k),(2.9*k,.35,.3*k),m,.14*k)
def moon(x,z,r,m=None,glow=.28,y=-.3,cr=True):
    m=m or noise_mat('#c9b47e','#fff4d2',1.1,.6,.35,dist=.1); m=m.copy(); b=bsdf(m); b.inputs['Emission Color'].default_value=lin('#ffe9b0'); b.inputs['Emission Strength'].default_value=glow; ball((x,y,z),r,m,(1,.28,1),seg=64)
    if cr:
        k=mat('#d8c391',.9,0,emit='#ffe0a0',es=glow*.8)
        for a,b_,q in((-.4,.3,.2),(.35,-.35,.24),(.42,.4,.12),(-.2,-.5,.12),(-.6,-.12,.09),(.08,.12,.1)): ball((x+a*r,y-.275*r*math.sqrt(max(0,1-a*a-b_*b_)),z+b_*r),q*r,k,(1,.07,1),seg=24)
def ring(x,z,r,w=.05,m=None,y=-.26): return torus((x,y,z),r,w,m or metal('gold'),UP,96)
def petal(L,W,m,notch=0,cup=.25,point=0,curl=.12):
    """花びら1枚。xy 面で y の向きにのびる、z が手前"""
    n,k=10,6; vs=[]
    for i in range(n+1):
        t=i/n; w=W*(math.sin(PI*min(1,t**(.75+point*.25)*.97+.03))**(.62+point*.5))
        for j in range(k+1): s=j/k*2-1; vs.append((s*w,L*t*(1-notch*t**4*max(0,1-abs(s)*2.2))-.0,L*(cup*t*t+curl*s*s*t)))
    o=mesh(vs,[(i*(k+1)+j,i*(k+1)+j+1,(i+1)*(k+1)+j+1,(i+1)*(k+1)+j) for i in range(n) for j in range(k)],m,True); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.025; q=o.modifiers.new('u','SUBSURF'); q.levels=q.render_levels=1; return o
def bloom(x,z,r,m,n=5,W=.42,notch=0,cup=.25,point=0,c='#f2cf5a',y=-.55,tilt=(0,0,0),stamen=9,layers=1,rot=0,heart_=None):
    with made() as g:
        for l in range(layers):
            for i in range(n): o=petal(r*(1-.2*l),r*W*(1-.1*l),m,notch,cup+.28*l,point); o.rotation_euler=(0,0,2*PI*(i+.5*l)/n+rot); o.location=(0,0,.03*l+.012*(i%2))
        if heart_: ball((0,0,.05*r),r*.2,mat(heart_,.6),(1,1,.5),seg=16)
        S=mat(mixhex(c,'#ffffff',.35),.5); H=mat(c,.45,0,emit=c,es=.15)
        for i in range(stamen): a=2*PI*i/stamen+.2; q=r*(.3+.08*(i%2)); tube([(0,0,.04*r),(q*.6*math.cos(a),q*.6*math.sin(a),.2*r),(q*math.cos(a),q*math.sin(a),.28*r)],.012*r+.006,S); ball((q*math.cos(a),q*math.sin(a),.3*r),.05*r,H,seg=8)
        if not stamen: ball((0,0,.12*r),r*.2,H,(1,1,.6),seg=16)
    return group(g.objs,(x,y,z),(PI/2+tilt[0],tilt[1],tilt[2]))
def pm(a,b=None,s=2.2): return noise_mat(a,b or mixhex(a,'#ffffff',.4),s,.5,.05,sheen='#ffffff')
def lf(x,z,L,a,m=None,w=.3,y=-.4):
    o=leaf((x,y,z),L,a,m or noise_mat('#2f6a48','#7fbf86',2,.4,.12,vary=.2),w,0,.12); q=o.modifiers.new('u','SUBSURF'); q.levels=q.render_levels=2; return o
def bark(Q,r=.14,m=None): return tube([(x,-.42,z) for x,z in Q],r,m or wood('#2e1c1e','#7a524a',.7,'z'),taper=[1.3-1.0*i/(len(Q)-1) for i in range(len(Q))])
def along(Q,t):
    n=len(Q)-1; u=min(t*n,n-1e-6); i=int(u); f=u-i; return (Q[i][0]+(Q[i+1][0]-Q[i][0])*f,Q[i][1]+(Q[i+1][1]-Q[i][1])*f)
def words(t,x,z,s,m,y=-.3):
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.size=s; cu.extrude=.05; cu.bevel_depth=.012; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.font=bpy.data.fonts.load(FONTJ,check_existing=True); cu.materials.append(m); o=link(bpy.data.objects.new('t',cu)); o.location=(x,y,z); o.rotation_euler=UP; return o
FORM=['round']
def global_form(f): FORM[0]=f
def hills(ls):
    """重なる山や波。ls = [(高さの関数, 色, 奥行き)]"""
    for i,(f,m,rim) in enumerate(ls):
        n=60; w=HW-.54; e=.72 if FORM[0]=='cut' else 0; p=([(-w+e,Z0+.56),(-w,Z0+.56+e)] if e else [(-w,Z0+.56)])+[(-w+2*w*j/n,f(-w+2*w*j/n)) for j in range(n+1)]+([(w,Z0+.56+e),(w-e,Z0+.56)] if e else [(w,Z0+.56)]); plate([p],.12,m,0,0,-.24-.13*i,1,.03)
        if rim: tube([(x,-.32-.13*i,z) for x,z in (p[2:-2] if e else p[1:-1])],.045,rim,smoothc=False)
exec(compile(open(HERE+'/bookmarks_art.py').read(),'bookmarks_art.py','exec'))
def stage_bm():
    reset(7); world('#6a5a9a',.5); area((-6,-12,20),(0,0,9),5,1900,'#fff0d8'); area((9,-7,6),(0,0,8),3,800,'#b7a0ff'); area((-1,-16,9),(0,0,9),14,650,'#fff2e4')
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); c.type='ORTHO'; c.ortho_scale=20; lib.sc.camera=o; o.location=(0,-40,10); look(o,(0,0,10)); lib.sc.render.film_transparent=True; res(360,1200)
if __name__=='__main__':
    ids=[n for n in B if any(fnmatch.fnmatch(n,a) for a in sys.argv[2:])]; k,n=map(int,sys.argv[1].split('/'))
    for i in ids[k::n]:
        try: stage_bm(); random.seed(i); global_form(B[i][3]); card(i[3:],*B[i][:-1]); B[i][-1](); render(i)
        except Exception: print('NG',i); traceback.print_exc()
