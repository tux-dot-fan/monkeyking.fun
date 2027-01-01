"""生成 Blender 源文件（给美术细化用）

和导出的成品 glb 的区别：
- 身体 / 护甲 / 金箍棒 **按部件拆成独立网格**（腿、脚、手、头、尾巴…各自一个物体），
  方便单独选中/雕刻/改权重；每个物体都绑定 Armature + 顶点组（蒙皮不变）
- 8 个动作全部挂在 Rig 的 **NLA 轨道** 上（Idle 同时是当前激活 Action），
  在 NLA 编辑器 / Action 编辑器里都能直接看到 8 个 clip
- 物体名统一前缀 WukongBody_ / WukongArmor_ / WukongStaff_，
  从这里直接导出 glb 也能被游戏认出（护甲/金箍棒显隐按前缀匹配）

运行: bpy python tools/blender/make_blend.py <out.blend>
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import bpy
import build_wukong as BW
import rig_wukong as RW

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/wukong-source.blend'

BW.build()
bpy.context.scene.render.fps = RW.FPS
bpy.context.view_layer.update()
objs = RW.prep_meshes()
defs = RW.bone_defs()

# ---- 权重（和导出版本完全一致）----
for o in objs:
    g = o['grp']
    if g == 'body':
        RW.assign_weights(o, RW.candidates_for(o.name), defs)
    elif g == 'armor':
        RW.assign_weights(o, RW.armor_candidates(o.name), defs)
    else:
        vg = o.vertex_groups.new(name='staff')
        vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')

# ---- 骨架 ----
rig = RW.build_armature()

# ---- 分部件：改名 + 分集合 + 加 Armature 修改器 ----
prefix = {'body': 'WukongBody', 'armor': 'WukongArmor', 'staff': 'WukongStaff'}
colls = {}
for g, cname in (('body', '悟空 · 身体部件'), ('armor', '悟空 · 护甲'), ('staff', '悟空 · 金箍棒')):
    c = bpy.data.collections.new(cname)
    bpy.context.scene.collection.children.link(c)
    colls[g] = c
c_rig = bpy.data.collections.new('悟空 · 骨架 Rig')
bpy.context.scene.collection.children.link(c_rig)
for c in list(rig.users_collection):
    c.objects.unlink(rig)
c_rig.objects.link(rig)

RW.deselect_all()
for o in objs:
    g = o['grp']
    for c in list(o.users_collection):
        c.objects.unlink(o)
    colls[g].objects.link(o)
    o.name = f"{prefix[g]}_{o.name}"
    o.data.name = o.name
    # 应用非骨架修改器（如裙子的 Solidify）
    for md in list(o.modifiers):
        if md.type != 'ARMATURE':
            try:
                bpy.context.view_layer.objects.active = o
                bpy.ops.object.modifier_apply(modifier=md.name)
            except Exception as e:
                print('[make_blend] modifier apply skip', md.name, e)
    md = o.modifiers.new('Armature', 'ARMATURE')
    md.object = rig
    md.use_vertex_groups = True
    o.parent = rig

# ---- 8 个动作：全部推到 NLA 轨道，Idle 作为当前激活 Action ----
RW.clips(rig)
ad = rig.animation_data
idle = bpy.data.actions.get('Idle')
ad.action = idle
if hasattr(ad, 'action_slot') and len(idle.slots):
    ad.action_slot = idle.slots[0]
for a in sorted(bpy.data.actions, key=lambda x: x.name):
    if a.name == 'Idle':
        continue
    tr = ad.nla_tracks.new()
    tr.name = a.name
    st = tr.strips.new(a.name, 1, a)
    if hasattr(st, 'action_slot') and len(a.slots):
        try:
            st.action_slot = a.slots[0]
        except Exception as e:
            print('[make_blend] strip slot', e)

sc = bpy.context.scene
sc.frame_start = 1
sc.frame_end = 49
sc.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=out)
print(f'[make_blend] saved {out} ({os.path.getsize(out) // 1024} KB)')
print('[make_blend] objects:', len(bpy.data.objects), 'actions:', [a.name for a in bpy.data.actions],
      'nla:', [t.name for t in ad.nla_tracks])
