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
    sign(L, 13, 13, 'J 出拳打小妖', 'J = punch')
    L.ent('peach', 16, 12); L.ent('peach', 17, 12)
    npc(L, 5, 13, 'elder', '石猴兄弟，跟我们到涧边玩耍罢！听说那瀑布后头，藏着个洞天福地呢。', 'Come bathe with us by the stream, brother! They say a blessed cave hides behind the waterfall.', voice='npc_elder')
    L.ent('tree', 20, 13); L.ent('bamboo', 21, 13); L.ent('rock', 19, 13)
    L.water(25, 27, 16); L.plat(26, 12, 3); L.ent('peach', 26, 10)
    L.ground(28, 47, 14)
    L.ent('walker', 33, 13)
    L.ent('crate', 35, 13); L.ent('crate', 36, 13)
    L.spikes(38, 13, 1)
    L.ent('peach', 40, 10)
    sign(L, 42, 13, '踩妖怪头顶\n也能打败它', 'Stomp demons\nto beat them')
    L.ent('checkpoint', 44, 13)
    L.water(48, 59, 16)
    L.plat(49, 12, 3); L.plat(53, 10, 3); L.plat(57, 8, 3)
    L.ent('peach', 50, 11); L.ent('peach', 54, 9); L.ent('peach', 58, 7)
    L.ent('flyer', 52, 7); L.ent('jade', 56, 7)
    L.ground(60, 70, 10)
    L.ent('tree', 61, 9)
    L.ent('crate', 63, 9); L.ent('crate', 64, 9)
    L.ent('walker', 66, 9); L.ent('jade', 69, 9)
    L.ground(71, 79, 12)
    L.spikes(74, 11, 1); L.ent('peach', 77, 11)
    L.ground(80, 84, 14)
    L.ent('checkpoint', 82, 13)
    L.water(85, 92, 16)
    L.ent('mover', 85, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 88, 9); L.ent('peach', 89, 9)
    L.ent('flyer', 88, 7)
    L.ground(93, 99, 14)
    L.ent('walker', 96, 13); L.ent('bamboo', 98, 13)
    L.ground(100, 105, 14)
    L.ground(106, 107, 12)
    L.ground(108, 111, 14)
    L.ground(112, 113, 12)
    L.ground(114, 119, 14)
    L.ent('walker', 103, 13)
    L.ent('crate', 106, 11); L.ent('crate', 107, 11)
    L.spikes(109, 13, 1)
    L.ent('flyer', 110, 8); L.ent('jade', 113, 10); L.ent('peach', 116, 12)
    L.ground(120, 126, 14)
    L.ent('checkpoint', 122, 13)
    L.water(127, 131, 16)
    L.plat(128, 12, 3)
    L.ent('peach', 129, 11); L.ent('peach', 130, 11)
    L.ent('flyer', 129, 6)
    L.ground(132, 139, 12)
    L.ent('walker', 136, 11); L.ent('tree', 138, 11)
    L.ground(140, 159, 14)
    L.ent('bamboo', 141, 13); L.ent('crate', 142, 13); L.ent('walker', 144, 13)
    npc(L, 148, 13, 'kid_cheer', '谁敢跳进去，谁就是咱们的大王！', 'Whoever dares to leap through shall be our king!', voice='npc_kid1')
    npc(L, 150, 13, 'kid')
    L.ent('heart', 147, 11); L.ent('flyer', 149, 8)
    sign(L, 152, 13, '水帘洞\n就在前面！', 'The Water Curtain\nCave is ahead!')
    L.ent('tree', 155, 13); L.ent('goal', 157, 13)
    return L


# ============================================================
#  第二关 · 东海龙宫（水下外景：珊瑚、海胆、龟背云台、水晶宫）
#  这一段还没有金箍棒 / 披挂 —— 只有筋斗云（二段跳）+ 空手出拳
# ============================================================
def build_l2():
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
    {'id': 'l1', 'name': {'zh': '第一关 · 水帘洞', 'en': 'Level 1 · The Water Curtain Cave'},
     'theme': 'mountain',
     'rank': [5600, 4300, 2900],
     'reward': ['item.cave'],
     'form': {'id': 'stone', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '石猴', 'en': 'Stone Monkey'}}},
    {'id': 'l2', 'name': {'zh': '第二关 · 东海龙宫', 'en': 'Level 2 · The Dragon Palace'},
     'theme': 'underwater',
     'rank': [6800, 5000, 3400],
     'reward': ['item.staff', 'item.armor'],
     'form': {'id': 'cloud', 'armor': False, 'staff': False, 'cloud': True,
              'name': {'zh': '美猴王', 'en': 'Handsome Monkey King'}}},
]


def main():
    builders = [build_l1, build_l2]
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

    js = ('// 关卡数据（由 tools/level_build.py 生成，改关卡请改 Python 脚本）\n'
          'export const TILE = 32;\n'
          'export const VIEW = { w: 1024, h: 576 };\n'
          'export const LEVELS = ' + json.dumps(levels, ensure_ascii=False, indent=1) + ';\n')
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'levels.js')
    with open(out, 'w') as f:
        f.write(js)
    from collections import Counter
    for lv in levels:
        print(lv['id'], lv['width'], 'x', lv['height'], dict(Counter(e['type'] for e in lv['entities'])))
    print('wrote', out, len(js), 'bytes')


if __name__ == '__main__':
    main()
