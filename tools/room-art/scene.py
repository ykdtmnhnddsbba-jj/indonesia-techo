import bpy, sys, math, random
what=sys.argv[1]; S=int(sys.argv[2]) if len(sys.argv)>2 else 64
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=S; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'
random.seed(4)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
def lin(h): return tuple(((int(h[i:i+2],16)/255)**2.2) for i in (1,3,5))+(1,)
def world(c,s): bg.inputs[0].default_value=lin(c); bg.inputs[1].default_value=s
def mat(n,c,rough=.5,metal=0,**k):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(c); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def area(loc,rot,size,power,c):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=lin(c)[:3]; o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=rot; sc.collection.objects.link(o); return o
def look(o,t):
    from mathutils import Vector
    o.rotation_euler=(Vector(t)-Vector(o.location)).to_track_quat('-Z','Y').to_euler()
def cam(loc,t,ortho=None,lens=50):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); o.location=loc; sc.collection.objects.link(o); look(o,t); sc.camera=o
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    else: c.lens=lens
    return o
def box(x0,x1,y0,y1,z0,z1,m,bev=.004):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0); bpy.ops.object.transform_apply(scale=True,location=False)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2
    o.data.materials.append(m); return o
def wood(name,dark,light,rough=.32):
    m=mat(name,dark,rough); t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); oi=N.new('ShaderNodeObjectInfo'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6,22,22)
    add=N.new('ShaderNodeVectorMath'); add.operation='ADD'; mul=N.new('ShaderNodeVectorMath'); mul.operation='SCALE'; mul.inputs['Scale'].default_value=40
    cmb=N.new('ShaderNodeCombineXYZ'); [L.new(oi.outputs['Random'],cmb.inputs[i]) for i in range(3)]
    L.new(cmb.outputs[0],mul.inputs[0]); L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],add.inputs[0]); L.new(mul.outputs[0],add.inputs[1])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.5; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=.62; n.inputs['Distortion'].default_value=.7; L.new(add.outputs[0],n.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.72; r.color_ramp.elements[0].color=lin(dark); r.color_ramp.elements[1].color=lin(light); L.new(n.outputs[0],r.inputs[0])
    h=N.new('ShaderNodeHueSaturation'); mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.6; mr.inputs['To Max'].default_value=1.35; L.new(oi.outputs['Random'],mr.inputs[0]); L.new(mr.outputs[0],h.inputs['Value']); L.new(r.outputs[0],h.inputs['Color']); L.new(h.outputs[0],b.inputs['Base Color'])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.01; L.new(n.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    rr=N.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value=rough+.12; rr.inputs['To Max'].default_value=rough-.08; L.new(n.outputs[0],rr.inputs[0]); L.new(rr.outputs[0],b.inputs['Roughness'])
    return m
gold=lambda r=.22: mat('gold','#d9ac55',r,1)
if what=='floor':
    sc.render.resolution_x,sc.render.resolution_y=1000,460
    A=wood('w1','#2a1822','#6d4650'); G=gold(.3); box(-9,9,-3,14,-.3,-.03,mat('gap','#0b0609',.9),0)
    # ヘリンボーン: 1枚 1.2×0.3
    Lw,Wd=1.2,.24
    me=box(-Lw/2,Lw/2,-Wd/2,Wd/2,-.03,0,A,.006).data; bpy.data.objects.remove(bpy.context.object)
    s=math.sqrt(.5)
    for i in range(-22,60):
        for j in range(-24,24):
            # 45度回した座標での標準の並び
            u=i*Wd+j*Lw; v=i*Wd-j*Lw
            for k in (0,1):
                a=(u+Lw/2,v+Wd/2) if k==0 else (u+Wd/2,v+Wd+Lw/2)
                x=(a[0]-a[1])*s; y=(a[0]+a[1])*s
                if not(-6<x<6 and -1.2<y<8.5): continue
                o=bpy.data.objects.new('p',me); o.location=(x,y,random.uniform(-.004,0)); o.rotation_euler=(0,0,math.pi/4+(math.pi/2 if k else 0)); sc.collection.objects.link(o)
                m=o.modifiers.new('b','BEVEL'); m.width=.008; m.segments=2
    # 奥のふち（金の細い線）
    box(-9,9,5.86,5.93,-.01,.012,G,.004); box(-9,9,5.93,6.6,-.01,.01,wood('w2','#1c1018','#46303a'),.004)
    world('#5a4a86',.35)
    l=area((1.6,6.2,5.5),(0,0,0),3.0,300,'#cfc2ff'); look(l,(.2,2.2,0))
    l=area((-2.8,1.5,3.4),(0,0,0),1.6,150,'#ffc98a'); look(l,(-1.2,2.6,0))
    c=cam((0,-3.6,4.2),(0,2.35,0),lens=43)
elif what=='wall':
    sc.render.resolution_x,sc.render.resolution_y=1000,740
    bpy.ops.mesh.primitive_plane_add(size=1); p=bpy.context.object; p.scale=(10,7.4,1); bpy.ops.object.transform_apply(scale=True)
    m=mat('wp','#33224f',.75); t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; b.inputs['Sheen Weight'].default_value=.4; b.inputs['Sheen Tint'].default_value=lin('#b79be6')
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/1.52,1/2.28,1); L.new(tc.outputs['Object'],mp.inputs[0])
    im=N.new('ShaderNodeTexImage'); im.image=bpy.data.images.load('/tmp/w/art/motif.png'); im.image.colorspace_settings.name='Non-Color'; L.new(mp.outputs[0],im.inputs[0])
    ns=N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.4; ns.inputs['Detail'].default_value=6; L.new(tc.outputs['Object'],ns.inputs['Vector'])
    fr=N.new('ShaderNodeValToRGB'); fr.color_ramp.elements[0].color=lin('#251738'); fr.color_ramp.elements[1].color=lin('#4a3270'); L.new(ns.outputs[0],fr.inputs[0])
    wv=N.new('ShaderNodeTexNoise'); wv.inputs['Scale'].default_value=90; L.new(tc.outputs['Object'],wv.inputs['Vector'])
    mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(im.outputs[0],mx.inputs[0]); L.new(fr.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin('#b98d4c'); L.new(mx.outputs[2],b.inputs['Base Color'])
    L.new(im.outputs[0],b.inputs['Metallic']); mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.8; mr.inputs['To Max'].default_value=.36; L.new(im.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],b.inputs['Roughness'])
    ad=N.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.12; L.new(wv.outputs[0],ad.inputs[0]); L.new(im.outputs[0],ad.inputs[2])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.55; bp.inputs['Distance'].default_value=.03; L.new(ad.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal']); p.data.materials.append(m)
    W=wood('wain','#21141f','#4e3442',.35); G=gold(.25)
    box(-5.2,5.2,-3.9,-2.35,0,.10,W,.02); box(-5.2,5.2,-2.42,-2.26,0,.24,W,.05); box(-5.2,5.2,-2.25,-2.21,0,.16,G,.015); box(-5.2,5.2,-3.9,-3.5,0,.2,W,.04)
    for i in range(6):
        x=-5+i*1.72+.1
        for (a,b2,c,d) in ((x,x+1.45,-2.66,-2.62),(x,x+1.45,-3.36,-3.32),(x,x+.04,-3.36,-2.62),(x+1.41,x+1.45,-3.36,-2.62)): box(a,b2,c,d,.08,.15,G,.012)
    world('#4a3c78',.5)
    l=area((1.2,2.4,4.6),(0,0,0),3.2,150,'#ffdcb0'); look(l,(0,.8,0)); l=area((-4.5,3.5,4),(0,0,0),2,120,'#b9a6ff'); look(l,(-2,0,0))
    cam((0,0,12),(0,0,0),ortho=10)
elif what=='candle':
    sc.render.resolution_x=sc.render.resolution_y=640; sc.render.film_transparent=True
    G=gold(.2); 
    def lathe(prof,loc,m,seg=64):
        import bmesh
        me=bpy.data.meshes.new('l'); vs=[];fs=[]; n=len(prof)
        for i in range(seg):
            a=2*math.pi*i/seg
            for r,z in prof: vs.append((r*math.cos(a),r*math.sin(a),z))
        for i in range(seg):
            for j in range(n-1): fs.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
        me.from_pydata(vs,[],fs); me.polygons.foreach_set('use_smooth',[True]*len(fs)); me.materials.append(m); o=bpy.data.objects.new('l',me); o.location=loc; sc.collection.objects.link(o)
        sb=o.modifiers.new('s','SUBSURF'); sb.levels=sb.render_levels=2; return o
    lathe([(0,0),(1.05,0),(1.1,.05),(1.05,.1),(.8,.14),(.74,.2),(.5,.27),(.28,.36),(.16,.5),(.13,.62),(.26,.7),(.28,.78),(.14,.86),(.1,1.0),(.12,1.3),(.2,1.42),(.22,1.5),(.12,1.58),(.09,1.75),(.1,2.0),(.24,2.1),(.26,2.18),(.12,2.26),(.1,2.4),(0,2.42)],(0,0,0),G)
    wax=mat('wax','#f3e4cf',.45,0,Subsurface_Weight=.5,Subsurface_Scale=.15,Emission_Strength=.22); wax.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=lin('#ffb873')
    fl=bpy.data.materials.new('fl'); fl.use_nodes=True; nt=fl.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); ou=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],ou.inputs[0])
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); rp=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); nt.links.new(rp.outputs[0],e.inputs[0]); rp.color_ramp.elements[0].color=lin('#ff9a3c'); rp.color_ramp.elements[1].color=lin('#ffe9a8'); rp.color_ramp.elements[1].position=.55; e.inputs[1].default_value=1.25
    def candle(x,z,h):
        lathe([(0,0),(.1,.02),(.36,.12),(.4,.18),(.36,.2),(.18,.17),(.2,.36),(.23,.4),(.17,.41),(0,.38)],(x,0,z),G)
        lathe([(0,.3),(.135,.3),(.135,.3+h*.5),(.13,.3+h),(.105,.33+h),(.06,.3+h),(0,.29+h)],(x,0,z),wax)
        lathe([(.012,.28+h),(.012,.4+h),(0,.41+h)],(x,0,z),mat('wick','#1a1010',.9),12)
        lathe([(0,.36+h),(.055,.42+h),(.085,.52+h),(.06,.68+h),(.02,.82+h),(0,.88+h)],(x,0,z),fl,32)
        l=bpy.data.lights.new('p','POINT'); l.energy=14; l.color=lin('#ffb060')[:3]; l.shadow_soft_size=.1; o=bpy.data.objects.new('p',l); o.location=(x,-.12,z+.6+h); sc.collection.objects.link(o)
    def arm(s):
        cu=bpy.data.curves.new('a','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.058; cu.bevel_resolution=6; cu.resolution_u=24
        for pts in ([(0,1.45),(.45,1.0),(1.2,1.25),(1.2,2.0)],[(.62,1.17),(.95,1.1),(.98,1.5),(.72,1.45)],[(.3,1.27),(.1,1.6),(.42,1.85),(.5,1.6)]):
            sp=cu.splines.new('BEZIER'); sp.bezier_points.add(1); a,b=sp.bezier_points
            a.co=(s*pts[0][0],0,pts[0][1]); a.handle_right=(s*pts[1][0],0,pts[1][1]); a.handle_left=a.co; b.co=(s*pts[3][0],0,pts[3][1]); b.handle_left=(s*pts[2][0],0,pts[2][1]); b.handle_right=b.co
        cu.materials.append(G); sc.collection.objects.link(bpy.data.objects.new('a',cu))
        for x,z in ((.72,1.45),(.5,1.6)): bpy.ops.mesh.primitive_uv_sphere_add(radius=.085,location=(s*x,0,z)); bpy.ops.object.shade_smooth(); bpy.context.object.data.materials.append(G)
    arm(1); arm(-1); candle(1.2,1.98,.85); candle(-1.2,1.98,.85); candle(0,2.36,1.0)
    vi=mat('gem','#7b4fd0',.05,0,Coat_Weight=1.0,Emission_Strength=.35); vi.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=lin('#7b4fd0')
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.17,location=(0,-.17,1.46)); bpy.ops.object.shade_smooth(); bpy.context.object.scale=(1,.6,1.25); bpy.context.object.data.materials.append(vi)
    world('#6a5a9a',.45); l=area((-3,-4,5),(0,0,0),1.6,330,'#fff0d8'); look(l,(0,0,1.6)); l=area((4,-2,3),(0,0,0),.8,200,'#b7a0ff'); look(l,(0,0,1.6)); l=area((0,4,4),(0,0,0),2,160,'#ffd9a0'); look(l,(0,0,1.6))
    cam((0,-9,2.75),(0,0,2.08),ortho=4.5)
sc.render.filepath=f'/tmp/w/art/{what}.png'; bpy.ops.render.render(write_still=True)
