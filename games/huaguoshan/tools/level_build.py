#!/usr/bin/env python3
"""美猴王 · 花果山 —— 关卡编译器（生成 js/levels.js）

用法:
    python3 tools/level_build.py            # 重新生成 js/levels.js
    python3 tools/level_build.py --preview  # 同时打印 ASCII 地图

每关 = 一张 18 行 ASCII 网格 + 实体列表：
    ' ' 空气   '#' 岩石   'G' 草地（顶面）   '=' 单向木板
    '^' 尖刺   '~' 水（即死）
实体: player / walker(小妖) / flyer(蝙蝠精) / peach(仙桃) / jade(灵石) / heart(仙露)
      crate(木箱,可打碎) / checkpoint(存档点) / goal(水帘洞) / sign(路牌,zh+en)
      mover(移动云台) / tree / bamboo / rock(装饰)
设计约束: 单跳 83px（垂直只能跨 2 格=64px）；满跳水平 ~145px；2 格高平台水平容错 ~107px
"""
import json
import os
import sys


class Level:
    def __init__(self, w, h=18):
        self.w, self.h = w, h
        self.grid = [[' '] * w for _ in range(h)]
        self.ents = []

    def fill(self, x0, x1, y0, y1, ch):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                if 0 <= x < self.w and 0 <= y < self.h:
                    self.grid[y][x] = ch

    def ground(self, x0, x1, top, mat='G'):
        self.fill(x0, x1, top, top, mat)
        self.fill(x0, x1, top + 1, self.h - 1, '#')

    def plat(self, x, y, w):
        self.fill(x, x + w - 1, y, y, '=')

    def spikes(self, x, y, w):
        self.fill(x, x + w - 1, y, y, '^')

    def water(self, x0, x1, top):
        self.fill(x0, x1, top, self.h - 1, '~')

    def ent(self, t, x, y, **kw):
        d = {'type': t, 'x': x, 'y': y}
        d.update(kw)
        self.ents.append(d)

    def data(self):
        assert all(len(r) == self.w for r in self.grid), 'row width mismatch'
        return {'width': self.w, 'height': self.h,
                'tiles': [''.join(r) for r in self.grid], 'entities': self.ents}


def sign(L, x, y, zh, en):
    L.ent('sign', x, y, text={'zh': zh, 'en': en})


def npc(L, x, y, variant, zh=None, en=None, voice=None):
    kw = {'variant': variant}
    if zh:
        kw['lines'] = {'zh': zh, 'en': en}
    if voice:
        kw['voice'] = voice
    L.ent('npc', x, y, **kw)


# ============================================================
#  第一关 · 水帘洞（教学 + 平台攀爬）
# ============================================================
def build_l1():
    L = Level(160)
    L.ground(0, 24, 14)
    L.ent('player', 2, 13)
    sign(L, 3, 13, '← → 移动', '← →\nMove')
    sign(L, 8, 13, '空格 跳跃\n（筋斗云以后再学）', 'Space = jump\n(cloud later)')
    sign(L, 13, 13, 'J 出拳砸木箱', 'J = punch a crate')
    L.ent('peach', 16, 12); L.ent('peach', 17, 12)
    npc(L, 5, 13, 'elder', '石猴兄弟，跟我们到涧边玩耍罢！听说那瀑布后头，藏着个洞天福地呢。', 'Come bathe with us by the stream, brother! They say a blessed cave hides behind the waterfall.', voice='npc_elder')
    L.ent('tree', 20, 13); L.ent('bamboo', 21, 13); L.ent('rock', 19, 13)
    L.water(25, 27, 16); L.plat(26, 12, 3); L.ent('peach', 26, 10)
    L.ground(28, 47, 14)
    L.ent('crate', 35, 13); L.ent('crate', 36, 13)
    L.spikes(38, 13, 1)
    L.ent('peach', 40, 10)
    sign(L, 42, 13, '井绳可荡\n深涧要跳准', 'Leap the gorges\none at a time')
    L.ent('checkpoint', 44, 13)
    L.water(48, 59, 16)
    L.plat(49, 12, 3); L.plat(53, 10, 3); L.plat(57, 8, 3)
    L.ent('peach', 50, 11); L.ent('peach', 54, 9); L.ent('peach', 58, 7)
    L.ground(60, 70, 10)
    L.ent('tree', 61, 9)
    L.ent('crate', 63, 9); L.ent('crate', 64, 9)
    L.ground(71, 79, 12)
    L.spikes(74, 11, 1); L.ent('peach', 77, 11)
    L.ground(80, 84, 14)
    L.ent('checkpoint', 82, 13)
    L.water(85, 92, 16)
    L.ent('mover', 85, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 88, 9); L.ent('peach', 89, 9)
    L.ground(93, 99, 14)
    L.ground(100, 105, 14)
    L.ground(106, 107, 12)
    L.ground(108, 111, 14)
    L.ground(112, 113, 12)
    L.ground(114, 119, 14)
    L.ent('crate', 106, 11); L.ent('crate', 107, 11)
    L.spikes(109, 13, 1)
    L.ground(120, 126, 14)
    L.ent('checkpoint', 122, 13)
    L.water(127, 131, 16)
    L.plat(128, 12, 3)
    L.ent('peach', 129, 11); L.ent('peach', 130, 11)
    L.ground(132, 139, 12)
    L.ground(140, 159, 14)
    npc(L, 148, 13, 'kid_cheer', '谁敢跳进去，谁就是咱们的大王！', 'Whoever dares to leap through shall be our king!', voice='npc_kid1')
    npc(L, 150, 13, 'kid')
    sign(L, 152, 13, '水帘洞\n就在前面！', 'The Water Curtain\nCave is ahead!')
    L.ent('tree', 155, 13); L.ent('goal', 157, 13)
    # 去妖后补回被连带删掉的收集物 / 装饰
    L.ent('jade', 56, 7); L.ent('jade', 69, 9); L.ent('jade', 113, 10)
    L.ent('peach', 116, 12); L.ent('bamboo', 98, 13); L.ent('tree', 138, 11)
    L.ent('bamboo', 141, 13); L.ent('crate', 142, 13); L.ent('heart', 147, 11)
    return L


# ============================================================
#  第二关 · 漂洋过海 · 灵台方寸山（海滩 → 竹筏渡海 → 山道 → 斜月三星洞）
#  这一段还没有金箍棒 / 披挂 / 筋斗云
# ============================================================
def build_l2():
    L = Level(155)
    # --- A 海滩起点 ---
    L.ground(0, 14, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, '← → 移动 · 空格 跳跃', '← → move\nSpace = jump')
    npc(L, 6, 13, 'kid', '大王，竹筏扎好啦！', 'The raft is ready, my king!')
    L.ent('peach', 9, 12); L.ent('peach', 10, 12); L.ent('peach', 12, 11); L.ent('peach', 13, 11)
    sign(L, 12, 13, '竹筏会漂\n看准了再跳', 'Rafts drift —\ntime your jump')
    L.ent('rock', 1, 13); L.ent('bamboo', 8, 13)
    # --- B 渡海：一串竹筏（与沙滩同高，跳过去就行）+ 礁石 ---
    L.water(15, 47, 16)
    L.plat(16, 14, 4)     # 竹筏 1
    L.ent('peach', 17, 12); L.ent('peach', 18, 12)
    L.plat(22, 14, 4)     # 竹筏 2
    L.ent('peach', 23, 12)
    L.plat(28, 14, 4)     # 竹筏 3
    L.ent('peach', 30, 12)
    L.plat(34, 14, 4)     # 竹筏 4
    L.ent('peach', 35, 12); L.ent('peach', 36, 12)
    L.plat(40, 14, 4)     # 竹筏 5
    L.ent('crate', 41, 13); L.ent('peach', 42, 12)
    L.plat(45, 14, 3)     # 靠岸的浅滩
    # --- C 上岸：山脚 ---
    L.ground(48, 62, 14)
    L.ent('checkpoint', 50, 13)
    npc(L, 53, 13, 'woodcutter', '你要寻仙？这山便是灵台方寸山，山上有座斜月三星洞。', 'Seeking immortals? This is Spirit Terrace Mountain. The Cave of the Slanting Moon lies above.', voice='npc_wood')
    L.ent('peach', 57, 12); L.ent('peach', 58, 12); L.ent('crate', 60, 13)
    sign(L, 61, 13, '灵台方寸山', 'Spirit Terrace Mountain')
    L.ent('tree', 56, 13); L.ent('rock', 63, 13)
    # --- D 山道 ---
    L.ground(63, 74, 13)
    L.spikes(67, 12, 1); L.ent('peach', 70, 12); L.ent('checkpoint', 72, 12)
    L.ent('bamboo', 65, 12)
    L.ground(75, 84, 12)
    L.ent('crate', 78, 11); L.spikes(81, 11, 1); L.ent('peach', 83, 10)
    L.ent('peach', 76, 10); L.ent('peach', 77, 10)
    L.ent('tree', 80, 11)
    L.ground(85, 92, 10)
    L.ent('jade', 88, 9); L.ent('peach', 90, 9); L.ent('peach', 91, 9)
    L.ground(93, 104, 10)
    L.spikes(96, 9, 1); L.ent('peach', 99, 9); L.ent('peach', 100, 9); L.ent('crate', 102, 9)
    L.ent('peach', 94, 8)
    L.ent('bamboo', 98, 9)
    L.ground(105, 110, 8)
    L.ent('checkpoint', 107, 7)
    L.ground(111, 116, 6)
    L.ent('peach', 113, 5); L.ent('peach', 114, 5)
    # --- E 山顶：斜月三星洞 ---
    L.ground(117, 154, 6)
    L.ent('crate', 120, 5); L.spikes(123, 5, 1); L.ent('peach', 126, 5)
    L.ent('peach', 118, 4)
    npc(L, 130, 5, 'sage', '你从东胜神洲来？进来罢。', 'You come from the Eastern Continent? Come in.', voice='npc_sage')
    L.ent('jade', 133, 5); L.ent('heart', 136, 5)
    L.ent('tree', 140, 5); L.ent('bamboo', 145, 5)
    sign(L, 147, 5, '斜月三星洞', 'Cave of the\nSlanting Moon')
    L.ent('goal', 150, 5)
    L.ent('rock', 152, 5)
    return L


# ============================================================
#  第二关 · 东海龙宫（水下外景：珊瑚、海胆、龟背云台、水晶宫）
#  这一段还没有金箍棒 / 披挂 —— 只有筋斗云（二段跳）+ 空手出拳
# ============================================================
def build_l3():
    L = Level(150)
    # A 海床起点
    L.ground(0, 20, 14)
    L.ent('player', 2, 13)
    sign(L, 3, 13, '← → 移动\n空格 跳跃', 'Move ← →\nSpace = jump')
    npc(L, 5, 13, 'turtle', '大圣请随我来，龙王正在水晶宫里相候！', 'Please follow me, Great Sage. The Dragon King awaits in the crystal palace!', voice='npc_turtle')
    L.ent('peach', 9, 12); L.ent('peach', 10, 12)
    L.ent('crate', 12, 13)
    sign(L, 14, 13, '空中再按空格\n= 筋斗云', 'Press again\nin the air\n= cloud jump')
    L.ent('walker', 17, 13)
    # B 珊瑚台地
    L.ground(21, 42, 13)
    L.plat(24, 11, 3); L.ent('peach', 25, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 32, 12)
    L.spikes(35, 12, 1)
    L.ent('peach', 38, 12)
    L.ent('checkpoint', 40, 12)
    # C 深海裂隙 + 移动龟背
    L.water(43, 49, 16)
    L.ent('mover', 44, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 46, 10); L.ent('peach', 47, 10)
    L.ent('flyer', 46, 8)
    # D 珊瑚林
    L.ground(50, 70, 12)
    L.ent('walker', 54, 11)
    L.plat(57, 10, 3); L.ent('jade', 58, 8)
    L.ent('flyer', 61, 8)
    L.spikes(63, 11, 1)
    L.ent('crate', 66, 11); L.ent('crate', 67, 11)
    L.ent('peach', 69, 10)
    # E 下潜 + 第二道裂隙
    L.ground(71, 78, 14)
    L.ent('checkpoint', 74, 13)
    L.water(79, 86, 16)
    L.plat(80, 12, 3)
    L.plat(84, 12, 3)
    L.ent('peach', 81, 10); L.ent('peach', 85, 10)
    # F 水母回廊
    L.ground(87, 104, 14)
    L.ent('flyer', 90, 9); L.ent('flyer', 95, 7)
    L.ent('walker', 93, 13)
    L.plat(97, 11, 3); L.ent('peach', 98, 9)
    L.ent('crate', 101, 13)
    L.ent('flyer', 103, 8)
    L.ent('checkpoint', 104, 13)
    # G 上浮台阶
    L.water(105, 112, 16)
    L.plat(106, 12, 3)
    L.plat(110, 10, 3)
    L.ent('peach', 107, 10); L.ent('jade', 111, 8)
    L.ent('flyer', 109, 7)
    # H 水晶宫台基
    L.ground(113, 118, 12)
    L.ground(119, 124, 10)
    L.ent('walker', 115, 11)
    L.ent('crate', 117, 11)
    L.ent('peach', 121, 9)
    # I 宫前大道
    L.ground(125, 149, 12)
    L.ent('walker', 128, 11)
    L.ent('walker', 132, 11)
    L.ent('heart', 130, 10)
    L.ent('crate', 134, 11)
    npc(L, 137, 11, 'turtle', '水晶宫就在前面！大圣当心海胆和礁石！', 'The crystal palace is just ahead! Mind the sea urchins and the reefs!', voice='npc_turtle2')
    L.spikes(139, 11, 1)
    L.ent('jade', 143, 10)
    sign(L, 141, 11, '水晶宫到了！\n龙王在里面', 'The Crystal Palace\nThe King is in')
    L.ent('goal', 146, 11)
    # 海底装饰（树→海草，竹→珊瑚，石→礁石）
    L.ent('tree', 14, 13); L.ent('bamboo', 18, 13); L.ent('rock', 19, 13)
    L.ent('bamboo', 22, 12); L.ent('tree', 27, 12); L.ent('rock', 40, 12)
    L.ent('tree', 52, 11); L.ent('bamboo', 68, 11)
    L.ent('tree', 73, 13); L.ent('bamboo', 77, 13)
    L.ent('bamboo', 89, 13); L.ent('tree', 99, 13)
    L.ent('bamboo', 126, 11); L.ent('tree', 131, 11); L.ent('rock', 149, 11)
    L.ent('bamboo', 148, 11)
    return L


LEVELS_META = [
    {'id': 'l1', 'chapter': 'ch1', 'name': {'zh': '第一关 · 水帘洞', 'en': 'Level 1 · The Water Curtain Cave'},
     'theme': 'mountain',
     'rank': [5600, 4300, 2900],
     'reward': ['item.title'],
     'form': {'id': 'stone', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '石猴', 'en': 'Stone Monkey'}}},
    {'id': 'l2', 'chapter': 'ch1', 'name': {'zh': '第二关 · 漂洋过海', 'en': 'Level 2 · Across the Sea'},
     'theme': 'sea',
     'rank': [6200, 4600, 3200],
     'reward': ['item.72', 'item.cloud'],
     'form': {'id': 'seeker', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '寻道的美猴王', 'en': 'The Seeker'}}},
    {'id': 'l3', 'chapter': 'ch2', 'name': {'zh': '第三关 · 东海龙宫', 'en': 'Level 3 · The Dragon Palace'},
     'theme': 'underwater',
     'rank': [6800, 5000, 3400],
     'reward': ['item.staff', 'item.armor'],
     'form': {'id': 'cloud', 'armor': False, 'staff': False, 'cloud': True,
              'name': {'zh': '美猴王', 'en': 'Handsome Monkey King'}}},
]


def main():
    builders = [build_l1, build_l2, build_l3]
    levels = []
    for meta, fn in zip(LEVELS_META, builders):
        L = fn()
        if '--preview' in sys.argv:
            print('==== %s ====' % meta['id'])
            for i, r in enumerate(L.data()['tiles']):
                print('%2d %s' % (i, r.rstrip()))
        d = dict(meta)
        d.update(L.data())
        levels.append(d)

    jsdir = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'levels')
    out = ''
    for lv in levels:
        folder = os.path.join(jsdir, lv['id'])
        os.makedirs(folder, exist_ok=True)
        out = os.path.join(folder, 'level.js')
        with open(out, 'w') as f:
            f.write('// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）\n')
            f.write('export const LEVEL = ' + json.dumps(lv, ensure_ascii=False, indent=1) + ';\n')
    from collections import Counter
    for lv in levels:
        print(lv['id'], lv['width'], 'x', lv['height'], dict(Counter(e['type'] for e in lv['entities'])))
    print('wrote per-level level.js into', jsdir)


if __name__ == '__main__':
    main()
