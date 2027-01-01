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
        'tail1': ((-0.20, 0, 0.89), (-0.42, 0, 0.96), 'pelvis'),
        'tail2': ((-0.42, 0, 0.96), (-0.56, 0, 1.18), 'tail1'),
        'tail3': ((-0.56, 0, 1.18), (-0.38, 0, 1.46), 'tail2'),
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
def candidates_for(name: str):
    s = 'L' if name.endswith('L') else ('R' if name.endswith('R') else '')
    if name == 'Torso':
        return ['pelvis', 'spine', 'chest']
    if name == 'Belly':
        return ['spine', 'chest']
    if name == 'Neck':
        return ['chest', 'head']
    if name.startswith('Scarf'):
        return ['chest']
    if name == 'TailMesh':
        return ['tail1', 'tail2', 'tail3']
    if s:
        if name.startswith(('Shoulder', 'UpperArm')):
            return ['chest', f'upperarm.{s}']
        if name.startswith('ForearmMesh'):
            return [f'upperarm.{s}', f'forearm.{s}']
        if name.startswith(('Hand', 'Thumb')):
            return [f'forearm.{s}', f'hand.{s}']
        if name.startswith('ThighMesh'):
            return ['pelvis', f'thigh.{s}']
        if name.startswith('ShinMesh'):
            return [f'thigh.{s}', f'shin.{s}']
        if name.startswith('Boot'):
            return [f'shin.{s}', f'foot.{s}']
        if name.startswith(('Feather',)):
            return [f'feather.{s}']
    # 头部的所有零件（头骨/脸/眼/耳/毛/金箍）
    return ['head']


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


def clips(rig):
    TAU = math.tau

    # ---- Idle：呼吸 + 尾巴摆动 + 持棒
    def pose_idle(t):
        s = math.sin(TAU * t)
        s2 = math.sin(TAU * 2 * t)
        return {
            'spine': [('Y', 0.02 + 0.025 * s)],
            'chest': [('Y', 0.02 + 0.02 * s)],
            'head': [('Y', -0.04 - 0.03 * s), ('Z', 0.05 * s)],
            'upperarm.L': [('Y', 0.06 + 0.05 * s), ('X', 0.08)],
            'forearm.L': [('Y', -0.25 - 0.05 * s)],
            'upperarm.R': [('Y', -0.28 - 0.03 * s)],
            'forearm.R': [('Y', -0.42)],
            'thigh.L': [('Y', 0.02)], 'thigh.R': [('Y', -0.02)],
            'shin.L': [('Y', 0.03)], 'shin.R': [('Y', 0.03)],
            'tail1': [('Y', 0.10 * s), ('Z', 0.12 * s2)],
            'tail2': [('Y', 0.16 * s2), ('Z', 0.14 * s)],
            'tail3': [('Y', 0.22 * math.sin(TAU * 2 * t + 0.8))],
            'feather.L': [('Y', 0.05 * s)], 'feather.R': [('Y', 0.05 * s)],
        }
    make_action(rig, 'Idle', [1, 7, 13, 19, 25, 31, 37, 43, 49], pose_idle)

    # ---- Run：0.5s 循环（12 帧）
    def pose_run(t):
        s = math.sin(TAU * t)
        c = math.cos(TAU * t)
        sw = 0.90 * s
        return {
            'pelvis': [('Y', 0.10)],
            'spine': [('Y', 0.16 + 0.03 * c)],
            'chest': [('Y', 0.06)],
            'head': [('Y', -0.16)],
            'thigh.L': [('Y', -sw)], 'thigh.R': [('Y', sw)],
            'shin.L': [('Y', 0.95 * max(0.0, -s) + 0.12)],
            'shin.R': [('Y', 0.95 * max(0.0, s) + 0.12)],
            'foot.L': [('Y', -0.15 * s)], 'foot.R': [('Y', 0.15 * s)],
            'upperarm.L': [('Y', 0.55 * s), ('X', 0.06)],
            'forearm.L': [('Y', -0.65 - 0.15 * s)],
            'upperarm.R': [('Y', -0.55 * s - 0.25), ('X', -0.06)],
            'forearm.R': [('Y', -0.55 - 0.12 * s)],
            'tail1': [('Y', -0.18 + 0.10 * math.sin(TAU * 2 * t))],
            'tail2': [('Y', 0.12 * math.sin(TAU * 2 * t + 0.6))],
            'tail3': [('Y', 0.18 * math.sin(TAU * 2 * t + 1.2))],
            'feather.L': [('Y', -0.18 + 0.06 * c)], 'feather.R': [('Y', -0.18 + 0.06 * c)],
        }
    make_action(rig, 'Run', list(range(1, 14, 2)), pose_run)

    # ---- Jump：起跳收腿
    def pose_jump(t):
        k = math.sin(math.pi * min(1.0, t * 1.15))
        return {
            'spine': [('Y', -0.06)],
            'head': [('Y', -0.06)],
            'thigh.L': [('Y', -0.55 - 0.15 * k)], 'thigh.R': [('Y', -0.22 - 0.1 * k)],
            'shin.L': [('Y', 0.85 + 0.15 * k)], 'shin.R': [('Y', 0.55)],
            'foot.L': [('Y', 0.25)], 'foot.R': [('Y', 0.2)],
            'upperarm.L': [('Y', -1.05 * k), ('X', 0.35)],
            'forearm.L': [('Y', -0.55 * k)],
            'upperarm.R': [('Y', -0.95 * k)],
            'forearm.R': [('Y', -0.5 * k)],
            'tail1': [('Y', -0.35 * k)], 'tail2': [('Y', -0.15 * k)], 'tail3': [('Y', 0.2 * k)],
            'feather.L': [('Y', -0.30 * k)], 'feather.R': [('Y', -0.30 * k)],
        }
    make_action(rig, 'Jump', [1, 3, 5, 7], pose_jump)

    # ---- Fall：下落张开
    def pose_fall(t):
        s = math.sin(math.tau * t)
        return {
            'spine': [('Y', -0.14)],
            'head': [('Y', 0.12)],
            'thigh.L': [('Y', 0.20 + 0.05 * s)], 'thigh.R': [('Y', -0.22 + 0.05 * s)],
            'shin.L': [('Y', 0.45)], 'shin.R': [('Y', 0.65)],
            'foot.L': [('Y', 0.2)], 'foot.R': [('Y', 0.15)],
            'upperarm.L': [('Y', 0.45 + 0.06 * s), ('X', 0.7)],
            'forearm.L': [('Y', -0.35)],
            'upperarm.R': [('Y', -0.55), ('X', -0.6)],
            'forearm.R': [('Y', -0.45)],
            'tail1': [('Y', -0.45)], 'tail2': [('Y', -0.35)], 'tail3': [('Y', 0.15 + 0.1 * s)],
            'feather.L': [('Y', -0.5)], 'feather.R': [('Y', -0.5)],
        }
    make_action(rig, 'Fall', [1, 4, 7, 10], pose_fall)

    # ---- Flip：筋斗云团身
    def pose_flip(t):
        return {
            'spine': [('Y', 0.38)],
            'chest': [('Y', 0.22)],
            'head': [('Y', 0.25)],
            'thigh.L': [('Y', -1.15)], 'thigh.R': [('Y', -1.05)],
            'shin.L': [('Y', 1.25)], 'shin.R': [('Y', 1.15)],
            'foot.L': [('Y', 0.3)], 'foot.R': [('Y', 0.3)],
            'upperarm.L': [('Y', -0.95), ('X', 0.35)],
            'forearm.L': [('Y', -0.95)],
            'upperarm.R': [('Y', -0.9), ('X', -0.35)],
            'forearm.R': [('Y', -0.9)],
            'tail1': [('Y', 0.55)], 'tail2': [('Y', 0.5)], 'tail3': [('Y', 0.45)],
            'feather.L': [('Y', -0.7)], 'feather.R': [('Y', -0.7)],
        }
    make_action(rig, 'Flip', [1, 4, 7, 10, 12], pose_flip)

    # ---- Attack：挥棒（举棒 → 劈下 → 收）
    def pose_attack(t):
        hold = {
            'spine': [('Y', 0.04)], 'chest': [('Y', 0.02)], 'head': [('Y', -0.03)],
            'upperarm.L': [('Y', 0.06), ('X', 0.08)], 'forearm.L': [('Y', -0.25)],
            'upperarm.R': [('Y', -0.28)], 'forearm.R': [('Y', -0.42)],
            'tail1': [('Y', 0.0)], 'tail2': [('Y', 0.0)], 'tail3': [('Y', 0.0)],
        }
        if t < 0.30:  # 蓄力（往后上举）
            k = t / 0.30
            k = k * k * (3 - 2 * k)
            return {
                'spine': [('Y', 0.04 - 0.22 * k)], 'chest': [('Y', 0.02 - 0.25 * k)],
                'head': [('Y', -0.03 + 0.12 * k)],
                'upperarm.L': [('Y', 0.06 + 0.5 * k), ('X', 0.1)],
                'forearm.L': [('Y', -0.25 - 0.2 * k)],
                'upperarm.R': [('Y', -0.28 + 1.55 * k)],
                'forearm.R': [('Y', -0.42 - 0.35 * k)],
                'thigh.L': [('Y', -0.18 * k)], 'thigh.R': [('Y', 0.16 * k)],
                'shin.L': [('Y', 0.2 * k)], 'shin.R': [('Y', 0.22 * k)],
                'tail1': [('Y', 0.3 * k)], 'tail2': [('Y', 0.25 * k)], 'tail3': [('Y', 0.2 * k)],
                'feather.L': [('Y', 0.25 * k)], 'feather.R': [('Y', 0.25 * k)],
            }
        if t < 0.55:  # 劈下
            k = (t - 0.30) / 0.25
            k = 1 - (1 - k) ** 3
            return {
                'spine': [('Y', -0.18 + 0.42 * k)], 'chest': [('Y', -0.23 + 0.50 * k)],
                'head': [('Y', 0.09 - 0.20 * k)],
                'upperarm.L': [('Y', 0.56 - 0.85 * k), ('X', 0.1)],
                'forearm.L': [('Y', -0.45 + 0.2 * k)],
                'upperarm.R': [('Y', 1.27 - 2.30 * k)],
                'forearm.R': [('Y', -0.77 + 0.50 * k)],
                'thigh.L': [('Y', -0.18 + 0.34 * k)],
                'thigh.R': [('Y', 0.16 - 0.30 * k)],
                'shin.L': [('Y', 0.2)], 'shin.R': [('Y', 0.22)],
                'tail1': [('Y', 0.3 - 0.75 * k)], 'tail2': [('Y', 0.25 - 0.6 * k)], 'tail3': [('Y', 0.2 - 0.5 * k)],
                'feather.L': [('Y', 0.25 - 0.55 * k)], 'feather.R': [('Y', 0.25 - 0.55 * k)],
            }
        # 收势
        k = (t - 0.55) / 0.45
        k = k * k * (3 - 2 * k)
        return {
            'spine': [('Y', 0.24 * (1 - k) + 0.04 * k)],
            'chest': [('Y', 0.27 * (1 - k) + 0.02 * k)],
            'head': [('Y', -0.11 * (1 - k) - 0.03 * k)],
            'upperarm.L': [('Y', -0.29 * (1 - k) + 0.06 * k), ('X', 0.1)],
            'forearm.L': [('Y', -0.25)],
            'upperarm.R': [('Y', -1.03 * (1 - k) - 0.28 * k)],
            'forearm.R': [('Y', -0.27 * (1 - k) - 0.42 * k)],
            'thigh.L': [('Y', 0.16 * (1 - k))], 'thigh.R': [('Y', -0.14 * (1 - k))],
            'shin.L': [('Y', 0.2 * (1 - k))], 'shin.R': [('Y', 0.22 * (1 - k))],
            'tail1': [('Y', -0.45 * (1 - k))], 'tail2': [('Y', -0.35 * (1 - k))], 'tail3': [('Y', -0.3 * (1 - k))],
            'feather.L': [('Y', -0.3 * (1 - k))], 'feather.R': [('Y', -0.3 * (1 - k))],
        }
    make_action(rig, 'Attack', [1, 3, 4, 6, 7, 9, 10, 12], pose_attack)

    # ---- Hurt：受击后仰
    def pose_hurt(t):
        k = math.sin(math.pi * min(1.0, t * 1.05))
        return {
            'spine': [('Y', -0.42 * k)],
            'chest': [('Y', -0.25 * k)],
            'head': [('Y', 0.38 * k)],
            'thigh.L': [('Y', -0.25 * k)], 'thigh.R': [('Y', -0.1 * k)],
            'shin.L': [('Y', 0.35 * k)], 'shin.R': [('Y', 0.3 * k)],
            'upperarm.L': [('Y', 0.75 * k), ('X', 0.4 * k)],
            'forearm.L': [('Y', -0.45 * k)],
            'upperarm.R': [('Y', -0.2 + 0.5 * k)],
            'forearm.R': [('Y', -0.35 * k)],
            'tail1': [('Y', 0.45 * k)], 'tail2': [('Y', 0.4 * k)], 'tail3': [('Y', 0.45 * k)],
            'feather.L': [('Y', 0.35 * k)], 'feather.R': [('Y', 0.35 * k)],
        }
    make_action(rig, 'Hurt', [1, 3, 5, 7, 8], pose_hurt)

    # ---- Dead：倒地（后仰摊开，整体旋转由 JS 处理）
    def pose_dead(t):
        k = 1 - (1 - t) ** 2
        return {
            'spine': [('Y', -0.55 * k)],
            'chest': [('Y', -0.30 * k)],
            'head': [('Y', 0.5 * k)],
            'thigh.L': [('Y', -0.45 * k)], 'thigh.R': [('Y', 0.2 * k)],
            'shin.L': [('Y', 0.85 * k)], 'shin.R': [('Y', 0.35 * k)],
            'foot.L': [('Y', 0.25 * k)], 'foot.R': [('Y', 0.2 * k)],
            'upperarm.L': [('Y', 1.1 * k), ('X', 0.8 * k)],
            'forearm.L': [('Y', -0.5 * k)],
            'upperarm.R': [('Y', 0.4 * k), ('X', -0.7 * k)],
            'forearm.R': [('Y', -0.6 * k)],
            'tail1': [('Y', 0.5 * k)], 'tail2': [('Y', 0.6 * k)], 'tail3': [('Y', 0.4 * k)],
            'feather.L': [('Y', 0.5 * k)], 'feather.R': [('Y', 0.5 * k)],
        }
    make_action(rig, 'Dead', [1, 4, 8, 13], pose_dead)


# ------------------------------------------------------------------ 主流程
def main():
    BW.build()
    bpy.context.scene.render.fps = FPS
    objs = prep_meshes()
    defs = bone_defs()

    # 先按组算权重再 join
    for o in objs:
        g = o['grp']
        if g == 'body':
            assign_weights(o, candidates_for(o.name), defs)
        elif g == 'armor':
            vg = o.vertex_groups.new(name='chest')
            vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
        else:
            vg = o.vertex_groups.new(name='staff')
            vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')

    names = {'body': [], 'armor': [], 'staff': []}
    for o in objs:
        names[o['grp']].append(o.name)

    def pick(g):
        return [bpy.data.objects[n] for n in names[g]]

    body = join(pick('body'), 'WukongBody')
    names['armor'] = [n for n in names['armor']]
    armor = join(pick('armor'), 'WukongArmor')
    staff = join(pick('staff'), 'WukongStaff')

    rig = build_armature()
    for o in (body, armor, staff):
        bind(o, rig)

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
    tri = sum(len(o.data.loop_triangles) for o in (body, armor, staff) if (o.data.calc_loop_triangles() or True))
    print(f'[rig_wukong] exported {OUT_GLB} ({os.path.getsize(OUT_GLB) / 1024:.0f} KB, {tri} tris, actions={[a.name for a in bpy.data.actions]})')


if __name__ == '__main__':
    main()
