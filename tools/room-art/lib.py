# 月下図書室 部屋の絵: Blender（bpy）で共通に使う道具
import bpy, bmesh, math, random, os, json
from mathutils import Vector, Matrix
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.environ.get('ART_OUT',HERE+'/out'); TEX=HERE+'/tex'
SAMPLES=int(os.environ.get('ART_S','40')); SCALE=float(os.environ.get('ART_SCALE','1'))
D=12.0; VP=(50,45)            # 部屋の絵の視点（壁までの距離と、まっすぐ見ている点）
sc=None; bg=None; _cache={}
def reset(seed=4):
    global sc,bg
    bpy.ops.wm.read_factory_settings(use_empty=True); _cache.clear()
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
    sc.cycles.max_bounces=6; sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.transparent_max_bounces=16
    sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    random.seed(seed); w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; return sc
def lin(h): return tuple(((int(h[i:i+2],16)/255)**2.2) for i in (1,3,5))+(1,)
def mixhex(a,b,t): return '#'+''.join('%02x'%round(int(a[i:i+2],16)*(1-t)+int(b[i:i+2],16)*t) for i in (1,3,5))
def world(c,s): bg.inputs[0].default_value=lin(c); bg.inputs[1].default_value=s
def link(o): sc.collection.objects.link(o); return o
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def mat(c,rough=.5,metal=0,emit=None,es=1,**k):
    key=(c,rough,metal,emit,es,tuple(sorted(k.items())))
    if key in _cache: return _cache[key]
    m=bpy.data.materials.new('m'); m.use_nodes=True; b=bsdf(m)
    b.inputs['Base Color'].default_value=lin(c); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=lin(emit); b.inputs['Emission Strength'].default_value=es
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=lin(v) if isinstance(v,str) else v
    _cache[key]=m; return m
METAL={'gold':'#d9ac55','silver':'#cfd2e2','bronze':'#b0713f','violet':'#9a6fe0'}
def metal(n='gold',r=.22): return mat(METAL[n],r,1)
def glass(c='#ffffff',r=.02): return mat(c,r,0,Transmission_Weight=1.0,IOR=1.3)
def emit(c,s=1.5): return mat('#000000',1,0,emit=c,es=s)
def noise_mat(dark,light,scale=1.5,rough=.6,bump=.2,stretch=(1,1,1),detail=6,metal=0,dist=.02,vary=0,pos=(.3,.72),sheen=None):
    key=('n',dark,light,scale,rough,bump,stretch,detail,metal,vary,pos,sheen)
    if key in _cache: return _cache[key]
    m=bpy.data.materials.new('n'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    if sheen: b.inputs['Sheen Weight'].default_value=.6; b.inputs['Sheen Tint'].default_value=lin(sheen)
    tc=N.new('ShaderNodeTexCoord'); oi=N.new('ShaderNodeObjectInfo'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch
    cm=N.new('ShaderNodeCombineXYZ'); [L.new(oi.outputs['Random'],cm.inputs[i]) for i in range(3)]
    mu=N.new('ShaderNodeVectorMath'); mu.operation='SCALE'; mu.inputs['Scale'].default_value=40; ad=N.new('ShaderNodeVectorMath'); L.new(cm.outputs[0],mu.inputs[0])
    L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],ad.inputs[0]); L.new(mu.outputs[0],ad.inputs[1])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; n.inputs['Roughness'].default_value=.62; n.inputs['Distortion'].default_value=.7; L.new(ad.outputs[0],n.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position,r.color_ramp.elements[1].position=pos; r.color_ramp.elements[0].color=lin(dark); r.color_ramp.elements[1].color=lin(light); L.new(n.outputs[0],r.inputs[0])
    h=N.new('ShaderNodeHueSaturation'); mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=1-vary; mr.inputs['To Max'].default_value=1+vary; L.new(oi.outputs['Random'],mr.inputs[0]); L.new(mr.outputs[0],h.inputs['Value']); L.new(r.outputs[0],h.inputs['Color']); L.new(h.outputs[0],b.inputs['Base Color'])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=dist; L.new(n.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    _cache[key]=m; return m
def wood(dark='#2a1822',light='#6d4650',rough=.35,axis='x',vary=.3,s=1.6):
    st={'x':(s,22,22),'y':(22,s,22),'z':(22,22,s)}[axis]
    return noise_mat(dark,light,1.5,rough,.14,st,9,0,.01,vary)
def marble(base,vein,scale=1.1,rough=.12,vary=.05):
    m=noise_mat(base,base,scale,rough,0,(1,1,1),3,vary=vary); 
    key=('mar',base,vein,scale,rough)
    if key in _cache: return _cache[key]
    m=m.copy(); t=m.node_tree; N=t.nodes; L=t.links; r=[n for n in N if n.type=='VALTORGB'][0]; r.color_ramp.elements[0].color=r.color_ramp.elements[1].color=lin(base)
    e=r.color_ramp.elements.new(.5); e.color=lin(vein); a=r.color_ramp.elements.new(.46); a.color=lin(mixhex(base,vein,.12)); a=r.color_ramp.elements.new(.54); a.color=lin(mixhex(base,vein,.12)); r.color_ramp.elements[0].position=.3
    [setattr(n.inputs['Detail'],'default_value',7) for n in N if n.type=='TEX_NOISE']; _cache[key]=m; return m
def cloth(c,c2=None,mask=None,foil='#d9ac55',scale=(1,1),off=(0,0),coord='Object',weave=70,sheen='#cbb4f0',foil_metal=1,rough=.8,alpha=None,axes='xy'):
    """布・壁紙。mask（白い所が foil の色）をつけられる"""
    m=noise_mat(c,c2 or mixhex(c,'#ffffff',.1),1.6,rough,.0,sheen=sheen).copy(); t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; b.inputs['Sheen Weight'].default_value=.4
    tc=N.new('ShaderNodeTexCoord'); w=N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=weave; L.new(tc.outputs['Object'],w.inputs['Vector']); bp=[n for n in N if n.type=='BUMP'][0]; bp.inputs['Strength'].default_value=.45; bp.inputs['Distance'].default_value=.02
    h=N.new('ShaderNodeMath'); h.operation='MULTIPLY_ADD'; h.inputs[1].default_value=.2; h.inputs[2].default_value=0; L.new(w.outputs[0],h.inputs[0]); L.new(h.outputs[0],bp.inputs['Height'])
    if mask or alpha:
        src=tc.outputs[coord]
        if axes=='xz': sp=N.new('ShaderNodeSeparateXYZ'); cb=N.new('ShaderNodeCombineXYZ'); L.new(src,sp.inputs[0]); L.new(sp.outputs[0],cb.inputs[0]); L.new(sp.outputs[2],cb.inputs[1]); src=cb.outputs[0]
        mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale[0],1/scale[1],1); mp.inputs['Location'].default_value=(off[0],off[1],0); L.new(src,mp.inputs[0])
        im=N.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(mask or alpha,check_existing=True); im.image.colorspace_settings.name='Non-Color'; L.new(mp.outputs[0],im.inputs[0])
        if alpha: mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.34; mr.inputs['To Max'].default_value=.95; L.new(im.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],b.inputs['Alpha'])
        else:
            hs=[n for n in N if n.type=='HUE_SAT'][0]; mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(im.outputs[0],mx.inputs[0]); L.new(hs.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin(foil); L.new(mx.outputs[2],b.inputs['Base Color'])
            if foil_metal: L.new(im.outputs[0],b.inputs['Metallic'])
            mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=rough; mr.inputs['To Max'].default_value=.36 if foil_metal else .7; L.new(im.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],b.inputs['Roughness']); L.new(im.outputs[0],h.inputs[2])
    return m
def pic(path,emitv=0,rough=.7,coord='UV',scale=(1,1),off=(0,0),bump=0):
    """カラー画像をそのままはる"""
    m=bpy.data.materials.new('pic'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; b.inputs['Roughness'].default_value=rough
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale[0],1/scale[1],1); mp.inputs['Location'].default_value=(off[0],off[1],0); L.new(tc.outputs[coord],mp.inputs[0])
    im=N.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(path,check_existing=True); im.extension='EXTEND'; L.new(mp.outputs[0],im.inputs[0]); L.new(im.outputs[0],b.inputs['Base Color']); L.new(im.outputs[1],b.inputs['Alpha'])
    if emitv: L.new(im.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emitv
    if bump:
        w=N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=bump; L.new(tc.outputs['Object'],w.inputs['Vector']); bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.6; bp.inputs['Distance'].default_value=.03; L.new(w.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    return m
def grad_emit(c0,c1,p=.55,s=1.3):
    key=('g',c0,c1,p,s)
    if key in _cache: return _cache[key]
    fl=bpy.data.materials.new('fl'); fl.use_nodes=True; nt=fl.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); ou=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],ou.inputs[0])
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); rp=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); nt.links.new(rp.outputs[0],e.inputs[0]); rp.color_ramp.elements[0].color=lin(c0); rp.color_ramp.elements[1].color=lin(c1); rp.color_ramp.elements[1].position=p; e.inputs[1].default_value=s
    _cache[key]=fl; return fl
# ---------- 形 ----------
def smooth(o):
    o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); return o
def bevel(o,w,s=2):
    b=o.modifiers.new('b','BEVEL'); b.width=w; b.segments=s; b.limit_method='ANGLE'; return o
def mesh(vs,fs,m=None,sm=False,loc=(0,0,0)):
    me=bpy.data.meshes.new('m'); me.from_pydata(vs,[],fs); me.update(); o=link(bpy.data.objects.new('m',me)); o.location=loc
    if m: me.materials.append(m)
    if sm: smooth(o)
    return o
def box(x0,x1,y0,y1,z0,z1,m,bev=.01):
    if x0>x1:x0,x1=x1,x0
    if y0>y1:y0,y1=y1,y0
    if z0>z1:z0,z1=z1,z0
    cx,cy,cz=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2; a,b,c=(x1-x0)/2,(y1-y0)/2,(z1-z0)/2
    v=[(sx*a,sy*b,sz*c) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    o=mesh(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,loc=(cx,cy,cz))
    return bevel(o,min(bev,a*.9,b*.9,c*.9)) if bev else o
def cube(c,s,m,bev=.01,rot=None):
    o=box(-s[0]/2,s[0]/2,-s[1]/2,s[1]/2,-s[2]/2,s[2]/2,m,bev); o.location=c
    if rot: o.rotation_euler=rot
    return o
def lathe(prof,loc=(0,0,0),m=None,seg=48,sub=1,flute=None,squash=1):
    vs=[];fs=[]; n=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg; k=1+(flute[1]*math.cos(flute[0]*a) if flute else 0)
        for r,z in prof: vs.append((r*k*math.cos(a),r*k*math.sin(a)*squash,z))
    for i in range(seg):
        for j in range(n-1): fs.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
    o=mesh(vs,fs,m,True,loc)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); smooth(o)
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    return o
def ball(c,r,m,scale=(1,1,1),rot=None,seg=32):
    me=bpy.data.meshes.new('s'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new('s',me)); o.location=c; o.scale=scale; me.materials.append(m)
    if rot: o.rotation_euler=rot
    return smooth(o)
def torus(c,R,r,m,rot=(0,0,0),seg=64):
    bpy.ops.mesh.primitive_torus_add(location=c,rotation=rot,major_radius=R,minor_radius=r,major_segments=seg,minor_segments=12); o=bpy.context.object; o.data.materials.append(m); return smooth(o)
def tube(pts,r,m,closed=False,smoothc=True,taper=None,res=8):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; cu.resolution_u=res; cu.use_fill_caps=True
    if smoothc:
        sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
        for p,b in zip(pts,sp.bezier_points): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
        if taper: [setattr(b,'radius',t) for b,t in zip(sp.bezier_points,taper)]
    else:
        sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
        for i,(p,b) in enumerate(zip(pts,sp.points)): b.co=(*p,1); b.radius=taper[i] if taper else 1
    sp.use_cyclic_u=closed; cu.materials.append(m); return link(bpy.data.objects.new('t',cu))
def shape(polys,depth,m,loc=(0,0,0),s=1,bev=.01,rot=(0,0,0)):
    """2D の線（点の列のリスト）を厚みのある板にする。穴は重なりで自動"""
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=depth/2; cu.bevel_depth=bev; cu.bevel_resolution=2; cu.offset=-bev
    for pl in polys:
        if len(pl)<3: continue
        sp=cu.splines.new('POLY'); sp.points.add(len(pl)-1); sp.use_cyclic_u=True
        for p,b in zip(pl,sp.points): b.co=(p[0]*s,p[1]*s,0,1)
    cu.materials.append(m); o=link(bpy.data.objects.new('p',cu)); o.location=loc; o.rotation_euler=rot; return o
def star(n=5,R=1,r=.45,rot=math.pi/2): return [((R if i%2==0 else r)*math.cos(rot+i*math.pi/n),(R if i%2==0 else r)*math.sin(rot+i*math.pi/n)) for i in range(2*n)]
def circle(R=1,n=64,c=(0,0),ry=None): return [(c[0]+R*math.cos(2*math.pi*i/n),c[1]+(ry or R)*math.sin(2*math.pi*i/n)) for i in range(n)]
def crescent(R=1,k=.8,dx=.42,dy=.18,n=60):
    """三日月。外円と、ずらした内円の間"""
    a0=math.atan2(dy,dx); d=math.hypot(dx,dy)*R; r2=k*R; x=(d*d+R*R-r2*r2)/(2*d); th=math.acos(max(-1,min(1,x/R))); ph=math.acos(max(-1,min(1,(x-d)/r2)))
    out=[(R*math.cos(a0+th+(2*math.pi-2*th)*i/n),R*math.sin(a0+th+(2*math.pi-2*th)*i/n)) for i in range(n+1)]
    inn=[(d*math.cos(a0)+r2*math.cos(a0-ph-(2*math.pi-2*ph)*i/n),d*math.sin(a0)+r2*math.sin(a0-ph-(2*math.pi-2*ph)*i/n)) for i in range(1,n)]
    return out+inn
def heart(s=1,n=60): return [(s*.0588*16*math.sin(t)**3,s*.0588*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t)+2)) for t in [2*math.pi*i/n for i in range(n)]]
def duplicate(o,loc,rot=None,scale=None):
    p=link(bpy.data.objects.new('d',o.data)); p.location=loc
    if rot: p.rotation_euler=rot
    if scale: p.scale=scale if hasattr(scale,'__len__') else (scale,)*3
    for md in o.modifiers:
        q=p.modifiers.new(md.name,md.type)
        if md.type=='BEVEL': q.width=md.width; q.segments=md.segments
        if md.type=='SUBSURF': q.levels=q.render_levels=md.render_levels
    return p
def group(objs,loc=(0,0,0),rot=(0,0,0),scale=1):
    e=link(bpy.data.objects.new('e',None)); 
    for o in objs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=rot; e.scale=(scale,)*3 if not hasattr(scale,'__len__') else scale; return e
class made:
    """with made() as g: の中で作ったものを g.objs に集める"""
    def __enter__(s): s.b=set(bpy.data.objects.keys()); s.p=set(o.as_pointer() for o in bpy.data.objects); return s
    def __exit__(s,*a): s.objs=[o for o in bpy.data.objects if o.as_pointer() not in s.p]
# ---------- 光とカメラ ----------
def look(o,t): o.rotation_euler=(Vector(t)-Vector(o.location)).to_track_quat('-Z','Y').to_euler()
def area(loc,to,size,power,c):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=lin(c)[:3]; o=link(bpy.data.objects.new('a',l)); o.location=loc; look(o,to); return o
def point(loc,power,c='#ffb060',r=.1):
    l=bpy.data.lights.new('p','POINT'); l.energy=power; l.color=lin(c)[:3]; l.shadow_soft_size=r; o=link(bpy.data.objects.new('p',l)); o.location=loc; return o
def res(w,h): sc.render.resolution_x=round(w*SCALE); sc.render.resolution_y=round(h*SCALE)
def P(px,py,z=0):
    """部屋の絵の座標（100×120）を、奥行き z にある点になおす"""
    k=(D-z)/D; return ((VP[0]-50+(px-VP[0])*k)/10,(37-VP[1]-(py-VP[1])*k)/10,z)
def front(x0,y0,x1,y1,w,transparent=True):
    """部屋の絵の四角い範囲を、部屋の視点のまま写す"""
    W=(x1-x0)/10; c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); o.location=((VP[0]-50)/10,(37-VP[1])/10,D); c.sensor_fit='HORIZONTAL'; c.sensor_width=36; c.lens=36*D/W
    c.shift_x=((x0+x1)/2-VP[0])/10/W; c.shift_y=(VP[1]-(y0+y1)/2)/10/W; sc.camera=o; res(w,w*(y1-y0)/(x1-x0)); sc.render.film_transparent=transparent
def room_light(k=1):
    world('#4a3c78',.5*k); area((1.2,2.4,4.6),(0,.8,0),3.2,150*k,'#ffdcb0'); area((-4.5,3.5,4),(-2,0,0),2,120*k,'#b9a6ff')
def catcher(z=0):
    o=mesh([(-9,-9,z),(9,-9,z),(9,9,z),(-9,9,z)],[(0,1,2,3)],mat('#808080',1)); o.is_shadow_catcher=True; return o
def render(name):
    sc.render.filepath=f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True); print('OK',name,flush=True)
