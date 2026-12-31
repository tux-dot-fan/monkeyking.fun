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
    sign(L, 3, 13, '← → 移动', '← → Move')
    sign(L, 8, 13, '空格 跳跃（学艺后才有筋斗云）', 'Space to jump (cloud jump comes later)')
    sign(L, 13, 13, 'J 出拳打小妖', 'J to throw a punch')
    L.ent('peach', 16, 12); L.ent('peach', 17, 12)
    npc(L, 5, 13, 'elder', '孩儿们！跳过水帘，便是洞天福地！', 'Little ones! Leap the water curtain to find the blessed cave!', voice='npc_elder')
    L.ent('tree', 20, 13); L.ent('bamboo', 21, 13); L.ent('rock', 19, 13)
    L.water(25, 27, 16); L.plat(26, 12, 3); L.ent('peach', 26, 10)
    L.ground(28, 47, 14)
    L.ent('walker', 33, 13)
    L.ent('crate', 35, 13); L.ent('crate', 36, 13)
    L.spikes(38, 13, 1)
    L.ent('peach', 40, 10)
    sign(L, 42, 13, '踩妖怪头顶也能打败它', 'Stomp demons on the head to beat them')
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
    npc(L, 148, 13, 'kid_cheer', '大王回来啦！大王找到水帘洞啦！', 'The king is back! He found the Water Curtain Cave!', voice='npc_kid1')
    npc(L, 150, 13, 'kid')
    L.ent('heart', 147, 11); L.ent('flyer', 149, 8)
    sign(L, 152, 13, '水帘洞就在前面！', 'The Water Curtain Cave is just ahead!')
    L.ent('tree', 155, 13); L.ent('goal', 157, 13)
    return L


# ============================================================
#  第二关 · 龙宫借宝（水路 + 云台 + 阶梯）
# ============================================================
def build_l2():
    L = Level(150)
    L.ground(0, 15, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, '当心水坑！', 'Watch out for the water!')
    L.ent('peach', 8, 12); L.ent('peach', 9, 12)
    npc(L, 6, 13, 'tudi', '前头水路漫长，大圣千万当心脚下！', 'The water road is long — watch your step, Great Sage!', voice='npc_tudi')
    L.ent('tree', 12, 13); L.ent('bamboo', 14, 13); L.ent('rock', 11, 13)
    # B 第一段水路
    L.water(16, 20, 16)
    L.plat(17, 12, 3)
    L.ent('peach', 18, 10)
    L.ground(21, 45, 14)
    L.ent('crate', 24, 13); L.ent('crate', 25, 13)
    L.ent('walker', 30, 13)
    L.spikes(33, 13, 1)
    L.ent('peach', 36, 11)
    L.ent('checkpoint', 39, 13)
    sign(L, 41, 13, '筋斗云可以跳得更远', 'Cloud jump reaches further')
    # C 长水路：阶梯平台 + 云台
    L.water(46, 70, 16)
    L.plat(47, 12, 3)
    L.plat(51, 10, 3)
    L.ent('peach', 48, 11); L.ent('peach', 52, 9)
    L.ent('mover', 56, 9, axis='h', range=5, speed=75, w=3)
    L.ent('jade', 58, 6)
    L.ent('flyer', 54, 6); L.ent('flyer', 67, 7)
    L.plat(64, 11, 3)
    L.ent('peach', 65, 10)
    # D 高台
    L.ground(67, 95, 12)
    L.ent('tree', 69, 11)
    L.ent('jade', 71, 10)
    L.ent('walker', 74, 11)
    L.ent('crate', 77, 11); L.ent('crate', 78, 11)
    L.ent('walker', 82, 11)
    L.spikes(85, 11, 1)
    L.ent('peach', 88, 10)
    L.ent('checkpoint', 91, 11)
    # E 第二段水路
    L.water(96, 101, 16)
    L.plat(97, 11, 3)
    L.ent('peach', 98, 10)
    L.ent('flyer', 99, 7)
    L.ground(102, 112, 12)
    L.ent('walker', 106, 11)
    L.ent('crate', 109, 11)
    L.ent('peach', 110, 10)
    # F 阶梯下行
    L.ground(113, 116, 13)
    L.ground(117, 125, 14)
    L.ent('flyer', 114, 8)
    L.ent('bamboo', 119, 13)
    # G 最后的水沟 + 水帘洞
    L.water(126, 128, 16)
    L.plat(127, 13, 2)
    L.ent('peach', 127, 11)
    L.ground(129, 149, 14)
    L.ent('walker', 133, 13)
    npc(L, 135, 13, 'kid_cheer', '大王加油！龙宫就在前面！', 'Go on, Great Sage! The Dragon Palace is ahead!', voice='npc_kid2')
    L.ent('heart', 136, 11)
    L.ent('crate', 138, 13)
    L.ent('walker', 140, 13)
    L.ent('jade', 142, 11)
    sign(L, 144, 13, '水帘洞就在前面！', 'The Water Curtain Cave is just ahead!')
    L.ent('goal', 146, 13)
    L.ent('tree', 149, 13)
    return L


LEVELS_META = [
    {'id': 'l1', 'name': {'zh': '第一关 · 水帘洞', 'en': 'Level 1 · Water Curtain Cave'},
     'rank': [5600, 4300, 2900],
     'form': {'id': 'stone', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '石猴', 'en': 'Stone Monkey'}}},
    {'id': 'l2', 'name': {'zh': '第二关 · 龙宫借宝', 'en': 'Level 2 · Dragon Palace'},
     'rank': [7000, 5200, 3600],
     'form': {'id': 'king', 'armor': True, 'staff': True, 'cloud': True,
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
