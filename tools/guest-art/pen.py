# 影絵のお客さまを描く道具。線・ひだ・髪のたばを、座標から SVG にする（画像生成AIは使わない）
import math,random
LINE='#07050d'
class Pen:
    def __init__(s,w=600,h=900): s.w,s.h=w,h; s.o=[]; s.d=[]; s.n=0
    def id(s): s.n+=1; return f'i{s.n}'
    def grad(s,cs,x0=0,y0=0,x1=0,y1=1,user=False):
        i=s.id(); st=''.join(f'<stop offset="{k/(len(cs)-1) if not isinstance(c,tuple) else c[1]}" stop-color="{c if not isinstance(c,tuple) else c[0]}"/>' for k,c in enumerate(cs))
        s.d.append(f'<linearGradient id="{i}" x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}"{" gradientUnits=\"userSpaceOnUse\"" if user else ""}>{st}</linearGradient>'); return f'url(#{i})'
    def add(s,t): s.o.append(t)
    def path(s,d,fill='none',st=None,sw=1.3,op=1,blur=0,clip=None,extra=''):
        f=''
        if blur: f=f' filter="url(#bl{str(blur).replace(".","_")})"'; k=f'<filter id="bl{str(blur).replace(".","_")}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{blur}"/></filter>'; (k in s.d) or s.d.append(k)
        t=f'<path d="{d}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if st else '')+(f' opacity="{op}"' if op!=1 else '')+f+extra+'/>'
        s.add(f'<g clip-path="url(#{clip})">{t}</g>' if clip else t)
    def clip(s,d): i=s.id(); s.d.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>'); return i
    # 面をぬって、中にひだの影と光を入れて、外の線を描く。folds=[(点の列,太さ,色,こさ,ぼかし)]
    def part(s,pts,fill,folds=(),line=1.5,closed=True,edge=None):
        d=pts if isinstance(pts,str) else curve(pts,closed); s.path(d,fill); c=s.clip(d)
        if edge: s.path(d,'none',edge[0],edge[1],edge[2],edge[3],c)   # ふちの内がわの影
        for f in folds: q,w,col,op,bl=(list(f)+[1.2])[:5]; s.path(spindle(q,w),col,op=op,blur=bl,clip=c)
        if line: s.path(d,'none',LINE,line)
        return c
    def stroke(s,pts,w=1.2,col=LINE,op=1,clip=None,blur=0,root=False): s.path(spindle(pts,w,root),col,op=op,clip=clip,blur=blur)
    # 髪のたば
    def lock(s,pts,w,fill,line=1.0,strands=3,hi='#b9a6e0',hop=.35,seed=0,dark='#0c0818'):
        R=random.Random(seed+int(pts[0][0]*7+pts[-1][1])); L,Rt,mid=ribbon(pts,w); d=poly(L+Rt[::-1]); s.path(d,fill,LINE,line)
        for k in range(strands):
            u=(k+1)/(strands+1)*1.7-.85+R.uniform(-.1,.1); a=[(m[0]+(r[0]-m[0])*u,m[1]+(r[1]-m[1])*u) for m,r in zip(mid,Rt)]; i0=int(len(a)*R.uniform(0,.25)); i1=int(len(a)*R.uniform(.6,.97)); s.path(spindle(a[i0:i1][::4],1.1),dark,op=.65)
        for k in range(max(1,strands//2)):
            u=R.uniform(-.6,.6); a=[(m[0]+(r[0]-m[0])*u,m[1]+(r[1]-m[1])*u) for m,r in zip(mid,Rt)]; i0=int(len(a)*R.uniform(.12,.5)); s.path(spindle(a[i0:i0+int(len(a)*.4)][::4],w*.16+.6),hi,op=hop,blur=.4)
    # ひだのあるふち（フリル）。上の線 top にそって、高さ h
    def ruffle(s,top,h,n,fill,line=1.1,amp=.28,lace=None,shade='#05030a'):
        P=sample(top,n*8); N=len(P)-1; low=[]
        for i,(x,y) in enumerate(P):
            a=P[max(0,i-1)]; b=P[min(N,i+1)]; l=math.hypot(b[0]-a[0],b[1]-a[1]) or 1; nx,ny=-(b[1]-a[1])/l,(b[0]-a[0])/l; k=h*(1+amp*.5*math.sin(i/8*2*math.pi)); low.append((x+nx*k+2.2*math.sin(i/8*2*math.pi+1.2),y+ny*k))
        d=poly(P+low[::-1]); s.path(d,fill); c=s.clip(d)
        for j in range(n+1):
            i=min(N,j*8); x,y=P[i]; q=low[i]; s.path(spindle([(x,y),((x+q[0])/2+1.5,(y+q[1])/2),(q[0]+2,q[1])],h*.42),shade,op=.55,blur=1,clip=c); s.stroke([(x,y),((x+q[0])/2+1,(y+q[1])/2),(q[0]*.8+x*.2,q[1]*.8+y*.2)],1.2,clip=c)
            if i+4<=N: x,y=P[i+4]; q=low[i+4]; s.stroke([(x,y+h*.2),(q[0],q[1]-1)],h*.18,'#8f7cc0',.28,c,.8)
        s.path(d,'none',LINE,line)
        if lace:
            for i in range(0,N+1,2): x,y=low[i]; s.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="1.250" fill="{fill if not str(fill).startswith("url") else "#1d1630"}" stroke="{lace}" stroke-width=".7"/>')
        s.stroke(top,1.8,lace or LINE,.8)
        return low
    def moon(s,x,y,r,col,rot=0): s.add(f'<path transform="translate({x} {y}) rotate({rot}) scale({r})" d="M.3 -.95A1 1 0 1 0 .95 .35A.8 .8 0 0 1 .3 -.95Z" fill="{col}"/>')
    def star(s,x,y,r,col,n=4,k=.3): s.add(f'<path d="{poly([(x+(r if i%2==0 else r*k)*math.sin(i*math.pi/n),y-(r if i%2==0 else r*k)*math.cos(i*math.pi/n)) for i in range(2*n)])}" fill="{col}"/>')
    def eye(s,x,y,w,h,side,col=('#fff6d0','#ffd87a','#b87a3a'),mood=''):
        """暗い顔に光る目。mood='happy' は、とじて笑った目"""
        if mood=='happy':
            for k,(b,o) in enumerate(((3,.7),(0,1))): s.path(spindle([(x-w*1.25,y+h*.25),(x-w*.6,y-h*.35),(x,y-h*.5),(x+w*.6,y-h*.35),(x+w*1.25,y+h*.25)],3.4),col[1],op=o,blur=b)
            return
        s.add(f'<ellipse cx="{x}" cy="{y}" rx="{w*1.9}" ry="{h*1.6}" fill="{col[1]}" opacity=".28" style="filter:blur(4px)"/>'); g=s.grad([col[2],col[1],col[0]])
        s.add(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="{g}"/><ellipse cx="{x}" cy="{y+.5}" rx="{w*.42}" ry="{h*.5}" fill="#4a2a1c" opacity=".75"/><circle cx="{x-w*.35}" cy="{y-h*.42}" r="{w*.3}" fill="#fff"/>')
        s.stroke([(x-side*w*1.1,y-h*.55),(x,y-h*1.12),(x+side*w*1.2,y-h*.75),(x+side*w*1.75,y-h*.2)],3.2,LINE); s.stroke([(x-side*w*1.0,y-h*1.5),(x+side*.2*w,y-h*1.85),(x+side*w*1.5,y-h*1.45)],1.2,'#6a5890',.8); s.stroke([(x-w*.7,y+h*1.05),(x,y+h*1.25),(x+w*.8,y+h*1.0)],1,'#6a5890',.6)
    def svg(s): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{s.w}" height="{s.h}" viewBox="0 0 {s.w} {s.h}"><defs>{"".join(s.d)}</defs>{"".join(s.o)}</svg>'
def f(v): return f'{v:.2f}'
def poly(p): return 'M'+'L'.join(f'{f(x)} {f(y)}' for x,y in p)+'Z'
def curve(P,closed=True,k=.18):
    """点をなめらかにつなぐ。(x,y,1) は角"""
    n=len(P); T=[]
    for i in range(n):
        a=P[i-1] if closed or i else P[0]; b=P[(i+1)%n] if closed or i<n-1 else P[-1]; T.append((0,0) if len(P[i])>2 else ((b[0]-a[0])*k,(b[1]-a[1])*k))
    d=f'M{f(P[0][0])} {f(P[0][1])}'
    for i in range(n if closed else n-1):
        j=(i+1)%n; L=math.hypot(P[j][0]-P[i][0],P[j][1]-P[i][1]); 
        def cap(t): l=math.hypot(*t); m=L*.45; return t if l<=m or l==0 else (t[0]*m/l,t[1]*m/l)
        a,b=cap(T[i]),cap(T[j]); d+=f'C{f(P[i][0]+a[0])} {f(P[i][1]+a[1])} {f(P[j][0]-b[0])} {f(P[j][1]-b[1])} {f(P[j][0])} {f(P[j][1])}'
    return d+('Z' if closed else '')
def sample(P,m=48):
    P=[p[:2] for p in P]; n=len(P)
    if n==2: return [(P[0][0]+(P[1][0]-P[0][0])*i/m,P[0][1]+(P[1][1]-P[0][1])*i/m) for i in range(m+1)]
    out=[]
    for i in range(m+1):
        u=i/m*(n-1); j=min(n-2,int(u)); t=u-j; p=[P[max(0,j-1)],P[j],P[j+1],P[min(n-1,j+2)]]
        out.append(tuple(.5*((2*p[1][a])+(-p[0][a]+p[2][a])*t+(2*p[0][a]-5*p[1][a]+4*p[2][a]-p[3][a])*t*t+(-p[0][a]+3*p[1][a]-3*p[2][a]+p[3][a])*t**3) for a in(0,1)))
    return out
def ribbon(pts,w,prof=None,m=48):
    P=sample(pts,m); L=[];R=[]; prof=prof or (lambda t:(.45+.55*math.sin(min(1,t/.4)*math.pi/2))*(1-max(0,(t-.35)/.65)**1.7))
    for i,(x,y) in enumerate(P):
        a=P[max(0,i-1)]; b=P[min(m,i+1)]; l=math.hypot(b[0]-a[0],b[1]-a[1]) or 1; nx,ny=-(b[1]-a[1])/l,(b[0]-a[0])/l; k=w/2*prof(i/m); L.append((x+nx*k,y+ny*k)); R.append((x-nx*k,y-ny*k))
    return L,R,P
def spindle(pts,w,root=False):
    L,R,_=ribbon(pts,w,(lambda t:1-t**1.5) if root else (lambda t:max(.02,math.sin(math.pi*t))**.7),28); return poly(L+R[::-1])
def mir(P,cx=300): return [(2*cx-p[0],)+tuple(p[1:]) for p in P]
