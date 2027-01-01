"""
给 Blender 版悟空加真骨架（Armature）+ 蒙皮权重（vertex groups）+ 8 个动作 clip，
导出 public/models/wukong-rig.glb（含 skins + animations）。

运行：
    /home/dean/.venvs/blender/bin/python tools/blender/rig_wukong.py [--preview DIR]

产出节点：
    Rig (Armature)
      └ WukongBody   —— 合并蒙皮网格（躯干/头/四肢/尾巴/围巾），自动权重
      └ WukongArmor  —— 护甲（胸甲/肩甲/腰带/虎皮裙/凤翅），刚性绑定 chest（可整体显隐）
      └ WukongStaff  —— 金箍棒，刚性绑定 staff 骨（可整体显隐）
    Animations: Idle / Run / Jump / Fall / Flip / Attack / Hurt / Dead
"""
import bpy, math, os, sys
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_wukong as BW  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
OUT_GLB = os.path.join(ROOT, 'public', 'models', 'wukong-rig.glb')

FPS = 24

# ------------------------------------------------------------------ 骨架定义
# 世界坐标（Blender：X 前，Y 左，Z 上）；body 原点 z=0.92
def bone_defs():
    B = {
        'pelvis': ((0, 0, 0.78), (0, 0, 0.95), None),
        'spine': ((0, 0, 0.95), (0, 0, 1.10), 'pelvis'),
        'chest': ((0, 0, 1.10), (0, 0, 1.24), 'spine'),
        'head': ((0.01, 0, 1.24), (0.02, 0, 1.62), 'chest'),
        'tail1': ((-0.18, 0, 0.765), (-0.41, 0, 0.80), 'pelvis'),
        'tail2': ((-0.41, 0, 0.80), (-0.57, 0, 1.05), 'tail1'),
        'tail3': ((-0.57, 0, 1.05), (-0.38, 0, 1.40), 'tail2'),
        'feather.L': ((0.02, 0.08, 1.62), (-0.45, 0.23, 2.40), 'head'),
        'feather.R': ((0.02, -0.08, 1.62), (-0.45, -0.23, 2.40), 'head'),
    }
    for s, sg in (('L', 1), ('R', -1)):
        B[f'upperarm.{s}'] = ((0.02, sg * 0.295, 1.105), (0.02, sg * 0.295, 0.86), 'chest')
        B[f'forearm.{s}'] = ((0.02, sg * 0.295, 0.86), (0.03, sg * 0.295, 0.66), f'upperarm.{s}')
        B[f'hand.{s}'] = ((0.03, sg * 0.295, 0.66), (0.04, sg * 0.295, 0.58), f'forearm.{s}')
        B[f'thigh.{s}'] = ((0.0, sg * 0.135, 0.725), (0.0, sg * 0.135, 0.50), 'pelvis')
        B[f'shin.{s}'] = ((0.0, sg * 0.135, 0.50), (0.0, sg * 0.135, 0.275), f'thigh.{s}')
        B[f'foot.{s}'] = ((0.0, sg * 0.135, 0.275), (0.10, sg * 0.135, 0.22), f'shin.{s}')
    B['staff'] = ((0.014, -0.295, 0.66), (0.014, -0.295, 0.95), 'hand.R')
    return B


def build_armature():
    B = bone_defs()
    arm = bpy.data.armatures.new('WukongRig')
    rig = bpy.data.objects.new('Rig', arm)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    ebs = {}
    for name, (head, tail, parent) in B.items():
        eb = arm.edit_bones.new(name)
        eb.head = Vector(head)
        eb.tail = Vector(tail)
        eb.roll = 0.0
        ebs[name] = eb
    for name, (head, tail, parent) in B.items():
        if parent:
            ebs[name].parent = ebs[parent]
            ebs[name].use_connect = False
    bpy.ops.object.mode_set(mode='OBJECT')
    return rig


# ------------------------------------------------------------------ 权重映射
def side_of(name: str) -> str:
    import re
    m = re.search(r'([LR])\d*$', name)
    return m.group(1) if m else ''


def candidates_for(name: str):
    s = side_of(name)
    if name.startswith('Torso'):
        return ['pelvis', 'spine', 'chest']
    if name == 'Belly':
        return ['spine', 'chest']
    if name == 'Neck':
        return ['chest', 'head']
    if name.startswith('Ruff'):
        return ['chest', 'head']
    if name.startswith('Scarf'):
        return ['chest']
    if name == 'Rump':
        return ['pelvis']
    if name.startswith(('TailMesh', 'TailTuft', 'TailRoot')):
        return ['tail1', 'tail2', 'tail3']
    if s:
        if name.startswith(('Shoulder', 'UpperArm')):
            return ['chest', f'upperarm.{s}']
        if name.startswith('ForearmMesh'):
            return [f'upperarm.{s}', f'forearm.{s}']
        if name.startswith(('Hand', 'Thumb', 'Finger')):
            return [f'forearm.{s}', f'hand.{s}']
        if name.startswith('ThighMesh'):
            return ['pelvis', f'thigh.{s}']
        if name.startswith('ShinMesh'):
            return [f'thigh.{s}', f'shin.{s}']
        if name.startswith('Boot'):
            return [f'shin.{s}', f'foot.{s}']
        if name.startswith('Feather'):
            return [f'feather.{s}']
    # 头部的所有零件（头骨/脸/眼/耳/毛/金箍/金箍卷云）
    return ['head']


def armor_candidates(name: str):
    s = side_of(name)
    if name.startswith('Feather'):
        return [f'feather.{s}'] if s else ['head']
    if name.startswith('Bracer'):
        return [f'forearm.{s}'] if s else ['chest']
    if name.startswith('Pauldron'):
        return ['chest']
    if name.startswith(('Belt', 'Skirt', 'Stripe', 'Tasset')):
        return ['pelvis', 'spine']
    if name.startswith('Strap'):
        return ['chest']
    return ['chest']


def seg_dist(p: Vector, a: Vector, b: Vector) -> float:
    ab = b - a
    t = max(0.0, min(1.0, (p - a).dot(ab) / max(1e-9, ab.length_squared)))
    return (p - (a + ab * t)).length


def assign_weights(obj, bones, defs):
    """按到骨段的距离给每个顶点分配（最多 3 根骨）混合权重"""
    mw = obj.matrix_world
    groups = {b: obj.vertex_groups.new(name=b) for b in bones}
    for v in obj.data.vertices:
        p = mw @ v.co
        ws = []
        for b in bones:
            a, c = Vector(defs[b][0]), Vector(defs[b][1])
            d = seg_dist(p, a, c)
            ws.append((b, 1.0 / ((d + 0.035) ** 3.2)))
        tot = sum(w for _, w in ws)
        ws = [(b, w / tot) for b, w in ws]
        ws.sort(key=lambda t: -t[1])
        ws = [t for t in ws[:3] if t[1] >= 0.05]
        tot2 = sum(w for _, w in ws)
        for b, w in ws:
            groups[b].add([v.index], w / tot2, 'REPLACE')


# ------------------------------------------------------------------ 合并 / 绑定
def prep_meshes():
    """解除父子关系（保留世界变换），给每个 mesh 打上「组别」标记"""
    bpy.context.view_layer.update()  # 关键：刷新 matrix_world，否则最后一个新建物体是单位矩阵（scale 变 1）
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    armor_root = bpy.data.objects.get('Armor')
    staff_root = bpy.data.objects.get('Staff')

    def under(o, root):
        p = o
        while p is not None:
            if p is root:
                return True
            p = p.parent
        return False

    groups = {}
    for o in objs:
        if under(o, armor_root):
            groups[o.name] = 'armor'
        elif under(o, staff_root):
            groups[o.name] = 'staff'
        else:
            groups[o.name] = 'body'
    for o in objs:
        mw = o.matrix_world.copy()
        o.parent = None
        o.matrix_world = mw
        o['grp'] = groups[o.name]
    # 删掉所有空物体（Armor/Staff/MonkeyRoot...）
    for o in list(bpy.data.objects):
        if o.type == 'EMPTY':
            bpy.data.objects.remove(o, do_unlink=True)
    return objs


def deselect_all():
    for o in bpy.context.selected_objects:
        o.select_set(False)


def join(objs, name):
    deselect_all()
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    out = bpy.context.view_layer.objects.active
    out.name = name
    out.data.name = name
    # 应用修改器（裙子的 solidify）与变换
    for m in list(out.modifiers):
        try:
            bpy.ops.object.modifier_apply(modifier=m.name)
        except Exception as e:
            print('[rig] modifier apply skip', m.name, e)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return out


def bind(obj, rig):
    mod = obj.modifiers.new('Armature', 'ARMATURE')
    mod.object = rig
    mod.use_vertex_groups = True
    obj.parent = rig


# ------------------------------------------------------------------ 动作
AX = {'X': Vector((1, 0, 0)), 'Y': Vector((0, 1, 0)), 'Z': Vector((0, 0, 1))}
ANIM_BONES = [
    'pelvis', 'spine', 'chest', 'head',
    'upperarm.L', 'forearm.L', 'hand.L', 'upperarm.R', 'forearm.R', 'hand.R',
    'thigh.L', 'shin.L', 'foot.L', 'thigh.R', 'shin.R', 'foot.R',
    'tail1', 'tail2', 'tail3', 'feather.L', 'feather.R',
]


def key_rot(rig, bone, frame, rots):
    """rots: [('Y', angle), ('X', angle)...] —— 绕骨架空间轴旋转该骨骼（相对静止姿态）"""
    pb = rig.pose.bones[bone]
    pb.rotation_mode = 'QUATERNION'
    M = pb.bone.matrix_local.to_3x3()
    R = Matrix.Identity(3)
    for ax, ang in rots:
        R = Matrix.Rotation(ang, 3, AX[ax]) @ R
    local = M.inverted() @ R @ M
    pb.rotation_quaternion = local.to_quaternion()
    pb.keyframe_insert('rotation_quaternion', frame=frame)


def make_action(rig, name, frames, pose_fn):
    """pose_fn(t) -> {bone: [('Y', angle), ...]}；t∈[0,1]"""
    if rig.animation_data is None:
        rig.animation_data_create()
    act = bpy.data.actions.new(name)
    act.use_fake_user = True
    rig.animation_data.action = act
    for f in frames:
        t = (f - 1) / max(1, frames[-1] - 1)
        pose = pose_fn(t)
        for b in ANIM_BONES:
            key_rot(rig, b, f, pose.get(b, []))
    return act


def _sm(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def _mix(a: float, b: float, k: float) -> float:
    return a + (b - a) * k


def _blend(a: dict, b: dict, k: float) -> dict:
    return {key: _mix(a[key], b[key], k) for key in a}


def clips(rig):
    TAU = math.tau

    # ---- Idle：呼吸 + 尾巴摆动 + 持棒（2.0s 循环）
    def pose_idle(t):
        s = math.sin(TAU * t)
        s2 = math.sin(TAU * 2 * t)
        return {
            'pelvis': [('Y', 0.03 * s)],
            'spine': [('Y', 0.03 + 0.035 * s)],
            'chest': [('Y', 0.02 + 0.03 * s), ('Z', 0.04 * s)],
            'head': [('Y', -0.04 - 0.04 * s), ('Z', 0.06 * s)],
            'upperarm.L': [('Y', 0.08 + 0.07 * s), ('X', 0.08)],
            'forearm.L': [('Y', -0.30 - 0.08 * s)],
            'upperarm.R': [('Y', -0.30 - 0.05 * s)],
            'forearm.R': [('Y', -0.45 - 0.05 * s)],
            'thigh.L': [('Y', 0.03 * s)], 'thigh.R': [('Y', -0.03 * s)],
            'shin.L': [('Y', 0.03)], 'shin.R': [('Y', 0.03)],
            'tail1': [('Y', 0.14 * s), ('Z', 0.16 * s2)],
            'tail2': [('Y', 0.20 * s2), ('Z', 0.18 * s)],
            'tail3': [('Y', 0.28 * math.sin(TAU * 2 * t + 0.8))],
            'feather.L': [('Y', 0.08 * s)], 'feather.R': [('Y', 0.08 * s)],
        }
    make_action(rig, 'Idle', [1, 7, 13, 19, 25, 31, 37, 43, 49], pose_idle)

    # ---- Run：0.5s 循环（12 帧）—— 大步幅 + 胸腔扭转 + 明显摆臂
    def pose_run(t):
        s = math.sin(TAU * t)
        c = math.cos(TAU * t)
        sw = 1.18 * s
        return {
            'pelvis': [('Y', 0.10), ('Z', 0.10 * s)],
            'spine': [('Y', 0.20 + 0.03 * c), ('Z', -0.10 * s)],
            'chest': [('Y', 0.06), ('Z', -0.18 * s)],
            'head': [('Y', -0.22), ('Z', 0.12 * s)],
            'thigh.L': [('Y', -sw)], 'thigh.R': [('Y', sw)],
            'shin.L': [('Y', 1.25 * max(0.0, -s) + 0.15)],
            'shin.R': [('Y', 1.25 * max(0.0, s) + 0.15)],
            'foot.L': [('Y', -0.30 * s)], 'foot.R': [('Y', 0.30 * s)],
            'upperarm.L': [('Y', 0.85 * s), ('X', 0.10)],
            'forearm.L': [('Y', -0.75 - 0.20 * s)],
            'upperarm.R': [('Y', -0.85 * s - 0.20), ('X', -0.10)],
            'forearm.R': [('Y', -0.60 - 0.15 * s)],
            'tail1': [('Y', -0.22 + 0.12 * math.sin(TAU * 2 * t))],
            'tail2': [('Y', 0.16 * math.sin(TAU * 2 * t + 0.6))],
            'tail3': [('Y', 0.24 * math.sin(TAU * 2 * t + 1.2))],
            'feather.L': [('Y', -0.24 + 0.08 * c)], 'feather.R': [('Y', -0.24 + 0.08 * c)],
        }
    make_action(rig, 'Run', list(range(1, 14, 2)), pose_run)

    # ---- Jump：起跳收腿（双膝上提 + 双臂上举 + 身体微后仰）
    def pose_jump(t):
        k = math.sin(math.pi * min(1.0, t * 1.05))
        return {
            'pelvis': [('Y', -0.08 * k)],
            'spine': [('Y', -0.12 * k)],
            'chest': [('Y', -0.06 * k)],
            'head': [('Y', 0.10 * k)],
            'thigh.L': [('Y', -1.05 * k)], 'thigh.R': [('Y', -0.50 * k)],
            'shin.L': [('Y', 1.55 * k)], 'shin.R': [('Y', 0.95 * k)],
            'foot.L': [('Y', -0.35 * k)], 'foot.R': [('Y', -0.25 * k)],
            'upperarm.L': [('Y', -2.20 * k), ('X', 0.30 * k)],
            'forearm.L': [('Y', -0.55 * k)],
            'upperarm.R': [('Y', -2.00 * k), ('X', -0.25 * k)],
            'forearm.R': [('Y', -0.50 * k)],
            'tail1': [('Y', 0.45 * k)], 'tail2': [('Y', 0.35 * k)], 'tail3': [('Y', 0.30 * k)],
            'feather.L': [('Y', 0.40 * k)], 'feather.R': [('Y', 0.40 * k)],
        }
    make_action(rig, 'Jump', [1, 3, 5, 7], pose_jump)

    # ---- Fall：下落（双臂张开上举、双腿后拖、尾巴上扬）
    def pose_fall(t):
        s = math.sin(TAU * t)
        return {
            'pelvis': [('Y', -0.10)],
            'spine': [('Y', -0.18)],
            'head': [('Y', 0.16)],
            'thigh.L': [('Y', 0.35 + 0.06 * s)], 'thigh.R': [('Y', -0.40 + 0.06 * s)],
            'shin.L': [('Y', 0.70)], 'shin.R': [('Y', 1.05)],
            'foot.L': [('Y', 0.35)], 'foot.R': [('Y', 0.25)],
            'upperarm.L': [('Y', -1.85 - 0.10 * s), ('X', 1.05)],
            'forearm.L': [('Y', -0.30)],
            'upperarm.R': [('Y', -1.60 + 0.10 * s), ('X', -1.00)],
            'forearm.R': [('Y', -0.25)],
            'tail1': [('Y', 0.55)], 'tail2': [('Y', 0.40 + 0.10 * s)], 'tail3': [('Y', 0.30 + 0.15 * s)],
            'feather.L': [('Y', 0.55 + 0.08 * s)], 'feather.R': [('Y', 0.55 + 0.08 * s)],
        }
    make_action(rig, 'Fall', [1, 4, 7, 10], pose_fall)

    # ---- Flip：筋斗云二段跳（下蹲蓄力 → 腾空团身 → 伸腿准备落地 → 落地缓冲）
    #      整体旋转不再整圈翻跟头（JS 只给一个小前倾），全靠四肢和身体姿态演
    BASE = dict(pelvis=0.0, spine=0.04, chestY=0.02, chestZ=0.0, headY=-0.03,
                thighL=0.0, thighR=0.0, shinL=0.05, shinR=0.05, footL=0.0, footR=0.0,
                armLY=0.06, armLX=0.08, armRY=-0.30, armRX=0.0, foreLY=-0.30, foreRY=-0.45,
                tail=0.0, feather=0.0)
    CROUCH = dict(pelvis=0.22, spine=0.30, chestY=0.18, chestZ=0.0, headY=-0.20,
                  thighL=-0.85, thighR=-0.80, shinL=1.15, shinR=1.10, footL=-0.35, footR=-0.35,
                  armLY=0.85, armLX=0.10, armRY=0.75, armRX=0.0, foreLY=-0.35, foreRY=-0.45,
                  tail=0.35, feather=0.30)
    TUCK = dict(pelvis=0.30, spine=0.40, chestY=0.26, chestZ=0.0, headY=-0.06,
                thighL=-1.45, thighR=-1.35, shinL=1.70, shinR=1.60, footL=-0.30, footR=-0.30,
                armLY=-1.15, armLX=0.50, armRY=-1.20, armRX=-0.50, foreLY=-1.05, foreRY=-1.05,
                tail=0.75, feather=0.85)
    EXTEND = dict(pelvis=-0.10, spine=-0.14, chestY=-0.10, chestZ=0.0, headY=0.14,
                  thighL=-0.55, thighR=-0.20, shinL=0.55, shinR=0.35, footL=0.25, footR=0.25,
                  armLY=-1.75, armLX=0.65, armRY=-1.55, armRX=-0.60, foreLY=-0.35, foreRY=-0.30,
                  tail=-0.30, feather=-0.25)
    LAND = dict(pelvis=0.18, spine=0.26, chestY=0.16, chestZ=0.0, headY=-0.16,
                thighL=-0.70, thighR=-0.65, shinL=0.95, shinR=0.90, footL=-0.30, footR=-0.30,
                armLY=0.45, armLX=0.30, armRY=0.35, armRX=-0.10, foreLY=-0.45, foreRY=-0.45,
                tail=0.30, feather=0.25)

    def rel(v):
        return {
            'pelvis': [('Y', v['pelvis'])],
            'spine': [('Y', v['spine'])],
            'chest': [('Y', v['chestY']), ('Z', v['chestZ'])],
            'head': [('Y', v['headY'])],
            'thigh.L': [('Y', v['thighL'])], 'thigh.R': [('Y', v['thighR'])],
            'shin.L': [('Y', v['shinL'])], 'shin.R': [('Y', v['shinR'])],
            'foot.L': [('Y', v['footL'])], 'foot.R': [('Y', v['footR'])],
            'upperarm.L': [('Y', v['armLY']), ('X', v['armLX'])],
            'upperarm.R': [('Y', v['armRY']), ('X', v['armRX'])],
            'forearm.L': [('Y', v['foreLY'])], 'forearm.R': [('Y', v['foreRY'])],
            'tail1': [('Y', v['tail'])], 'tail2': [('Y', v['tail'] * 0.85)], 'tail3': [('Y', v['tail'] * 0.7)],
            'feather.L': [('Y', v['feather'])], 'feather.R': [('Y', v['feather'])],
        }

    def pose_flip(t):
        if t < 0.22:
            v = _blend(BASE, CROUCH, _sm(t / 0.22))
        elif t < 0.46:
            v = _blend(CROUCH, TUCK, _sm((t - 0.22) / 0.24))
        elif t < 0.66:
            v = _blend(TUCK, EXTEND, _sm((t - 0.46) / 0.20))
        elif t < 0.86:
            v = _blend(EXTEND, LAND, _sm((t - 0.66) / 0.20))
        else:
            v = _blend(LAND, BASE, _sm((t - 0.86) / 0.14))
        return rel(v)
    make_action(rig, 'Flip', [1, 3, 5, 7, 9, 11, 13], pose_flip)

    # ---- Attack：举棒过顶 → 劈下 → 收势（带躯干扭转）
    HOLD = {'spine': 0.04, 'chestY': 0.02, 'chestZ': 0.0, 'headY': -0.03, 'headZ': 0.0,
            'armLY': 0.06, 'armRY': -0.30, 'foreLY': -0.30, 'foreRY': -0.45,
            'thighL': 0.0, 'thighR': 0.0, 'shinL': 0.0, 'shinR': 0.0,
            'tail': 0.0, 'feather': 0.0}
    WIND = {'spine': -0.34, 'chestY': -0.34, 'chestZ': -0.40, 'headY': 0.24, 'headZ': 0.26,
            'armLY': -0.75, 'armRY': 2.95, 'foreLY': -0.70, 'foreRY': -1.05,
            'thighL': -0.30, 'thighR': 0.24, 'shinL': 0.35, 'shinR': 0.30,
            'tail': 0.40, 'feather': 0.45}
    STRIKE = {'spine': 0.46, 'chestY': 0.40, 'chestZ': 0.44, 'headY': -0.20, 'headZ': -0.24,
              'armLY': 0.70, 'armRY': -0.80, 'foreLY': -0.20, 'foreRY': -0.30,
              'thighL': 0.22, 'thighR': -0.26, 'shinL': 0.22, 'shinR': 0.30,
              'tail': -0.45, 'feather': -0.35}

    def pose_attack(t):
        if t < 0.30:
            v = _blend(HOLD, WIND, _sm(t / 0.30))
        elif t < 0.55:
            v = _blend(WIND, STRIKE, 1 - (1 - (t - 0.30) / 0.25) ** 3)
        else:
            v = _blend(STRIKE, HOLD, _sm((t - 0.55) / 0.45))
        return {
            'pelvis': [('Y', 0.12 * v['spine'])],
            'spine': [('Y', v['spine'])],
            'chest': [('Y', v['chestY']), ('Z', v['chestZ'])],
            'head': [('Y', v['headY']), ('Z', v['headZ'])],
            'thigh.L': [('Y', v['thighL'])], 'thigh.R': [('Y', v['thighR'])],
            'shin.L': [('Y', v['shinL'])], 'shin.R': [('Y', v['shinR'])],
            'upperarm.L': [('Y', v['armLY']), ('X', 0.10)],
            'forearm.L': [('Y', v['foreLY'])],
            'upperarm.R': [('Y', v['armRY'])],
            'forearm.R': [('Y', v['foreRY'])],
            'tail1': [('Y', v['tail'])], 'tail2': [('Y', v['tail'] * 0.85)], 'tail3': [('Y', v['tail'] * 0.7)],
            'feather.L': [('Y', v['feather'])], 'feather.R': [('Y', v['feather'])],
        }
    make_action(rig, 'Attack', [1, 3, 4, 5, 6, 7, 8, 10, 12], pose_attack)

    # ---- Hurt：受击后仰（幅度加大 + 双臂前甩）
    def pose_hurt(t):
        k = math.sin(math.pi * min(1.0, t * 1.05))
        return {
            'pelvis': [('Y', -0.18 * k)],
            'spine': [('Y', -0.72 * k)],
            'chest': [('Y', -0.35 * k), ('Z', 0.25 * k)],
            'head': [('Y', 0.60 * k), ('Z', 0.20 * k)],
            'thigh.L': [('Y', -0.45 * k)], 'thigh.R': [('Y', -0.15 * k)],
            'shin.L': [('Y', 0.55 * k)], 'shin.R': [('Y', 0.45 * k)],
            'upperarm.L': [('Y', -1.15 * k), ('X', 0.55 * k)],
            'forearm.L': [('Y', -0.60 * k)],
            'upperarm.R': [('Y', -0.85 * k)],
            'forearm.R': [('Y', -0.55 * k)],
            'tail1': [('Y', 0.65 * k)], 'tail2': [('Y', 0.55 * k)], 'tail3': [('Y', 0.60 * k)],
            'feather.L': [('Y', 0.55 * k)], 'feather.R': [('Y', 0.55 * k)],
        }
    make_action(rig, 'Hurt', [1, 3, 5, 7, 8], pose_hurt)

    # ---- Dead：倒地前摊开（整体倒地旋转由 JS 的 group.rotation.z 做）
    def pose_dead(t):
        k = _sm(min(1.0, t * 1.6))
        return {
            'pelvis': [('Y', 0.10 * k)],
            'spine': [('Y', -0.22 * k)],
            'chest': [('Y', -0.12 * k)],
            'head': [('Y', 0.40 * k), ('Z', 0.25 * k)],
            'thigh.L': [('Y', -0.45 * k), ('X', 0.30 * k)], 'thigh.R': [('Y', 0.25 * k), ('X', -0.30 * k)],
            'shin.L': [('Y', 0.75 * k)], 'shin.R': [('Y', 0.45 * k)],
            'foot.L': [('Y', 0.30 * k)], 'foot.R': [('Y', 0.22 * k)],
            'upperarm.L': [('Y', -0.35 * k), ('X', 1.35 * k)],
            'forearm.L': [('Y', -0.30 * k)],
            'upperarm.R': [('Y', -0.20 * k), ('X', -1.30 * k)],
            'forearm.R': [('Y', -0.35 * k)],
            'tail1': [('Y', 0.45 * k)], 'tail2': [('Y', 0.55 * k)], 'tail3': [('Y', 0.35 * k)],
            'feather.L': [('Y', 0.55 * k)], 'feather.R': [('Y', 0.55 * k)],
        }
    make_action(rig, 'Dead', [1, 4, 8, 13], pose_dead)


# ------------------------------------------------------------------ 主流程
def build_rigged():
    """建模 + 骨架 + 蒙皮 + 合并，返回 (body, armor, staff, rig)"""
    BW.build()
    bpy.context.scene.render.fps = FPS
    objs = prep_meshes()
    defs = bone_defs()

    for o in objs:
        g = o['grp']
        if g == 'body':
            assign_weights(o, candidates_for(o.name), defs)
        elif g == 'armor':
            assign_weights(o, armor_candidates(o.name), defs)
        else:
            vg = o.vertex_groups.new(name='staff')
            vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')

    names = {'body': [], 'armor': [], 'staff': []}
    for o in objs:
        names[o['grp']].append(o.name)

    def pick(g):
        return [bpy.data.objects[n] for n in names[g]]

    body = join(pick('body'), 'WukongBody')
    armor = join(pick('armor'), 'WukongArmor')
    staff = join(pick('staff'), 'WukongStaff')

    rig = build_armature()
    for o in (body, armor, staff):
        bind(o, rig)
    return body, armor, staff, rig


def main():
    body, armor, staff, rig = build_rigged()
    clips(rig)
    # 导出前把 action 清空，避免 Rest/Idle 混乱
    rig.animation_data.action = None
    for pb in rig.pose.bones:
        pb.rotation_quaternion = (1, 0, 0, 0)
        pb.location = (0, 0, 0)

    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    deselect_all()
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB, export_format='GLB', use_selection=False,
        export_apply=False, export_yup=True,
        export_animations=True, export_animation_mode='ACTIONS',
        export_anim_slide_to_zero=True, export_skins=True,
        export_cameras=False, export_lights=False,
    )
    tri = 0
    for o in (body, armor, staff):
        o.data.calc_loop_triangles()
        tri += len(o.data.loop_triangles)
    print(f'[rig_wukong] exported {OUT_GLB} ({os.path.getsize(OUT_GLB) / 1024:.0f} KB, {tri} tris, actions={[a.name for a in bpy.data.actions]})')


if __name__ == '__main__':
    main()
