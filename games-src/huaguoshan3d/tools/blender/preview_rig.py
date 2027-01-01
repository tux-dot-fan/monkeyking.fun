"""
渲染带骨架模型与全部动作的预览图（用于人工验收）
运行: bpy python tools/blender/preview_rig.py /tmp/mkshot/rig
产出: model-*.png, anim-<Clip>.png (每个 clip 4 帧拼一张横向图)
"""
import bpy, os, sys, math
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_wukong as BW
import rig_wukong as RW

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mkshot/rig'


def setup_render():
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 10
    scene.cycles.use_denoising = True
    scene.render.image_settings.file_format = 'PNG'

    world = bpy.data.worlds.new('W')
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = BW.srgb('#b9c6d6')
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.9

    for nm, loc, energy, size in (('Key', (2.6, -3.0, 3.4), 300, 3.0),
                                  ('Fill', (-3.2, -1.6, 1.8), 120, 3.4),
                                  ('Rim', (-1.6, 3.4, 2.8), 200, 2.4)):
        ld = bpy.data.lights.new(nm, 'AREA')
        ld.energy = energy
        ld.size = size
        lo = bpy.data.objects.new(nm, ld)
        lo.location = loc
        bpy.context.collection.objects.link(lo)
        d = Vector((0, 0, 1.0)) - Vector(loc)
        lo.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

    bpy.ops.mesh.primitive_plane_add(size=14, location=(0, 0, 0))
    gnd = bpy.context.active_object
    gnd.data.materials.append(BW.mat('Ground', '#dfe6ee', 0.85))

    cam_data = bpy.data.cameras.new('Cam')
    cam_data.type = 'ORTHO'
    cam_data.ortho_scale = 3.4
    cam = bpy.data.objects.new('Cam', cam_data)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    return cam


def aim(cam, loc, target=(0, 0, 1.1)):
    cam.location = loc
    d = Vector(target) - Vector(loc)
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()


def render(path, res=(520, 620)):
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print('[preview]', path)


def main():
    os.makedirs(OUT, exist_ok=True)
    body, armor, staff, rig = RW.build_rigged()
    cam = setup_render()
    sc = bpy.context.scene

    # ---------- 模型静态视图（护甲开/关） ----------
    views = {'3q': (2.2, -2.6, 1.6), 'side': (0.05, -3.6, 1.15), 'back': (-2.4, -2.2, 1.6)}
    anim_only = '--anim-only' in sys.argv
    for armor_on in ((True, False) if not anim_only else ()):
        armor.hide_render = not armor_on
        for nm, loc in views.items():
            aim(cam, loc)
            cam.data.ortho_scale = 3.3
            render(os.path.join(OUT, f'model-{"armor" if armor_on else "noarmor"}-{nm}.png'))

    # ---------- 动作帧 ----------
    if '--model-only' in sys.argv:
        print('[preview] model-only done')
        return
    armor.hide_render = False  # 看动作时带护甲（真实游戏状态）
    if rig.animation_data is None:
        rig.animation_data_create()
    RW.clips(rig)
    for act in bpy.data.actions:
        rig.animation_data.action = act
        if hasattr(rig.animation_data, 'action_slot') and len(act.slots) > 0:
            try:
                rig.animation_data.action_slot = act.slots[0]
            except Exception as e:
                print('slot set fail', e)
        f0, f1 = int(act.frame_range[0]), int(act.frame_range[1])
        frames = [round(f0 + (f1 - f0) * k / 4) for k in range(5)]
        for idx, fr in enumerate(frames):
            sc.frame_set(int(fr))
            aim(cam, (0.05, -3.6, 1.2), (0.0, 0, 1.15))
            cam.data.ortho_scale = 3.3
            render(os.path.join(OUT, f'anim-{act.name}-{idx}.png'), res=(300, 380))
    print('[preview] done')


main()
