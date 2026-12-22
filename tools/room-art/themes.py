# テーマの見出しの絵（前景は Blender、うしろの空は themes_bg.py で重ねる）
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from items import *; import items,lib,random,math
import importlib; books=importlib.import_module('layers').books
def cam(c1='#fff0d8',c2='#b7a0ff',k=1):
    stage('shelf'); sc=lib.sc; o=sc.camera; o.data.ortho_scale=10; o.location=(0,-30,2.0); o.rotation_euler=(PI/2,0,0); lib.res(1000,400); random.seed(5)
    for l in bpy.data.lights: l.energy*=k
def put(f,x,z,s,*a,y=0,rot=(0,0,0)):
    with made() as g: f(*a)
    return group(g.objs,(x,y,z),rot,s)
def shelf_side(sd):
    W=wood('#24161a','#5c3c3a',.4)
    with made() as g:
        a,b=(-5.6,-2.55) if sd<0 else (2.55,5.6)
        for z in(-.1,1.45,3.0,4.5): box(a,b,z-.09,z,0,.9,W,.02); box(a,b,z-.07,z-.03,.86,.915,metal('gold',.24),.005)
        for x in((b if sd<0 else a),): box(x-.07,x+.07,-1,5,0,.95,W,.02)
        for z in(-.1,1.45,3.0): books(a+.05,b-.12 if sd<0 else b,z,1.28,.1,.78)
    group(g.objs,(0,1,0),UP)
def s_night():
    cam(); shelf_side(-1); shelf_side(1); put(lantern,-2.0,.0,.2,y=-1); put(bookstack,2.0,.0,.17,y=-1)
def s_stars():
    cam('#dfe8ff','#90a8ff'); put(telescope,3.7,-.35,.36,y=-1); put(globe,-3.9,-.35,.3,y=-1)
def s_rain():
    cam(); put(ev_ajisai,-4.0,-1.0,.4,y=-1); put(tsuyu_frog,3.95,-.5,.3,y=-1); put(ev_ajisai,5.2,-1.2,.33,y=0)
def s_candle():
    cam(); put(candle3,-3.75,-.5,.42,y=-1); put(bookstack,3.8,-.35,.34,y=-1); put(lantern,-5.0,-.7,.38,y=0); put(hourglass,2.4,-.4,.22,y=-1.4)
def s_silver():
    cam('#f4f6ff','#c8d0ff',1.1); M=mat('#dfe4f4',.12,.25,Coat_Weight=1.,Transmission_Weight=.35,IOR=1.4,Alpha=.92); S=metal('silver',.2)
    for x,z,h,r,t in((-4.6,-.3,3.6,.42,-.12),(-3.95,-.3,2.7,.36,.16),(-5.05,-.3,2.4,.34,-.42),(-3.4,-.3,1.6,.26,.42),(4.5,-.3,3.3,.4,.1),(3.85,-.3,2.4,.34,-.2),(5.0,-.3,2.7,.36,.36),(3.3,-.3,1.4,.24,-.45)):
        o=lathe([(0,0),(r*.8,0),(r,h*.3),(r*.95,h*.74),(0,h)],(x,-1,z),M,6,0); o.rotation_euler=(0,t,.3); [setattr(p,'use_smooth',False) for p in o.data.polygons]
    for sd in(-1,1):
        Q=[(sd*5.2,0,1.2),(sd*4.0,0,2.7),(sd*2.9,0,3.3),(sd*2.0,0,3.35)]; tube(Q,.05,S,taper=(1.4,1.1,.8,.4)); 
        for i in range(9): t=i/8; k=min(int(t*3),2); f=t*3-k; p=[Q[k][j]+(Q[k+1][j]-Q[k][j])*f for j in range(3)]; leaf(p,.55,(PI if sd>0 else 0)+sd*(.8 if i%2 else -.8),S,.24,.1)
def s_sakura():
    cam(); B=wood('#2a1a1c','#6a4640',.7,'z'); M=[soft('#f8c4d6'),soft('#fbdde8'),soft('#f0a4c0')]; C=mat('#c84a78',.5)
    for sd in(-1,1):
        for Q in ([(5.6,0,4.3),(4.2,0,3.4),(3.0,0,3.35),(1.9,0,2.95)],[(4.2,0,3.4),(3.6,0,2.5),(2.9,0,1.9)],[(5.6,0,2.6),(4.7,0,1.8),(4.0,0,.9),(3.5,0,.5)]):
            if sd<0: Q=[(x,y,z*.94+.25) for x,y,z in Q]
            Q=[(sd*x,y,z) for x,y,z in Q]; tube(Q,.085,B,taper=(1.5,1.1,.8,.4)[:len(Q)])
            for i in range(26): t=random.uniform(.05,1)*(len(Q)-1); k=min(int(t),len(Q)-2); p=[Q[k][j]+(Q[k+1][j]-Q[k][j])*(t-k) for j in range(3)]; flower5((p[0]+random.gauss(0,.2),-.3+random.uniform(-.2,.2),p[2]+random.gauss(0,.18)),random.uniform(.2,.31),random.choice(M),C,5,(PI/2+random.uniform(-.5,.3),0,random.uniform(-.6,.6)))
def s_dawn():
    cam('#ffd8b8','#c8a0ff',.55); T_=wood('#2a1a24','#6a4450',.7,'z'); L=noise_mat('#2c3a48','#5a6a64',3,.5,.1)
    for x,h,s,d in((-4.2,3.0,1,1),(-5.0,2.0,.8,-1),(4.35,2.7,.95,-1),(5.1,1.7,.75,1)):
        tube([(x-d*.35,-.5,-.5),(x-d*.1,-.5,h*.5),(x,-.5,h)],.11*s,T_,taper=(1.5,1,.8))
        for i in range(10):
            a=-.55+i*.47; n=14; P1=[(x+1.5*s*(k/n)*math.cos(a),-.5-.2*math.sin(i*2.),h+1.5*s*(k/n)*math.sin(a)-.95*s*(k/n)**2) for k in range(n+1)]; tube(P1,.02*s,L,smoothc=False)
            for k in range(2,n+1):
                p=P1[k]; q=P1[k-1]; an=math.atan2(p[2]-q[2],p[0]-q[0]); [leaf(p,.42*s*math.sin(PI*min(1,k/n*.8+.2))**.6+.05,an+e*.85,L,.1,.1) for e in(-1,1)]
        [ball((x+q*s,-.7,h-.08*s),.1*s,mat('#7a5a3c',.5),seg=12) for q in(-.1,.1)]
if __name__=='__main__':
    for k in sys.argv[1:]: globals()['s_'+k](); render('theme-'+k); print('OK',k)
