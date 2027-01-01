"""
Blender 脚本：程序化生成「美猴王 · 孙悟空」低模角色（Q 版，面向 +X，Z 向上）
运行：
    /home/dean/.venvs/blender/bin/python tools/blender/build_wukong.py [--preview out_dir]

产出：
    public/models/wukong.glb        —— 节点层级：MonkeyRoot > Body > {Head, ArmL, ArmR, ForearmL, ForearmR, Staff, ThighL/R, ShinL/R, Tail, Armor}
    <out_dir>/wukong-3q.png|side.png —— Cycles 预览图（需要 --preview）

坐标约定：Blender X=前，Y=左右，Z=上；glTF 导出后 = three.js X=前，Y=上，Z=左右
"""
import bpy, bmesh, math, sys, os
from mathutils import Vector, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT_GLB = os.path.join(ROOT, 'public', 'models', 'wukong.glb')

argv = sys.argv[1:]
PREVIEW_DIR = None
if '--preview' in argv:
    PREVIEW_DIR = argv[argv.index('--preview') + 1]


# ---------------------------------------------------------------- 工具
def srgb(hexcol: str):
    h = hexcol.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [(v / 12.92) if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return (*lin, 1.0)


def mat(name, hexcol, rough=0.6, metal=0.0, alpha=1.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = srgb(hexcol)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if alpha < 1.0:
        b.inputs['Alpha'].default_value = alpha
        m.blend_method = 'BLEND'
    return m


M = {}
def init_mats():
    M['fur'] = mat('Fur', '#c8843f', 0.78)
    M['fur_d'] = mat('FurDark', '#9c5c26', 0.78)
    M['skin'] = mat('Skin', '#ffe3c4', 0.55)
    M['skin_d'] = mat('SkinDark', '#e9b78c', 0.62)
    M['gold'] = mat('Gold', '#f3bd3a', 0.34, 0.6)
    M['red'] = mat('Red', '#c0281f', 0.55)
    M['dark'] = mat('Dark', '#2a1a0c', 0.45)
    M['white'] = mat('White', '#fdfdf3', 0.35)
    M['cloth'] = mat('Cloth', '#e39a2b', 0.82)
    M['boot'] = mat('Boot', '#3b2a1a', 0.7)
    M['stripe'] = mat('Stripe', '#3a2410', 0.75)


def empty(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = 0.08
    e.location = loc
    e.rotation_euler = rot
    bpy.context.collection.objects.link(e)
    if parent is not None:
        e.parent = parent
    return e


def _finish(o, name, m, parent, loc, rot, scale, smooth=True, subsurf=0):
    o.name = name
    if m is not None:
        o.data.materials.append(m)
    if parent is not None:
        o.parent = parent
    o.location = loc
    o.rotation_euler = Euler(rot, 'XYZ')
    o.scale = scale
    if smooth:
        for p in o.data.polygons:
            p.use_smooth = True
    if subsurf:
        md = o.modifiers.new('Subsurf', 'SUBSURF')
        md.levels = subsurf
        md.render_levels = subsurf
    return o


def sph(name, m, parent=None, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0), seg=24, ring=14, subsurf=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=1.0, location=(0, 0, 0))
    return _finish(bpy.context.active_object, name, m, parent, loc, rot, scale, True, subsurf)


def cyl(name, m, parent=None, loc=(0, 0, 0), radius=1.0, depth=1.0, scale=(1, 1, 1), rot=(0, 0, 0), verts=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=(0, 0, 0))
    return _finish(bpy.context.active_object, name, m, parent, loc, rot, scale, True)


def cone(name, m, parent=None, loc=(0, 0, 0), r1=1.0, r2=0.0, depth=1.0, rot=(0, 0, 0), verts=16, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=(0, 0, 0))
    return _finish(bpy.context.active_object, name, m, parent, loc, rot, scale, True)


def torus(name, m, parent=None, loc=(0, 0, 0), major=0.3, minor=0.03, rot=(0, 0, 0), scale=(1, 1, 1), mj=40, mn=10):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=mj, minor_segments=mn, location=(0, 0, 0))
    return _finish(bpy.context.active_object, name, m, parent, loc, rot, scale, True)


def box(name, m, parent=None, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
    o = _finish(bpy.context.active_object, name, m, parent, loc, rot, scale, False)
    if bevel > 0:
        md = o.modifiers.new('Bevel', 'BEVEL')
        md.width = bevel
        md.segments = 2
        md.limit_method = 'ANGLE'
    return o


def curve_tube(name, m, parent, pts, radius, taper=None, res=12, bevel=6):
    """Bezier 曲线 + 圆管倒角，用于尾巴 / 凤翅 / 飘带"""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.resolution_u = res
    cu.bevel_depth = radius
    cu.bevel_resolution = bevel
    cu.use_fill_caps = True
    sp = cu.splines.new('BEZIER')
    sp.bezier_points.add(len(pts) - 1)
    for i, item in enumerate(pts):
        co, r = (item if len(item) == 2 and isinstance(item[1], (int, float)) else (item, 1.0))
        bp = sp.bezier_points[i]
        bp.co = Vector(co)
        bp.handle_left_type = bp.handle_right_type = 'AUTO'
        bp.radius = r
    o = bpy.data.objects.new(name, cu)
    o.data.materials.append(m)
    bpy.context.collection.objects.link(o)
    o.parent = parent
    bpy.context.view_layer.update()
    bpy.context.view_layer.objects.active = o
    for ob in bpy.context.selected_objects:
        ob.select_set(False)
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.active_object
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def metaball_blob(name, m, parent, elements, resolution=0.07):
    """elements: [(type, co, radius, (size_x,size_y,size_z), rot?)]，合并成单个有机网格后转 mesh"""
    mb = bpy.data.metaballs.new(name)
    mb.resolution = resolution
    mb.render_resolution = resolution
    obj = bpy.data.objects.new(name + '_meta', mb)
    bpy.context.collection.objects.link(obj)
    for el in elements:
        kind, co, r, size = el[0], el[1], el[2], el[3]
        b = mb.elements.new(type=kind)
        b.co = Vector(co)
        b.radius = r
        if kind == 'ELLIPSOID':
            b.size_x, b.size_y, b.size_z = size
    bpy.context.view_layer.objects.active = obj
    for ob in bpy.context.selected_objects:
        ob.select_set(False)
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.active_object
    o.name = name
    if m is not None:
        o.data.materials.append(m)
    o.parent = parent
    for p in o.data.polygons:
        p.use_smooth = True
    return o


# ---------------------------------------------------------------- 建模
def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    init_mats()

    root = empty('MonkeyRoot', (0, 0, 0))
    body = empty('Body', (0, 0, 0.92), root)

    # ============ 躯干（metaball 融合）============
    metaball_blob('Torso', M['fur'], body, [
        ('ELLIPSOID', (0.01, 0, 0.03), 0.29, (0.29, 0.32, 0.30)),
        ('ELLIPSOID', (-0.01, 0, -0.14), 0.25, (0.25, 0.28, 0.21)),
        ('ELLIPSOID', (0.01, 0, -0.25), 0.20, (0.22, 0.24, 0.15)),
    ])
    sph('Belly', M['skin'], body, loc=(0.155, 0, -0.06), scale=(0.075, 0.145, 0.13), seg=16, ring=10)
    cyl('Neck', M['fur'], body, loc=(0, 0, 0.29), radius=0.098, depth=0.10)
    torus('Scarf', M['red'], body, loc=(0, 0, 0.255), major=0.125, minor=0.045, mj=24, mn=8)
    # 脖颈一圈绒毛（围巾下面）
    for i in range(12):
        a = i / 12 * math.tau
        sph(f'Ruff{i}', M['fur_d'], body,
            loc=(math.cos(a) * 0.135, math.sin(a) * 0.135, 0.215 - (i % 2) * 0.018),
            scale=(0.045, 0.045, 0.050), seg=8, ring=6)
    curve_tube('ScarfTail', M['red'], body, [
        ((-0.10, -0.06, 0.245), 1.0), ((-0.28, -0.12, 0.17), 0.95),
        ((-0.44, -0.16, 0.05), 0.8), ((-0.56, -0.18, 0.02), 0.5),
    ], radius=0.045, bevel=3)

    # ============ 头 ============
    head = empty('Head', (0.02, 0, 0.455), body)
    sph('Skull', M['fur'], head, loc=(0, 0, 0), scale=(0.255, 0.268, 0.248), seg=26, ring=18)
    sph('FaceMask', M['skin'], head, loc=(0.105, 0, -0.012), scale=(0.168, 0.205, 0.190), seg=24, ring=16)
    sph('Muzzle', M['skin'], head, loc=(0.235, 0, -0.082), scale=(0.082, 0.112, 0.078))
    sph('NostrilL', M['dark'], head, loc=(0.307, -0.028, -0.062), scale=(0.014, 0.017, 0.012), seg=10, ring=8)
    sph('NostrilR', M['dark'], head, loc=(0.307, 0.028, -0.062), scale=(0.014, 0.017, 0.012), seg=10, ring=8)
    sph('Mouth', M['dark'], head, loc=(0.288, 0, -0.132), scale=(0.016, 0.070, 0.018), seg=12, ring=8)
    for s, nm in ((1, 'L'), (-1, 'R')):
        sph('Brow' + nm, M['fur_d'], head, loc=(0.205, s * 0.112, 0.098),
            scale=(0.070, 0.052, 0.023), rot=(0, 0, s * 0.42), seg=14, ring=10)
    for s, nm in ((1, 'L'), (-1, 'R')):
        sph('EyeWhite' + nm, M['white'], head, loc=(0.192, s * 0.108, 0.018), scale=(0.060, 0.062, 0.072), seg=18, ring=12)
        sph('Pupil' + nm, M['dark'], head, loc=(0.242, s * 0.103, 0.014), scale=(0.031, 0.033, 0.040), seg=14, ring=10)
        sph('GlintA' + nm, M['white'], head, loc=(0.262, s * 0.088, 0.040), scale=(0.013, 0.013, 0.013), seg=10, ring=8)
        sph('GlintB' + nm, M['white'], head, loc=(0.256, s * 0.122, 0.000), scale=(0.007, 0.007, 0.007), seg=8, ring=6)
    for s, nm in ((1, 'L'), (-1, 'R')):
        sph('Ear' + nm, M['skin'], head, loc=(-0.012, s * 0.258, -0.005), scale=(0.042, 0.082, 0.098))
        sph('EarIn' + nm, M['skin_d'], head, loc=(0.012, s * 0.268, -0.005), scale=(0.022, 0.046, 0.058), seg=14, ring=10)
    for s, nm in ((1, 'L'), (-1, 'R')):
        cone('Cheek' + nm, M['fur'], head, loc=(0.005, s * 0.232, -0.088), r1=0.045, r2=0.0, depth=0.145,
             rot=(math.radians(90), 0, math.radians(s * 22)), verts=10)
    for i, pts in enumerate([
        [((0.0, 0, 0.24), 0.85), ((0.035, 0, 0.34), 0.7), ((0.09, 0, 0.40), 0.4), ((0.14, 0, 0.40), 0.15)],
        [((-0.02, 0, 0.24), 0.85), ((-0.07, 0, 0.34), 0.7), ((-0.15, 0, 0.38), 0.4), ((-0.21, 0, 0.35), 0.15)],
        [((0.04, 0, 0.23), 0.7), ((0.10, 0, 0.29), 0.55), ((0.17, 0, 0.31), 0.3), ((0.21, 0, 0.29), 0.12)],
    ]):
        curve_tube(f'Hair{i}', M['fur_d'], head, pts, radius=0.045, bevel=3)
    torus('HeadBand', M['gold'], head, loc=(0, 0, 0.10), major=0.247, minor=0.024, scale=(1.02, 1.02, 1), mj=32, mn=8)
    sph('BandCurl', M['gold'], head, loc=(0.228, 0, 0.118), scale=(0.020, 0.046, 0.052), seg=12, ring=8)

    # ============ 手臂 ============
    def build_arm(side, nm):
        arm = empty('Arm' + nm, (0.02, side * 0.295, 0.185), body)
        sph('Shoulder' + nm, M['fur'], arm, loc=(0, 0, 0), scale=(0.098, 0.098, 0.098))
        sph('UpperArm' + nm, M['fur'], arm, loc=(0, 0, -0.125), scale=(0.070, 0.075, 0.145))
        fore = empty('Forearm' + nm, (0, 0, -0.245), arm)
        sph('ForearmMesh' + nm, M['fur_d'], fore, loc=(0, 0, -0.095), scale=(0.063, 0.067, 0.120))
        sph('Hand' + nm, M['skin'], fore, loc=(0.014, 0, -0.205), scale=(0.078, 0.082, 0.080))
        sph('Thumb' + nm, M['skin'], fore, loc=(0.066, -side * 0.034, -0.168), scale=(0.030, 0.034, 0.042))
        for fi in range(4):
            fy = -0.048 + fi * 0.032
            sph(f'Finger{fi}{nm}', M['skin'], fore,
                loc=(0.064, fy, -0.246 + abs(fi - 1.5) * 0.006),
                scale=(0.030, 0.019, 0.034), seg=10, ring=8)
        return arm, fore

    armL, foreL = build_arm(1, 'L')
    armR, foreR = build_arm(-1, 'R')

    # ============ 金箍棒（握在右手）============
    staff = empty('Staff', (0.012, 0, -0.205), foreR)
    cyl('StaffRod', M['gold'], staff, loc=(0, 0, 0.10), radius=0.040, depth=1.44, verts=14)
    cyl('StaffCapTop', M['red'], staff, loc=(0, 0, 0.85), radius=0.052, depth=0.15, verts=14)
    cyl('StaffCapBot', M['red'], staff, loc=(0, 0, -0.65), radius=0.052, depth=0.15, verts=14)
    for zz in (0.76, -0.56):
        torus('StaffRing', M['gold'], staff, loc=(0, 0, zz), major=0.046, minor=0.012, mj=14, mn=6)

    # ============ 腿 ============
    def build_leg(side, nm):
        thigh = empty('Thigh' + nm, (0, side * 0.135, -0.195), body)
        sph('ThighMesh' + nm, M['fur'], thigh, loc=(0, 0, -0.105), scale=(0.086, 0.092, 0.150))
        shin = empty('Shin' + nm, (0, 0, -0.225), thigh)
        sph('ShinMesh' + nm, M['fur_d'], shin, loc=(0, 0, -0.080), scale=(0.074, 0.078, 0.112))
        sph('Boot' + nm, M['boot'], shin, loc=(0.010, 0, -0.175), scale=(0.080, 0.084, 0.090))
        sph('BootToe' + nm, M['boot'], shin, loc=(0.078, 0, -0.206), scale=(0.112, 0.074, 0.060))
        sph('BootSole' + nm, M['dark'], shin, loc=(0.030, 0, -0.250), scale=(0.125, 0.080, 0.022), seg=14, ring=8)
        torus('BootTrim' + nm, M['gold'], shin, loc=(0.006, 0, -0.142), major=0.074, minor=0.015, mj=18, mn=6)
        torus('BootFur' + nm, M['fur_d'], shin, loc=(0.004, 0, -0.118), major=0.070, minor=0.026, mj=16, mn=6)
        return thigh, shin

    thighL, shinL = build_leg(1, 'L')
    thighR, shinR = build_leg(-1, 'R')

    # ============ 尾巴 ============
    tail = empty('Tail', (-0.20, 0, -0.03), body)
    curve_tube('TailMesh', M['fur_d'], tail, [
        ((0, 0, 0), 0.50),
        ((-0.22, 0, 0.04), 1.0),
        ((-0.36, 0, 0.26), 0.92),
        ((-0.33, 0, 0.48), 0.80),
        ((-0.18, 0, 0.55), 0.62),
        ((-0.10, 0, 0.40), 0.45),
        ((-0.19, 0, 0.30), 0.30),
    ], radius=0.046, bevel=4)
    sph('TailTuft', M['fur_d'], tail, loc=(-0.19, 0, 0.30), scale=(0.058, 0.058, 0.062), seg=12, ring=8)

    # ============ 护甲 ============
    armor = empty('Armor', (0, 0, 0), body)
    # 胸甲：前护板 + 后护板 + 肩带 + 领圈 + 护心镜
    sph('ChestPlate', M['gold'], armor, loc=(0.150, 0, 0.040), scale=(0.145, 0.250, 0.200), seg=24, ring=16)
    sph('ChestPlateEdge', M['gold'], armor, loc=(0.110, 0, 0.040), scale=(0.185, 0.268, 0.222), seg=20, ring=12)
    sph('BackPlate', M['gold'], armor, loc=(-0.150, 0, 0.040), scale=(0.130, 0.240, 0.185), seg=20, ring=14)
    for s, nm in ((1, 'L'), (-1, 'R')):
        curve_tube('Strap' + nm, M['gold'], armor, [
            ((0.10, s * 0.20, 0.16), 0.9), ((0.02, s * 0.24, 0.26), 1.0), ((-0.10, s * 0.20, 0.16), 0.9),
        ], radius=0.030, bevel=3)
    torus('Collar', M['gold'], armor, loc=(0, 0, 0.272), major=0.128, minor=0.028, mj=24, mn=8)
    sph('ChestGem', M['red'], armor, loc=(0.292, 0, 0.070), scale=(0.026, 0.048, 0.056), seg=14, ring=10)
    torus('ChestGemRing', M['gold'], armor, loc=(0.286, 0, 0.070), major=0.062, minor=0.014, rot=(0, math.radians(90), 0), mj=18, mn=6)
    # 肩甲：穹顶 + 金边 + 尖刺红珠
    for s, nm in ((1, 'L'), (-1, 'R')):
        sph('Pauldron' + nm, M['gold'], armor, loc=(0.02, s * 0.330, 0.170), scale=(0.125, 0.118, 0.098), seg=20, ring=12)
        torus('PauldronRim' + nm, M['gold'], armor, loc=(0.02, s * 0.330, 0.118), major=0.108, minor=0.020, mj=22, mn=6)
        sph('PauldronGem' + nm, M['red'], armor, loc=(0.02, s * 0.405, 0.222), scale=(0.030, 0.030, 0.030), seg=12, ring=8)
    # 护腕（金环 + 红带）
    for s, nm in ((1, 'L'), (-1, 'R')):
        cyl('Bracer' + nm, M['gold'], armor, loc=(0.016, s * 0.295, -0.150), radius=0.080, depth=0.095, verts=18)
        torus('BracerRim' + nm, M['gold'], armor, loc=(0.016, s * 0.295, -0.102), major=0.080, minor=0.016, mj=18, mn=6)
        torus('BracerBand' + nm, M['red'], armor, loc=(0.016, s * 0.295, -0.195), major=0.075, minor=0.014, mj=18, mn=6)
    # 腰带 + 腰甲片
    torus('Belt', M['gold'], armor, loc=(0, 0, -0.112), major=0.262, minor=0.040, mj=30, mn=8)
    sph('BeltGem', M['red'], armor, loc=(0.255, 0, -0.112), scale=(0.030, 0.050, 0.050), seg=12, ring=8)
    for s, nm in ((1, 'L'), (-1, 'R')):
        sph('Tasset' + nm, M['gold'], armor, loc=(0.02, s * 0.255, -0.190), scale=(0.105, 0.055, 0.105), seg=14, ring=10)
    # 虎皮裙（短、下摆不规则）+ 9 条虎纹
    sk = cone('Skirt', M['cloth'], armor, loc=(0, 0, -0.250), r1=0.340, r2=0.268, depth=0.195, verts=32)
    for v in sk.data.vertices:
        if v.co.z < -sk.dimensions.z * 0.35:
            ang = math.atan2(v.co.y, v.co.x)
            v.co.z += math.sin(ang * 9 + 0.6) * 0.028 - 0.012
    solid = sk.modifiers.new('Solid', 'SOLIDIFY')
    solid.thickness = 0.018
    for i in range(9):
        a = i / 9 * math.tau + 0.15
        a2 = a + (0.10 if i % 2 == 0 else -0.10)
        pts_s = [
            ((math.cos(a) * 0.270, math.sin(a) * 0.270, -0.170), 0.45),
            ((math.cos(a2) * 0.302, math.sin(a2) * 0.302, -0.250), 1.0),
            ((math.cos(a) * 0.332, math.sin(a) * 0.332, -0.325), 0.55),
        ]
        curve_tube(f'Stripe{i}', M['stripe'], armor, pts_s, radius=0.030, bevel=3)
    # 凤翅（两根长翎：金杆 + 红翎尖 + 中段羽节）
    for s, nm in ((1, 'L'), (-1, 'R')):
        curve_tube('Feather' + nm, M['gold'], armor, [
            ((0.02, s * 0.080, 0.70), 0.75), ((0.0, s * 0.115, 0.95), 0.95),
            ((-0.10, s * 0.155, 1.18), 0.80), ((-0.28, s * 0.195, 1.36), 0.55),
            ((-0.46, s * 0.225, 1.46), 0.22),
        ], radius=0.030, bevel=3)
        sph('FeatherTip' + nm, M['red'], armor, loc=(-0.485, s * 0.230, 1.475), scale=(0.042, 0.042, 0.054), seg=10, ring=8)

    return root


# ---------------------------------------------------------------- 导出 / 预览
def export_glb():
    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    for o in bpy.context.selected_objects:
        o.select_set(False)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format='GLB',
        use_selection=False,
        export_apply=True,
        export_yup=True,
        export_animations=False,
        export_cameras=False,
        export_lights=False,
    )
    tri = 0
    for o in bpy.data.objects:
        if o.type == 'MESH':
            o.data.calc_loop_triangles()
            tri += len(o.data.loop_triangles)
    print(f'[build_wukong] exported {OUT_GLB}  ({os.path.getsize(OUT_GLB)/1024:.0f} KB, {tri} tris)')


def render_previews(outdir):
    os.makedirs(outdir, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 32
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.film_transparent = False

    # 世界背景（浅蓝灰）
    world = bpy.data.worlds.new('W')
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = srgb('#b9c6d6')
    world.node_tree.nodes['Background'].inputs[1].default_value = 1.0

    # 主光 + 补光
    for nm, loc, energy, size in (('Key', (2.6, -3.0, 3.4), 260, 3.0), ('Fill', (-3.2, -1.6, 1.8), 110, 3.4), ('Rim', (-1.6, 3.4, 2.8), 180, 2.4)):
        ld = bpy.data.lights.new(nm, 'AREA')
        ld.energy = energy
        ld.size = size
        lo = bpy.data.objects.new(nm, ld)
        lo.location = loc
        bpy.context.collection.objects.link(lo)
        d = Vector((0, 0, 0.95)) - Vector(loc)
        lo.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

    # 地面
    bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, 0))
    gnd = bpy.context.active_object
    gnd.data.materials.append(mat('Ground', '#dfe6ee', 0.85))

    cam_data = bpy.data.cameras.new('Cam')
    cam_data.lens = 70
    cam = bpy.data.objects.new('Cam', cam_data)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam

    views = {'3q': (2.2, -2.6, 1.45), 'side': (0.15, -3.4, 1.05), 'back': (-2.4, -2.2, 1.45)}
    for name, loc in views.items():
        cam.location = loc
        d = Vector((0, 0, 0.92)) - Vector(loc)
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(outdir, f'wukong-{name}.png')
        bpy.ops.render.render(write_still=True)
        print('[render]', scene.render.filepath)


if __name__ == '__main__':
    build()
    export_glb()
    if PREVIEW_DIR:
        render_previews(PREVIEW_DIR)
