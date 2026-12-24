"""V19 · 神化·许文磊 — procedural Blender source (skinned, animated, glTF)
Run: blender -b --factory-startup --python blender/build_divine_xu.py
Axes: Z up, character faces -Y (glTF exports +Z front). Units: 1 BU = 1 m.
This is the *source generator* for assets/divine_xu.glb; the web game keeps its
original procedural Three.js god as an automatic fallback.
"""
import bpy, bmesh, math, os, sys, json
from mathutils import Vector, Matrix, Euler
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_GLB = ROOT / 'assets' / 'divine_xu.glb'
OUT_BLEND = ROOT / 'blender' / 'divine_xu.blend'
OUT_PNG = ROOT / 'blender' / 'divine_xu_preview.png'
for p in (OUT_GLB.parent, OUT_BLEND.parent): p.mkdir(parents=True, exist_ok=True)

# ------------------------------------------------------------------ scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for block in (bpy.data.meshes, bpy.data.armatures, bpy.data.materials, bpy.data.actions):
    for item in list(block):
        if item.users == 0: block.remove(item)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0
scene.render.fps = 30

def srgb(hexv, a=1.0):
    hexv = hexv.lstrip('#')
    out = []
    for i in (0, 2, 4):
        v = int(hexv[i:i+2], 16) / 255.0
        out.append(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
    return (out[0], out[1], out[2], a)

MATS = {}
def mkmat(name, hexc, metal=.3, rough=.45, emit=None, ei=0.0, alpha=1.0, double=False):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bs = m.node_tree.nodes.get('Principled BSDF')
    if bs:
        bs.inputs['Base Color'].default_value = srgb(hexc, alpha)
        bs.inputs['Metallic'].default_value = metal
        bs.inputs['Roughness'].default_value = rough
        if 'Alpha' in bs.inputs: bs.inputs['Alpha'].default_value = alpha
        if emit and 'Emission Color' in bs.inputs:
            bs.inputs['Emission Color'].default_value = srgb(emit)
            bs.inputs['Emission Strength'].default_value = ei
    try: m.surface_render_method = 'BLENDED' if alpha < 1 else 'DITHERED'
    except Exception: pass
    m.use_backface_culling = not double
    MATS[name] = m
    return m

mkmat('M_DARK', '#141426', .28, .48)
mkmat('M_GOLD', '#ffd166', .68, .24, '#ffd166', .12)
mkmat('M_GOLD2', '#a87321', .72, .3)
mkmat('M_IVORY', '#fff2d2', .4, .34, '#fff2d2', .06)
mkmat('M_BLADE', '#dffaff', .72, .18, '#8ff2ff', .45)
mkmat('M_CYAN', '#8ff2ff', .2, .2, '#8ff2ff', 2.2)
mkmat('M_GLOWGOLD', '#ffe08a', .25, .25, '#ffd166', 1.9)
mkmat('M_HAIR', '#fff6df', .16, .36, '#fff6df', .08)
mkmat('M_SKIN', '#f2d9c5', .02, .54)
mkmat('M_CAPE', '#9f6b1c', .18, .58, '#3b2309', .1, double=True)
mkmat('M_CAPE2', '#e6bd57', .2, .55, '#6b4914', .1, double=True)
mkmat('M_WING_A', '#8ff2ff', .1, .3, '#54d8ff', 1.5, .7, True)
mkmat('M_WING_B', '#ffe7a3', .1, .3, '#ffd166', 1.2, .8, True)
mkmat('M_CRIMSON', '#9e2038', .28, .45)
mkmat('M_MOUTH', '#8f3149', .05, .5)
mkmat('M_EYEW', '#f8f4ee', .0, .25, '#ffffff', .25)
mkmat('M_PUPIL', '#1a1524', .0, .25)

MAT_ORDER = list(MATS.keys())
MI = {k: i for i, k in enumerate(MAT_ORDER)}
V, F, FM, WG = [], [], [], []

def add_bm(bm, mat, bone, wfn=None):
    bm.verts.ensure_lookup_table(); bm.verts.index_update()
    base = len(V)
    for v in bm.verts:
        V.append((v.co.x, v.co.y, v.co.z))
        WG.append(wfn(v.co) if wfn else {bone: 1.0})
    for f in bm.faces:
        F.append([base + v.index for v in f.verts]); FM.append(MI[mat])
    bm.free()

def mat4(center=(0,0,0), rot=None, scale=(1,1,1)):
    T = Matrix.Translation(Vector(center))
    if rot is None: R = Matrix.Identity(4)
    elif hasattr(rot, 'to_matrix'): R = rot.to_matrix().to_4x4()
    elif isinstance(rot, Matrix): R = rot
    else: R = Euler(rot, 'XYZ').to_matrix().to_4x4()
    S = Matrix.Diagonal((scale[0], scale[1], scale[2], 1.0))
    return T @ R @ S

def sphere(center, r, mat, bone, scale=(1,1,1), rot=None, seg=18, rings=12):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r, matrix=mat4(center, rot, scale))
    add_bm(bm, mat, bone)

def spindle(p1, p2, r1, r2, mat, bone, seg=14, caps=True):
    a, b = Vector(p1), Vector(p2); d = b - a; L = d.length
    if L < 1e-5: return
    q = Vector((0,0,1)).rotation_difference(d.normalized())
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=L,
                          matrix=mat4((a + b) * .5, q))
    add_bm(bm, mat, bone)

def limb(a, b, r1, r2, mat, bone, seg=14):
    spindle(a, b, r1, r2, mat, bone, seg)
    sphere(a, r1 * 1.02, mat, bone, (1,1,1), seg=12, rings=8)
    sphere(b, r2 * 1.02, mat, bone, (1,1,1), seg=12, rings=8)

def spike(a, b, r, mat, bone, seg=10):
    spindle(a, b, r, 0.002, mat, bone, seg, caps=True)

def box(center, size, mat, bone, rot=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat4(center, rot, size))
    add_bm(bm, mat, bone)

def octa(center, size, mat, bone, rot=None):
    # 6-vertex diamond
    P = [Vector(size) * Vector(p) for p in ((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1))]
    if rot is not None: P = [rot @ p for p in P]
    C = Vector(center); pts = [C + p for p in P]
    ff = [(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)]
    add_raw([tuple(p) for p in pts], ff, mat, bone)

def add_raw(verts, faces, mat, bone, weights=None):
    base = len(V)
    V.extend([tuple(v) for v in verts]); WG.extend(weights or [{bone: 1.0} for _ in verts])
    for f in faces:
        F.append([base + i for i in f]); FM.append(MI[mat])

def torus(center, R, tube, mat, bone, rot=(0,0,0), seg=40, tseg=8, arc=math.tau):
    verts = []
    for i in range(seg):
        u = arc * i / seg
        for j in range(tseg):
            v = math.tau * j / tseg
            x = (R + tube * math.cos(v)) * math.cos(u)
            y = (R + tube * math.cos(v)) * math.sin(u)
            z = tube * math.sin(v)
            verts.append((x,y,z))
    M = mat4(center, rot)
    verts = [tuple(M @ Vector(p)) for p in verts]
    faces = []
    for i in range(seg):
        i1 = (i + 1) % seg
        for j in range(tseg):
            j1 = (j + 1) % tseg
            faces.append((i*tseg+j, i1*tseg+j, i1*tseg+j1, i*tseg+j1))
    add_raw(verts, faces, mat, bone)

def slab(points, y0, y1, mat, bone):
    """Closed plate from an XZ silhouette (x,z) extruded between y0 and y1."""
    n = len(points)
    verts = [(x, y0, z) for x,z in points] + [(x, y1, z) for x,z in points]
    faces = [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, j, n+j, n+i))
    add_raw(verts, faces, mat, bone)

# ================================================================== body
# legs
for sd, th, sh, ft in ((1, 'thigh_R', 'shin_R', 'foot_R'), (-1, 'thigh_L', 'shin_L', 'foot_L')):
    hip = (sd*.137, 0, 1.00); knee = (sd*.148, -.012, .55); ankle = (sd*.15, -.005, .11)
    limb(hip, knee, .092, .074, 'M_DARK', th)
    limb(knee, ankle, .076, .055, 'M_DARK', sh)
    sphere(knee, .081, 'M_GOLD2', sh, (1,.9,1))
    # ivory greave / gold knee wing
    limb((sd*.15,-.043,.525),(sd*.153,-.07,.155), .061, .045, 'M_IVORY', sh, seg=12)
    torus((sd*.151,-.015,.47), .071, .011, 'M_GOLD', sh, rot=(0,0,0), seg=20, tseg=6)
    torus((sd*.151,-.015,.18), .058, .012, 'M_GOLD', sh, rot=(0,0,0), seg=20, tseg=6)
    spike((sd*.15,-.07,.545),(sd*.15,-.085,.67), .045, 'M_GOLD', sh)
    # thigh armored plate
    sphere((sd*.16,-.035,.80), .102, 'M_IVORY', th, (1,.68,1.2))
    torus((sd*.153,-.02,.64), .083, .009, 'M_GOLD', th, rot=(0,0,0), seg=20, tseg=6)
    # boot
    sphere((sd*.15,-.075,.062), .083, 'M_GOLD2', ft, (1.05,1.65,.65), seg=16, rings=10)
    box((sd*.15,-.075,.022), (.165,.30,.032), 'M_GOLD', ft)
    spike((sd*.15,.065,.08),(sd*.15,.18,.06), .04, 'M_GOLD2', ft)

# pelvis + belt
sphere((0,0,1.01), .235, 'M_DARK', 'pelvis', (1.04,.72,.72))
sphere((0,-.015,1.065), .245, 'M_GOLD', 'pelvis', (1.02,.66,.32))
torus((0,0,1.07), .25, .027, 'M_GOLD', 'pelvis', rot=(0,0,0), seg=36, tseg=8)
torus((0,0,1.04), .255, .009, 'M_GLOWGOLD', 'pelvis', rot=(0,0,0), seg=36, tseg=6)
octa((0,-.177,1.065), (.065,.035,.07), 'M_CYAN', 'pelvis')
for sd in (-1,1):
    sphere((sd*.165,-.01,1.0), .105, 'M_GOLD2', 'pelvis', (.8,.86,.86))
    # side skirt plate + gold trim
    slab([(sd*.13,1.02),(sd*.28,1.00),(sd*.32,.53),(sd*.21,.44),(sd*.11,.53)], -.055,-.015, 'M_IVORY' if sd==1 else 'M_GOLD2', 'pelvis')
    slab([(sd*.18,1.0),(sd*.25,1.0),(sd*.27,.5),(sd*.225,.46)], -.065,-.05, 'M_GOLD', 'pelvis')
# long front tabard (moves with pelvis)
slab([(-.105,1.02),(.105,1.02),(.145,.53),(0,.35),(-.145,.53)], -.145,-.115, 'M_IVORY', 'pelvis')
slab([(-.032,1.0),(.032,1.0),(.036,.44),(0,.36),(-.036,.44)], -.157,-.147, 'M_GOLD', 'pelvis')
octa((0,-.164,.91), (.026,.018,.042), 'M_CYAN', 'pelvis')

# torso
sphere((0,0,1.22), .238, 'M_DARK', 'spine', (1.02,.68,.8), seg=20, rings=14)
sphere((0,0,1.43), .285, 'M_DARK', 'chest', (1.16,.68,.72), seg=22, rings=16)
sphere((0,-.025,1.455), .238, 'M_GOLD', 'chest', (1.15,.57,.58), seg=22, rings=14)
sphere((0,.015,1.525), .26, 'M_GOLD2', 'chest', (1.1,.62,.24), seg=20, rings=12)
for i,z in enumerate((1.25,1.31,1.37)):
    sphere((0,-.155,z), .092, 'M_GOLD2', 'spine' if i<2 else 'chest', (1.15,.24,.37), seg=14, rings=8)
spike((0,-.22,1.44),(0,-.245,1.565), .043, 'M_CYAN', 'chest')
octa((0,-.236,1.455), (.072,.037,.092), 'M_CYAN', 'chest')
for sd in (-1,1):
    spindle((sd*.205,-.12,1.575),(sd*.018,-.236,1.42), .016,.021,'M_GOLD', 'chest', 10)
    spindle((sd*.016,-.236,1.42),(0,-.25,1.36), .019,.02,'M_GLOWGOLD', 'chest', 8)
    sphere((sd*.09,-.21,1.48), .045, 'M_GOLD2', 'chest', (1.2,.35,.9), seg=10, rings=6)
# neck / collar
limb((0,0,1.57),(0,0,1.68), .077,.07,'M_SKIN','neck',12)
torus((0,0,1.575), .155,.029,'M_GOLD','chest',seg=30,tseg=8)
torus((0,0,1.605), .17,.008,'M_CYAN','chest',seg=30,tseg=6)

# arms
for sd, ua, fa, hd in ((1,'upper_arm_R','forearm_R','hand_R'),(-1,'upper_arm_L','forearm_L','hand_L')):
    sh = (sd*.255,0,1.50); el = (sd*.335,-.005,1.185); wr = (sd*.365,-.018,.895); hn=(sd*.37,-.03,.79)
    sphere((sd*.29,0,1.52), .138, 'M_GOLD', ua, (1.15,.8,1.0), seg=18, rings=12)
    sphere((sd*.365,-.005,1.53), .085, 'M_GOLD2', ua, (1.0,.8,.65))
    spike((sd*.36,.01,1.55),(sd*.55,.04,1.76), .075, 'M_GOLD2', ua)
    spike((sd*.39,.01,1.51),(sd*.58,.0,1.57), .05, 'M_GLOWGOLD', ua)
    limb(sh, el, .074,.059,'M_DARK', ua,14)
    sphere(el,.073,'M_GOLD2',fa,(1,.92,1))
    limb(el,wr,.061,.048,'M_IVORY',fa,14)
    torus(wr,.052,.016,'M_GOLD',fa,rot=(0,0,0),seg=24,tseg=6)
    spike((sd*.36,-.055,1.16),(sd*.38,-.09,1.29),.045,'M_GOLD',fa)
    sphere(hn,.057,'M_SKIN',hd,(1,.95,1.08),seg=16,rings=10)
    # finger ridges
    for k in (-1,0,1):
        sphere((sd*.37+k*.026,-.038,.755),.022,'M_SKIN',hd,(1,1,1.2),seg=8)

# head
sphere((0,-.005,1.79), .158, 'M_SKIN', 'head', (1,.96,1.05), seg=24, rings=18)
sphere((0,-.045,1.70), .115, 'M_SKIN', 'head', (.88,.8,.62))
for sd in (-1,1):
    sphere((sd*.153,0,1.79), .033, 'M_SKIN', 'head', (.58,1,1.05), seg=12, rings=8)
    sphere((sd*.055,-.143,1.805), .023, 'M_EYEW', 'head', (1,.42,1.15), seg=14, rings=8)
    sphere((sd*.055,-.162,1.805), .0118, 'M_CYAN', 'head', (1,.42,1.14), seg=12, rings=8)
    sphere((sd*.055,-.169,1.805), .0052, 'M_PUPIL', 'head', (1,.5,1.1), seg=8, rings=6)
    box((sd*.06,-.163,1.846), (.068,.012,.014), 'M_PUPIL', 'head', rot=(0,0,sd*-.13))
box((0,-.156,1.716), (.052,.012,.009), 'M_MOUTH', 'head')
sphere((0,-.155,1.762), .024, 'M_SKIN', 'head', (.68,.9,1.28), seg=12, rings=8)
sphere((0,-.156,1.828), .011, 'M_SKIN', 'head', (.65,.45,.7), seg=8, rings=6)
# hair cap + bangs + swept locks + long mane
sphere((0,.024,1.83), .166, 'M_HAIR', 'head', (1.04,1.03,1.0), seg=24, rings=18)
for sd in (-1,1):
    spindle((sd*.096,-.105,1.91),(sd*.118,-.15,1.79), .044,.002,'M_HAIR','head',9)
    spindle((sd*.035,-.14,1.92),(sd*.02,-.16,1.815), .035,.002,'M_HAIR','head',9)
    spindle((sd*.04,.09,1.91),(sd*.14,.13,1.47), .07,.012,'M_HAIR','head',12)
    spindle((sd*.09,.06,1.87),(sd*.20,.12,1.6), .055,.01,'M_HAIR','head',10)
    spindle((sd*.115,-.085,1.93),(sd*.16,-.07,2.06), .05,.002,'M_HAIR','head',10)
spindle((0,.08,1.93),(.02,.14,1.39), .07,.012,'M_HAIR','head',12)
spindle((-.04,.06,1.94),(-.13,.08,2.08), .06,.003,'M_HAIR','head',10)
spindle((.02,.06,1.955),(.06,.05,2.10), .062,.003,'M_HAIR','head',10)
# crown ring + gems/spikes
torus((0,0,1.925), .148,.019,'M_GOLD','head',rot=(0,0,0),seg=36,tseg=8)
torus((0,0,1.928), .158,.006,'M_GLOWGOLD','head',rot=(0,0,0),seg=36,tseg=6)
octa((0,-.152,1.928), (.033,.035,.048), 'M_CYAN', 'head')
for sd in (-1,1):
    spike((sd*.095,0,1.94),(sd*.14,.0,2.08), .032, 'M_GOLD', 'head')
    spike((sd*.145,-.02,1.93),(sd*.195,-.04,2.0), .024, 'M_GOLD2', 'head')
    sphere((sd*.168,-.02,1.905), .02, 'M_CYAN', 'head', seg=8, rings=6)

# halo (behind the head, faces camera). Parented to head so it follows the crown.
torus((0,.21,1.85), .355,.023,'M_GLOWGOLD','halo',rot=(math.pi/2,0,0),seg=52,tseg=8)
torus((0,.225,1.85), .44,.008,'M_CYAN','halo',rot=(math.pi/2,0,0),seg=56,tseg=6)
for i in range(12):
    a = math.tau * i / 12
    bx, bz = math.cos(a)*.445, math.sin(a)*.445
    ln = .14 if i % 2 == 0 else .075
    spike((bx,.225,1.85+bz),(math.cos(a)*(.445+ln),.225,1.85+math.sin(a)*(.445+ln)),
          .022 if i%2==0 else .012,'M_GLOWGOLD' if i%2==0 else 'M_CYAN','halo',6)
for i in range(5):
    a = math.tau * i / 5 + .3
    octa((math.cos(a)*.31,.205,1.85+math.sin(a)*.31),(.034,.025,.048),'M_CYAN','halo')

# cape (skinned cloth grid, weighted to chest / cape_1 / cape_2)
ROWS, COLS = 15, 7
cv = []
for r in range(ROWS):
    t = r / (ROWS-1); z = 1.54 - 1.31 * t
    half = .19 + .39 * (t ** .8)
    y = .145 + .20 * (t ** 1.15)
    for cidx in range(COLS):
        u = cidx / (COLS-1) * 2 - 1
        x = u * half + .02 * math.sin(t * 4.2 + cidx*.6) * t
        cv.append((x, y - .018 * math.sin(u*2.7)*t, z))
cwg = []
for r in range(ROWS):
    z = 1.54 - 1.31*(r/(ROWS-1))
    for cidx in range(COLS):
        if z > 1.42: cwg.append({'chest':.55,'cape_1':.45})
        elif z > 1.10: cwg.append({'cape_1':1.0})
        elif z > .78: cwg.append({'cape_1':.45,'cape_2':.55})
        else: cwg.append({'cape_2':1.0})
cf = []
for r in range(ROWS-1):
    for cidx in range(COLS-1):
        a=r*COLS+cidx; b=a+1; d=(r+1)*COLS+cidx; e=d+1
        cf.append((a,d,e,b))
add_raw(cv, cf, 'M_CAPE', 'chest', cwg)
# gold edge trim along both sides of the cape
for sd in (-1,1):
    ev=[]; 
    for r in range(ROWS):
        t=r/(ROWS-1); z=1.54-1.31*t; half=.19+.39*(t**.8); y=.145+.20*(t**1.15)
        x=sd*half; 
        ev.append(((x,y+.012,z+0.004),(x+sd*.028,y+.012,z+.004),(x+sd*.024,y+.03,z-.02),(x,y+.03,z-.02)))
    evv=[]; eff=[]
    for k,q in enumerate(ev):
        base=len(evv); evv.extend(q)
        if k<len(ev)-1:
            n=base+4
            eff += [(base,base+1,n+1,n),(base+1,base+2,n+2,n+1),(base+2,base+3,n+3,n+2),(base+3,base,n,n+3)]
    ew=[]
    for r in range(ROWS):
        z=1.54-1.31*(r/(ROWS-1))
        ew += [{'chest':.55,'cape_1':.45} if z>1.42 else {'cape_1':1.0} if z>1.10 else {'cape_1':.45,'cape_2':.55} if z>.78 else {'cape_2':1.0}]*4
    add_raw(evv,eff,'M_CAPE2','chest',ew)

# six luminous feath wings (three per side), behind cape
for sd in (-1,1):
    for level,(ang,L,W) in enumerate(zip((.72,.23,-.28),(1.18,.98,.76),(.145,.125,.10))):
        rx = .14; rz = 1.50 - level*.075
        base_x = 0.0
        def wing_pts(L,W,ang,sh=0):
            loc=[(0,0),(.18,.42),(.44,.68),(.74,.64),(.98,.22),(1.0,-.02),(.82,-.25),(.46,-.26),(.16,-.18)]
            pts=[]
            for u,v in loc:
                x=(L*u)*math.cos(ang)-(W*v)*math.sin(ang)
                z=(L*u)*math.sin(ang)+(W*v)*math.cos(ang)
                pts.append((sd*(rx+x),rz+z))
            return pts
        slab(wing_pts(L,W,ang), .325,.342,'M_WING_A','wings')
        slab(wing_pts(L*.72,W*.6,ang+.05), .343,.352,'M_WING_B','wings')
        # glowing spine
        ex=sd*(rx+L*.75*math.cos(ang)); ez=rz+L*.75*math.sin(ang)
        spindle((sd*rx,.354,rz),(ex,.354,ez),.011,.003,'M_CYAN','wings',6)

# sword (weighted to weapon bone, right hand)
sx, sy = .37, -.075
slab([(sx-.055,.77),(sx+.055,.77),(sx+.095,.67),(sx+.052,.21),(sx,.075),(sx-.052,.21),(sx-.095,.67)],
     sy-.022, sy+.022, 'M_BLADE', 'weapon')
slab([(sx-.061,.76),(sx+.061,.76),(sx+.10,.64),(sx+.055,.2),(sx,.06),(sx-.055,.2),(sx-.10,.64)],
     sy-.01, sy-.006, 'M_CYAN', 'weapon')
box((sx,sy,.785),(.30,.055,.045),'M_GOLD','weapon')
sphere((sx,sy,.78),.062,'M_GOLD2','weapon',(1.9,.7,.7))
spindle((sx,sy-.02,.77),(sx+.135,sy-.02,.70),.042,.002,'M_GOLD','weapon',8)
spindle((sx,sy-.02,.77),(sx-.135,sy-.02,.70),.042,.002,'M_GOLD','weapon',8)
spindle((sx,sy,.78),(sx,sy,.91),.026,.022,'M_DARK','weapon',10)
torus((sx,sy,.82),.028,.008,'M_GOLD','weapon',rot=(0,0,0),seg=16,tseg=5)
octa((sx,sy,.93),(.042,.042,.05),'M_CYAN','weapon')
for zz in (.68,.55,.42,.29):
    octa((sx,sy-.036,zz),(.024,.01,.035),'M_CYAN','weapon')
spindle((sx-.068,sy-.03,.70),(sx-.025,sy-.03,.20),.006,.003,'M_GLOWGOLD','weapon',6)
spindle((sx+.068,sy-.03,.70),(sx+.025,sy-.03,.20),.006,.003,'M_GLOWGOLD','weapon',6)

# ================================================================== mesh object
mesh = bpy.data.meshes.new('DIVINE_XU_MESH')
mesh.from_pydata(V, [], F)
mesh.update(calc_edges=True)
for name in MAT_ORDER: mesh.materials.append(MATS[name])
for p, mi in zip(mesh.polygons, FM):
    p.material_index = mi
    p.use_smooth = True
obj = bpy.data.objects.new('DIVINE_XU', mesh)
bpy.context.collection.objects.link(obj)
# normals: recalc per shell
bm = bmesh.new(); bm.from_mesh(mesh); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(mesh); bm.free()
mesh.validate()
bpy.context.view_layer.objects.active = obj; obj.select_set(True)
# vertex groups (weights)
groups = {}
for wd in WG:
    for bn in wd:
        if bn not in groups: groups[bn] = obj.vertex_groups.new(name=bn)
for i, wd in enumerate(WG):
    s = sum(wd.values()) or 1.0
    for bn, w in wd.items(): groups[bn].add([i], w/s, 'REPLACE')

# ================================================================== armature
arm = bpy.data.armatures.new('RIG_DivineXu')
armObj = bpy.data.objects.new('RIG_DivineXu', arm)
bpy.context.collection.objects.link(armObj)
bpy.context.view_layer.objects.active = armObj
bpy.ops.object.mode_set(mode='EDIT')
EB = arm.edit_bones
BONES = {
 'root': ((0,0,0),(0,0,.18), None),
 'pelvis': ((0,0,.96),(0,0,1.1),'root'),
 'spine': ((0,0,1.1),(0,0,1.32),'pelvis'),
 'chest': ((0,0,1.32),(0,0,1.58),'spine'),
 'neck': ((0,0,1.58),(0,0,1.69),'chest'),
 'head': ((0,0,1.69),(0,0,1.94),'neck'),
 'upper_arm_R': ((.255,0,1.50),(.335,0,1.185),'chest'),
 'forearm_R': ((.335,0,1.185),(.365,0,.895),'upper_arm_R'),
 'hand_R': ((.365,0,.895),(.37,0,.79),'forearm_R'),
 'upper_arm_L': ((-.255,0,1.50),(-.335,0,1.185),'chest'),
 'forearm_L': ((-.335,0,1.185),(-.365,0,.895),'upper_arm_L'),
 'hand_L': ((-.365,0,.895),(-.37,0,.79),'forearm_L'),
 'thigh_R': ((.137,0,1.0),(.148,0,.55),'pelvis'),
 'shin_R': ((.148,0,.55),(.15,0,.11),'thigh_R'),
 'foot_R': ((.15,0,.11),(.15,-.16,.055),'shin_R'),
 'thigh_L': ((-.137,0,1.0),(-.148,0,.55),'pelvis'),
 'shin_L': ((-.148,0,.55),(-.15,0,.11),'thigh_L'),
 'foot_L': ((-.15,0,.11),(-.15,-.16,.055),'shin_L'),
 'wings': ((0,.20,1.50),(0,.25,1.92),'chest'),
 'halo': ((0,.21,1.82),(0,.21,2.25),'head'),
 'cape_1': ((0,.19,1.53),(0,.24,1.02),'chest'),
 'cape_2': ((0,.24,1.02),(0,.30,.31),'cape_1'),
 'weapon': ((.37,-.075,.80),(.37,-.075,.08),'hand_R'),
}
created = {}
for nm, (h,t,par) in BONES.items():
    b = EB.new(nm); b.head = h; b.tail = t; b.roll = 0
    if par: b.parent = created[par]; b.use_connect = False
    created[nm] = b
bpy.ops.object.mode_set(mode='OBJECT')
armObj.show_in_front = True
mod = obj.modifiers.new('Armature', 'ARMATURE'); mod.object = armObj
# Keep the mesh node at glTF root (skinned mesh parent transforms are ignored by the spec).
armObj['source_generator'] = 'blender/build_divine_xu.py'
obj['character'] = '神化·许文磊'

# ================================================================== animation clips
armObj.animation_data_create()
PB = armObj.pose.bones
for pb in PB: pb.rotation_mode = 'XYZ'

def apply_pose(pose):
    for pb in PB:
        pb.rotation_euler = (0,0,0); pb.location = (0,0,0)
    for bn, v in pose.items():
        pb = PB.get(bn)
        if not pb: continue
        if bn.startswith('root_loc'):
            continue
        if isinstance(v, dict):
            if 'r' in v: pb.rotation_euler = v['r']
            if 'l' in v: pb.location = v['l']
        else:
            pb.rotation_euler = v

def make_action(name, keys, fps=30):
    # keys = [(frame, pose_dict), ...]
    act = bpy.data.actions.new(name)
    armObj.animation_data.action = act
    for fr, pose in keys:
        apply_pose(pose)
        for pb in PB:
            pb.keyframe_insert(data_path='rotation_euler', frame=fr)
            pb.keyframe_insert(data_path='location', frame=fr)
    return act

def mirrored_pose(**kw):
    return kw

# All angles are local Euler XYZ in radians. Rest pose is a relaxed A-pose facing -Y.
IDLE = [
 (1,  {'chest':(.01,0,0),'head':(-.015,0,0),'wings':(.02,0,0),'halo':(0,0,0),'cape_1':(.02,0,0),'cape_2':(.03,0,0)}),
 (30, {'chest':(.026,0,.01),'spine':(.012,0,0),'head':(-.03,0,.015),'wings':(.06,0,.01),'halo':(0,0,0),'cape_1':(.04,0,.004),'cape_2':(.06,0,.01),'upper_arm_R':(.03,0,-.01),'upper_arm_L':(.03,0,.01)}),
 (60, {'chest':(.01,0,0),'head':(-.015,0,0),'wings':(.02,0,0),'halo':(0,0,0),'cape_1':(.02,0,0),'cape_2':(.03,0,0)}),
]
WALK = [
 (1,  {'thigh_R':(-.48,0,0),'shin_R':(.18,0,0),'thigh_L':(.48,0,0),'shin_L':(.55,0,0),'upper_arm_R':(.32,0,0),'upper_arm_L':(-.32,0,0),'forearm_R':(-.15,0,0),'forearm_L':(-.15,0,0),'spine':(.04,0,0),'wings':(.04,0,0)}),
 (7,  {'thigh_R':(0,0,0),'thigh_L':(0,0,0),'shin_R':(.12,0,0),'shin_L':(.12,0,0),'upper_arm_R':(0,0,0),'upper_arm_L':(0,0,0),'spine':(.05,0,0),'cape_1':(.06,0,0),'cape_2':(.12,0,0)}),
 (13, {'thigh_R':(.48,0,0),'shin_R':(.55,0,0),'thigh_L':(-.48,0,0),'shin_L':(.18,0,0),'upper_arm_R':(-.32,0,0),'upper_arm_L':(.32,0,0),'forearm_R':(-.15,0,0),'forearm_L':(-.15,0,0),'spine':(.04,0,0),'wings':(.04,0,0)}),
 (19, {'thigh_R':(0,0,0),'thigh_L':(0,0,0),'shin_R':(.12,0,0),'shin_L':(.12,0,0),'upper_arm_R':(0,0,0),'upper_arm_L':(0,0,0),'spine':(.05,0,0),'cape_1':(.06,0,0),'cape_2':(.12,0,0)}),
 (25, {'thigh_R':(-.48,0,0),'shin_R':(.18,0,0),'thigh_L':(.48,0,0),'shin_L':(.55,0,0),'upper_arm_R':(.32,0,0),'upper_arm_L':(-.32,0,0),'forearm_R':(-.15,0,0),'forearm_L':(-.15,0,0),'spine':(.04,0,0),'wings':(.04,0,0)}),
]
RUN = [
 (1,  {'thigh_R':(-.92,0,0),'shin_R':(.5,0,0),'thigh_L':(.85,0,0),'shin_L':(1.0,0,0),'upper_arm_R':(.72,0,0),'upper_arm_L':(-.72,0,0),'forearm_R':(-.65,0,0),'forearm_L':(-.65,0,0),'spine':(.2,0,0),'chest':(.08,0,0),'wings':(.12,0,0),'cape_1':(.14,0,0),'cape_2':(.26,0,0)}),
 (5,  {'thigh_R':(-.15,0,0),'thigh_L':(.2,0,0),'shin_R':(.15,0,0),'shin_L':(.6,0,0),'upper_arm_R':(.1,0,0),'upper_arm_L':(-.1,0,0),'forearm_R':(-.8,0,0),'forearm_L':(-.8,0,0),'spine':(.25,0,0),'chest':(.08,0,0),'wings':(.18,0,0),'cape_1':(.16,0,0),'cape_2':(.3,0,0)}),
 (9,  {'thigh_R':(.85,0,0),'shin_R':(1.0,0,0),'thigh_L':(-.92,0,0),'shin_L':(.5,0,0),'upper_arm_R':(-.72,0,0),'upper_arm_L':(.72,0,0),'forearm_R':(-.65,0,0),'forearm_L':(-.65,0,0),'spine':(.2,0,0),'chest':(.08,0,0),'wings':(.12,0,0),'cape_1':(.14,0,0),'cape_2':(.26,0,0)}),
 (13, {'thigh_R':(.2,0,0),'thigh_L':(-.15,0,0),'shin_R':(.6,0,0),'shin_L':(.15,0,0),'upper_arm_R':(-.1,0,0),'upper_arm_L':(.1,0,0),'forearm_R':(-.8,0,0),'forearm_L':(-.8,0,0),'spine':(.25,0,0),'chest':(.08,0,0),'wings':(.18,0,0),'cape_1':(.16,0,0),'cape_2':(.3,0,0)}),
 (17, {'thigh_R':(-.92,0,0),'shin_R':(.5,0,0),'thigh_L':(.85,0,0),'shin_L':(1.0,0,0),'upper_arm_R':(.72,0,0),'upper_arm_L':(-.72,0,0),'forearm_R':(-.65,0,0),'forearm_L':(-.65,0,0),'spine':(.2,0,0),'chest':(.08,0,0),'wings':(.12,0,0),'cape_1':(.14,0,0),'cape_2':(.26,0,0)}),
]
SLASH = [
 (1, {'chest':(.02,0,0),'wings':(.05,0,0)}),
 (5, {'upper_arm_R':(.75,0,.12),'forearm_R':(-.25,0,0),'chest':(.12,-.18,0),'spine':(.02,-.08,0),'wings':(.18,0,0),'cape_1':(.08,0,0)}),
 (9, {'upper_arm_R':(-1.42,0,.1),'forearm_R':(-.5,0,0),'hand_R':(.2,0,0),'chest':(.18,.2,0),'spine':(.08,.1,0),'wings':(.24,0,0),'thigh_R':(-.25,0,0),'shin_R':(.16,0,0),'cape_1':(.16,0,0),'cape_2':(.12,0,0)}),
 (14,{'upper_arm_R':(-.85,0,.1),'forearm_R':(-.4,0,0),'chest':(.1,.1,0),'spine':(.04,.05,0),'wings':(.1,0,0),'thigh_R':(-.15,0,0),'shin_R':(.1,0,0),'cape_1':(.06,0,0)}),
 (20,{'chest':(.02,0,0),'wings':(.05,0,0)}),
]
OVER = [
 (1, {'chest':(.02,0,0),'wings':(.05,0,0)}),
 (6, {'upper_arm_R':(-2.15,0,.25),'upper_arm_L':(-2.0,0,-.25),'forearm_R':(-.25,0,0),'forearm_L':(-.25,0,0),'chest':(-.14,0,0),'spine':(-.06,0,0),'wings':(.32,0,0),'halo':(0,0,.2)}),
 (11,{'upper_arm_R':(-.58,0,.15),'upper_arm_L':(-.5,0,-.15),'forearm_R':(-.15,0,0),'forearm_L':(-.15,0,0),'chest':(.22,0,0),'spine':(.12,0,0),'wings':(.22,0,0),'thigh_R':(-.3,0,0),'shin_R':(.22,0,0),'cape_1':(.2,0,0),'cape_2':(.25,0,0)}),
 (18,{'upper_arm_R':(-.3,0,.1),'upper_arm_L':(-.25,0,-.1),'chest':(.08,0,0),'wings':(.12,0,0)}),
 (26,{'chest':(.02,0,0),'wings':(.05,0,0)}),
]
SUPER = [
 (1, {'chest':(.02,0,0),'wings':(.05,0,0)}),
 (10,{'upper_arm_R':(-1.4,0,.65),'upper_arm_L':(-1.4,0,-.65),'forearm_R':(-.35,0,0),'forearm_L':(-.35,0,0),'chest':(-.08,0,0),'spine':(-.04,0,0),'wings':(.55,0,0),'halo':(0,0,.5),'cape_1':(.2,0,0),'cape_2':(.3,0,0),'root':(0,0,0)}),
 (18,{'upper_arm_R':(-1.8,0,.8),'upper_arm_L':(-1.8,0,-.8),'forearm_R':(-.2,0,0),'forearm_L':(-.2,0,0),'chest':(-.12,0,0),'wings':(.65,0,0),'halo':(0,0,1.0),'cape_1':(.28,0,0),'cape_2':(.4,0,0)}),
 (27,{'upper_arm_R':(-1.5,0,.65),'upper_arm_L':(-1.5,0,-.65),'forearm_R':(-.3,0,0),'forearm_L':(-.3,0,0),'chest':(.02,0,0),'wings':(.45,0,0),'halo':(0,0,.6),'cape_1':(.2,0,0),'cape_2':(.3,0,0)}),
 (36,{'chest':(.02,0,0),'wings':(.05,0,0)}),
]
HIT = [
 (1,{'chest':(-.1,0,0),'head':(-.1,0,0),'wings':(.08,0,0)}),
 (4,{'chest':(-.28,.08,0),'spine':(-.12,0,0),'head':(-.18,0,0),'upper_arm_R':(-.25,0,.2),'upper_arm_L':(-.25,0,-.2),'wings':(.15,0,0)}),
 (10,{'chest':(-.08,0,0),'head':(-.04,0,0),'wings':(.06,0,0)}),
 (15,{'chest':(.02,0,0),'wings':(.05,0,0)}),
]
KICK = [
 (1,{'wings':(.05,0,0)}),
 (5,{'thigh_R':(-1.05,0,0),'shin_R':(.35,0,0),'spine':(-.05,0,0),'wings':(.22,0,0),'upper_arm_R':(.25,0,0),'upper_arm_L':(-.25,0,0)}),
 (10,{'thigh_R':(-1.42,0,-.15),'shin_R':(.12,0,0),'foot_R':(.25,0,0),'spine':(.12,0,0),'chest':(.08,0,0),'wings':(.28,0,0),'upper_arm_R':(.4,0,0),'upper_arm_L':(-.4,0,0)}),
 (16,{'thigh_R':(-.7,0,0),'shin_R':(.25,0,0),'spine':(.04,0,0),'wings':(.1,0,0)}),
  (22,{'wings':(.05,0,0)}),
]
INTRO = [
 (1, {'chest':(.01,0,0),'wings':(.04,0,0),'halo':(0,0,0)}),
 (12,{'upper_arm_R':(-.58,0,.65),'upper_arm_L':(-.58,0,-.65),'forearm_R':(-.22,0,0),'forearm_L':(-.22,0,0),'chest':(-.1,0,0),'spine':(-.03,0,.05),'wings':(.5,0,0),'halo':(0,0,.5),'cape_1':(.15,0,0),'cape_2':(.22,0,0)}),
 (26,{'upper_arm_R':(-.86,0,.8),'upper_arm_L':(-.9,0,-.76),'forearm_R':(-.4,0,0),'forearm_L':(-.36,0,0),'hand_R':(.18,0,0),'chest':(-.07,.05,0),'spine':(.02,-.05,.07),'wings':(.62,0,0),'halo':(0,0,1.7),'cape_1':(.27,0,0),'cape_2':(.36,0,0),'head':(-.06,.04,0)}),
 (38,{'upper_arm_R':(-.45,0,.55),'upper_arm_L':(-.43,0,-.55),'forearm_R':(-.2,0,0),'forearm_L':(-.2,0,0),'chest':(.02,0,0),'spine':(.01,.03,0),'wings':(.38,0,0),'halo':(0,0,2.2),'cape_1':(.12,0,0),'cape_2':(.18,0,0)}),
 (48,{'chest':(.01,0,0),'wings':(.04,0,0),'halo':(0,0,0),'cape_1':(.02,0,0),'cape_2':(.03,0,0)}),
]
WIN = [
 (1, {'chest':(.01,0,0),'wings':(.04,0,0)}),
 (10,{'upper_arm_R':(-2.22,0,.22),'upper_arm_L':(-2.1,0,-.3),'forearm_R':(-.2,0,0),'forearm_L':(-.35,0,0),'chest':(-.08,0,0),'wings':(.55,0,0),'halo':(0,0,.8),'cape_1':(.16,0,0),'cape_2':(.24,0,0),'hand_R':(.1,0,0)}),
 (20,{'upper_arm_R':(-2.0,0,.32),'upper_arm_L':(-1.88,0,-.36),'forearm_R':(-.3,0,0),'forearm_L':(-.42,0,0),'chest':(-.02,.05,0),'wings':(.42,0,0),'halo':(0,0,1.4),'cape_1':(.1,0,0),'cape_2':(.16,0,0),'spine':(.03,.05,0)}),
 (30,{'upper_arm_R':(-2.28,0,.2),'upper_arm_L':(-2.18,0,-.3),'forearm_R':(-.18,0,0),'forearm_L':(-.32,0,0),'chest':(-.1,0,0),'wings':(.6,0,0),'halo':(0,0,2.1),'cape_1':(.17,0,0),'cape_2':(.25,0,0)}),
 (42,{'upper_arm_R':(-1.8,0,.4),'upper_arm_L':(-1.7,0,-.45),'forearm_R':(-.36,0,0),'forearm_L':(-.5,0,0),'chest':(.02,-.04,0),'wings':(.34,0,0),'halo':(0,0,2.8),'cape_1':(.09,0,0),'cape_2':(.14,0,0)}),
 (54,{'chest':(.01,0,0),'wings':(.04,0,0),'halo':(0,0,3.2)}),
]
BLOCK = [
 (1, {'chest':(.05,0,0),'upper_arm_R':(-.82,0,.02),'upper_arm_L':(-.82,0,-.02),'forearm_R':(-1.0,0,0),'forearm_L':(-1.0,0,0),'wings':(.46,0,0),'cape_1':(.05,0,0),'cape_2':(.09,0,0),'thigh_R':(-.15,0,0),'thigh_L':(-.15,0,0),'shin_R':(.2,0,0),'shin_L':(.2,0,0)}),
 (12,{'chest':(.065,.02,0),'upper_arm_R':(-.85,0,.03),'upper_arm_L':(-.85,0,-.03),'forearm_R':(-1.04,0,0),'forearm_L':(-1.04,0,0),'wings':(.5,0,0),'halo':(0,0,.1),'cape_1':(.06,0,0),'cape_2':(.11,0,0),'thigh_R':(-.16,0,0),'thigh_L':(-.16,0,0),'shin_R':(.21,0,0),'shin_L':(.21,0,0)}),
 (24,{'chest':(.05,0,0),'upper_arm_R':(-.82,0,.02),'upper_arm_L':(-.82,0,-.02),'forearm_R':(-1.0,0,0),'forearm_L':(-1.0,0,0),'wings':(.46,0,0),'cape_1':(.05,0,0),'cape_2':(.09,0,0),'thigh_R':(-.15,0,0),'thigh_L':(-.15,0,0),'shin_R':(.2,0,0),'shin_L':(.2,0,0)}),
]
JUMP = [
 (1, {'wings':(.1,0,0)}),
 (5, {'thigh_R':(-.62,0,0),'shin_R':(.82,0,0),'thigh_L':(-.36,0,0),'shin_L':(.56,0,0),'upper_arm_R':(-.35,0,.28),'upper_arm_L':(-.42,0,-.25),'chest':(.05,0,0),'wings':(.78,0,0),'cape_1':(.12,0,0),'cape_2':(.2,0,0)}),
 (12,{'thigh_R':(-.76,0,0),'shin_R':(1.02,0,0),'thigh_L':(-.45,0,0),'shin_L':(.72,0,0),'upper_arm_R':(-.46,0,.36),'upper_arm_L':(-.5,0,-.32),'chest':(-.03,0,0),'wings':(.95,0,0),'cape_1':(.2,0,0),'cape_2':(.3,0,0)}),
 (20,{'thigh_R':(-.22,0,0),'thigh_L':(-.18,0,0),'shin_R':(.24,0,0),'shin_L':(.22,0,0),'upper_arm_R':(-.15,0,.12),'upper_arm_L':(-.16,0,-.1),'chest':(.045,0,0),'wings':(.48,0,0)}),
 (28,{'wings':(.06,0,0)}),
]
DASH = [
 (1, {'wings':(.06,0,0)}),
 (4, {'spine':(.28,0,0),'chest':(.1,0,0),'head':(-.08,0,0),'thigh_R':(-.36,0,0),'shin_R':(.3,0,0),'thigh_L':(.42,0,0),'shin_L':(.5,0,0),'upper_arm_R':(.45,0,.2),'upper_arm_L':(.36,0,-.2),'wings':(.68,0,0),'cape_1':(.2,0,0),'cape_2':(.3,0,0)}),
 (8, {'spine':(.36,0,0),'chest':(.12,0,0),'head':(-.1,0,0),'thigh_R':(-.48,0,0),'shin_R':(.34,0,0),'thigh_L':(.5,0,0),'shin_L':(.58,0,0),'upper_arm_R':(.55,0,.2),'upper_arm_L':(.45,0,-.2),'wings':(.8,0,0),'cape_1':(.27,0,0),'cape_2':(.4,0,0)}),
 (14,{'spine':(.16,0,0),'chest':(.04,0,0),'thigh_R':(-.18,0,0),'thigh_L':(.2,0,0),'upper_arm_R':(.14,0,.15),'upper_arm_L':(.14,0,-.15),'wings':(.28,0,0),'cape_1':(.08,0,0),'cape_2':(.12,0,0)}),
 (18,{'wings':(.06,0,0)}),
]
actions = {}
actions['Idle'] = make_action('Idle', IDLE)
actions['Walk'] = make_action('Walk', WALK)
actions['Run'] = make_action('Run', RUN)
actions['Slash'] = make_action('Slash', SLASH)
actions['Overhead'] = make_action('Overhead', OVER)
actions['Super'] = make_action('Super', SUPER)
actions['Hit'] = make_action('Hit', HIT)
actions['Kick'] = make_action('Kick', KICK)
actions['Intro'] = make_action('Intro', INTRO)
actions['Win'] = make_action('Win', WIN)
actions['Block'] = make_action('Block', BLOCK)
actions['Jump'] = make_action('Jump', JUMP)
actions['Dash'] = make_action('Dash', DASH)

# Set interpolation on all sampled keyframes (linear-ish, glTF samples it)
for act in actions.values():
    try:
        for fc in act.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = 'BEZIER'
    except Exception:
        pass

# reset pose to Idle frame 1 before saving/exporting
armObj.animation_data.action = actions['Idle']
scene.frame_set(1)
for pb in PB:
    pb.rotation_euler=(0,0,0);pb.location=(0,0,0)
apply_pose(IDLE[0][1])

# ================================================================== save + export
bpy.ops.wm.save_as_mainfile(filepath=str(OUT_BLEND))
bpy.ops.object.select_all(action='DESELECT')
obj.select_set(True); armObj.select_set(True)
bpy.context.view_layer.objects.active = armObj
exp = dict(filepath=str(OUT_GLB), export_format='GLB', use_selection=True,
           export_animations=True, export_animation_mode='ACTIONS', export_skins=True,
           export_apply=False, export_materials='EXPORT', export_yup=True,
           export_normals=True, export_texcoords=False, export_extras=False,
           export_frame_range=False, export_force_sampling=True,
           export_def_bones=False, export_anim_single_armature=True)
try:
    bpy.ops.export_scene.gltf(**exp)
except TypeError as e:
    print('EXPORT retry without optional args:', e)
    bpy.ops.export_scene.gltf(filepath=str(OUT_GLB), export_format='GLB', use_selection=True,
                              export_animations=True, export_animation_mode='ACTIONS', export_skins=True,
                              export_materials='EXPORT', export_yup=True)
print('GLB written', OUT_GLB, OUT_GLB.stat().st_size)
print('MESH', len(mesh.vertices), 'verts', len(mesh.polygons), 'faces', 'bones', len(armObj.data.bones), 'actions', list(actions))

# ================================================================== quick Workbench preview (for evidence)
try:
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'MATERIAL'
    scene.display.shading.show_shadows = True
    scene.render.resolution_x = 640; scene.render.resolution_y = 820
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = False
    world = scene.world or bpy.data.worlds.new('World'); scene.world = world
    world.use_nodes = False; world.color = (.025,.018,.045)
    cam_data = bpy.data.cameras.new('PreviewCam'); cam = bpy.data.objects.new('PreviewCam', cam_data); scene.collection.objects.link(cam)
    cam.location = (0.0, -5.2, 1.03); cam.rotation_euler = (math.radians(90),0,0)
    cam_data.lens = 46; scene.camera = cam
    scene.render.filepath = str(OUT_PNG)
    scene.render.image_settings.file_format = 'PNG'
    # hide helper empty; just render
    bpy.ops.render.render(write_still=True)
    print('PREVIEW', OUT_PNG, OUT_PNG.stat().st_size if OUT_PNG.exists() else 0)
except Exception as e:
    print('PREVIEW FAILED (non-fatal):', repr(e))

print('DONE')
