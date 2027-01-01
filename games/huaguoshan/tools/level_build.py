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
#  2-1 · 怕死出海（黄昏海边，一路平缓 + 两级石台）
# ============================================================
def build_l2():
    L = Level(70)
    L.ground(0, 66, 14)
    L.ent('player', 2, 13)
    npc(L, 5, 13, 'kid', '大王，您怎么哭了？', 'My king, why do you weep?')
    sign(L, 9, 13, '← → 走 · 空格 跳', '← → move\nSpace = jump')
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.plat(17, 12, 4); L.ent('peach', 18, 10)
    L.ent('crate', 23, 13)
    L.ground(27, 33, 13)
    L.ent('peach', 30, 11); L.ent('peach', 32, 11)
    L.ground(34, 40, 12)
    L.ent('peach', 36, 10); L.ent('jade', 38, 10)
    L.ground(41, 66, 14)
    L.ent('checkpoint', 43, 13)
    npc(L, 47, 13, 'elder', '大王此去，几时回来？', 'My king — when will you return?')
    L.ent('peach', 52, 12); L.ent('peach', 53, 12); L.ent('crate', 56, 13)
    L.ent('tree', 58, 13); L.ent('rock', 60, 13)
    sign(L, 62, 13, '竹筏已备好', 'The raft is ready')
    L.ent('goal', 66, 13)
    return L


# ============================================================
#  2-2 · 竹筏渡海（海面一串竹筏，踩点跳）
# ============================================================
def build_l3():
    L = Level(90)
    L.ground(0, 12, 14)
    L.ent('player', 2, 13)
    sign(L, 5, 13, '竹筏一列\n一格一格跳', 'Hop the rafts\none by one')
    L.ent('peach', 8, 12); L.ent('peach', 9, 12)
    L.water(13, 80, 16)
    L.plat(13, 14, 4)
    L.plat(19, 14, 4); L.ent('peach', 20, 12)
    L.plat(25, 14, 4); L.ent('crate', 26, 13); L.ent('peach', 27, 12)
    L.ground(31, 34, 14)
    L.ent('peach', 32, 12); L.ent('rock', 33, 13)
    L.plat(37, 14, 4); L.ent('peach', 38, 12)
    L.plat(43, 14, 4); L.ent('jade', 44, 12)
    L.plat(49, 14, 4); L.ent('peach', 50, 12); L.ent('peach', 51, 12)
    L.ground(55, 58, 14); L.ent('checkpoint', 56, 13)
    L.plat(61, 14, 4); L.ent('peach', 62, 12)
    L.plat(67, 14, 4); L.ent('crate', 68, 13)
    L.plat(73, 14, 4); L.ent('peach', 74, 12); L.ent('heart', 75, 12)
    L.ground(79, 89, 14)
    L.ent('rock', 81, 13); L.ent('tree', 83, 13)
    sign(L, 78, 13, '南赡部洲', 'Southern Continent')
    L.ent('goal', 86, 13)
    return L


# ============================================================
#  2-3 · 学人礼（南赡部洲城镇：屋檐、货箱、行人）
# ============================================================
def build_l4():
    L = Level(80)
    L.ground(0, 79, 14)
    L.ent('player', 2, 13)
    sign(L, 5, 13, '← → 走 · 空格 跳', '← → move\nSpace = jump')
    npc(L, 9, 13, 'kid', '这人怎么穿着衣裳？', 'Why is a monkey in clothes?')
    L.ent('peach', 13, 12); L.ent('peach', 14, 12)
    L.plat(18, 12, 4)
    L.ent('peach', 19, 10); L.ent('jade', 21, 10)
    L.ent('crate', 25, 13); L.ent('crate', 26, 13)
    L.spikes(31, 13, 1)
    L.plat(34, 12, 5); L.ent('peach', 36, 10); L.ent('peach', 37, 10)
    L.ent('heart', 41, 13)
    L.plat(44, 11, 4); L.ent('peach', 45, 9); L.ent('jade', 47, 9)
    L.ent('checkpoint', 51, 13)
    npc(L, 55, 13, 'tudi', '客官可是要访道？往西去。', 'Seeking the Way, sir? Head west.')
    L.spikes(60, 13, 1); L.ent('peach', 63, 12); L.ent('peach', 64, 12)
    L.plat(67, 12, 4); L.ent('peach', 68, 10)
    L.ent('crate', 72, 13)
    sign(L, 74, 13, '城门', 'City gate')
    L.ent('goal', 77, 13)
    return L


# ============================================================
#  2-4 · 方寸山 · 得名悟空（登山道 → 斜月三星洞）
# ============================================================
def build_l5():
    L = Level(95)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 5, 13, '灵台方寸山', 'Spirit Terrace Mountain')
    npc(L, 9, 13, 'woodcutter', '你要寻仙？这山便是灵台方寸山，山上有座斜月三星洞。', 'Seeking immortals? This is Spirit Terrace Mountain. The Cave of the Slanting Moon lies above.', voice='npc_wood')
    L.ent('peach', 13, 12); L.ent('peach', 14, 12)
    L.ground(19, 34, 13)
    L.ent('tree', 22, 12)
    L.spikes(24, 12, 1); L.ent('peach', 28, 12); L.ent('checkpoint', 31, 12)
    L.ground(35, 46, 11)
    L.ent('crate', 38, 10); L.ent('peach', 41, 10); L.ent('jade', 44, 10)
    L.ent('bamboo', 36, 10)
    L.ground(47, 58, 9)
    L.spikes(51, 8, 1); L.ent('peach', 55, 8); L.ent('peach', 56, 8)
    L.ground(59, 70, 7)
    L.ent('crate', 62, 6); L.spikes(66, 6, 1); L.ent('peach', 68, 6)
    L.ground(71, 94, 6)
    L.ent('checkpoint', 72, 5)
    L.ent('peach', 77, 5); L.ent('peach', 78, 5)
    npc(L, 80, 5, 'sage', '你从东胜神洲来？进来罢。', 'You come from the Eastern Continent? Come in.', voice='npc_sage')
    L.ent('jade', 84, 5); L.ent('heart', 86, 5)
    L.ent('tree', 88, 5); L.ent('bamboo', 90, 5)
    sign(L, 91, 5, '斜月三星洞', 'Cave of the\nSlanting Moon')
    L.ent('goal', 93, 5)
    return L


# ============================================================
#  第二关 · 东海龙宫（水下外景：珊瑚、海胆、龟背云台、水晶宫）
#  这一段还没有金箍棒 / 披挂 —— 只有筋斗云（二段跳）+ 空手出拳
# ============================================================
def build_l6():
    L = Level(114)
    # A 海床起点（龙宫外）
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 3, 13, '← → 移动\n空格 跳跃', 'Move ← →\nSpace = jump')
    npc(L, 6, 13, 'turtle', '大圣请随我来，龙王正在水晶宫里相候！', 'Please follow me, Great Sage. The Dragon King awaits in the crystal palace!', voice='npc_turtle')
    L.ent('peach', 10, 12); L.ent('peach', 11, 12)
    L.ent('crate', 13, 13)
    sign(L, 15, 13, '空中再按空格\n= 筋斗云', 'Press again\nin the air\n= cloud jump')
    # B 越过海沟 · 珊瑚台地
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('peach', 21, 10)
    L.ground(24, 41, 13)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('crate', 31, 12)
    L.spikes(34, 12, 1)
    L.ent('peach', 37, 12)
    L.ent('checkpoint', 39, 12)
    # C 深海裂隙 · 移动龟背
    L.water(42, 49, 16)
    L.ent('mover', 44, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 46, 10); L.ent('jade', 47, 9)
    # D 珊瑚林
    L.ground(50, 66, 12)
    L.ent('crate', 53, 11)
    L.spikes(56, 11, 1)
    L.plat(59, 10, 3); L.ent('jade', 60, 8)
    L.ent('peach', 63, 11); L.ent('crate', 64, 11)
    L.ent('checkpoint', 65, 11)
    # E 下潜 + 上浮台阶
    L.ground(67, 74, 14)
    L.ent('checkpoint', 69, 13)
    L.ent('peach', 72, 13)
    L.water(75, 82, 16)
    L.plat(76, 12, 3); L.ent('peach', 77, 10)
    L.plat(80, 10, 3); L.ent('jade', 81, 8)
    # F 水晶宫台基
    L.ground(83, 89, 12)
    L.ground(90, 96, 10); L.ent('peach', 92, 9)
    # G 宫前大道
    L.ground(97, 113, 12)
    L.ent('heart', 99, 10)
    L.ent('crate', 100, 11)
    L.spikes(102, 11, 1)
    L.ent('jade', 104, 10)
    npc(L, 106, 11, 'turtle', '水晶宫就在前面！大圣当心海胆和礁石！', 'The crystal palace is just ahead! Mind the sea urchins and the reefs!', voice='npc_turtle2')
    sign(L, 108, 11, '水晶宫到了！\n龙王在里面', 'The Crystal Palace\nThe King is in')
    L.ent('goal', 111, 11)
    # 海底装饰（树→海草，竹→珊瑚，石→礁石）
    L.ent('tree', 14, 13); L.ent('bamboo', 17, 13); L.ent('rock', 18, 13)
    L.ent('bamboo', 25, 12); L.ent('tree', 29, 12); L.ent('rock', 35, 12)
    L.ent('tree', 51, 11); L.ent('bamboo', 62, 11); L.ent('rock', 66, 11)
    L.ent('tree', 68, 13); L.ent('bamboo', 73, 13)
    L.ent('bamboo', 85, 11); L.ent('tree', 88, 11)
    L.ent('bamboo', 94, 9); L.ent('rock', 95, 9)
    L.ent('bamboo', 98, 11); L.ent('tree', 103, 11); L.ent('rock', 112, 11)
    return L


# ============================================================
#  3-2 · 四海献披挂（得金箍棒之后：水晶宫后殿 → 献甲台）
#  这一段有金箍棒（打碎珊瑚箱）+ 筋斗云；还没有披挂（甲在结局给）
# ============================================================
def build_l7():
    L = Level(92)
    # A 后殿回廊
    L.ground(0, 14, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n可打碎珊瑚箱', 'J = swing the staff\nto smash crates')
    npc(L, 7, 13, 'turtle', '大圣既取了宝，还缺一身披挂。请随我去后殿，三海龙王已在路上。', 'You have the weapon, Great Sage — but not the raiment. Come to the rear hall; the three Dragon Kings are on their way.', voice='npc_turtle')
    L.ent('peach', 10, 12); L.ent('peach', 11, 12)
    L.ent('crate', 12, 13); L.ent('crate', 13, 13)
    # B 越过水沟 · 侧殿
    L.water(15, 19, 16)
    L.plat(16, 12, 3); L.ent('peach', 17, 10)
    L.ground(20, 36, 13)
    L.ent('crate', 23, 12); L.ent('crate', 24, 12)
    L.spikes(29, 12, 1)
    L.ent('jade', 29, 12)
    L.plat(31, 11, 4); L.ent('peach', 33, 9)
    L.ent('checkpoint', 35, 12)
    # C 宝库水道 · 移动砗磲
    L.water(37, 42, 16)
    L.ent('mover', 38, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 40, 10)
    # D 宝库长廊
    L.ground(43, 60, 12)
    L.ent('crate', 46, 11); L.ent('crate', 47, 11)
    L.spikes(52, 11, 1)
    L.plat(53, 10, 3); L.ent('jade', 54, 8)
    L.ent('crate', 57, 11)
    L.ent('heart', 59, 10)
    # E 上浮水道
    L.water(61, 68, 16)
    L.plat(62, 12, 3); L.ent('peach', 63, 10)
    L.plat(66, 10, 3); L.ent('jade', 67, 8)
    # F 献甲台（水晶殿内）
    L.ground(69, 91, 12)
    L.ent('checkpoint', 72, 11)
    L.ent('peach', 74, 11); L.ent('peach', 75, 11)
    sign(L, 77, 11, '献甲台', 'Hall of Raiment')
    npc(L, 79, 11, 'dragonking', '上仙请看：四海龙王特来献上披挂！', 'Behold, Great Sage: the Four Dragon Kings bring you raiment!')
    npc(L, 82, 11, 'dragonking_s', '南海献上锁子黄金甲！', 'The Southern Sea brings the golden coat of mail!')
    npc(L, 84, 11, 'dragonking_w', '西海献上凤翅紫金冠！', 'The Western Sea brings the phoenix-wing crown!')
    npc(L, 86, 11, 'dragonking_n', '北海献上藕丝步云履！', 'The Northern Sea brings the cloud-walking boots!')
    L.ent('goal', 89, 11)
    L.ent('bamboo', 70, 11); L.ent('tree', 76, 11); L.ent('bamboo', 87, 11)
    L.ent('rock', 88, 11)
    return L


LEVELS_META = [
    {'id': 'l1', 'chapter': 'ch1', 'goalKind': 'cave',
     'name': {'zh': '1-1 · 水帘洞', 'en': '1-1 · The Water Curtain Cave'},
     'theme': 'mountain', 'rank': [5600, 4300, 2900], 'reward': ['item.title'],
     'form': {'id': 'stone', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '石猴', 'en': 'Stone Monkey'}}},
    {'id': 'l2', 'chapter': 'ch1', 'goalKind': 'pier',
     'name': {'zh': '2-1 · 怕死出海', 'en': '2-1 · Fear of Death'},
     'theme': 'sea', 'rank': [2300, 1700, 1100], 'reward': [],
     'form': {'id': 'seeker', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '寻道的美猴王', 'en': 'The Seeker'}}},
    {'id': 'l3', 'chapter': 'ch1', 'goalKind': 'pier',
     'name': {'zh': '2-2 · 竹筏渡海', 'en': '2-2 · The Raft'},
     'theme': 'sea', 'rank': [2900, 2200, 1500], 'reward': [],
     'form': {'id': 'seeker', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '寻道的美猴王', 'en': 'The Seeker'}}},
    {'id': 'l4', 'chapter': 'ch1', 'goalKind': 'gate',
     'name': {'zh': '2-3 · 学人礼', 'en': '2-3 · Among Men'},
     'theme': 'town', 'rank': [2500, 1900, 1300], 'reward': [],
     'form': {'id': 'seeker', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '寻道的美猴王', 'en': 'The Seeker'}}},
    {'id': 'l5', 'chapter': 'ch1', 'goalKind': 'saint',
     'name': {'zh': '2-4 · 得名悟空', 'en': '2-4 · The Name Wukong'},
     'theme': 'sea', 'rank': [3000, 2300, 1600], 'reward': ['item.72'],
     'form': {'id': 'seeker', 'armor': False, 'staff': False, 'cloud': False,
              'name': {'zh': '寻道的美猴王', 'en': 'The Seeker'}}},
    {'id': 'l6', 'chapter': 'ch3', 'goalKind': 'palace',
     'name': {'zh': '3-1 · 东海龙宫', 'en': '3-1 · The Dragon Palace'},
     'theme': 'underwater', 'rank': [5200, 3800, 2500], 'reward': ['item.staff'],
     'form': {'id': 'cloud', 'armor': False, 'staff': False, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l7', 'chapter': 'ch3', 'goalKind': 'palace',
     'name': {'zh': '3-2 · 四海献披挂', 'en': '3-2 · The Four Seas Bring Raiment'},
     'theme': 'underwater', 'rank': [4400, 3200, 2100], 'reward': ['item.armor'],
     'form': {'id': 'staff', 'armor': False, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l8', 'chapter': 'ch3', 'goalKind': 'feast',
     'name': {'zh': '3-3 · 七圣结拜', 'en': '3-3 · Seven Sworn Brothers'},
     'theme': 'huaguo', 'rank': [4200, 3000, 2000], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '美猴王', 'en': 'Handsome Monkey King'}}},
    {'id': 'l9', 'chapter': 'ch3', 'goalKind': 'ledger',
     'name': {'zh': '3-4 · 大闹地府', 'en': '3-4 · Havoc in the Underworld'},
     'theme': 'underworld', 'rank': [6200, 4400, 2900], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l10', 'chapter': 'ch4', 'goalKind': 'office',
     'name': {'zh': '4-1 · 官封弼马温', 'en': '4-1 · Keeper of the Heavenly Stables'},
     'theme': 'heaven', 'rank': [6400, 4600, 3000], 'reward': ['item.qitian'],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '美猴王', 'en': 'Handsome Monkey King'}}},
    {'id': 'l11', 'chapter': 'ch4', 'goalKind': 'camp',
     'name': {'zh': '4-2 · 天兵捉猴王', 'en': '4-2 · Heaven\'s Host Comes for the Monkey King'},
     'theme': 'battle', 'rank': [7600, 5400, 3400], 'reward': ['item.mansion'],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l12', 'chapter': 'ch5', 'goalKind': 'peachtree',
     'name': {'zh': '5-1 · 看管蟠桃园', 'en': '5-1 · Keeper of the Peach Garden'},
     'theme': 'peachgarden', 'rank': [7400, 5200, 3300], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l13', 'chapter': 'ch5', 'goalKind': 'banquet',
     'name': {'zh': '5-2 · 蟠桃胜会', 'en': '5-2 · The Grand Banquet'},
     'theme': 'yaochi', 'rank': [7600, 5400, 3400], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l14', 'chapter': 'ch5', 'goalKind': 'net',
     'name': {'zh': '5-3 · 二郎捉圣', 'en': '5-3 · The Erlang Hunt'},
     'theme': 'erlang', 'rank': [8200, 5800, 3600], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l15', 'chapter': 'ch5', 'goalKind': 'cauldron',
     'name': {'zh': '5-4 · 八卦炉', 'en': '5-4 · The Eight-Trigram Furnace'},
     'theme': 'furnace', 'rank': [8400, 5900, 3700], 'reward': ['item.eyes'],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l16', 'chapter': 'ch6', 'goalKind': 'hall',
     'name': {'zh': '6-1 · 大闹天宫', 'en': '6-1 · Havoc in Heaven'},
     'theme': 'lingxiao', 'rank': [8600, 6000, 3800], 'reward': [],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True, 'eyes': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l17', 'chapter': 'ch6', 'goalKind': 'palm',
     'name': {'zh': '6-2 · 五行山', 'en': '6-2 · The Five-Element Mountain'},
     'theme': 'palm', 'rank': [9400, 6500, 4000], 'reward': ['item.seal'],
     'form': {'id': 'armor', 'armor': True, 'staff': True, 'cloud': True, 'eyes': True,
              'name': {'zh': '齐天大圣', 'en': 'Great Sage Equal to Heaven'}}},
    {'id': 'l18', 'chapter': 'ch14', 'goalKind': 'sealrock', 'hero': 'tangseng',
     'name': {'zh': '14-1 · 两界山', 'en': '14-1 · The Two-Border Mountain'},
     'theme': 'liangjie', 'rank': [9000, 6200, 3900], 'reward': ['item.disciple'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 江流儿', 'en': 'Tang Sanzang'}}},
    {'id': 'l19', 'chapter': 'ch15', 'goalKind': 'pool', 'hero': 'dragon',
     'name': {'zh': '15-1 · 鹰愁涧', 'en': '15-1 · Eagle-Grief Ravine'},
     'theme': 'yingchou', 'rank': [9000, 6200, 3900], 'reward': ['item.disciple2'],
     'form': {'id': 'dragon', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '白龙马', 'en': 'The White Dragon Horse'}}},
    {'id': 'l20', 'chapter': 'ch18', 'goalKind': 'estate', 'hero': 'bajie',
     'name': {'zh': '18-1 · 高老庄', 'en': '18-1 · Gao Village'},
     'theme': 'gaolao', 'rank': [9400, 6500, 4000], 'reward': ['item.rake'],
     'form': {'id': 'bajie', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '猪八戒', 'en': 'Zhu Bajie'}}},
        {'id': 'l21', 'chapter': 'ch22', 'goalKind': 'sandriver', 'hero': 'sha',
     'name': {'zh': '22-1 · 流沙河', 'en': '22-1 · The Stream of Sand'},
     'theme': 'liusha', 'rank': [12000, 8200, 5200], 'reward': ['item.disciple3'],
     'form': {'id': 'sha', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '沙悟净', 'en': 'Sha Wujing'}}},
    {'id': 'l22', 'chapter': 'ch24', 'goalKind': 'ginseng', 'hero': 'wukong',
     'name': {'zh': '24-1 · 五庄观', 'en': '24-1 · Wuzhuang Temple'},
     'theme': 'wuzhuang', 'rank': [10400, 7000, 4400], 'reward': ['item.ginseng'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l23', 'chapter': 'ch27', 'goalKind': 'girl', 'hero': 'wukong',
     'name': {'zh': '27-1 · 白虎岭 · 村姑送斋', 'en': '27-1 · The Girl with the Rice'},
     'theme': 'baigujing1', 'rank': [6400, 4200, 2800], 'reward': ['item.village'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l24', 'chapter': 'ch27', 'goalKind': 'oldwoman', 'hero': 'wukong',
     'name': {'zh': '27-2 · 白虎岭 · 老妇寻女', 'en': '27-2 · The Old Woman Weeping'},
     'theme': 'baigujing2', 'rank': [7200, 4700, 3000], 'reward': ['item.crone'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l25', 'chapter': 'ch27', 'goalKind': 'cave', 'hero': 'wukong',
     'name': {'zh': '27-3 · 白虎岭 · 老翁与白骨洞', 'en': '27-3 · The Old Man and the Bone Cave'},
     'theme': 'baigujing', 'rank': [10600, 7200, 4500], 'reward': ['item.eyes2'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l26', 'chapter': 'ch27', 'goalKind': 'letter', 'hero': 'wukong',
     'name': {'zh': '27-4 · 恨逐美猴王', 'en': '27-4 · The Monkey King Is Sent Away'},
     'theme': 'baigujing4', 'rank': [8200, 5400, 3400], 'reward': ['item.exile'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l27', 'chapter': 'ch28', 'goalKind': 'mooncave', 'hero': 'tangseng',
     'name': {'zh': '28-1 · 黑松林', 'en': '28-1 · The Black Pine Wood'},
     'theme': 'heisong', 'rank': [8600, 5600, 3500], 'reward': ['item.pine'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l28', 'chapter': 'ch29', 'goalKind': 'princess', 'hero': 'tangseng',
     'name': {'zh': '28-2 · 百花羞', 'en': '28-2 · Baihuaxiu'},
     'theme': 'bohua', 'rank': [8000, 5200, 3300], 'reward': ['item.letter'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l29', 'chapter': 'ch29', 'goalKind': 'palace', 'hero': 'tangseng',
     'name': {'zh': '29-1 · 宝象国', 'en': '29-1 · Elephant Land'},
     'theme': 'baoxiang', 'rank': [9200, 6000, 3700], 'reward': ['item.kingsmen'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l30', 'chapter': 'ch30', 'goalKind': 'mooncave', 'hero': 'bajie',
     'name': {'zh': '30-1 · 波月洞之战', 'en': '30-1 · The Fight at Moon-Wave Cave'},
     'theme': 'wuzhan', 'rank': [9000, 5800, 3600], 'reward': ['item.rout'],
     'form': {'id': 'bajie', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '猪八戒', 'en': 'Zhu Bajie'}}},
    {'id': 'l31', 'chapter': 'ch30', 'goalKind': 'tiger', 'hero': 'dragon',
     'name': {'zh': '30-2 · 宝象国变虎', 'en': '30-2 · The Monk Turned Tiger'},
     'theme': 'bianhu', 'rank': [9600, 6200, 3800], 'reward': ['item.tiger'],
     'form': {'id': 'dragon', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '白龙马', 'en': 'The White Dragon Horse'}}},
    {'id': 'l32', 'chapter': 'ch31', 'goalKind': 'waterfall', 'hero': 'bajie',
     'name': {'zh': '30-3 · 请回悟空', 'en': '30-3 · Bringing Wukong Back'},
     'theme': 'qingyuan', 'rank': [10400, 6800, 4200], 'reward': ['item.monkey'],
     'form': {'id': 'bajie', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '猪八戒', 'en': 'Zhu Bajie'}}},
    {'id': 'l33', 'chapter': 'ch32', 'goalKind': 'cliff', 'hero': 'wukong',
     'name': {'zh': '32-1 · 平顶山', 'en': '32-1 · Flat-Top Mountain'},
     'theme': 'pingding', 'rank': [11200, 7200, 4400], 'reward': ['item.portrait'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l34', 'chapter': 'ch33', 'goalKind': 'gourd', 'hero': 'wukong',
     'name': {'zh': '32-2 · 莲花洞', 'en': '32-2 · The Lotus Cave'},
     'theme': 'lianhua', 'rank': [11800, 7600, 4600], 'reward': ['item.gourd'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l35', 'chapter': 'ch34', 'goalKind': 'vase', 'hero': 'wukong',
     'name': {'zh': '33-1 · 羊脂玉瓶', 'en': '33-1 · The Jade Vase'},
     'theme': 'yuping', 'rank': [12400, 8000, 4800], 'reward': ['item.cord'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l36', 'chapter': 'ch34', 'goalKind': 'fox', 'hero': 'wukong',
     'name': {'zh': '34-1 · 压龙洞', 'en': '34-1 · Coiling Dragon Cave'},
     'theme': 'yalong', 'rank': [13200, 8600, 5100], 'reward': ['item.fox'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l37', 'chapter': 'ch35', 'goalKind': 'lotus', 'hero': 'wukong',
     'name': {'zh': '35-1 · 莲花洞降妖', 'en': '35-1 · Downfall of the Lotus Cave'},
     'theme': 'lianhua2', 'rank': [14000, 9200, 5500], 'reward': ['item.lotusbell'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l38', 'chapter': 'ch37', 'goalKind': 'well', 'hero': 'tangseng',
     'name': {'zh': '36-1 · 乌鸡国', 'en': '36-1 · The Wuji Kingdom'},
     'theme': 'wuji', 'rank': [14600, 9600, 5800], 'reward': ['item.wellwater'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l39', 'chapter': 'ch38', 'goalKind': 'dragonpalace', 'hero': 'bajie',
     'name': {'zh': '37-1 · 井底捞尸', 'en': '37-1 · The Body in the Well'},
     'theme': 'jingdi', 'rank': [15600, 10200, 6100], 'reward': ['item.pearl'],
     'form': {'id': 'bajie', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '猪八戒', 'en': 'Zhu Bajie'}}},
    {'id': 'l40', 'chapter': 'ch39', 'goalKind': 'pill', 'hero': 'wukong',
     'name': {'zh': '38-1 · 借尸还魂', 'en': '38-1 · The Soul-Restoring Pill'},
     'theme': 'jindan', 'rank': [16600, 10800, 6500], 'reward': ['item.pill'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l41', 'chapter': 'ch39', 'goalKind': 'lion', 'hero': 'wukong',
     'name': {'zh': '39-1 · 乌鸡国除妖', 'en': '39-1 · The Green-Maned Lion'},
     'theme': 'qingshi', 'rank': [17600, 11500, 6900], 'reward': ['item.mane'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l42', 'chapter': 'ch40', 'goalKind': 'hanging', 'hero': 'tangseng',
     'name': {'zh': '40-1 · 号山枯松涧', 'en': '40-1 · Withered-Pine Ravine'},
     'theme': 'haoshan', 'rank': [19400, 12500, 7400], 'reward': ['item.boyfire'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l43', 'chapter': 'ch41', 'goalKind': 'fire', 'hero': 'wukong',
     'name': {'zh': '41-1 · 三昧真火', 'en': '41-1 · The True Fire'},
     'theme': 'huoyan', 'rank': [21000, 13600, 8100], 'reward': ['item.flame'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l44', 'chapter': 'ch42', 'goalKind': 'shancai', 'hero': 'wukong',
     'name': {'zh': '42-1 · 观音收圣婴', 'en': '42-1 · Guanyin Tames the Child'},
     'theme': 'shancai', 'rank': [22400, 14600, 8700], 'reward': ['item.goldband'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l45', 'chapter': 'ch43', 'goalKind': 'boat', 'hero': 'tangseng',
     'name': {'zh': '43-1 · 黑水河', 'en': '43-1 · The Black Water River'},
     'theme': 'heishui', 'rank': [24000, 15600, 9200], 'reward': ['item.blackwater'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l46', 'chapter': 'ch43', 'goalKind': 'waterpalace', 'hero': 'sha',
     'name': {'zh': '44-1 · 黑水河府', 'en': '44-1 · The Black-Water Mansion'},
     'theme': 'heifu', 'rank': [25600, 16600, 9800], 'reward': ['item.casket'],
     'form': {'id': 'sha', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '沙悟净', 'en': 'Sha Wujing'}}},
    {'id': 'l47', 'chapter': 'ch43', 'goalKind': 'bind', 'hero': 'wukong',
     'name': {'zh': '45-1 · 西海缚鼍龙', 'en': '45-1 · The Tuolong Bound'},
     'theme': 'xihei', 'rank': [26800, 17400, 10300], 'reward': ['item.crocscale'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l48', 'chapter': 'ch44', 'goalKind': 'shrine', 'hero': 'wukong',
     'name': {'zh': '44-1 · 三清观', 'en': '44-1 · The Three Pure Ones Temple'},
     'theme': 'sanqing', 'rank': [28000, 18200, 10800], 'reward': ['item.peachgift'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l49', 'chapter': 'ch45', 'goalKind': 'altar', 'hero': 'wukong',
     'name': {'zh': '45-1 · 求雨斗法', 'en': '45-1 · The Rain Wager'},
     'theme': 'qiuyu', 'rank': [29200, 19000, 11300], 'reward': ['item.raincall'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l50', 'chapter': 'ch46', 'goalKind': 'yunti', 'hero': 'wukong',
     'name': {'zh': '46-1 · 云梯显圣', 'en': '46-1 · The Cloud Ladder'},
     'theme': 'yunti', 'rank': [30600, 19800, 11800], 'reward': ['item.bug'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l51', 'chapter': 'ch46', 'goalKind': 'cabinet', 'hero': 'wukong',
     'name': {'zh': '46-2 · 隔板猜枚', 'en': '46-2 · The Guessing Cabinet'},
     'theme': 'caimei', 'rank': [32000, 20700, 12300], 'reward': ['item.raggedrobe'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l52', 'chapter': 'ch46', 'goalKind': 'cauldron', 'hero': 'wukong',
     'name': {'zh': '46-3 · 油锅', 'en': '46-3 · The Cauldron'},
     'theme': 'youguo', 'rank': [33600, 21600, 12900], 'reward': ['item.beasthair'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l53', 'chapter': 'ch47', 'goalKind': 'village', 'hero': 'tangseng',
     'name': {'zh': '47-1 · 通天河', 'en': '47-1 · The Tongtian River'},
     'theme': 'tongtian', 'rank': [34800, 22400, 13400], 'reward': ['item.boyclothes'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l54', 'chapter': 'ch48', 'goalKind': 'ice', 'hero': 'tangseng',
     'name': {'zh': '48-1 · 冰封通天河', 'en': '48-1 · The Frozen River'},
     'theme': 'binghe', 'rank': [36200, 23300, 14000], 'reward': ['item.iceflake'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l55', 'chapter': 'ch48', 'goalKind': 'shuizhai', 'hero': 'wukong',
     'name': {'zh': '48-2 · 水宅沉僧', 'en': '48-2 · The Water Mansion'},
     'theme': 'shuizhai', 'rank': [37600, 24200, 14600], 'reward': ['item.fishscale'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l56', 'chapter': 'ch49', 'goalKind': 'basket', 'hero': 'wukong',
     'name': {'zh': '49-1 · 鱼篮观音', 'en': '49-1 · The Fish Basket'},
     'theme': 'yulan', 'rank': [39000, 25100, 15200], 'reward': ['item.basket'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l57', 'chapter': 'ch50', 'goalKind': 'cave', 'hero': 'wukong',
     'name': {'zh': '50-1 · 金兜山', 'en': '50-1 · Jindou Mountain'},
     'theme': 'jindou', 'rank': [40400, 26000, 15800], 'reward': ['item.brocadevest'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l58', 'chapter': 'ch51', 'goalKind': 'bracelet', 'hero': 'wukong',
     'name': {'zh': '51-1 · 金刚琢', 'en': '51-1 · The White Circlet'},
     'theme': 'jingang', 'rank': [41900, 26900, 16400], 'reward': ['item.circlet'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l59', 'chapter': 'ch52', 'goalKind': 'ox', 'hero': 'wukong',
     'name': {'zh': '52-1 · 老君收青牛', 'en': '52-1 · Lord Lao Takes the Ox'},
     'theme': 'qingniu', 'rank': [43400, 27800, 17000], 'reward': ['item.oxhorn'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l60', 'chapter': 'ch53', 'goalKind': 'spring', 'hero': 'tangseng',
     'name': {'zh': '53-1 · 子母河', 'en': '53-1 · The Mother-Child River'},
     'theme': 'zimu', 'rank': [44900, 28700, 17600], 'reward': ['item.springwater'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l61', 'chapter': 'ch54', 'goalKind': 'queenpalace', 'hero': 'tangseng',
     'name': {'zh': '54-1 · 西梁女国', 'en': '54-1 · The Women\'s Kingdom'},
     'theme': 'nvguo', 'rank': [46400, 29600, 18200], 'reward': ['item.passport'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l62', 'chapter': 'ch55', 'goalKind': 'scorpion', 'hero': 'wukong',
     'name': {'zh': '55-1 · 琵琶洞', 'en': '55-1 · The Pipa Cave'},
     'theme': 'pipa', 'rank': [47900, 30500, 18800], 'reward': ['item.scorpiontail'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l63', 'chapter': 'ch56', 'goalKind': 'bandit', 'hero': 'wukong',
     'name': {'zh': '56-1 · 荒山草寇', 'en': '56-1 · The Robbers'},
     'theme': 'caokou', 'rank': [49400, 31400, 19400], 'reward': ['item.banditblade'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l64', 'chapter': 'ch57', 'goalKind': 'twin', 'hero': 'wukong',
     'name': {'zh': '57-1 · 六耳猕猴', 'en': '57-1 · The Six-Eared Macaque'},
     'theme': 'liuer', 'rank': [50900, 32300, 20000], 'reward': ['item.fakepass'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l65', 'chapter': 'ch58', 'goalKind': 'tathagata', 'hero': 'wukong',
     'name': {'zh': '58-1 · 如来辨真假', 'en': '58-1 · The Buddha\'s Judgement'},
     'theme': 'zhenjia', 'rank': [52400, 33200, 20600], 'reward': ['item.sixear'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l66', 'chapter': 'ch59', 'goalKind': 'flame', 'hero': 'wukong',
     'name': {'zh': '59-1 · 火焰山', 'en': '59-1 · Flaming Mountain'},
     'theme': 'huoyanshan', 'rank': [53900, 34100, 21200], 'reward': ['item.hotstone'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l67', 'chapter': 'ch60', 'goalKind': 'fan', 'hero': 'wukong',
     'name': {'zh': '60-1 · 一调芭蕉扇', 'en': '60-1 · The Plantain Fan'},
     'theme': 'bajiao', 'rank': [55400, 35000, 21800], 'reward': ['item.fakefan'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l68', 'chapter': 'ch61', 'goalKind': 'oxking', 'hero': 'wukong',
     'name': {'zh': '61-1 · 三调芭蕉扇', 'en': '61-1 · The Bull Demon King'},
     'theme': 'niumo', 'rank': [56900, 35900, 22400], 'reward': ['item.realfan'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l69', 'chapter': 'ch62', 'goalKind': 'pagoda', 'hero': 'tangseng',
     'name': {'zh': '62-1 · 金光寺', 'en': '62-1 · Jin Guang Temple'},
     'theme': 'jinjing', 'rank': [58400, 36800, 23000], 'reward': ['item.broom'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l70', 'chapter': 'ch62', 'goalKind': 'jiutou', 'hero': 'wukong',
     'name': {'zh': '62-2 · 碧波潭', 'en': '62-2 · Bibo Pool'},
     'theme': 'bibo', 'rank': [59900, 37700, 23600], 'reward': ['item.wormhead'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l71', 'chapter': 'ch63', 'goalKind': 'shari', 'hero': 'wukong',
     'name': {'zh': '63-1 · 二郎助战', 'en': '63-1 · Erlang Joins the Fight'},
     'theme': 'erlang', 'rank': [61400, 38600, 24200], 'reward': ['item.shari'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l72', 'chapter': 'ch64', 'goalKind': 'poetry', 'hero': 'tangseng',
     'name': {'zh': '64-1 · 木仙庵', 'en': '64-1 · The Wood Immortals'},
     'theme': 'muxian', 'rank': [62900, 39500, 24800], 'reward': ['item.poemscroll'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l73', 'chapter': 'ch65', 'goalKind': 'golden', 'hero': 'wukong',
     'name': {'zh': '65-1 · 小雷音寺', 'en': '65-1 · The Lesser Thunder Monastery'},
     'theme': 'xiaoleiyin', 'rank': [64400, 40400, 25400], 'reward': ['item.goldnao'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l74', 'chapter': 'ch66', 'goalKind': 'bag', 'hero': 'wukong',
     'name': {'zh': '66-1 · 弥勒收黄眉', 'en': '66-1 · Maitreya Takes Yellow-Brow'},
     'theme': 'mile', 'rank': [65900, 41300, 26000], 'reward': ['item.seedbag'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l75', 'chapter': 'ch67', 'goalKind': 'python', 'hero': 'wukong',
     'name': {'zh': '67-1 · 七绝山', 'en': '67-1 · Qijue Mountain'},
     'theme': 'qijue', 'rank': [67400, 42200, 26600], 'reward': ['item.pythonskin'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l76', 'chapter': 'ch68', 'goalKind': 'palace', 'hero': 'wukong',
     'name': {'zh': '68-1 · 朱紫国', 'en': '68-1 · Zhuzi Kingdom'},
     'theme': 'zhuzi', 'rank': [68900, 43100, 27200], 'reward': ['item.kingpill'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l77', 'chapter': 'ch71', 'goalKind': 'bell', 'hero': 'wukong',
     'name': {'zh': '71-1 · 紫金铃', 'en': '71-1 · The Purple-Gold Bells'},
     'theme': 'jinmaohou', 'rank': [70400, 44000, 27800], 'reward': ['item.purplebell'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l78', 'chapter': 'ch72', 'goalKind': 'web', 'hero': 'wukong',
     'name': {'zh': '72-1 · 盘丝洞', 'en': '72-1 · The Web Cave'},
     'theme': 'pansi', 'rank': [71900, 44900, 28400], 'reward': ['item.spidersilk'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l79', 'chapter': 'ch73', 'goalKind': 'goldweb', 'hero': 'wukong',
     'name': {'zh': '73-1 · 黄花观', 'en': '73-1 · Yellow-Flower Abbey'},
     'theme': 'huanghua', 'rank': [73400, 45800, 29000], 'reward': ['item.yellowflower'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l80', 'chapter': 'ch73', 'goalKind': 'needle', 'hero': 'wukong',
     'name': {'zh': '73-2 · 毗蓝婆收蜈蚣', 'en': '73-2 · Pilanpo Takes the Centipede'},
     'theme': 'pilan', 'rank': [74500, 46500, 29600], 'reward': ['item.needle'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l81', 'chapter': 'ch74', 'goalKind': 'shituo', 'hero': 'wukong',
     'name': {'zh': '74-1 · 狮驼岭', 'en': '74-1 · Lion-Camel Ridge'},
     'theme': 'shituo', 'rank': [75600, 47300, 30200], 'reward': ['item.lionhair'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l82', 'chapter': 'ch75', 'goalKind': 'bottle', 'hero': 'wukong',
     'name': {'zh': '75-1 · 狮驼洞', 'en': '75-1 · The Lion-Camel Cave'},
     'theme': 'shituodong', 'rank': [76700, 48000, 30700], 'reward': ['item.yinyang'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l83', 'chapter': 'ch77', 'goalKind': 'dapeng', 'hero': 'wukong',
     'name': {'zh': '77-1 · 如来收大鹏', 'en': '77-1 · The Buddha Takes the Roc'},
     'theme': 'rulai', 'rank': [77900, 48800, 31300], 'reward': ['item.rocfather'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l84', 'chapter': 'ch78', 'goalKind': 'cage', 'hero': 'wukong',
     'name': {'zh': '78-1 · 比丘国', 'en': '78-1 · Biqiu Kingdom'},
     'theme': 'biqiu', 'rank': [79100, 49600, 31900], 'reward': ['item.cagelock'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l85', 'chapter': 'ch79', 'goalKind': 'deer', 'hero': 'wukong',
     'name': {'zh': '79-1 · 清华洞', 'en': '79-1 · Qinghua Cave'},
     'theme': 'qinghua', 'rank': [80300, 50400, 32500], 'reward': ['item.deerhorn'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l86', 'chapter': 'ch82', 'goalKind': 'rat', 'hero': 'wukong',
     'name': {'zh': '82-1 · 无底洞', 'en': '82-1 · The Bottomless Cave'},
     'theme': 'wudi', 'rank': [82500, 51800, 33500], 'reward': ['item.ratpearl'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l87', 'chapter': 'ch84', 'goalKind': 'shave', 'hero': 'wukong',
     'name': {'zh': '84-1 · 灭法国', 'en': '84-1 · Miefa Kingdom'},
     'theme': 'miefa', 'rank': [83700, 52600, 34100], 'reward': ['item.razor'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l88', 'chapter': 'ch85', 'goalKind': 'leopard', 'hero': 'wukong',
     'name': {'zh': '85-1 · 隐雾山', 'en': '85-1 · Yinwu Mountain'},
     'theme': 'yinwu', 'rank': [85500, 54000, 35100], 'reward': ['item.leopardpelt'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l89', 'chapter': 'ch87', 'goalKind': 'rain', 'hero': 'wukong',
     'name': {'zh': '87-1 · 凤仙郡', 'en': '87-1 · Fengxian Commandery'},
     'theme': 'fengxian', 'rank': [87600, 55600, 36200], 'reward': ['item.rainvase'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l90', 'chapter': 'ch88', 'goalKind': 'weapons', 'hero': 'wukong',
     'name': {'zh': '88-1 · 玉华州', 'en': '88-1 · Yuhua Prefecture'},
     'theme': 'yuhua', 'rank': [88900, 56400, 36800], 'reward': ['item.princebow'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l91', 'chapter': 'ch89', 'goalKind': 'ninelion', 'hero': 'wukong',
     'name': {'zh': '89-1 · 竹节山', 'en': '89-1 · Bamboo-Joint Mountain'},
     'theme': 'zhujie', 'rank': [90500, 57400, 37600], 'reward': ['item.ninelionhair'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l92', 'chapter': 'ch90', 'goalKind': 'taiyi', 'hero': 'wukong',
     'name': {'zh': '90-1 · 太乙收元圣', 'en': '90-1 · Taiyi Takes the Sage'},
     'theme': 'taiyi', 'rank': [92100, 58400, 38300], 'reward': ['item.taiyipearl'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l93', 'chapter': 'ch91', 'goalKind': 'lamp', 'hero': 'wukong',
     'name': {'zh': '91-1 · 金平府', 'en': '91-1 · Jinping'},
     'theme': 'jinping', 'rank': [93700, 59400, 39000], 'reward': ['item.lampoil'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l94', 'chapter': 'ch92', 'goalKind': 'star', 'hero': 'wukong',
     'name': {'zh': '92-1 · 玄英洞', 'en': '92-1 · Xuanying Cave'},
     'theme': 'xuanying', 'rank': [95300, 60400, 39700], 'reward': ['item.rhinohorn'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l95', 'chapter': 'ch93', 'goalKind': 'jade', 'hero': 'wukong',
     'name': {'zh': '93-1 · 天竺国', 'en': '93-1 · Tianzhu Kingdom'},
     'theme': 'tianzhu', 'rank': [96900, 61400, 40400], 'reward': ['item.brocadeball'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l96', 'chapter': 'ch94', 'goalKind': 'garden', 'hero': 'wukong',
     'name': {'zh': '94-1 · 布金禅寺', 'en': '94-1 · Bujin Monastery'},
     'theme': 'bujin', 'rank': [98500, 62400, 41100], 'reward': ['item.goldbrick'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l97', 'chapter': 'ch96', 'goalKind': 'table', 'hero': 'wukong',
     'name': {'zh': '96-1 · 寇员外', 'en': '96-1 · Kou the Almsgiver'},
     'theme': 'kou', 'rank': [100100, 63400, 41800], 'reward': ['item.feastbowl'],
     'form': {'id': 'wukong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '孙悟空', 'en': 'Sun Wukong'}}},
    {'id': 'l98', 'chapter': 'ch98', 'goalKind': 'ferry', 'hero': 'tangseng',
     'name': {'zh': '98-1 · 凌云渡', 'en': '98-1 · Lingyun Ferry'},
     'theme': 'lingyun', 'rank': [101700, 64400, 42500], 'reward': ['item.sutra'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l99', 'chapter': 'ch98', 'goalKind': 'scroll', 'hero': 'tangseng',
     'name': {'zh': '98-2 · 无字真经', 'en': '98-2 · The Blank Scriptures'},
     'theme': 'wuzi', 'rank': [103300, 65400, 43200], 'reward': ['item.blankroll'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l100', 'chapter': 'ch99', 'goalKind': 'stone', 'hero': 'tangseng',
     'name': {'zh': '99-1 · 老鼋翻经', 'en': '99-1 · The Turtle Overturns the Load'},
     'theme': 'laoyuan', 'rank': [104900, 66400, 43900], 'reward': ['item.driedsutra'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
    {'id': 'l101', 'chapter': 'ch100', 'goalKind': 'throne', 'hero': 'tangseng',
     'name': {'zh': '100-1 · 五圣成真', 'en': '100-1 · Five Sages Made True'},
     'theme': 'wucheng', 'rank': [106500, 67400, 44600], 'reward': ['item.buddhahood'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 旃檀功德佛', 'en': 'Tang Sanzang · Buddha'}}},
# ---- 支线（唐僧前传，可跳过、随时可回头打，不进主线顺序）----
    {'id': 's1', 'chapter': 'side', 'side': True, 'goalKind': 'market', 'hero': 'guanyin',
     'name': {'zh': '支线 1 · 观音寻人', 'en': 'Side 1 · Guanyin Seeks the Pilgrim'},
     'theme': 'changan', 'rank': [8000, 5600, 3500], 'reward': ['item.cassock'],
     'form': {'id': 'guanyin', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '观音菩萨', 'en': 'Guanyin'}}},
    {'id': 's2', 'chapter': 'side', 'side': True, 'goalKind': 'river', 'hero': 'tangseng',
     'name': {'zh': '支线 2 · 江流儿', 'en': 'Side 2 · The River Child'},
     'theme': 'jiangliu', 'rank': [8000, 5600, 3500], 'reward': ['item.jiangliu'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 江流儿', 'en': 'Tang Sanzang'}}},
    {'id': 's3', 'chapter': 'side', 'side': True, 'goalKind': 'yinfu', 'hero': 'taizong',
     'name': {'zh': '支线 3 · 唐王游地府', 'en': 'Side 3 · The Tang Emperor in the Underworld'},
     'theme': 'difu', 'rank': [8000, 5600, 3500], 'reward': ['item.vow'],
     'form': {'id': 'taizong', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐太宗', 'en': 'Emperor Taizong'}}},
    {'id': 's4', 'chapter': 'side', 'side': True, 'goalKind': 'altar', 'hero': 'tangseng',
     'name': {'zh': '支线 4 · 水陆大会', 'en': 'Side 4 · The Grand Assembly'},
     'theme': 'shuilu', 'rank': [8000, 5600, 3500], 'reward': ['item.dharma'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '御弟三藏', 'en': 'Royal Brother Sanzang'}}},
    {'id': 's5', 'chapter': 'side', 'side': True, 'goalKind': 'ridge', 'hero': 'tangseng',
     'name': {'zh': '支线 5 · 双叉岭遇虎', 'en': 'Side 5 · Tigers at Twin-Forks Ridge'},
     'theme': 'shuangcha', 'rank': [8000, 5600, 3500], 'reward': ['item.venus'],
     'form': {'id': 'tangseng', 'armor': True, 'staff': True, 'cloud': True,
              'name': {'zh': '唐僧 · 三藏', 'en': 'Tang Sanzang'}}},
]


def build_l8():
    L = Level(100)
    # A 山道起点
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打碎木箱', 'J = swing the staff\nto smash crates')
    L.ent('peach', 6, 12); L.ent('peach', 7, 12)
    L.ent('tree', 11, 13)
    L.ent('crate', 8, 13); L.ent('crate', 9, 13)
    # B 溪涧 · 兄长来会
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    L.ground(24, 45, 13)
    npc(L, 28, 12, 'king_niu', '贤弟！你这一身披挂，果然威风！', 'Brother! That raiment of yours is truly splendid!')
    L.ent('crate', 25, 12)
    L.spikes(31, 12, 1)
    npc(L, 34, 12, 'king_jiao', '东海龙宫的好宝贝，都让你一人取来了！', 'You took the best treasures of the Dragon Palace for yourself!')
    L.plat(36, 11, 3); L.ent('peach', 37, 9)
    npc(L, 40, 12, 'king_peng', '听说贤弟七十二变，何不演一路给我们看？', 'They say you know seventy-two transformations — show us one!')
    L.ent('checkpoint', 43, 12)
    # C 云桥
    L.water(46, 50, 16)
    L.ent('mover', 47, 12, axis='h', range=4, speed=70, w=3)
    L.ent('peach', 48, 10)
    # D 松林 · 再会四位兄长
    L.ground(51, 70, 12)
    npc(L, 54, 11, 'king_shituo', '论酒量，我狮驼王可不服你！', 'When it comes to drinking, the Lion-Camel bows to no one!')
    L.ent('crate', 57, 11)
    L.spikes(60, 11, 1)
    npc(L, 62, 11, 'king_mihou', '同是猴属，咱们更该亲近亲近！', 'We are both of the monkey kind — we should be close!')
    L.plat(64, 10, 3); L.ent('jade', 65, 8)
    npc(L, 68, 11, 'king_yurong', '今日如此高兴，不如就在花果山结为兄弟！', 'Such a fine day — let us swear brotherhood here on Huaguo Mountain!')
    # E 合欢树下
    L.water(71, 75, 16)
    L.plat(72, 12, 3); L.ent('peach', 73, 10)
    # F 结拜香案
    L.ground(76, 99, 13)
    L.ent('tree', 79, 12)
    L.ent('heart', 81, 10)
    L.ent('peach', 83, 12); L.ent('peach', 84, 12)
    L.ent('crate', 86, 12)
    sign(L, 89, 12, '结拜香案', 'The Oath Altar')
    L.ent('goal', 93, 12)
    L.ent('bamboo', 96, 12); L.ent('rock', 97, 12)
    return L


def build_l9():
    L = Level(100)
    # A 鬼门关外
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打退鬼卒', 'J = swing the staff\nagainst the ghost guard')
    npc(L, 6, 13, 'oxhead', '孙悟空！你的阳寿到了，快跟我们走！', 'Sun Wukong! Your years are up — come with us!')
    L.ent('peach', 9, 12); L.ent('peach', 10, 12)
    L.ent('crate', 8, 13)
    L.ent('walker', 13, 13)
    # B 黄泉路
    L.water(17, 19, 16)
    L.plat(18, 12, 2)
    L.ground(20, 38, 13)
    L.ent('flyer', 22, 10)
    L.ent('walker', 25, 12)
    L.spikes(28, 12, 1)
    L.ent('walker', 31, 12)
    L.plat(33, 11, 3); L.ent('jade', 34, 9)
    L.ent('checkpoint', 36, 12)
    L.ent('peach', 37, 12)
    # C 忘川一段（桥板）
    L.water(39, 45, 16)
    L.plat(40, 11, 3); L.ent('peach', 41, 9)
    L.plat(44, 11, 3); L.ent('jade', 45, 9)
    # D 奈何桥
    L.ground(46, 64, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 54, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 58, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 63, 11)
    # E 忘川二段
    L.water(65, 70, 16)
    L.plat(66, 11, 3); L.ent('peach', 67, 9)
    L.plat(69, 10, 3); L.ent('jade', 70, 8)
    # F 森罗殿前
    L.ground(71, 99, 13)
    L.ent('flyer', 75, 9)
    L.ent('crate', 77, 12)
    npc(L, 80, 12, 'horseface', '大圣饶命！小的只是奉命行事……', 'Spare us, Great Sage! We were only following orders…')
    L.ent('checkpoint', 84, 12)
    npc(L, 86, 12, 'yama', '大圣息怒，生死簿在此，任凭大圣发落。', 'Calm yourself, Great Sage. The Register of Life and Death is yours to do with as you please.')
    L.ent('heart', 89, 11)
    L.ent('peach', 91, 12); L.ent('peach', 92, 12)
    sign(L, 90, 12, '森罗殿', 'Hall of Yama')
    L.ent('goal', 95, 12)
    L.ent('tree', 73, 12); L.ent('bamboo', 76, 12); L.ent('rock', 97, 12)
    L.ent('bamboo', 48, 11); L.ent('tree', 97, 12)
    return L


def build_l10():
    L = Level(100)
    # A 南天门
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n驯服天马', 'J = swing the staff\nto tame the steeds')
    npc(L, 8, 13, 'taibai', '玉帝有旨，招你上天做官，快快随我上界！', 'By decree of the Jade Emperor, you are summoned to heaven to take office. Come!')
    L.ent('peach', 10, 12); L.ent('peach', 11, 12)
    L.ent('crate', 12, 13)
    # B 云海一跳
    L.water(17, 19, 16)
    L.plat(18, 12, 2)
    # C 御马监地界
    L.ground(20, 38, 13)
    L.ent('flyer', 23, 9)
    L.ent('walker', 26, 12)
    L.spikes(29, 12, 1)
    L.ent('walker', 32, 12)
    L.plat(34, 11, 3); L.ent('jade', 35, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('peach', 38, 12)
    # D 云海二段
    L.water(39, 45, 16)
    L.plat(40, 11, 3); L.ent('peach', 41, 9)
    L.plat(44, 11, 3); L.ent('jade', 45, 9)
    # E 天河牧马
    L.ground(46, 64, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(55, 11, 1)
    L.ent('walker', 58, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 63, 11)
    # F 云桥
    L.water(65, 70, 16)
    L.plat(66, 11, 3); L.ent('peach', 67, 9)
    L.plat(69, 10, 3); L.ent('jade', 70, 8)
    # G 御马监衙门
    L.ground(71, 99, 13)
    L.ent('crate', 75, 12)
    npc(L, 78, 12, 'officer', '这「弼马温」……未入流，是顶小顶小的官儿！', 'This "Keeper of the Stables"… is unranked — the very lowest of posts!')
    L.ent('flyer', 82, 9)
    L.ent('heart', 85, 11)
    L.ent('peach', 88, 12); L.ent('peach', 89, 12)
    sign(L, 90, 12, '御马监', 'The Imperial Stables')
    L.ent('goal', 94, 12)
    L.ent('tree', 73, 12); L.ent('bamboo', 81, 12)
    L.ent('bamboo', 96, 12); L.ent('rock', 97, 12)
    L.ent('tree', 86, 12)
    return L


def build_l11():
    L = Level(100)
    # A 花果山前沿 · 巨灵神叫阵
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打退天兵', 'J = swing the staff\nagainst the heavenly host')
    L.ent('flyer', 6, 10)
    npc(L, 9, 13, 'juling', '我是巨灵神！先来试试你的斤两！', 'I am Juling the Mighty! Let us see what you are made of!')
    L.ent('crate', 12, 13)
    L.ent('peach', 11, 12); L.ent('peach', 13, 12)
    # B 山涧一跳
    L.water(17, 19, 16)
    L.plat(18, 12, 2)
    # C 天兵列阵
    L.ground(20, 38, 13)
    L.ent('flyer', 23, 9)
    L.ent('walker', 26, 12)
    L.spikes(29, 12, 1)
    L.ent('walker', 32, 12)
    L.ent('flyer', 34, 9)
    L.plat(35, 11, 3); L.ent('jade', 36, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('peach', 38, 12)
    # D 山涧二段
    L.water(39, 45, 16)
    L.plat(40, 11, 3); L.ent('peach', 41, 9)
    L.plat(44, 11, 3); L.ent('jade', 45, 9)
    # E 哪吒拦路
    L.ground(46, 64, 12)
    L.ent('walker', 50, 11)
    L.plat(52, 10, 3); L.ent('peach', 53, 8)
    L.ent('flyer', 55, 9)
    L.ent('walker', 57, 11)
    L.spikes(59, 11, 1)
    npc(L, 61, 11, 'nezha', '你有多大本领，敢称「齐天大圣」？吃我一枪！', 'What power have you, to call yourself the Great Sage Equal to Heaven? Take this!')
    L.ent('checkpoint', 63, 11)
    # F 山涧三段
    L.water(65, 70, 16)
    L.plat(66, 11, 3); L.ent('peach', 67, 9)
    L.plat(69, 10, 3); L.ent('jade', 70, 8)
    # G 李天王帅营
    L.ground(71, 99, 13)
    L.ent('crate', 75, 12)
    npc(L, 80, 12, 'litianwang', '妖猴！天兵到此，还不快快受降！', 'Wicked ape! Heaven\'s host is here — surrender at once!')
    L.ent('flyer', 84, 9)
    L.ent('heart', 86, 11)
    L.ent('peach', 88, 12); L.ent('peach', 89, 12)
    sign(L, 90, 12, '天兵帅营', 'Heavenly Camp')
    L.ent('goal', 94, 12)
    L.ent('tree', 73, 12); L.ent('bamboo', 82, 12)
    L.ent('tree', 97, 12); L.ent('rock', 98, 12)
    return L


def build_l12():
    L = Level(100)
    # A 园门 · 土地引路
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n赶走守园力士', 'J = swing the staff\nagainst the garden guards')
    npc(L, 8, 13, 'tudigong', '大圣，这蟠桃园从今日起就归您看管了。', 'Great Sage, from today this Peach Garden is yours to keep.')
    L.ent('peach', 11, 12); L.ent('peach', 12, 12)
    L.ent('tree', 15, 13)
    L.ent('walker', 16, 13)
    # B 云隙一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 前园桃林
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 云隙二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 中园
    L.ground(47, 66, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 50, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.spikes(64, 11, 1)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 云隙三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 后园 · 九千年大桃树 · 七仙女
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'fairy', '奉王母娘娘旨意，特来摘取蟠桃，以备胜会。', 'By order of the Queen Mother, we come to pick peaches for the grand banquet.')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '蟠桃园', 'The Peach Garden')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    L.ent('rock', 78, 12)
    return L


def build_l13():
    L = Level(100)
    # A 赴会路上 · 赤脚大仙
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打退守园力士', 'J = swing the staff\nagainst the guards')
    npc(L, 9, 13, 'chijiao', '大圣何往？俺正要赶去赴那蟠桃胜会哩！', 'Where are you bound, Great Sage? I am hurrying to the grand peach banquet myself!')
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('tree', 15, 13)
    L.ent('walker', 16, 13)
    # B 云隙一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 瑶池外廊
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 云隙二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 瑶池长廊
    L.ground(47, 66, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 50, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 云隙三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 瑶池仙宴
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'fairy', '仙宴尚未开启，怎的这酒肴都少了？', 'The feast has not even begun — why are the dishes half gone?')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '瑶池胜会', 'Grand Banquet')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_l14():
    L = Level(100)
    # A 花果山前沿 · 二郎神叫阵
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打退哮天犬', 'J = swing the staff\nagainst the hounds')
    L.ent('flyer', 7, 10)
    npc(L, 10, 13, 'erlang', '妖猴！我乃灌江口二郎显圣真君，特来拿你！', 'Wicked ape! I am Erlang, the Illustrious Sage of Guanjiang Mouth — here to take you!')
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('tree', 15, 13)
    L.ent('walker', 16, 13)
    # B 山涧一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 犬阵
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 28, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 山涧二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 梅山兄弟拦路
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 山涧三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 天罗地网
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    L.ent('walker', 80, 12)
    L.ent('flyer', 84, 9)
    L.ent('crate', 86, 12)
    sign(L, 89, 12, '天罗地网', 'Heaven\'s Net')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    L.ent('peach', 91, 12); L.ent('peach', 92, 12)
    return L


def build_l15():
    L = Level(100)
    # A 斩妖台外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打散雷丸', 'J = swing the staff\nagainst the thunder balls')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 云隙一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 斩妖台
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 云隙二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 兜率宫外廊
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 云隙三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 兜率宫 · 八卦炉
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'laozi', '这妖猴偷了我的金丹，待我用三昧真火慢慢炼他！', 'This ape stole my golden pills — let me refine him slowly with the fire of samadhi!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '兜率宫', 'Tushita Palace')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_l16():
    L = Level(100)
    # A 兜率宫外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打退雷将', 'J = swing the staff\nagainst the thunder generals')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 云隙一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 通明殿外廊
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 云隙二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 三十六雷将
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 云隙三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 通明殿门
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'laozi', '这猴头打出来了！快去请西天如来佛祖！', 'The ape is loose! Send for the Tathagata of the West at once!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '通明殿', 'Bright Hall')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_l17():
    L = Level(100)
    # A 西天门外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n打散雷丸', 'J = swing the staff\nagainst the thunder balls')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 云隙一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 掌中云路
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 云隙二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 肉红柱子间
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 云隙三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 如来掌心
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'rulai', '你若有本事，一筋斗翻出我这手掌，便算你赢。', 'If you can somersault clear of my palm, you win the wager.')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '掌中世界', 'The Palm')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_l18():
    L = Level(100)
    # A 长安城外古道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开妖邪', 'J = swing the nine-ring staff\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 山涧一跳
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 秋山林径
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 枫林二段
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 两界山前
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 石桥三段
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 两界山 · 压帖石山
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'sage', '此山旧名五行山，今改作两界山。山下压着一个神猴，只等取经人来救他。', 'This mountain was once the Five-Element Mountain. A divine monkey is pinned beneath it, waiting for the scripture pilgrim.')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '两界山', 'Two-Border Mountain')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_l19():
    L = Level(100)
    # A 蛇盘山道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 扬蹄踏击\n涉水无伤', 'J = trample with hooves\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 涧水一跃（白龙入水不伤 → 水面可直接走，浮台辅助）
    L.water(19, 24, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    L.plat(23, 11, 2); L.ent('peach', 23, 9)
    # C 涧边栈道
    L.ground(25, 42, 13)
    L.ent('flyer', 28, 9)
    L.ent('walker', 31, 12)
    L.ent('crate', 33, 12)
    L.spikes(35, 12, 1)
    L.ent('walker', 38, 12)
    L.plat(39, 11, 3); L.ent('peach', 40, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 27, 12)
    # D 深涧二段
    L.water(43, 48, 16)
    L.plat(44, 11, 3); L.ent('peach', 45, 9)
    L.plat(47, 10, 3); L.ent('jade', 48, 8)
    # E 鹰愁涧崖
    L.ground(49, 68, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 55, 9)
    L.spikes(58, 11, 1)
    L.ent('walker', 61, 11)
    L.ent('crate', 51, 11)
    L.plat(64, 10, 3); L.ent('peach', 65, 8)
    L.ent('checkpoint', 68, 11)
    L.ent('bamboo', 54, 11); L.ent('bamboo', 62, 11)
    # F 涧上三跳
    L.water(69, 73, 16)
    L.plat(70, 11, 3); L.ent('peach', 71, 9)
    # G 鹰愁涧深潭
    L.ground(74, 99, 13)
    L.ent('heart', 78, 11)
    npc(L, 82, 12, 'tudi', '这涧中有一条白龙，吞了长老的白马，潜回水底不肯出来。', 'A white dragon dwells in this ravine — it swallowed the master\'s horse and hides at the bottom.')
    L.ent('peach', 86, 12); L.ent('peach', 87, 12)
    L.ent('crate', 89, 12)
    sign(L, 91, 12, '鹰愁涧', 'Eagle-Grief Ravine')
    L.ent('goal', 95, 12)
    L.ent('tree', 76, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 84, 12); L.ent('bamboo', 93, 12)
    return L


def build_s1():
    L = Level(100)
    # A 长安城外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥杨柳甘露\n荡开妖邪', 'J = sweep with sweet dew\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 护城河
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 朱雀大街
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 西市
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 坊市深巷
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 城门口
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 市集 · 袈裟锡杖摊
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'elder', '这袈裟锡杖要卖七千两？两个癞疥和尚，也敢说这大话！', 'Seven thousand taels for that cassock and staff? Two scabby monks — what a boast!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '长安市集', 'Chang\'an Market')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_s2():
    L = Level(100)
    # A 江州道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n涉水无伤', 'J = swing the nine-ring staff\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 江汊
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 江堤
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 芦苇荡
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 江村
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 江口
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 金山寺下 · 江边
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '阿弥陀佛……江上漂来个木匣，里头有婴儿啼哭！', 'Amitabha... a wooden box drifts on the river, and a baby cries inside!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '金山寺', 'Golden Mountain Temple')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s3():
    L = Level(100)
    # A 长安宫外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥天子剑\n荡开鬼卒', 'J = swing the imperial sword\nagainst ghost soldiers')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 忘川一渡
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 黄泉路
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 奈何桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 枉死城
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 鬼门关外
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 森罗殿
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'yama', '陛下阳寿未终，还有二十年。崔判官，送他还阳！', 'Your Majesty\'s span is not yet ended — twenty years remain. Judge Cui, see him back to the living!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '森罗殿', 'Court of Yama')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s4():
    L = Level(100)
    # A 长安城内
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开妖邪', 'J = swing the nine-ring staff\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 放生池
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 幡旗下长街
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 香炉桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 僧众席
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 坛前御道
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 三层法坛
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '玄奘法师佛法高深，就请他登坛主法，讲《受生度亡经》！', 'Xuanzang knows the Dharma deeply — let him mount the altar and preach!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '水陆大会', 'Grand Assembly')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s5():
    L = Level(100)
    # A 出长安关
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开野兽', 'J = swing the nine-ring staff\nagainst wild beasts')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 山涧
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 荒坡
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 断崖
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 虎穴外围
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 乱石沟
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 双叉岭口
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '长老莫怕，老道太白金星特来解厄。前有猎户刘伯钦，可保你到两界山。', 'Fear not, elder — I am the Star of Venus, come to free you. Ahead lives the hunter Liu Boqin, who will see you to the Two-Border Mountain.')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '双叉岭', 'Twin-Forks Ridge')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s1():
    L = Level(100)
    # A 长安城外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥杨柳甘露\n荡开妖邪', 'J = sweep with sweet dew\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 护城河
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 朱雀大街
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 西市
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 坊市深巷
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 城门口
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 市集 · 袈裟锡杖摊
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'elder', '这袈裟锡杖要卖七千两？两个癞疥和尚，也敢说这大话！', 'Seven thousand taels for that cassock and staff? Two scabby monks — what a boast!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '长安市集', 'Chang\'an Market')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_s2():
    L = Level(100)
    # A 江州道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n涉水无伤', 'J = swing the nine-ring staff\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 江汊
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 江堤
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 芦苇荡
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 江村
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 江口
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 金山寺下 · 江边
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '阿弥陀佛……江上漂来个木匣，里头有婴儿啼哭！', 'Amitabha... a wooden box drifts on the river, and a baby cries inside!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '金山寺', 'Golden Mountain Temple')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s3():
    L = Level(100)
    # A 长安宫外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥天子剑\n荡开鬼卒', 'J = swing the imperial sword\nagainst ghost soldiers')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 忘川一渡
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 黄泉路
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 奈何桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 枉死城
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 鬼门关外
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 森罗殿
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'yama', '陛下阳寿未终，还有二十年。崔判官，送他还阳！', 'Your Majesty\'s span is not yet ended — twenty years remain. Judge Cui, see him back to the living!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '森罗殿', 'Court of Yama')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s4():
    L = Level(100)
    # A 长安城内
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开妖邪', 'J = swing the nine-ring staff\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 放生池
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 幡旗下长街
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 香炉桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 僧众席
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 坛前御道
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 三层法坛
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '玄奘法师佛法高深，就请他登坛主法，讲《受生度亡经》！', 'Xuanzang knows the Dharma deeply — let him mount the altar and preach!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '水陆大会', 'Grand Assembly')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s5():
    L = Level(100)
    # A 出长安关
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开野兽', 'J = swing the nine-ring staff\nagainst wild beasts')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 山涧
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 荒坡
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 断崖
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 虎穴外围
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 乱石沟
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 双叉岭口
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '长老莫怕，老道太白金星特来解厄。前有猎户刘伯钦，可保你到两界山。', 'Fear not, elder — I am the Star of Venus, come to free you. Ahead lives the hunter Liu Boqin, who will see you to the Two-Border Mountain.')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '双叉岭', 'Twin-Forks Ridge')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s1():
    L = Level(100)
    # A 长安城外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥杨柳甘露\n荡开妖邪', 'J = sweep with sweet dew\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 护城河
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 朱雀大街
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 西市
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 坊市深巷
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 城门口
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 市集 · 袈裟锡杖摊
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'elder', '这袈裟锡杖要卖七千两？两个癞疥和尚，也敢说这大话！', 'Seven thousand taels for that cassock and staff? Two scabby monks — what a boast!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '长安市集', 'Chang\'an Market')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_s2():
    L = Level(100)
    # A 江州道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n涉水无伤', 'J = swing the nine-ring staff\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 江汊
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 江堤
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 芦苇荡
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 江村
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 江口
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 金山寺下 · 江边
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '阿弥陀佛……江上漂来个木匣，里头有婴儿啼哭！', 'Amitabha... a wooden box drifts on the river, and a baby cries inside!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '金山寺', 'Golden Mountain Temple')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s3():
    L = Level(100)
    # A 长安宫外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥天子剑\n荡开鬼卒', 'J = swing the imperial sword\nagainst ghost soldiers')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 忘川一渡
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 黄泉路
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 奈何桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 枉死城
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 鬼门关外
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 森罗殿
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'yama', '陛下阳寿未终，还有二十年。崔判官，送他还阳！', 'Your Majesty\'s span is not yet ended — twenty years remain. Judge Cui, see him back to the living!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '森罗殿', 'Court of Yama')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s4():
    L = Level(100)
    # A 长安城内
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开妖邪', 'J = swing the nine-ring staff\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 放生池
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 幡旗下长街
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 香炉桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 僧众席
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 坛前御道
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 三层法坛
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '玄奘法师佛法高深，就请他登坛主法，讲《受生度亡经》！', 'Xuanzang knows the Dharma deeply — let him mount the altar and preach!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '水陆大会', 'Grand Assembly')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s5():
    L = Level(100)
    # A 出长安关
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开野兽', 'J = swing the nine-ring staff\nagainst wild beasts')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 山涧
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 荒坡
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 断崖
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 虎穴外围
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 乱石沟
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 双叉岭口
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '长老莫怕，老道太白金星特来解厄。前有猎户刘伯钦，可保你到两界山。', 'Fear not, elder — I am the Star of Venus, come to free you. Ahead lives the hunter Liu Boqin, who will see you to the Two-Border Mountain.')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '双叉岭', 'Twin-Forks Ridge')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s1():
    L = Level(100)
    # A 长安城外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥杨柳甘露\n荡开妖邪', 'J = sweep with sweet dew\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 护城河
    L.water(19, 22, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 朱雀大街
    L.ground(23, 40, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 31, 12)
    L.spikes(33, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 25, 12)
    # D 西市
    L.water(41, 46, 16)
    L.plat(42, 11, 3); L.ent('peach', 43, 9)
    L.plat(45, 10, 3); L.ent('jade', 46, 8)
    # E 坊市深巷
    L.ground(47, 66, 12)
    L.ent('walker', 50, 11)
    L.ent('flyer', 53, 9)
    L.spikes(56, 11, 1)
    L.ent('walker', 59, 11)
    L.ent('crate', 49, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 66, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 60, 11)
    # F 城门口
    L.water(67, 71, 16)
    L.plat(68, 11, 3); L.ent('peach', 69, 9)
    # G 市集 · 袈裟锡杖摊
    L.ground(72, 99, 13)
    L.ent('heart', 76, 11)
    npc(L, 80, 12, 'elder', '这袈裟锡杖要卖七千两？两个癞疥和尚，也敢说这大话！', 'Seven thousand taels for that cassock and staff? Two scabby monks — what a boast!')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 87, 12)
    sign(L, 89, 12, '长安市集', 'Chang\'an Market')
    L.ent('goal', 94, 12)
    L.ent('tree', 74, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 82, 12); L.ent('bamboo', 95, 12)
    return L


def build_s2():
    L = Level(100)
    # A 江州道
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n涉水无伤', 'J = swing the nine-ring staff\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 江汊
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 江堤
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 芦苇荡
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 江村
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 江口
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 金山寺下 · 江边
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '阿弥陀佛……江上漂来个木匣，里头有婴儿啼哭！', 'Amitabha... a wooden box drifts on the river, and a baby cries inside!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '金山寺', 'Golden Mountain Temple')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s3():
    L = Level(100)
    # A 长安宫外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥天子剑\n荡开鬼卒', 'J = swing the imperial sword\nagainst ghost soldiers')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 忘川一渡
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 黄泉路
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 奈何桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 枉死城
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 鬼门关外
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 森罗殿
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'yama', '陛下阳寿未终，还有二十年。崔判官，送他还阳！', 'Your Majesty\'s span is not yet ended — twenty years remain. Judge Cui, see him back to the living!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '森罗殿', 'Court of Yama')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s4():
    L = Level(100)
    # A 长安城内
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开妖邪', 'J = swing the nine-ring staff\nagainst evil')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 放生池
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 幡旗下长街
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 香炉桥
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 僧众席
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 坛前御道
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 三层法坛
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '玄奘法师佛法高深，就请他登坛主法，讲《受生度亡经》！', 'Xuanzang knows the Dharma deeply — let him mount the altar and preach!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '水陆大会', 'Grand Assembly')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_s5():
    L = Level(100)
    # A 出长安关
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n荡开野兽', 'J = swing the nine-ring staff\nagainst wild beasts')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 山涧
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 荒坡
    L.ground(24, 41, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 32, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(38, 11, 3); L.ent('peach', 39, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 断崖
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 虎穴外围
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 乱石沟
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 双叉岭口
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '长老莫怕，老道太白金星特来解厄。前有猎户刘伯钦，可保你到两界山。', 'Fear not, elder — I am the Star of Venus, come to free you. Ahead lives the hunter Liu Boqin, who will see you to the Two-Border Mountain.')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '双叉岭', 'Twin-Forks Ridge')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_l20():
    L = Level(100)
    # A 高老庄外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九齿钉耙\n吃桃双倍分', 'J = swing the nine-tooth rake\neat peaches x2 score')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 庄前水塘
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 晒谷场
    L.ground(24, 41, 13)
    L.ent('flyer', 26, 9)
    L.ent('walker', 29, 12)
    L.ent('crate', 32, 12)
    L.spikes(37, 12, 1)
    L.ent('walker', 39, 12)
    L.plat(35, 11, 3); L.ent('peach', 35, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 26, 12)
    # D 田埂
    L.water(42, 47, 16)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    L.plat(46, 10, 3); L.ent('jade', 47, 8)
    # E 庄后竹园
    L.ground(48, 67, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 54, 9)
    L.spikes(59, 11, 1)
    L.ent('walker', 61, 11)
    L.ent('crate', 50, 11)
    L.plat(63, 10, 3); L.ent('peach', 64, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 61, 11)
    # F 云栈洞外沟
    L.water(68, 72, 16)
    L.plat(69, 11, 3); L.ent('peach', 70, 9)
    # G 高老庄门楼
    L.ground(73, 99, 13)
    L.ent('heart', 77, 11)
    npc(L, 81, 12, 'elder', '那妖怪原是天上的天蓬元帅，错投了猪胎！', 'That monster was once Marshal Tianpeng of Heaven, born into a pig\'s body by mistake!')
    L.ent('peach', 85, 12); L.ent('peach', 86, 12)
    L.ent('crate', 88, 12)
    sign(L, 90, 12, '高老庄', 'Gao Village')
    L.ent('goal', 95, 12)
    L.ent('tree', 75, 12); L.ent('tree', 97, 12)
    L.ent('bamboo', 83, 12); L.ent('bamboo', 93, 12)
    return L


def build_l21():
    """22-1 · 流沙河 —— 河段为主的「大关」（128 × 18）：四段弱水 + 三沙洲"""
    L = Level(128)
    # A 河岸（起） 0-16
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥降妖宝杖\n水行不淹', 'J = swing the demon-quelling staff\nwater cannot drown you')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # B 弱水一段（17-27）
    L.water(17, 27, 16)
    L.plat(18, 12, 3); L.ent('jade', 19, 10)
    L.plat(22, 11, 2); L.ent('peach', 22, 9)
    L.plat(25, 12, 3); L.ent('walker', 26, 11)
    # C 沙洲一（28-44）
    L.ground(28, 44, 13)
    L.ent('flyer', 31, 9)
    L.ent('walker', 34, 12)
    L.ent('crate', 36, 12)
    L.spikes(40, 12, 1)
    L.ent('walker', 42, 12)
    L.plat(33, 10, 3); L.ent('peach', 34, 8)
    L.ent('checkpoint', 43, 12)
    L.ent('bamboo', 30, 12)
    # D 弱水二段（45-57）
    L.water(45, 57, 16)
    L.plat(46, 11, 3); L.ent('peach', 47, 9)
    L.plat(50, 10, 2)
    L.plat(53, 11, 3); L.ent('jade', 54, 9)
    L.plat(56, 12, 2)
    # E 沙洲二（58-76）
    L.ground(58, 76, 12)
    L.ent('walker', 61, 11)
    L.ent('flyer', 64, 9)
    L.ent('crate', 66, 11)
    L.spikes(70, 11, 1)
    L.ent('walker', 73, 11)
    L.plat(68, 9, 3); L.ent('peach', 69, 7)
    L.ent('checkpoint', 75, 11)
    L.ent('bamboo', 60, 11); L.ent('bamboo', 74, 11)
    L.ent('heart', 63, 9)
    # F 弱水三段（77-91）
    L.water(77, 91, 16)
    L.plat(78, 11, 3); L.ent('peach', 79, 9)
    L.plat(82, 12, 2); L.ent('flyer', 84, 10)
    L.plat(85, 10, 3); L.ent('jade', 86, 8)
    L.plat(89, 12, 2); L.ent('flyer', 90, 9)
    # G 沙洲三（92-112）
    L.ground(92, 112, 13)
    L.ent('walker', 95, 12)
    L.ent('walker', 98, 12)
    L.ent('crate', 100, 12)
    L.spikes(104, 12, 1)
    L.ent('flyer', 107, 9)
    L.ent('walker', 109, 12)
    L.plat(96, 10, 3); L.ent('peach', 97, 8)
    L.plat(106, 10, 3); L.ent('peach', 107, 8)
    L.ent('checkpoint', 111, 12)
    L.ent('bamboo', 94, 12); L.ent('bamboo', 110, 12)
    # H 弱水四段（113-118）
    L.water(113, 118, 16)
    L.plat(114, 12, 3)
    # I 流沙河口（119-127）
    L.ground(119, 127, 13)
    npc(L, 121, 12, 'tudi', '八百流沙界，三千弱水深。鹅毛飘不起，芦花定底沉。', 'Eight hundred li of shifting sand, three thousand of weak water — even a feather will not float here.')
    L.ent('goal', 124, 12)
    L.ent('tree', 122, 12); L.ent('tree', 126, 12)
    return L


def build_l22():
    """24-1 · 五庄观（第24-26回）—— 万寿山道观 + 人参果树，常规 112 格"""
    L = Level(112)
    # A 万寿山道（起）
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n推倒宝树', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 云梯涧（山涧）
    L.water(19, 24, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 山门石阶
    L.ground(25, 44, 13)
    L.ent('flyer', 28, 9)
    L.ent('walker', 31, 12)
    L.ent('crate', 34, 12)
    L.spikes(38, 12, 1)
    L.ent('walker', 41, 12)
    L.plat(39, 10, 3); L.ent('peach', 40, 8)
    L.ent('checkpoint', 43, 12)
    L.ent('bamboo', 27, 12)
    # D 后院涧桥
    L.water(45, 50, 16)
    L.plat(46, 11, 3); L.ent('peach', 47, 9)
    L.plat(49, 10, 3); L.ent('jade', 50, 8)
    # E 人参果园外
    L.ground(51, 74, 12)
    L.ent('walker', 54, 11)
    L.ent('flyer', 57, 9)
    L.ent('crate', 59, 11)
    L.spikes(63, 11, 1)
    L.ent('walker', 66, 11)
    L.ent('walker', 70, 11)
    L.plat(64, 9, 3); L.ent('peach', 65, 7)
    L.ent('checkpoint', 73, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 71, 11)
    L.ent('heart', 67, 9)
    # F 观前池
    L.water(75, 80, 16)
    L.plat(76, 11, 3); L.ent('peach', 77, 9)
    # G 五庄观（人参果树）
    L.ground(81, 111, 13)
    npc(L, 84, 12, 'tudi', '这树三千年一开花，三千年一结果，三千年才得熟，吃一个活四万七千年。', 'This tree flowers once in three thousand years, fruits in another three thousand, and ripens in a third — one fruit adds forty-seven thousand years of life.')
    L.ent('peach', 88, 12); L.ent('peach', 89, 12)
    L.ent('crate', 92, 12)
    L.ent('walker', 96, 12)
    L.plat(97, 11, 3); L.ent('jade', 98, 9)
    L.spikes(101, 12, 1)
    L.ent('flyer', 104, 9)
    sign(L, 104, 12, '万寿山 五庄观', 'Wuzhuang Temple, Mount Longevity')
    L.ent('goal', 108, 12)
    L.ent('tree', 82, 12); L.ent('tree', 110, 12)
    L.ent('bamboo', 90, 12); L.ent('bamboo', 99, 12)
    return L


def build_l25():
    """27-3 · 白虎岭·老翁（白骨现形）—— 108 格"""
    L = Level(108)
    # A 白虎岭外
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n识破妖变', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # B 枯涧
    L.water(19, 23, 16)
    L.plat(20, 12, 3); L.ent('jade', 21, 10)
    # C 荒坡
    L.ground(24, 43, 13)
    L.ent('flyer', 27, 9)
    L.ent('walker', 30, 12)
    L.ent('crate', 33, 12)
    L.spikes(37, 12, 1)
    L.ent('walker', 40, 12)
    L.plat(38, 10, 3); L.ent('peach', 39, 8)
    L.ent('checkpoint', 42, 12)
    L.ent('bamboo', 26, 12)
    # D 白骨涧
    L.water(44, 49, 16)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(48, 10, 3); L.ent('jade', 49, 8)
    # E 岭上乱石
    L.ground(50, 73, 12)
    L.ent('walker', 53, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 58, 11)
    L.spikes(62, 11, 1)
    L.ent('walker', 65, 11)
    L.ent('walker', 69, 11)
    L.plat(63, 9, 3); L.ent('peach', 64, 7)
    L.ent('checkpoint', 72, 11)
    L.ent('bamboo', 52, 11); L.ent('bamboo', 70, 11)
    L.ent('heart', 66, 9)
    # F 涧二
    L.water(74, 78, 16)
    L.plat(75, 11, 3); L.ent('peach', 76, 9)
    # G 白骨洞前
    L.ground(79, 107, 13)
    npc(L, 82, 12, 'tudi', '此山名叫白虎岭，岭上有个白骨洞，洞里那妖精会变作村姑、老妇、老翁骗人。', 'This is White Tiger Ridge. In the Bone Cave lives a fiend who takes the shape of a girl, an old woman or an old man to deceive travellers.')
    L.ent('peach', 86, 12); L.ent('peach', 87, 12)
    L.ent('crate', 90, 12)
    L.ent('walker', 94, 12)
    L.plat(95, 11, 3); L.ent('jade', 96, 9)
    L.spikes(99, 12, 1)
    L.ent('flyer', 102, 9)
    sign(L, 101, 12, '白虎岭 · 白骨洞', 'White Tiger Ridge · Bone Cave')
    L.ent('goal', 105, 12)
    L.ent('tree', 80, 12); L.ent('tree', 106, 12)
    L.ent('bamboo', 88, 12); L.ent('bamboo', 97, 12)
    return L


def build_l23():
    """27-1 · 白虎岭·村姑送斋 —— 短关（64 格）：引路 + 第一次变化"""
    L = Level(64)
    L.ground(0, 15, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n火眼识妖', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    # 枯涧
    L.water(16, 20, 16)
    L.plat(17, 12, 3); L.ent('jade', 18, 10)
    # 岭下荒坡
    L.ground(21, 40, 13)
    L.ent('flyer', 24, 9)
    L.ent('walker', 27, 12)
    L.ent('crate', 30, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(31, 11, 3); L.ent('peach', 32, 9)
    L.ent('bamboo', 23, 12)
    L.ent('checkpoint', 39, 12)
    # 岭口（村姑站在前面）
    L.ground(41, 63, 13)
    npc(L, 44, 12, 'tudi', '长老，这岭上荒无人烟，哪里来的村姑送斋？莫要上当。', 'Elder, no one lives on this ridge — where would a village girl bring rice from? Be careful.')
    L.ent('peach', 48, 12)
    L.ent('crate', 51, 12)
    L.ent('walker', 55, 12)
    L.plat(52, 11, 3); L.ent('jade', 53, 9)
    sign(L, 56, 12, '白虎岭', 'White Tiger Ridge')
    L.ent('goal', 61, 12)
    L.ent('tree', 43, 12)
    L.ent('bamboo', 47, 12); L.ent('bamboo', 57, 12)
    return L


def build_l24():
    """27-2 · 白虎岭·老妇寻女 —— 中短关（72 格）：第二次变化"""
    L = Level(72)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n莫信假面', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 岭腰石梁
    L.ground(17, 34, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 34, 12)
    L.ent('bamboo', 19, 12)
    # 涧
    L.water(35, 40, 16)
    L.plat(36, 11, 3); L.ent('jade', 37, 9)
    L.plat(39, 10, 2); L.ent('peach', 39, 8)
    # 岭上
    L.ground(41, 71, 12)
    npc(L, 44, 11, 'tudi', '这老妇说是寻女儿——她女儿早被妖怪吃了，哪还有女儿可寻？', 'She says she seeks her daughter — but her daughter was eaten by the fiend long ago.')
    L.ent('walker', 48, 11)
    L.ent('flyer', 52, 9)
    L.ent('crate', 55, 11)
    L.spikes(59, 11, 1)
    L.ent('walker', 62, 11)
    L.plat(56, 10, 3); L.ent('peach', 57, 8)
    L.plat(64, 10, 3); L.ent('jade', 65, 8)
    sign(L, 65, 11, '白虎岭 · 岭上', 'White Tiger Ridge')
    L.ent('goal', 68, 11)
    L.ent('tree', 43, 11); L.ent('tree', 70, 11)
    L.ent('bamboo', 50, 11); L.ent('bamboo', 60, 11)
    return L


def build_l26():
    """27-4 · 恨逐美猴王 —— 短关（80 格）：唐僧写贬书"""
    L = Level(80)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n(师傅不信你)', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 岭下大道
    L.ground(17, 36, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 35, 12)
    L.ent('bamboo', 19, 12)
    # 涧
    L.water(37, 42, 16)
    L.plat(38, 11, 3); L.ent('jade', 39, 9)
    L.plat(41, 10, 2); L.ent('peach', 41, 8)
    # 荒坡
    L.ground(43, 62, 12)
    L.ent('walker', 46, 11)
    L.ent('flyer', 50, 9)
    L.ent('crate', 53, 11)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.plat(54, 10, 3); L.ent('peach', 55, 8)
    L.ent('checkpoint', 62, 11)
    L.ent('bamboo', 45, 11); L.ent('bamboo', 59, 11)
    # 濯垢泉边（唐僧一念紧箍咒之地）
    L.ground(63, 79, 13)
    npc(L, 66, 12, 'tudi', '长老息怒……大师兄打的真是妖怪啊。', 'Master, calm yourself… what he struck really was a fiend.')
    L.ent('peach', 69, 12); L.ent('peach', 70, 12)
    L.ent('walker', 73, 12)
    sign(L, 72, 12, '白虎岭 · 西坡', 'White Tiger Ridge')
    L.ent('goal', 76, 12)
    L.ent('tree', 64, 12); L.ent('tree', 79, 12)
    L.ent('bamboo', 68, 12)
    return L


def build_l27():
    """28-1 · 黑松林（第28回 花果山群妖聚义 黑松林三藏逢魔）—— 84 格"""
    L = Level(84)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n莫离师太远', 'J = swing the nine-ring staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 松林深处
    L.ground(17, 38, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('bamboo', 19, 12)
    # 碗子山下（平缓林道，不设深涧）
    L.ground(38, 66, 12)
    L.plat(42, 10, 3); L.ent('jade', 43, 8)
    L.plat(45, 10, 2); L.ent('peach', 45, 8)
    L.ent('walker', 48, 11)
    L.ent('flyer', 52, 9)
    L.ent('crate', 55, 11)
    L.spikes(59, 11, 1)
    L.ent('walker', 62, 11)
    L.plat(56, 10, 3); L.ent('peach', 57, 8)
    L.ent('checkpoint', 65, 11)
    L.ent('bamboo', 47, 11); L.ent('bamboo', 64, 11)
    L.ent('heart', 60, 9)
    # 波月洞前
    L.ground(67, 83, 13)
    npc(L, 70, 12, 'tudi', '此乃碗子山波月洞，洞里住着个黄袍妖怪，长老千万小心。', 'This is Moon-Wave Cave on Bowl Mountain — a yellow-robed fiend dwells inside. Take great care.')
    L.ent('peach', 73, 12)
    L.ent('walker', 77, 12)
    L.plat(74, 11, 3); L.ent('jade', 75, 9)
    sign(L, 78, 12, '碗子山 · 波月洞', 'Bowl Mountain · Moon-Wave Cave')
    L.ent('goal', 81, 12)
    L.ent('tree', 69, 12); L.ent('tree', 83, 12)
    return L


def build_l28():
    """28-2 · 百花羞（第29回 脱难江流来国土 承恩八戒转山林）—— 76 格"""
    L = Level(76)
    L.ground(0, 15, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖', 'J = swing the nine-ring staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 洞中后院
    L.ground(17, 36, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 35, 12)
    L.ent('bamboo', 19, 12)
    # 后山水
    L.water(37, 42, 16)
    L.plat(38, 11, 3); L.ent('jade', 39, 9)
    L.plat(41, 10, 2); L.ent('peach', 41, 8)
    # 后门小径
    L.ground(43, 62, 12)
    L.ent('walker', 46, 11)
    L.ent('flyer', 50, 9)
    L.ent('crate', 53, 11)
    L.spikes(57, 11, 1)
    L.ent('walker', 60, 11)
    L.plat(54, 10, 3); L.ent('peach', 55, 8)
    L.ent('checkpoint', 62, 11)
    L.ent('bamboo', 45, 11); L.ent('bamboo', 58, 11)
    # 后门
    L.ground(63, 75, 13)
    npc(L, 65, 12, 'tudi', '公主全仗长老带这封家书回宝象国，救她出难。', 'The princess trusts you to carry her letter to the King of Elephant Land.')
    L.ent('peach', 68, 12); L.ent('peach', 69, 12)
    L.ent('walker', 72, 12)
    sign(L, 70, 12, '波月洞 · 后门', 'Moon-Wave Cave · Back Gate')
    L.ent('goal', 73, 12)
    L.ent('tree', 64, 12); L.ent('tree', 75, 12)
    return L


def build_l29():
    """29-1 · 宝象国（第29回）—— 96 格，御街入金殿"""
    L = Level(96)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n进殿呈家书', 'J = swing the nine-ring staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # 御街
    L.ground(19, 40, 13)
    L.ent('flyer', 22, 9)
    L.ent('walker', 26, 12)
    L.ent('crate', 29, 12)
    L.spikes(34, 12, 1)
    L.ent('walker', 37, 12)
    L.plat(30, 11, 3); L.ent('peach', 31, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 21, 12)
    # 护城河
    L.water(41, 47, 16)
    L.plat(42, 11, 3); L.ent('jade', 43, 9)
    L.plat(45, 10, 3); L.ent('peach', 46, 8)
    # 宫前广场
    L.ground(48, 70, 12)
    L.ent('walker', 51, 11)
    L.ent('flyer', 55, 9)
    L.ent('crate', 58, 11)
    L.spikes(63, 11, 1)
    L.ent('walker', 66, 11)
    L.plat(59, 10, 3); L.ent('peach', 60, 8)
    L.ent('checkpoint', 69, 11)
    L.ent('bamboo', 50, 11); L.ent('bamboo', 67, 11)
    L.ent('heart', 64, 9)
    # 金殿
    L.ground(71, 95, 13)
    npc(L, 74, 12, 'tudi', '宝象国王爷看了家书，正愁无人降妖哩。', 'The King has read the letter and is fretting that no one can subdue the fiend.')
    L.ent('peach', 79, 12); L.ent('peach', 80, 12)
    L.ent('crate', 84, 12)
    L.ent('walker', 88, 12)
    L.plat(85, 11, 3); L.ent('jade', 86, 9)
    L.spikes(91, 12, 1)
    sign(L, 90, 12, '宝象国', 'Elephant Land')
    L.ent('goal', 93, 12)
    L.ent('tree', 73, 12); L.ent('tree', 95, 12)
    L.ent('bamboo', 82, 12)
    return L


def build_l30():
    """30-1 · 波月洞之战（第30回 邪魔侵正法 意马忆心猿）—— 88 格"""
    L = Level(88)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九齿钉耙\n(与沙僧双战黄袍怪)', 'J = swing the nine-tooth rake')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 山道
    L.ground(17, 38, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('bamboo', 19, 12)
    # 洞前坡
    L.ground(39, 62, 12)
    L.ent('walker', 42, 11)
    L.ent('flyer', 46, 9)
    L.ent('crate', 49, 11)
    L.spikes(53, 11, 1)
    L.ent('walker', 56, 11)
    L.plat(50, 10, 3); L.ent('peach', 51, 8)
    L.ent('checkpoint', 61, 11)
    L.ent('bamboo', 41, 11); L.ent('bamboo', 58, 11)
    L.ent('heart', 55, 9)
    # 波月洞前（战场）
    L.ground(63, 87, 13)
    npc(L, 66, 12, 'tudi', '大师兄不在，那黄袍怪好生厉害，二位千万当心。', 'With your elder brother gone, that yellow-robed fiend is fierce — take care, both of you.')
    L.ent('peach', 70, 12)
    L.ent('walker', 74, 12)
    L.plat(71, 11, 3); L.ent('jade', 72, 9)
    L.spikes(79, 12, 1)
    L.ent('walker', 82, 12)
    sign(L, 80, 12, '碗子山 · 波月洞', 'Bowl Mountain · Moon-Wave Cave')
    L.ent('goal', 85, 12)
    L.ent('tree', 64, 12); L.ent('tree', 87, 12)
    return L


def build_l31():
    """30-2 · 宝象国变虎（第30回）—— 92 格，白龙马救师"""
    L = Level(92)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 扬蹄踏击\n涉水无伤', 'J = trample with hooves')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 御街
    L.ground(17, 38, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('bamboo', 19, 12)
    # 护城河（白龙马涉水不伤）
    L.water(39, 50, 16)
    L.plat(41, 12, 3); L.ent('jade', 42, 10)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(48, 12, 2)
    # 宫前
    L.ground(51, 72, 12)
    L.ent('walker', 54, 11)
    L.ent('flyer', 58, 9)
    L.ent('crate', 61, 11)
    L.spikes(65, 11, 1)
    L.ent('walker', 69, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 71, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 68, 11)
    L.ent('heart', 66, 9)
    # 金殿前（铁笼）
    L.ground(73, 91, 13)
    npc(L, 76, 12, 'tudi', '那驸马是妖怪变的！他把长老变作一只老虎锁在笼里了。', 'That son-in-law is a fiend in disguise — he has turned the elder into a tiger and locked him in a cage!')
    L.ent('peach', 79, 12); L.ent('peach', 80, 12)
    L.ent('crate', 83, 12)
    L.ent('walker', 86, 12)
    L.plat(81, 11, 3); L.ent('jade', 82, 9)
    sign(L, 84, 12, '宝象国 · 金殿', 'Elephant Land · Golden Hall')
    L.ent('goal', 88, 12)
    L.ent('tree', 75, 12); L.ent('tree', 91, 12)
    return L


def build_l32():
    """30-3 · 请回悟空（第30-31回）—— 100 格，八戒赴花果山"""
    L = Level(100)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九齿钉耙\n(激将法请猴王)', 'J = swing the nine-tooth rake')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 17, 13)
    # 东洋大海边
    L.water(19, 26, 16)
    L.plat(21, 12, 3); L.ent('jade', 22, 10)
    L.plat(25, 11, 2); L.ent('peach', 25, 9)
    # 花果山道
    L.ground(27, 48, 13)
    L.ent('flyer', 30, 9)
    L.ent('walker', 33, 12)
    L.ent('crate', 36, 12)
    L.spikes(40, 12, 1)
    L.ent('walker', 43, 12)
    L.plat(37, 11, 3); L.ent('peach', 38, 9)
    L.ent('checkpoint', 47, 12)
    L.ent('bamboo', 29, 12)
    # 桃林
    L.ground(49, 70, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 59, 11)
    L.spikes(63, 11, 1)
    L.ent('walker', 66, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 69, 11)
    L.ent('bamboo', 51, 11); L.ent('bamboo', 67, 11)
    L.ent('heart', 64, 9)
    # 水帘洞前
    L.ground(71, 99, 13)
    npc(L, 74, 12, 'tudi', '水帘洞就在前头。大王嘴硬心软，你且把师父的难处说与他听。', 'The Water-Curtain Cave is just ahead. Say what trouble your master is in — his heart is softer than his words.')
    L.ent('peach', 78, 12); L.ent('peach', 79, 12)
    L.ent('walker', 83, 12)
    L.plat(80, 11, 3); L.ent('jade', 81, 9)
    L.spikes(87, 12, 1)
    L.ent('flyer', 90, 9)
    L.ent('walker', 93, 12)
    sign(L, 91, 12, '花果山 · 水帘洞', 'Flower-Fruit Mountain · Water-Curtain Cave')
    L.ent('goal', 96, 12)
    L.ent('tree', 73, 12); L.ent('tree', 99, 12)
    return L


def build_l33():
    """32-1 · 平顶山（第32回 平顶山功曹传信 莲花洞木母逢灾）—— 84 格"""
    L = Level(84)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n(悟空回队)', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 荒岭
    L.ground(17, 38, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('bamboo', 19, 12)
    # 山涧
    L.water(39, 44, 16)
    L.plat(40, 12, 3); L.ent('jade', 41, 10)
    L.plat(43, 11, 2); L.ent('peach', 43, 9)
    # 平顶山下
    L.ground(45, 66, 12)
    L.ent('walker', 48, 11)
    L.ent('flyer', 52, 9)
    L.ent('crate', 55, 11)
    L.spikes(59, 11, 1)
    L.ent('walker', 62, 11)
    L.plat(56, 10, 3); L.ent('peach', 57, 8)
    L.ent('checkpoint', 65, 11)
    L.ent('bamboo', 47, 11); L.ent('bamboo', 64, 11)
    L.ent('heart', 60, 9)
    # 崖口
    L.ground(67, 83, 13)
    npc(L, 70, 12, 'tudi', '这山名平顶山，莲花洞里住着金角、银角二位大王，正画了影神图要拿唐僧。', 'This is Flat-Top Mountain. In the Lotus Cave live the Gold-Horn and Silver-Horn kings, and they have drawn a portrait of the monk to hunt him down.')
    L.ent('peach', 73, 12); L.ent('peach', 74, 12)
    L.ent('walker', 77, 12)
    L.plat(74, 11, 3); L.ent('jade', 75, 9)
    sign(L, 79, 12, '平顶山', 'Flat-Top Mountain')
    L.ent('goal', 81, 12)
    L.ent('tree', 68, 12); L.ent('tree', 83, 12)
    return L


def build_l34():
    """32-2 · 莲花洞（第33回 外道迷真性 元神助本心）—— 88 格"""
    L = Level(88)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n小心紫金红葫芦', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 洞前坡
    L.ground(17, 38, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(30, 12, 1)
    L.ent('walker', 33, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 37, 12)
    L.ent('bamboo', 19, 12)
    # 妖涧
    L.water(39, 45, 16)
    L.plat(40, 12, 3); L.ent('jade', 41, 10)
    L.plat(43, 11, 3); L.ent('peach', 44, 9)
    # 莲花洞外
    L.ground(46, 68, 12)
    L.ent('walker', 49, 11)
    L.ent('flyer', 53, 9)
    L.ent('crate', 56, 11)
    L.spikes(60, 11, 1)
    L.ent('walker', 63, 11)
    L.plat(57, 10, 3); L.ent('peach', 58, 8)
    L.ent('checkpoint', 67, 11)
    L.ent('bamboo', 48, 11); L.ent('bamboo', 66, 11)
    L.ent('heart', 61, 9)
    # 葫芦现处
    L.ground(69, 87, 13)
    npc(L, 72, 12, 'tudi', '银角那厮有个紫金红葫芦，叫人名字，应一声就装进去了！', 'Silver-Horn carries a purple-gold gourd. Call a name and if you answer, in you go!')
    L.ent('peach', 75, 12); L.ent('peach', 76, 12)
    L.ent('crate', 79, 12)
    L.ent('walker', 82, 12)
    L.plat(76, 11, 3); L.ent('jade', 77, 9)
    sign(L, 83, 12, '莲花洞 · 葫芦', 'Lotus Cave · The Gourd')
    L.ent('goal', 85, 12)
    L.ent('tree', 70, 12); L.ent('tree', 87, 12)
    return L


def build_l35():
    """33-1 · 羊脂玉瓶与幌金绳（第34回 魔王巧算困心猿 大圣腾那骗宝贝）—— 96 格"""
    L = Level(96)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n幌金绳会捆人', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 荒岭
    L.ground(17, 40, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(31, 12, 1)
    L.ent('walker', 34, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 37, 12)
    # 深涧
    L.water(41, 48, 16)
    L.plat(42, 12, 3); L.ent('jade', 43, 10)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(47, 12, 2)
    # 压龙洞道
    L.ground(49, 70, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 59, 11)
    L.spikes(63, 11, 1)
    L.ent('walker', 66, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 69, 11)
    L.ent('bamboo', 51, 11); L.ent('bamboo', 68, 11)
    L.ent('heart', 64, 9)
    # 玉瓶处
    L.ground(71, 95, 13)
    npc(L, 74, 12, 'tudi', '这是羊脂玉瓶，还有一条幌金绳，都是那老妖婆的宝贝，可别应声！', 'This is the mutton-fat jade vase, and there is a golden cord too — the old hag\'s treasures. Do not answer when called!')
    L.ent('peach', 79, 12); L.ent('peach', 80, 12)
    L.ent('crate', 84, 12)
    L.ent('walker', 88, 12)
    L.plat(81, 11, 3); L.ent('jade', 82, 9)
    L.spikes(90, 12, 1)
    sign(L, 89, 12, '羊脂玉瓶 · 幌金绳', 'The Jade Vase & Golden Cord')
    L.ent('goal', 93, 12)
    L.ent('tree', 72, 12); L.ent('tree', 95, 12)
    return L


def build_l36():
    """34-1 · 压龙洞（第34回） —— 92 格"""
    L = Level(92)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n小心九尾狐', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 山道
    L.ground(17, 40, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(31, 12, 1)
    L.ent('walker', 34, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 37, 12)
    # 深涧
    L.water(41, 48, 16)
    L.plat(42, 12, 3); L.ent('jade', 43, 10)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(47, 12, 2)
    # 压龙洞外
    L.ground(49, 70, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 59, 11)
    L.spikes(63, 11, 1)
    L.ent('walker', 66, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 69, 11)
    L.ent('bamboo', 51, 11); L.ent('bamboo', 68, 11)
    L.ent('heart', 64, 9)
    # 洞前
    L.ground(71, 91, 13)
    npc(L, 74, 12, 'tudi', '前头是压龙洞，住着个九尾狐老妖婆——银角请她来吃唐僧肉，路上可下手！', 'Ahead is Coiling Dragon Cave where an old nine-tailed fox lives. Silver-Horn has invited her to eat the monk — strike on the way!')
    L.ent('peach', 78, 12); L.ent('peach', 79, 12)
    L.ent('crate', 83, 12)
    L.ent('walker', 87, 12)
    L.plat(80, 11, 3); L.ent('jade', 81, 9)
    sign(L, 84, 12, '压龙洞', 'Coiling Dragon Cave')
    L.ent('goal', 89, 12)
    L.ent('tree', 72, 12); L.ent('tree', 91, 12)
    return L


def build_l37():
    """35-1 · 莲花洞降妖（第35回） —— 96 格"""
    L = Level(96)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n宝贝反用', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 山道
    L.ground(17, 40, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(31, 12, 1)
    L.ent('walker', 34, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 37, 12)
    # 深涧
    L.water(41, 48, 16)
    L.plat(42, 12, 3); L.ent('jade', 43, 10)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(47, 12, 2)
    # 洞前坡
    L.ground(49, 72, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 59, 11)
    L.spikes(64, 11, 1)
    L.ent('walker', 68, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 71, 11)
    L.ent('bamboo', 51, 11); L.ent('bamboo', 70, 11)
    L.ent('heart', 65, 9)
    # 莲花洞口
    L.ground(73, 95, 13)
    npc(L, 76, 12, 'tudi', '莲花洞就在眼前。那两个魔王原是太上老君的看炉童子，宝贝收了也就完了。', 'The Lotus Cave is before you. Those two kings were the sage\'s furnace boys — once the treasures are taken, it is over.')
    L.ent('peach', 80, 12); L.ent('peach', 81, 12)
    L.ent('crate', 84, 12)
    L.ent('walker', 88, 12)
    L.plat(82, 11, 3); L.ent('jade', 83, 9)
    L.spikes(90, 12, 1)
    sign(L, 86, 12, '莲花洞', 'Lotus Cave')
    L.ent('goal', 93, 12)
    L.ent('tree', 75, 12); L.ent('tree', 95, 12)
    return L


def build_l38():
    """36-1 · 乌鸡国（第37回） —— 96 格"""
    L = Level(96)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n雨夜小心', 'J = swing the nine-ring staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 城中街
    L.ground(17, 40, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(31, 12, 1)
    L.ent('walker', 34, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 37, 12)
    # 护城河
    L.water(41, 48, 16)
    L.plat(42, 12, 3); L.ent('jade', 43, 10)
    L.plat(45, 11, 3); L.ent('peach', 46, 9)
    L.plat(47, 12, 2)
    # 御花园
    L.ground(49, 72, 12)
    L.ent('walker', 52, 11)
    L.ent('flyer', 56, 9)
    L.ent('crate', 59, 11)
    L.spikes(64, 11, 1)
    L.ent('walker', 68, 11)
    L.plat(60, 10, 3); L.ent('peach', 61, 8)
    L.ent('checkpoint', 71, 11)
    L.ent('bamboo', 51, 11); L.ent('bamboo', 70, 11)
    L.ent('heart', 65, 9)
    # 井边
    L.ground(73, 95, 13)
    npc(L, 76, 12, 'tudi', '御花园的琉璃井里沉着一个国王哩。井口有宝光，下雨天看得最真。', 'A king lies drowned in the glaze well of the imperial garden. Its mouth glows with treasure light — clearest on a rainy night.')
    L.ent('peach', 80, 12); L.ent('peach', 81, 12)
    L.ent('crate', 84, 12)
    L.ent('walker', 88, 12)
    L.plat(82, 11, 3); L.ent('jade', 83, 9)
    L.spikes(90, 12, 1)
    sign(L, 86, 12, '御花园 · 琉璃井', 'Imperial Garden · The Glaze Well')
    L.ent('goal', 93, 12)
    L.ent('tree', 75, 12); L.ent('tree', 95, 12)
    return L


def build_l39():
    """37-1 · 井底捞尸（第38回） —— 96 格"""
    L = Level(96)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九齿钉耙\n井底有水不伤', 'J = swing the nine-tooth rake')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 城中
    L.ground(17, 40, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(31, 12, 1)
    L.ent('walker', 34, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 39, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 37, 12)
    # 井水（地下河）
    L.water(41, 50, 16)
    L.plat(43, 12, 3); L.ent('jade', 44, 10)
    L.plat(47, 11, 3); L.ent('peach', 48, 9)
    # 御花园
    L.ground(51, 72, 12)
    L.ent('walker', 54, 11)
    L.ent('flyer', 58, 9)
    L.ent('crate', 61, 11)
    L.spikes(65, 11, 1)
    L.ent('walker', 69, 11)
    L.plat(62, 10, 3); L.ent('peach', 63, 8)
    L.ent('checkpoint', 71, 11)
    L.ent('bamboo', 53, 11); L.ent('bamboo', 70, 11)
    L.ent('heart', 66, 9)
    # 井底
    L.ground(73, 95, 13)
    npc(L, 76, 12, 'tudi', '井龙王守着国王的尸首，用定颜珠护着，三年不坏。快去背他上来。', 'The well dragon guards the king\'s body with a pearl that keeps it fresh — three years and not decayed. Bring him up.')
    L.ent('peach', 80, 12); L.ent('peach', 81, 12)
    L.ent('crate', 84, 12)
    L.ent('walker', 88, 12)
    L.plat(82, 11, 3); L.ent('jade', 83, 9)
    L.spikes(90, 12, 1)
    sign(L, 86, 12, '井底 · 水晶宫', 'Well Bottom · Crystal Palace')
    L.ent('goal', 93, 12)
    L.ent('tree', 75, 12); L.ent('tree', 95, 12)
    return L


def build_l40():
    """38-1 · 借尸还魂（第39回） —— 100 格"""
    L = Level(100)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n云梯直上兜率宫', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 云路
    L.ground(17, 42, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(32, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 38, 12)
    # 天河
    L.water(43, 52, 16)
    L.plat(45, 12, 3); L.ent('jade', 46, 10)
    L.plat(49, 11, 3); L.ent('peach', 50, 9)
    # 兜率宫前
    L.ground(53, 76, 12)
    L.ent('walker', 56, 11)
    L.ent('flyer', 60, 9)
    L.ent('crate', 63, 11)
    L.spikes(67, 11, 1)
    L.ent('walker', 71, 11)
    L.plat(64, 10, 3); L.ent('peach', 65, 8)
    L.ent('checkpoint', 75, 11)
    L.ent('bamboo', 55, 11); L.ent('bamboo', 74, 11)
    L.ent('heart', 68, 9)
    # 丹房
    L.ground(77, 99, 13)
    npc(L, 80, 12, 'tudi', '老君的九转还魂丹就在炉边。他一粒也舍不得，你只管讨来。', 'The Sage\'s nine-turn soul-restoring pill is by the furnace. He grudges even one — ask for it anyway.')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 88, 12)
    L.ent('walker', 92, 12)
    L.plat(86, 11, 3); L.ent('jade', 87, 9)
    L.spikes(94, 12, 1)
    sign(L, 90, 12, '兜率宫 · 丹房', 'Palace of the Sage · Pill Room')
    L.ent('goal', 97, 12)
    L.ent('tree', 79, 12); L.ent('tree', 99, 12)
    return L


def build_l41():
    """39-1 · 乌鸡国除妖（第39回） —— 100 格"""
    L = Level(100)
    L.ground(0, 16, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n青毛狮子现形', 'J = swing the golden staff')
    L.ent('flyer', 7, 10)
    L.ent('crate', 10, 13)
    L.ent('peach', 12, 12); L.ent('peach', 13, 12)
    L.ent('bamboo', 15, 13)
    L.ent('walker', 16, 13)
    # 宫道
    L.ground(17, 42, 13)
    L.ent('flyer', 20, 9)
    L.ent('walker', 23, 12)
    L.ent('crate', 26, 12)
    L.spikes(32, 12, 1)
    L.ent('walker', 36, 12)
    L.plat(27, 11, 3); L.ent('peach', 28, 9)
    L.ent('checkpoint', 41, 12)
    L.ent('bamboo', 19, 12); L.ent('bamboo', 38, 12)
    # 护城河
    L.water(43, 52, 16)
    L.plat(45, 12, 3); L.ent('jade', 46, 10)
    L.plat(49, 11, 3); L.ent('peach', 50, 9)
    # 金殿外
    L.ground(53, 76, 12)
    L.ent('walker', 56, 11)
    L.ent('flyer', 60, 9)
    L.ent('crate', 63, 11)
    L.spikes(67, 11, 1)
    L.ent('walker', 71, 11)
    L.plat(64, 10, 3); L.ent('peach', 65, 8)
    L.ent('checkpoint', 75, 11)
    L.ent('bamboo', 55, 11); L.ent('bamboo', 74, 11)
    L.ent('heart', 68, 9)
    # 狮子现形处
    L.ground(77, 99, 13)
    npc(L, 80, 12, 'tudi', '那假国王原是个青毛狮子。文殊菩萨快到了，你只需把妖道打回原形。', 'The false king is a green-maned lion. Manjusri is near — just beat the impostor back to his true shape.')
    L.ent('peach', 84, 12); L.ent('peach', 85, 12)
    L.ent('crate', 88, 12)
    L.ent('walker', 92, 12)
    L.plat(86, 11, 3); L.ent('jade', 87, 9)
    L.spikes(94, 12, 1)
    sign(L, 90, 12, '乌鸡国 · 金殿', 'Wuji Kingdom · Golden Hall')
    L.ent('goal', 97, 12)
    L.ent('tree', 79, 12); L.ent('tree', 99, 12)
    return L


def _fill(L, x0, x1, row, seed=0):
    """批量填充常规地形：飞妖/行妖/箱/桃/竹/台，保证大关有内容但不空白。"""
    i = 0
    x = x0 + 3
    while x < x1 - 3:
        m = (x + seed) % 4
        if m == 0:
            L.ent('flyer', x, row - 3)
            L.ent('walker', x + 2, row - 1)
        elif m == 1:
            L.ent('walker', x, row - 1)
            if (x + seed) % 8 < 4:
                L.ent('walker', x + 3, row - 1)
        elif m == 2:
            L.ent('crate', x, row - 1)
            L.ent('peach', x, row - 2)
            L.ent('walker', x + 2, row - 1)
        else:
            L.ent('bamboo', x, row - 1)
            L.plat(x + 1, row - 2, 3)
            L.ent('peach', x + 2, row - 4)
            L.ent('walker', x + 4, row - 1)
        if i % 5 == 3:
            L.spikes(x, row - 1, 1)
        x += 5
        i += 1


def build_l42():
    """40-1 · 号山枯松涧（第40回）—— 128 格大关，唐僧救红孩儿"""
    L = Level(128)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\n(莫信路边孩童)', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段：号山道
    L.ground(19, 44, 13)
    _fill(L, 20, 43, 12, 2)
    L.plat(22, 10, 4); L.ent('jade', 23, 8)
    L.ent('checkpoint', 41, 12)
    # 断崖 + 深涧
    L.water(46, 56, 16)
    L.plat(47, 12, 3); L.ent('jade', 48, 10)
    L.plat(51, 11, 4); L.ent('peach', 52, 9)
    L.plat(55, 12, 2)
    # 第二段：枯松林
    L.ground(58, 86, 12)
    _fill(L, 59, 85, 11, 3)
    L.ent('heart', 66, 8)
    L.plat(70, 9, 4); L.ent('jade', 71, 7)
    L.ent('checkpoint', 82, 11)
    L.ent('bamboo', 60, 11); L.ent('bamboo', 84, 11)
    # 第三段：另一条涧
    L.water(88, 96, 16)
    L.plat(89, 12, 3); L.ent('peach', 90, 10)
    L.plat(93, 12, 3); L.ent('jade', 94, 10)
    # 第四段：枯松涧
    L.ground(98, 127, 13)
    _fill(L, 100, 118, 12, 4)
    npc(L, 104, 12, 'tudi', '前面枯松涧上吊着个孩童——那是妖怪变的，专等师父心软。', 'A child hangs from a tree in the withered-pine ravine ahead — a monster in disguise, waiting for a soft heart.')
    L.ent('peach', 112, 12); L.ent('peach', 113, 12)
    L.plat(110, 10, 4); L.ent('jade', 111, 8)
    L.ent('checkpoint', 120, 12)
    L.ent('heart', 116, 9)
    sign(L, 122, 12, '号山 · 枯松涧', 'Howl Mountain · Withered-Pine Ravine')
    L.ent('goal', 125, 12)
    L.ent('tree', 101, 12); L.ent('tree', 127, 12)
    return L


def build_l43():
    """41-1 · 三昧真火（第41回）—— 140 格大关，悟空斗红孩儿"""
    L = Level(140)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n三昧真火不可近', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 号山火道
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 火焰涧
    L.water(50, 60, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 11, 4); L.ent('peach', 56, 9)
    L.plat(59, 12, 2)
    # 中段：火林
    L.ground(62, 94, 12)
    _fill(L, 63, 93, 11, 3)
    L.ent('heart', 70, 8)
    L.plat(74, 9, 4); L.ent('jade', 75, 7)
    L.plat(84, 9, 4); L.ent('peach', 85, 7)
    L.ent('checkpoint', 90, 11)
    # 第二道涧
    L.water(96, 105, 16)
    L.plat(97, 12, 3); L.ent('peach', 98, 10)
    L.plat(101, 11, 3); L.ent('jade', 102, 9)
    L.plat(104, 12, 2)
    # 火云坡
    L.ground(107, 139, 13)
    _fill(L, 108, 130, 12, 4)
    npc(L, 112, 12, 'tudi', '红孩儿口喷三昧真火，凡水浇它反而更旺。要请观音菩萨的净瓶甘露才压得住。', 'The Red Boy spits true fire; common water only feeds it. Only Guanyin\'s vase of sweet dew can put it out.')
    L.ent('peach', 122, 12); L.ent('peach', 123, 12)
    L.plat(120, 10, 4); L.ent('jade', 121, 8)
    L.ent('checkpoint', 132, 12)
    L.ent('heart', 128, 9)
    sign(L, 134, 12, '号山 · 火云洞', 'Howl Mountain · Fire-Cloud Cave')
    L.ent('goal', 137, 12)
    L.ent('tree', 108, 12); L.ent('tree', 139, 12)
    return L


def build_l44():
    """42-1 · 观音收圣婴（第42回）—— 150 格大关"""
    L = Level(150)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\n(菩萨自有道理)', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 火云洞外
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧
    L.water(50, 60, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 11, 4); L.ent('peach', 56, 9)
    L.plat(59, 12, 2)
    # 中段：火林
    L.ground(62, 96, 12)
    _fill(L, 63, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 107, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 11, 3); L.ent('jade', 104, 9)
    L.plat(106, 12, 2)
    # 普陀路
    L.ground(109, 149, 13)
    _fill(L, 110, 138, 12, 4)
    npc(L, 114, 12, 'tudi', '菩萨已把天罡刀化作莲台。那孩儿若坐上去，便脱身不得了。', 'The Bodhisattva has turned her heaven-forged blades into a lotus seat. Once the boy sits on it, he is caught.')
    L.ent('peach', 126, 12); L.ent('peach', 127, 12)
    L.plat(124, 10, 4); L.ent('jade', 125, 8)
    L.ent('checkpoint', 140, 12)
    L.ent('heart', 134, 9)
    L.plat(136, 10, 4); L.ent('jade', 137, 8)
    sign(L, 143, 12, '莲台 · 善财童子', 'The Lotus Seat · Child of Wealth')
    L.ent('goal', 147, 12)
    L.ent('tree', 110, 12); L.ent('tree', 149, 12)
    return L


def build_l45():
    """43-1 · 衡阳峪黑水河（第43回） —— 128 格大关"""
    L = Level(128)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n黑水河宽不可渡', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（跨度 3 格，勿加宽）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(108, 127, 13)
    _fill(L, 110, 115, 12, 4)
    npc(L, 112, 12, 'tudi', '前头是黑水河，水色如墨，鹅毛不浮。河上只有一只小舟，小心那艄公。', 'This is the Black Water River — its water is black as ink and even a feather will not float. Only one small boat, and beware the boatman.')
    L.ent('peach', 111, 12); L.ent('peach', 112, 12)
    L.plat(109, 10, 4); L.ent('jade', 110, 8)
    L.ent('checkpoint', 118, 12)
    L.ent('heart', 115, 9)
    sign(L, 120, 12, '黑水河', 'Black Water River')
    L.ent('goal', 124, 12)
    L.ent('tree', 109, 12); L.ent('tree', 127, 12)
    return L


def build_l46():
    """44-1 · 黑水河府（第43回） —— 140 格大关"""
    L = Level(140)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 泽月牙铲\\n水府森严', 'J = swing the crescent spade')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 5)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（跨度 3 格，勿加宽）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 6)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 139, 13)
    _fill(L, 109, 127, 12, 7)
    npc(L, 111, 12, 'tudi', '河底有座黑水河府，鼍龙把师父困在石匣里，正等他舅爷来同吃长生。', 'On the river bed stands the Black-Water Mansion. The Tuolong has your master in a stone casket, waiting for his uncle to share the feast.')
    L.ent('peach', 123, 12); L.ent('peach', 124, 12)
    L.plat(121, 10, 4); L.ent('jade', 122, 8)
    L.ent('checkpoint', 130, 12)
    L.ent('heart', 127, 9)
    sign(L, 132, 12, '黑水河府', 'The Black-Water Mansion')
    L.ent('goal', 136, 12)
    L.ent('tree', 121, 12); L.ent('tree', 139, 12)
    return L


def build_l47():
    """45-1 · 西海缚鼍龙（第43回） —— 145 格大关"""
    L = Level(145)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n摩昂太子将至', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（跨度 3 格，勿加宽）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 144, 13)
    _fill(L, 109, 133, 12, 4)
    npc(L, 128, 12, 'tudi', '鼍龙是西海龙王的外甥。摩昂太子带了金绳来，只在岸边等那孽畜出头。', "The Tuolong is the West Sea Dragon King's nephew. Prince Mo'ang has come with a golden cord — he waits on the bank for the beast to show itself.")
    L.ent('peach', 128, 12); L.ent('peach', 129, 12)
    L.plat(126, 10, 4); L.ent('jade', 127, 8)
    L.ent('checkpoint', 135, 12)
    L.ent('heart', 132, 9)
    sign(L, 137, 12, '西海 · 缚鼍龙', 'West Sea · Binding the Tuolong')
    L.ent('goal', 141, 12)
    L.ent('tree', 125, 12); L.ent('tree', 144, 12)
    return L


def build_l48():
    """44-1 · 三清观（第44回） —— 132 格大关"""
    L = Level(132)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n三清观夜路', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 131, 13)
    _fill(L, 109, 118, 12, 4)
    npc(L, 111, 12, 'tudi', '前面是车迟国三清观。三位大仙把和尚们当苦力使唤，咱们夜里去会会他们。', 'Ahead is the Three Pure Ones Temple of Cart-Slow Kingdom. Those three masters work the monks like slaves — we shall pay them a night visit.')
    L.ent('peach', 115, 12); L.ent('peach', 116, 12)
    L.plat(113, 10, 4); L.ent('jade', 114, 8)
    L.ent('checkpoint', 122, 12)
    L.ent('heart', 119, 9)
    sign(L, 124, 12, '车迟国 · 三清观', 'Cart-Slow Kingdom · Three Pure Ones Temple')
    L.ent('goal', 128, 12)
    L.ent('tree', 108, 12); L.ent('tree', 131, 12)
    return L


def build_l49():
    """45-1 · 求雨斗法（第45回） —— 138 格大关"""
    L = Level(138)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n斗法坛在城中', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 137, 13)
    _fill(L, 109, 124, 12, 4)
    npc(L, 111, 12, 'tudi', '虎力大仙要在城中登坛求雨，与咱们赌斗。你只须拦着风雨雷电，别让雨下。', 'The tiger-force master will mount his altar in the city to pray for rain and wager with us. Hold back wind, rain and thunder — let no drop fall.')
    L.ent('peach', 121, 12); L.ent('peach', 122, 12)
    L.plat(119, 10, 4); L.ent('jade', 120, 8)
    L.ent('checkpoint', 128, 12)
    L.ent('heart', 125, 9)
    sign(L, 130, 12, '车迟国 · 求雨坛', 'Cart-Slow Kingdom · The Rain Altar')
    L.ent('goal', 134, 12)
    L.ent('tree', 108, 12); L.ent('tree', 137, 12)
    return L


def build_l50():
    """46-1 · 云梯显圣（第46回） —— 142 格大关"""
    L = Level(142)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n云梯五十丈', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 141, 13)
    _fill(L, 109, 128, 12, 4)
    npc(L, 111, 12, 'tudi', '城中搭起一座五十丈云梯，要与你师父比坐禅。虎力大仙虽会坐，却也怕小虫儿。', 'A platform fifty spans high has been raised in the city — a contest of seated meditation with your master. The tiger-force master can sit, but a small bug he cannot bear.')
    L.ent('peach', 125, 12); L.ent('peach', 126, 12)
    L.plat(123, 10, 4); L.ent('jade', 124, 8)
    L.ent('checkpoint', 132, 12)
    L.ent('heart', 129, 9)
    sign(L, 134, 12, '车迟国 · 云梯高台', 'Cart-Slow Kingdom · The Cloud Ladder')
    L.ent('goal', 138, 12)
    L.ent('tree', 108, 12); L.ent('tree', 141, 12)
    return L


def build_l51():
    """46-2 · 隔板猜枚（第46回） —— 134 格大关"""
    L = Level(134)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n猜枚斗法', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 133, 13)
    _fill(L, 109, 120, 12, 4)
    npc(L, 111, 12, 'tudi', '国王命抬出一只红漆大柜，藏物其中，要你师父猜。悟空早变作小虫钻进去了。', 'The King has a great red lacquer cabinet brought out with something hidden inside, for your master to guess. Wukong has already slipped in as a bug.')
    L.ent('peach', 117, 12); L.ent('peach', 118, 12)
    L.plat(115, 10, 4); L.ent('jade', 116, 8)
    L.ent('checkpoint', 124, 12)
    L.ent('heart', 121, 9)
    sign(L, 126, 12, '车迟国 · 隔板猜枚', 'Cart-Slow Kingdom · The Guessing Cabinet')
    L.ent('goal', 130, 12)
    L.ent('tree', 108, 12); L.ent('tree', 133, 12)
    return L


def build_l52():
    """46-3 · 油锅（第46回） —— 146 格大关"""
    L = Level(146)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n滚油锅也不怕', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 145, 13)
    _fill(L, 109, 132, 12, 4)
    npc(L, 111, 12, 'tudi', '砍头、剖腹、下油锅——三场都比过了。那三个道士一进油锅，就现了原形。', 'Beheading, belly-opened, the boiling cauldron — three bouts done. Once those three Taoists enter the oil, their true shapes show.')
    L.ent('peach', 129, 12); L.ent('peach', 130, 12)
    L.plat(127, 10, 4); L.ent('jade', 128, 8)
    L.ent('checkpoint', 136, 12)
    L.ent('heart', 133, 9)
    sign(L, 138, 12, '车迟国 · 滚油锅', 'Cart-Slow Kingdom · The Cauldron')
    L.ent('goal', 142, 12)
    L.ent('tree', 108, 12); L.ent('tree', 145, 12)
    return L


def build_l53():
    """47-1 · 通天河（第47回） —— 148 格大关"""
    L = Level(148)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n河边童男童女事', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 147, 13)
    _fill(L, 109, 134, 12, 4)
    npc(L, 111, 12, 'tudi', '这通天河年年要一对童男童女祭灵感大王。今年轮到陈老官家——你师父心软，定要管。', "This Tongtian River takes a boy and a girl for the Great King of Numinous Power every year. This year it is Old Chen's turn — and your soft-hearted master means to stop it.")
    L.ent('peach', 131, 12); L.ent('peach', 132, 12)
    L.plat(129, 10, 4); L.ent('jade', 130, 8)
    L.ent('checkpoint', 138, 12)
    L.ent('heart', 135, 9)
    sign(L, 140, 12, '通天河 · 陈家庄', 'Tongtian River · Chen Village')
    L.ent('goal', 144, 12)
    L.ent('tree', 108, 12); L.ent('tree', 147, 12)
    return L


def build_l54():
    """48-1 · 冰封通天河（第48回） —— 150 格大关"""
    L = Level(150)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n河面已冻成冰', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 149, 13)
    _fill(L, 109, 136, 12, 4)
    npc(L, 111, 12, 'tudi', '那灵感大王弄寒风、飘大雪，一夜之间把通天河冻成一块冰。冰下却是深水，师父踩上去就麻烦了。', 'The Great King of Numinous Power raised a cold wind and a great snow, and in one night the Tongtian River froze to a single sheet. Beneath the ice is deep water — dangerous for your master to walk on.')
    L.ent('peach', 133, 12); L.ent('peach', 134, 12)
    L.plat(131, 10, 4); L.ent('jade', 132, 8)
    L.ent('checkpoint', 140, 12)
    L.ent('heart', 137, 9)
    sign(L, 142, 12, '通天河 · 冰封', 'Tongtian River · Frozen Over')
    L.ent('goal', 146, 12)
    L.ent('tree', 108, 12); L.ent('tree', 149, 12)
    return L


def build_l55():
    """48-2 · 水宅沉僧（第48回） —— 152 格大关"""
    L = Level(152)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n水下一座宅院', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 151, 13)
    _fill(L, 109, 138, 12, 4)
    npc(L, 111, 12, 'tudi', '师父被捉进了水下的宅院。那妖精身边有个鳜婆，最爱出主意。水里须得小心——八戒沙僧水性好，你只管打。', 'Your master is held in a mansion under the water. That demon keeps a mandarin-fish wife who loves to scheme. Be careful in the water — Bajie and Sha Seng swim well; you just fight.')
    L.ent('peach', 135, 12); L.ent('peach', 136, 12)
    L.plat(133, 10, 4); L.ent('jade', 134, 8)
    L.ent('checkpoint', 142, 12)
    L.ent('heart', 139, 9)
    sign(L, 144, 12, '通天河 · 水府', 'Tongtian River · The Water Mansion')
    L.ent('goal', 148, 12)
    L.ent('tree', 108, 12); L.ent('tree', 151, 12)
    return L


def build_l56():
    """49-1 · 鱼篮观音（第49回） —— 152 格大关"""
    L = Level(152)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n菩萨竹篮收鱼', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 151, 13)
    _fill(L, 109, 138, 12, 4)
    npc(L, 111, 12, 'tudi', '这妖精原是菩萨莲花池里的一尾金鱼。菩萨编了个竹篮来收他，收完了还要过河——老鼋自会驮你们。', "That demon was a golden fish from the Bodhisattva's lotus pond. She has woven a bamboo basket to take him; and once that is done you must cross — the old turtle will carry you over.")
    L.ent('peach', 135, 12); L.ent('peach', 136, 12)
    L.plat(133, 10, 4); L.ent('jade', 134, 8)
    L.ent('checkpoint', 142, 12)
    L.ent('heart', 139, 9)
    sign(L, 144, 12, '通天河 · 鱼篮', 'Tongtian River · The Fish Basket')
    L.ent('goal', 148, 12)
    L.ent('tree', 108, 12); L.ent('tree', 151, 12)
    return L


def build_l57():
    """50-1 · 金兜山（第50回） —— 154 格大关"""
    L = Level(154)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n金兜山上石屋', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 153, 13)
    _fill(L, 109, 140, 12, 4)
    npc(L, 111, 12, 'tudi', '金兜山金兜洞里有个独角兕大王。八戒沙僧穿了人家的纳锦背心，被吊在洞里了。', 'In the Jindou Cave of Jindou Mountain dwells the Great King Unicorn-Spike. Bajie and Sha Seng put on a brocade vest left out for them, and now they hang inside.')
    L.ent('peach', 137, 12); L.ent('peach', 138, 12)
    L.plat(135, 10, 4); L.ent('jade', 136, 8)
    L.ent('checkpoint', 144, 12)
    L.ent('heart', 141, 9)
    sign(L, 146, 12, '金兜山 · 金兜洞', 'Jindou Mountain · Jindou Cave')
    L.ent('goal', 150, 12)
    L.ent('tree', 108, 12); L.ent('tree', 153, 12)
    return L


def build_l58():
    """51-1 · 金刚琢（第51回） —— 156 格大关"""
    L = Level(156)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n金箍棒被套走了', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 155, 13)
    _fill(L, 109, 142, 12, 4)
    npc(L, 111, 12, 'tudi', '那妖王有个白森森的金刚琢，抛起来能套万物——你的金箍棒也被他套去了。天兵、火德、水德皆无功。', "The demon king owns a white gleaming circlet that catches all things when thrown — and it has taken your staff. Heaven's soldiers, the Fire Lord and the Water Lord have all failed.")
    L.ent('peach', 139, 12); L.ent('peach', 140, 12)
    L.plat(137, 10, 4); L.ent('jade', 138, 8)
    L.ent('checkpoint', 146, 12)
    L.ent('heart', 143, 9)
    sign(L, 148, 12, '金兜洞 · 金刚琢', 'Jindou Cave · The White Circlet')
    L.ent('goal', 152, 12)
    L.ent('tree', 108, 12); L.ent('tree', 155, 12)
    return L


def build_l59():
    """52-1 · 老君收青牛（第52回） —— 158 格大关"""
    L = Level(158)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n离恨天寻主人公', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 157, 13)
    _fill(L, 109, 144, 12, 4)
    npc(L, 111, 12, 'tudi', '如来只暗示：离恨天，太上老君。那独角兕大王，原是老君坐下的青牛。', "The Buddha only hinted: the Tushita Heaven, the Most High Lord Lao. That unicorn-spike king was Lord Lao's own green ox.")
    L.ent('peach', 141, 12); L.ent('peach', 142, 12)
    L.plat(139, 10, 4); L.ent('jade', 140, 8)
    L.ent('checkpoint', 148, 12)
    L.ent('heart', 145, 9)
    sign(L, 150, 12, '离恨天 · 收青牛', 'Tushita Heaven · The Green Ox')
    L.ent('goal', 154, 12)
    L.ent('tree', 108, 12); L.ent('tree', 157, 12)
    return L


def build_l60():
    """53-1 · 子母河（第53回） —— 158 格大关"""
    L = Level(158)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n子母河边', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 157, 13)
    _fill(L, 109, 144, 12, 4)
    npc(L, 111, 12, 'tudi', '这河名叫子母河，喝了河水便要怀胎。前头解阳山破儿洞有眼落胎泉，泉主是如意真仙。', 'This river is the Mother-Child River: drink of it and you bear a child. On Jieyang Mountain ahead is the Abortion Spring, kept by the Immortal Ruyi.')
    L.ent('peach', 141, 12); L.ent('peach', 142, 12)
    L.plat(139, 10, 4); L.ent('jade', 140, 8)
    L.ent('checkpoint', 148, 12)
    L.ent('heart', 145, 9)
    sign(L, 150, 12, '解阳山 · 落胎泉', 'Jieyang Mountain · The Spring')
    L.ent('goal', 154, 12)
    L.ent('tree', 108, 12); L.ent('tree', 157, 12)
    return L


def build_l61():
    """54-1 · 西梁女国（第54回） —— 160 格大关"""
    L = Level(160)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n女王宫中', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 159, 13)
    _fill(L, 109, 146, 12, 4)
    npc(L, 111, 12, 'tudi', '这便是西梁女国，国中无男。女王要招你师父为王，你须设法脱身，莫被温柔困住。', "This is the Western Liang Women's Kingdom, where no man lives. The Queen would marry your master and make him king; you must find a way out — softness is a snare.")
    L.ent('peach', 143, 12); L.ent('peach', 144, 12)
    L.plat(141, 10, 4); L.ent('jade', 142, 8)
    L.ent('checkpoint', 150, 12)
    L.ent('heart', 147, 9)
    sign(L, 152, 12, '西梁女国 · 金殿', "Western Liang · The Queen's Hall")
    L.ent('goal', 156, 12)
    L.ent('tree', 108, 12); L.ent('tree', 159, 12)
    return L


def build_l62():
    """55-1 · 琵琶洞（第55回） —— 162 格大关"""
    L = Level(162)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n琵琶洞毒桩', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 161, 13)
    _fill(L, 109, 148, 12, 4)
    npc(L, 111, 12, 'tudi', '那蝎子精的倒马毒桩厉害，你与八戒都吃了亏。须请昴日星官来，他原是只大公鸡。', "The scorpion's venom sting is fierce — both you and Bajie felt it. Send for the Star Lord of Mao — he is a great rooster.")
    L.ent('peach', 145, 12); L.ent('peach', 146, 12)
    L.plat(143, 10, 4); L.ent('jade', 144, 8)
    L.ent('checkpoint', 152, 12)
    L.ent('heart', 149, 9)
    sign(L, 154, 12, '毒敌山 · 琵琶洞', 'Dudi Mountain · The Pipa Cave')
    L.ent('goal', 158, 12)
    L.ent('tree', 108, 12); L.ent('tree', 161, 12)
    return L


def build_l63():
    """56-1 · 荒山草寇（第56回） —— 162 格大关"""
    L = Level(162)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n荒山剪径', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 161, 13)
    _fill(L, 109, 148, 12, 4)
    npc(L, 111, 12, 'tudi', '前面山道上有强盗拦路。师父有命：只许赶散，不可伤人性命。', "Robbers block the mountain road ahead. Your master's order: scatter them only — take no lives.")
    L.ent('peach', 145, 12); L.ent('peach', 146, 12)
    L.plat(143, 10, 4); L.ent('jade', 144, 8)
    L.ent('checkpoint', 152, 12)
    L.ent('heart', 149, 9)
    sign(L, 154, 12, '荒山 · 剪径', 'The Barren Hills · The Robbers')
    L.ent('goal', 158, 12)
    L.ent('tree', 108, 12); L.ent('tree', 161, 12)
    return L


def build_l64():
    """57-1 · 六耳猕猴（第57回） —— 164 格大关"""
    L = Level(164)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n一个自己', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 163, 13)
    _fill(L, 109, 150, 12, 4)
    npc(L, 111, 12, 'tudi', '有个妖精变作你的模样，打伤师父、抢走行李，此刻正在水帘洞里念关文。', 'A demon has taken your very shape, struck your master and stolen the baggage. He sits in the Water-Curtain Cave reading the passport aloud.')
    L.ent('peach', 147, 12); L.ent('peach', 148, 12)
    L.plat(145, 10, 4); L.ent('jade', 146, 8)
    L.ent('checkpoint', 154, 12)
    L.ent('heart', 151, 9)
    sign(L, 156, 12, '真假对峙', 'The Two Alike')
    L.ent('goal', 160, 12)
    L.ent('tree', 108, 12); L.ent('tree', 163, 12)
    return L


def build_l65():
    """58-1 · 如来辨真假（第58回） —— 166 格大关"""
    L = Level(166)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n灵山脚下', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 165, 13)
    _fill(L, 109, 152, 12, 4)
    npc(L, 111, 12, 'tudi', '天宫照不出、地府听不明。只有灵山如来，识得这假猴王的来历。', "Heaven's mirror cannot tell them apart, nor the underworld's ear. Only the Buddha on Lingshan knows this false king's name.")
    L.ent('peach', 149, 12); L.ent('peach', 150, 12)
    L.plat(147, 10, 4); L.ent('jade', 148, 8)
    L.ent('checkpoint', 156, 12)
    L.ent('heart', 153, 9)
    sign(L, 158, 12, '灵山 · 辨伪', 'Lingshan · The Judgement')
    L.ent('goal', 162, 12)
    L.ent('tree', 108, 12); L.ent('tree', 165, 12)
    return L


def build_l66():
    """59-1 · 火焰山（第59回） —— 168 格大关"""
    L = Level(168)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n八百里火焰', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 167, 13)
    _fill(L, 109, 154, 12, 4)
    npc(L, 111, 12, 'tudi', '前头就是火焰山，八百里火焰，寸草不生。要过此山，须借铁扇仙的芭蕉扇。', "Ahead lies Flaming Mountain — eight hundred li of fire, not a blade of grass. To pass you must borrow the Iron Fan Immortal's plantain fan.")
    L.ent('peach', 151, 12); L.ent('peach', 152, 12)
    L.plat(149, 10, 4); L.ent('jade', 150, 8)
    L.ent('checkpoint', 158, 12)
    L.ent('heart', 155, 9)
    sign(L, 160, 12, '火焰山', 'Flaming Mountain')
    L.ent('goal', 164, 12)
    L.ent('tree', 108, 12); L.ent('tree', 167, 12)
    return L


def build_l67():
    """60-1 · 一调芭蕉扇（第60回） —— 170 格大关"""
    L = Level(170)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n翠云山芭蕉洞', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 169, 13)
    _fill(L, 109, 156, 12, 4)
    npc(L, 111, 12, 'tudi', '翠云山芭蕉洞里住着罗刹女，就是铁扇公主。她是红孩儿的母亲，记恨你当年之事。', 'In the Banana Cave of Cuiyun Mountain dwells Rakshasi, the Iron Fan Princess — mother of the Red Boy, and she bears you a grudge.')
    L.ent('peach', 153, 12); L.ent('peach', 154, 12)
    L.plat(151, 10, 4); L.ent('jade', 152, 8)
    L.ent('checkpoint', 160, 12)
    L.ent('heart', 157, 9)
    sign(L, 162, 12, '翠云山 · 芭蕉洞', 'Cuiyun Mountain · The Banana Cave')
    L.ent('goal', 166, 12)
    L.ent('tree', 108, 12); L.ent('tree', 169, 12)
    return L


def build_l68():
    """61-1 · 三调芭蕉扇（第61回） —— 172 格大关"""
    L = Level(172)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n牛魔王现原形', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 171, 13)
    _fill(L, 109, 158, 12, 4)
    npc(L, 111, 12, 'tudi', '罗刹女的丈夫是牛魔王。哪吒太子与托塔天王前来助战，他才肯服软交出真扇。', "Rakshasi's husband is the Bull Demon King. Only when Prince Nezha and the Pagoda-Bearing King come to your aid will he yield up the true fan.")
    L.ent('peach', 155, 12); L.ent('peach', 156, 12)
    L.plat(153, 10, 4); L.ent('jade', 154, 8)
    L.ent('checkpoint', 162, 12)
    L.ent('heart', 159, 9)
    sign(L, 164, 12, '积雷山 · 摩云洞', 'Jilei Mountain · Moyun Cave')
    L.ent('goal', 168, 12)
    L.ent('tree', 108, 12); L.ent('tree', 171, 12)
    return L


def build_l69():
    """62-1 · 金光寺（第62回） —— 172 格大关"""
    L = Level(172)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n祭赛国金光寺', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 171, 13)
    _fill(L, 109, 158, 12, 4)
    npc(L, 111, 12, 'tudi', '祭赛国金光寺的舍利子被盗，国王却把罪加在众僧头上。塔有十三层，你师父今夜要去扫塔。', 'The relic of Jin Guang Temple in Jisai Kingdom was stolen, and the king lays the blame on the monks. The pagoda has thirteen storeys, and your master means to sweep it tonight.')
    L.ent('peach', 155, 12); L.ent('peach', 156, 12)
    L.plat(153, 10, 4); L.ent('jade', 154, 8)
    L.ent('checkpoint', 162, 12)
    L.ent('heart', 159, 9)
    sign(L, 164, 12, '祭赛国 · 金光寺', 'Jisai Kingdom · Jin Guang Temple')
    L.ent('goal', 168, 12)
    L.ent('tree', 108, 12); L.ent('tree', 171, 12)
    return L


def build_l70():
    """62-2 · 碧波潭（第62-63回） —— 174 格大关"""
    L = Level(174)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n乱石山碧波潭', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 173, 13)
    _fill(L, 109, 160, 12, 4)
    npc(L, 111, 12, 'tudi', '偷宝的是乱石山碧波潭的万圣龙王，还有个九头虫。那妖怪九个头、九张口，须得小心。', 'The thieves are the Dragon King of Bibo Pool on Luanshi Mountain and a nine-headed worm. Nine heads and nine mouths — be careful.')
    L.ent('peach', 157, 12); L.ent('peach', 158, 12)
    L.plat(155, 10, 4); L.ent('jade', 156, 8)
    L.ent('checkpoint', 164, 12)
    L.ent('heart', 161, 9)
    sign(L, 166, 12, '乱石山 · 碧波潭', 'Luanshi Mountain · Bibo Pool')
    L.ent('goal', 170, 12)
    L.ent('tree', 108, 12); L.ent('tree', 173, 12)
    return L


def build_l71():
    """63-1 · 二郎助战（第63回） —— 176 格大关"""
    L = Level(176)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n二郎真君到', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 175, 13)
    _fill(L, 109, 162, 12, 4)
    npc(L, 111, 12, 'tudi', '二郎神的哮天犬咬了九头虫一个头，那妖怪逃往北海去了。舍利子可以拿回去还塔了。', "Erlang's hound bit off one of the nine heads and the demon fled north. The relic may now be carried back to the pagoda.")
    L.ent('peach', 159, 12); L.ent('peach', 160, 12)
    L.plat(157, 10, 4); L.ent('jade', 158, 8)
    L.ent('checkpoint', 166, 12)
    L.ent('heart', 163, 9)
    sign(L, 168, 12, '碧波潭 · 舍利归塔', 'Bibo Pool · The Relic Returns')
    L.ent('goal', 172, 12)
    L.ent('tree', 108, 12); L.ent('tree', 175, 12)
    return L


def build_l72():
    """64-1 · 木仙庵（第64回） —— 178 格大关"""
    L = Level(178)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n八百里荆棘', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 177, 13)
    _fill(L, 109, 164, 12, 4)
    npc(L, 111, 12, 'tudi', '这八百里荆棘岭，路都没了。八戒有力气，叫他筑开路走。岭上那座木仙庵，住着几位吟诗的老者。', "Eight hundred li of thorny ridge — there is no road left. Bajie has the strength; let him clear a path. In the Wood Immortals' Hermitage beyond live several old men who love to trade verses.")
    L.ent('peach', 161, 12); L.ent('peach', 162, 12)
    L.plat(159, 10, 4); L.ent('jade', 160, 8)
    L.ent('checkpoint', 168, 12)
    L.ent('heart', 165, 9)
    sign(L, 170, 12, '荆棘岭 · 木仙庵', "Thorn Ridge · The Wood Immortals' Hermitage")
    L.ent('goal', 174, 12)
    L.ent('tree', 108, 12); L.ent('tree', 177, 12)
    return L


def build_l73():
    """65-1 · 小雷音寺（第65回） —— 180 格大关"""
    L = Level(180)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n雷音寺前', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 179, 13)
    _fill(L, 109, 166, 12, 4)
    npc(L, 111, 12, 'tudi', '前面一座寺院，金顶红柱，匾上写着小雷音寺。你一眼就知那佛是假的——但要小心他的金铙。', "A temple stands ahead, gold roof and red pillars, its tablet reading 'Lesser Thunder Monastery'. You can see at once the Buddha is false — but beware his golden cymbals.")
    L.ent('peach', 163, 12); L.ent('peach', 164, 12)
    L.plat(161, 10, 4); L.ent('jade', 162, 8)
    L.ent('checkpoint', 170, 12)
    L.ent('heart', 167, 9)
    sign(L, 172, 12, '小雷音寺', 'The Lesser Thunder Monastery')
    L.ent('goal', 176, 12)
    L.ent('tree', 108, 12); L.ent('tree', 179, 12)
    return L


def build_l74():
    """66-1 · 弥勒收黄眉（第66回） —— 182 格大关"""
    L = Level(182)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n瓜田设局', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 181, 13)
    _fill(L, 109, 168, 12, 4)
    npc(L, 111, 12, 'tudi', '弥勒佛祖来了，化作瓜农。那黄眉大王原是他座下司磬的童儿，偷了人种袋与狼牙棒下界。', 'Maitreya has come, dressed as a melon grower. That Yellow-Brow King was his own bell-keeper, who stole the seed bag and the wolf-tooth club and came down here.')
    L.ent('peach', 165, 12); L.ent('peach', 166, 12)
    L.plat(163, 10, 4); L.ent('jade', 164, 8)
    L.ent('checkpoint', 172, 12)
    L.ent('heart', 169, 9)
    sign(L, 174, 12, '瓜田 · 收黄眉', 'The Melon Field · Yellow-Brow Taken')
    L.ent('goal', 178, 12)
    L.ent('tree', 108, 12); L.ent('tree', 181, 12)
    return L


def build_l75():
    """67-1 · 七绝山（第67回） —— 184 格大关"""
    L = Level(184)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n红鳞大蟒', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 183, 13)
    _fill(L, 109, 170, 12, 4)
    npc(L, 111, 12, 'tudi', '这驼罗庄外有条红鳞大蟒，年年吃人。斩了它还要过七绝山，那山沟里尽是烂柿子。', 'Beyond Tuoluo Village lurks a red-scaled python that eats a man a year. Kill it, and you still must pass Qijue Mountain, whose gully is choked with rotten persimmons.')
    L.ent('peach', 167, 12); L.ent('peach', 168, 12)
    L.plat(165, 10, 4); L.ent('jade', 166, 8)
    L.ent('checkpoint', 174, 12)
    L.ent('heart', 171, 9)
    sign(L, 176, 12, '七绝山 · 驼罗庄', 'Qijue Mountain · Tuoluo Village')
    L.ent('goal', 180, 12)
    L.ent('tree', 108, 12); L.ent('tree', 183, 12)
    return L


def build_l76():
    """68-1 · 朱紫国（第68回） —— 186 格大关"""
    L = Level(186)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n朱紫国金殿', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 185, 13)
    _fill(L, 109, 172, 12, 4)
    npc(L, 111, 12, 'tudi', '朱紫国王病了三年，是「双鸟失群」之症——他心爱的金圣宫娘娘被赛太岁抢去了。', "The King of Zhuzi has been sick three years — the sickness of 'two birds parted': his beloved queen was carried off by Sai Taisui.")
    L.ent('peach', 169, 12); L.ent('peach', 170, 12)
    L.plat(167, 10, 4); L.ent('jade', 168, 8)
    L.ent('checkpoint', 176, 12)
    L.ent('heart', 173, 9)
    sign(L, 178, 12, '朱紫国 · 金殿', 'Zhuzi Kingdom · The Palace')
    L.ent('goal', 182, 12)
    L.ent('tree', 108, 12); L.ent('tree', 185, 12)
    return L


def build_l77():
    """71-1 · 紫金铃（第71回） —— 188 格大关"""
    L = Level(188)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n三个紫金铃', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 187, 13)
    _fill(L, 109, 174, 12, 4)
    npc(L, 111, 12, 'tudi', '赛太岁有三个紫金铃，摇一摇出火、出烟、出黄沙。那原是观音菩萨的金毛犼。', "Sai Taisui has three purple-gold bells: shake one for fire, one for smoke, one for yellow sand. He is Guanyin's own golden-haired hou.")
    L.ent('peach', 171, 12); L.ent('peach', 172, 12)
    L.plat(169, 10, 4); L.ent('jade', 170, 8)
    L.ent('checkpoint', 178, 12)
    L.ent('heart', 175, 9)
    sign(L, 180, 12, '麒麟山 · 紫金铃', 'Qilin Mountain · The Purple Bells')
    L.ent('goal', 184, 12)
    L.ent('tree', 108, 12); L.ent('tree', 187, 12)
    return L


def build_l78():
    """72-1 · 盘丝洞（第72回） —— 190 格大关"""
    L = Level(190)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n盘丝洞蛛网', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 189, 13)
    _fill(L, 109, 176, 12, 4)
    npc(L, 111, 12, 'tudi', '这山叫盘丝岭，岭下有个濯垢泉，泉里常有七个女妖洗澡。那洞里蛛网密布，进去要小心。', 'This is Coiling Silk Ridge; below it lies the Bathing Spring, where seven women-demons bathe. The cave is choked with webs — go carefully.')
    L.ent('peach', 173, 12); L.ent('peach', 174, 12)
    L.plat(171, 10, 4); L.ent('jade', 172, 8)
    L.ent('checkpoint', 180, 12)
    L.ent('heart', 177, 9)
    sign(L, 182, 12, '盘丝岭 · 盘丝洞', 'Coiling Silk Ridge · The Web Cave')
    L.ent('goal', 186, 12)
    L.ent('tree', 108, 12); L.ent('tree', 189, 12)
    return L


def build_l79():
    """73-1 · 黄花观（第73回） —— 192 格大关"""
    L = Level(192)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n黄花观金光', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 191, 13)
    _fill(L, 109, 178, 12, 4)
    npc(L, 111, 12, 'tudi', '这黄花观的道士与那七个蜘蛛精认了兄妹。他奉上的茶里有毒，还要小心他肋下千只眼睛放的金光。', 'The Taoist of Yellow-Flower Abbey is sworn brother to the seven spiders. His tea is poisoned — and beware the golden light from the thousand eyes at his ribs.')
    L.ent('peach', 175, 12); L.ent('peach', 176, 12)
    L.plat(173, 10, 4); L.ent('jade', 174, 8)
    L.ent('checkpoint', 182, 12)
    L.ent('heart', 179, 9)
    sign(L, 184, 12, '黄花观', 'Yellow-Flower Abbey')
    L.ent('goal', 188, 12)
    L.ent('tree', 108, 12); L.ent('tree', 191, 12)
    return L


def build_l80():
    """73-2 · 毗蓝婆收蜈蚣（第73回） —— 194 格大关"""
    L = Level(194)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n千花洞绣花针', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 193, 13)
    _fill(L, 109, 180, 12, 4)
    npc(L, 111, 12, 'tudi', '这多目怪原是个蜈蚣精。只有紫云山千花洞的毗蓝婆菩萨，她那一根绣花针能破他金光。', 'The Many-Eyed demon is a centipede. Only Pilanpo of Thousand-Flower Cave on Purple Cloud Mountain has the embroidering needle that can break his golden light.')
    L.ent('peach', 177, 12); L.ent('peach', 178, 12)
    L.plat(175, 10, 4); L.ent('jade', 176, 8)
    L.ent('checkpoint', 184, 12)
    L.ent('heart', 181, 9)
    sign(L, 186, 12, '紫云山 · 千花洞', 'Purple Cloud Mountain · Thousand-Flower Cave')
    L.ent('goal', 190, 12)
    L.ent('tree', 108, 12); L.ent('tree', 193, 12)
    return L


def build_l81():
    """74-1 · 狮驼岭（第74回） —— 196 格大关"""
    L = Level(196)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n狮驼岭三魔', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 195, 13)
    _fill(L, 109, 182, 12, 4)
    npc(L, 111, 12, 'tudi', '太白金星变作老者报信：前头狮驼岭上有三个魔头——青狮、白象、大鹏，吃人无数，连十万天兵都被吞了。', 'Taibai Jinxing came in the guise of an old man to warn them: on Lion-Camel Ridge ahead are three demons — Blue Lion, White Elephant and the Great Roc — who eat men by the thousand and swallowed a hundred thousand heavenly troops.')
    L.ent('peach', 179, 12); L.ent('peach', 180, 12)
    L.plat(177, 10, 4); L.ent('jade', 178, 8)
    L.ent('checkpoint', 186, 12)
    L.ent('heart', 183, 9)
    sign(L, 188, 12, '狮驼岭', 'Lion-Camel Ridge')
    L.ent('goal', 192, 12)
    L.ent('tree', 108, 12); L.ent('tree', 195, 12)
    return L


def build_l82():
    """75-1 · 狮驼洞（第75回） —— 198 格大关"""
    L = Level(198)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n阴阳二气瓶', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 197, 13)
    _fill(L, 109, 184, 12, 4)
    npc(L, 111, 12, 'tudi', '那青狮一口把悟空吞了，悟空在它肚里翻腾，痛得它求饶。大鹏又有一个阴阳二气瓶，人装进去便化成浆水。', 'The Blue Lion swallowed Wukong whole, and Wukong tumbled in his belly till he begged for mercy. The Great Roc has a Yin-Yang Bottle too: whoever is put in it melts to water.')
    L.ent('peach', 181, 12); L.ent('peach', 182, 12)
    L.plat(179, 10, 4); L.ent('jade', 180, 8)
    L.ent('checkpoint', 188, 12)
    L.ent('heart', 185, 9)
    sign(L, 190, 12, '狮驼洞', 'The Lion-Camel Cave')
    L.ent('goal', 194, 12)
    L.ent('tree', 108, 12); L.ent('tree', 197, 12)
    return L


def build_l83():
    """77-1 · 如来收大鹏（第77回） —— 200 格大关"""
    L = Level(200)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n灵山金光', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 199, 13)
    _fill(L, 109, 186, 12, 4)
    npc(L, 111, 12, 'tudi', '这青狮原是文殊的坐骑，白象是普贤的坐骑。那大鹏金翅雕，却须如来佛祖亲自来收。', "The Blue Lion was Wenshu's mount, the White Elephant Puxian's. But the Great Roc must be taken by the Buddha himself.")
    L.ent('peach', 183, 12); L.ent('peach', 184, 12)
    L.plat(181, 10, 4); L.ent('jade', 182, 8)
    L.ent('checkpoint', 190, 12)
    L.ent('heart', 187, 9)
    sign(L, 192, 12, '灵山', 'Spirit Mountain')
    L.ent('goal', 196, 12)
    L.ent('tree', 108, 12); L.ent('tree', 199, 12)
    return L


def build_l84():
    """78-1 · 比丘国（第78回） —— 202 格大关"""
    L = Level(202)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n比丘国鹅笼', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 201, 13)
    _fill(L, 109, 188, 12, 4)
    npc(L, 111, 12, 'tudi', '这比丘国国王被美色迷了心，要取一千一百一十一个鹅笼小儿的心肝做药引。那国丈是个白鹿精。', 'The King of Biqiu is bewitched; he means to take the hearts of eleven hundred and eleven children in goose-cages for a medicine. The royal father-in-law is a white deer.')
    L.ent('peach', 185, 12); L.ent('peach', 186, 12)
    L.plat(183, 10, 4); L.ent('jade', 184, 8)
    L.ent('checkpoint', 192, 12)
    L.ent('heart', 189, 9)
    sign(L, 194, 12, '比丘国 · 鹅笼阵', 'Biqiu Kingdom · The Cages')
    L.ent('goal', 198, 12)
    L.ent('tree', 108, 12); L.ent('tree', 201, 12)
    return L


def build_l85():
    """79-1 · 清华洞（第79回） —— 204 格大关"""
    L = Level(204)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n清华洞白鹿', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 203, 13)
    _fill(L, 109, 190, 12, 4)
    npc(L, 111, 12, 'tudi', '国丈逃回柳林坡清华洞。那国丈原是南极寿星的坐骑白鹿；美后是九尾狐狸。', 'The royal father-in-law has fled to Qinghua Cave on Willow Slope. He is the white deer that carries the Star of Longevity; the queen is a nine-tailed fox.')
    L.ent('peach', 187, 12); L.ent('peach', 188, 12)
    L.plat(185, 10, 4); L.ent('jade', 186, 8)
    L.ent('checkpoint', 194, 12)
    L.ent('heart', 191, 9)
    sign(L, 196, 12, '清华洞', 'Qinghua Cave')
    L.ent('goal', 200, 12)
    L.ent('tree', 108, 12); L.ent('tree', 203, 12)
    return L


def build_l86():
    """82-1 · 无底洞（第82回） —— 206 格大关"""
    L = Level(206)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n无底洞鼠精', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 205, 13)
    _fill(L, 109, 192, 12, 4)
    npc(L, 111, 12, 'tudi', '陷空山无底洞里有个金鼻白毛老鼠精，摄了唐僧要成亲。洞里供着「尊父李天王、尊兄哪吒」的牌位。', "In the Bottomless Cave of Sunk-Empty Mountain dwells a golden-nosed white mouse spirit who has carried off Sanzang to marry him. On her altar stand tablets to 'Father Li Tianwang' and 'Brother Nezha'.")
    L.ent('peach', 189, 12); L.ent('peach', 190, 12)
    L.plat(187, 10, 4); L.ent('jade', 188, 8)
    L.ent('checkpoint', 196, 12)
    L.ent('heart', 193, 9)
    sign(L, 198, 12, '陷空山 · 无底洞', 'Sunk-Empty Mountain · The Bottomless Cave')
    L.ent('goal', 202, 12)
    L.ent('tree', 108, 12); L.ent('tree', 205, 12)
    return L


def build_l87():
    """84-1 · 灭法国（第84回） —— 208 格大关"""
    L = Level(208)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n灭法国剃头', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 207, 13)
    _fill(L, 109, 194, 12, 4)
    npc(L, 111, 12, 'tudi', '这灭法国王许下愿心：要杀一万个和尚。如今已杀了九千九百九十六个，只差四个——正是你们师徒。', 'This king of Miefa vowed to kill ten thousand monks. He has killed nine thousand nine hundred and ninety-six, and lacks only four — your party.')
    L.ent('peach', 191, 12); L.ent('peach', 192, 12)
    L.plat(189, 10, 4); L.ent('jade', 190, 8)
    L.ent('checkpoint', 198, 12)
    L.ent('heart', 195, 9)
    sign(L, 200, 12, '灭法国', 'Miefa Kingdom')
    L.ent('goal', 204, 12)
    L.ent('tree', 108, 12); L.ent('tree', 207, 12)
    return L


def build_l88():
    """85-1 · 隐雾山（第85回） —— 210 格大关"""
    L = Level(210)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n隐雾山豹子', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 209, 13)
    _fill(L, 109, 196, 12, 4)
    npc(L, 111, 12, 'tudi', '隐雾山折岳连环洞有个艾叶花皮豹子精，自称南山大王。他最会用计，须防他的假人头。', 'In the Linked Caves of Yinwu Mountain lurks a leopard spirit, the Great King of the Southern Mountain. He is full of tricks — beware his false head.')
    L.ent('peach', 193, 12); L.ent('peach', 194, 12)
    L.plat(191, 10, 4); L.ent('jade', 192, 8)
    L.ent('checkpoint', 200, 12)
    L.ent('heart', 197, 9)
    sign(L, 202, 12, '隐雾山', 'Yinwu Mountain')
    L.ent('goal', 206, 12)
    L.ent('tree', 108, 12); L.ent('tree', 209, 12)
    return L


def build_l89():
    """87-1 · 凤仙郡（第87回） —— 212 格大关"""
    L = Level(212)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n凤仙郡求雨', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 211, 13)
    _fill(L, 109, 198, 12, 4)
    npc(L, 111, 12, 'tudi', '这凤仙郡三年不雨，颗粒无收。玉帝立下米山、面山、金锁：鸡啄尽米山、狗舔尽面山、灯焰烧断金锁，方才下雨。', 'Fengxian has had no rain three years, and no harvest. The Jade Emperor set a mountain of rice, a mountain of flour and a golden lock: till a cock eats the rice, a dog licks the flour and a lamp burns the lock, no rain will fall.')
    L.ent('peach', 195, 12); L.ent('peach', 196, 12)
    L.plat(193, 10, 4); L.ent('jade', 194, 8)
    L.ent('checkpoint', 202, 12)
    L.ent('heart', 199, 9)
    sign(L, 204, 12, '凤仙郡', 'Fengxian Commandery')
    L.ent('goal', 208, 12)
    L.ent('tree', 108, 12); L.ent('tree', 211, 12)
    return L


def build_l90():
    """88-1 · 玉华州（第88回） —— 214 格大关"""
    L = Level(214)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n玉华州兵器', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 213, 13)
    _fill(L, 109, 200, 12, 4)
    npc(L, 111, 12, 'tudi', '这玉华州的三位小王子拜我为师。他们的兵器仿造不成，反被黄狮精连夜里偷走了三般宝贝。', 'Three young princes of Yuhua have taken me for their master. Their copies of our weapons came out ill, and a yellow lion spirit stole all three treasures in the night.')
    L.ent('peach', 197, 12); L.ent('peach', 198, 12)
    L.plat(195, 10, 4); L.ent('jade', 196, 8)
    L.ent('checkpoint', 204, 12)
    L.ent('heart', 201, 9)
    sign(L, 206, 12, '玉华州 · 兵器架', 'Yuhua Prefecture · The Armory')
    L.ent('goal', 210, 12)
    L.ent('tree', 108, 12); L.ent('tree', 213, 12)
    return L


def build_l91():
    """89-1 · 竹节山（第89回） —— 216 格大关"""
    L = Level(216)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n竹节山九头狮', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 215, 13)
    _fill(L, 109, 202, 12, 4)
    npc(L, 111, 12, 'tudi', '竹节山九曲盘桓洞里有个九灵元圣，九个头九张嘴，黄狮精是他孙儿。他只一口，就把师徒六人衔了去。', 'In the Nine-Turn Cave of Bamboo-Joint Mountain dwells the Nine-Spirit Sage, nine heads and nine mouths, and the yellow lion is his grandson. In one gulp he carried off six of the party.')
    L.ent('peach', 199, 12); L.ent('peach', 200, 12)
    L.plat(197, 10, 4); L.ent('jade', 198, 8)
    L.ent('checkpoint', 206, 12)
    L.ent('heart', 203, 9)
    sign(L, 208, 12, '竹节山 · 九曲盘桓洞', 'Bamboo-Joint Mountain · Nine-Turn Cave')
    L.ent('goal', 212, 12)
    L.ent('tree', 108, 12); L.ent('tree', 215, 12)
    return L


def build_l92():
    """90-1 · 太乙收元圣（第90回） —— 218 格大关"""
    L = Level(218)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n妙岩宫', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 217, 13)
    _fill(L, 109, 204, 12, 4)
    npc(L, 111, 12, 'tudi', '那九灵元圣原是太乙救苦天尊的坐骑九头狮子。天尊一到，一声喝破，它就乖乖现了原形。', 'The Nine-Spirit Sage is the nine-headed lion that carries Taiyi, the Saviour from Suffering. The moment the Sage arrives and speaks, it goes quietly back to its true shape.')
    L.ent('peach', 201, 12); L.ent('peach', 202, 12)
    L.plat(199, 10, 4); L.ent('jade', 200, 8)
    L.ent('checkpoint', 208, 12)
    L.ent('heart', 205, 9)
    sign(L, 210, 12, '东极 · 妙岩宫', 'East Pole · Miaoyan Palace')
    L.ent('goal', 214, 12)
    L.ent('tree', 108, 12); L.ent('tree', 217, 12)
    return L


def build_l93():
    """91-1 · 金平府（第91回） —— 220 格大关"""
    L = Level(220)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n金平府金灯', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 219, 13)
    _fill(L, 109, 206, 12, 4)
    npc(L, 111, 12, 'tudi', '这金平府慈云寺有三盏金灯，灯里点的是酥合香油。每年元宵，那佛爷就来把灯油摄去了。', "Jin Guang Temple in Jinping has three golden lamps burning butter-oil. Every Lantern Festival the 'Buddha' comes and takes the oil away.")
    L.ent('peach', 203, 12); L.ent('peach', 204, 12)
    L.plat(201, 10, 4); L.ent('jade', 202, 8)
    L.ent('checkpoint', 210, 12)
    L.ent('heart', 207, 9)
    sign(L, 212, 12, '金平府 · 慈云寺', 'Jinping · Ci Yun Temple')
    L.ent('goal', 216, 12)
    L.ent('tree', 108, 12); L.ent('tree', 219, 12)
    return L


def build_l94():
    """92-1 · 玄英洞（第92回） —— 222 格大关"""
    L = Level(222)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n青龙山玄英洞', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 221, 13)
    _fill(L, 109, 208, 12, 4)
    npc(L, 111, 12, 'tudi', '那三盏灯油是青龙山玄英洞的三头犀牛摄的：辟寒、辟暑、辟尘。他们只三只，须请四木禽星来破。', 'The oil was taken by three rhinos of Xuanying Cave in Green Dragon Mountain — Bihan, Bishu and Bichen. Only the four Wood Stars can bring them down.')
    L.ent('peach', 205, 12); L.ent('peach', 206, 12)
    L.plat(203, 10, 4); L.ent('jade', 204, 8)
    L.ent('checkpoint', 212, 12)
    L.ent('heart', 209, 9)
    sign(L, 214, 12, '青龙山 · 玄英洞', 'Green Dragon Mountain · Xuanying Cave')
    L.ent('goal', 218, 12)
    L.ent('tree', 108, 12); L.ent('tree', 221, 12)
    return L


def build_l95():
    """93-1 · 天竺国（第93回） —— 224 格大关"""
    L = Level(224)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n天竺国绣球', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 223, 13)
    _fill(L, 109, 210, 12, 4)
    npc(L, 111, 12, 'tudi', '这公主是假的——是广寒宫的一只玉兔。她抛绣球要招唐僧为驸马。真的公主还在寺里。', 'The princess is a sham — a jade rabbit from the Moon Palace, throwing her brocade ball to take Sanzang for a husband. The true princess is still hidden in the temple.')
    L.ent('peach', 207, 12); L.ent('peach', 208, 12)
    L.plat(205, 10, 4); L.ent('jade', 206, 8)
    L.ent('checkpoint', 214, 12)
    L.ent('heart', 211, 9)
    sign(L, 216, 12, '天竺国 · 绣球楼', 'Tianzhu Kingdom · The Brocade Ball')
    L.ent('goal', 220, 12)
    L.ent('tree', 108, 12); L.ent('tree', 223, 12)
    return L


def build_l96():
    """94-1 · 布金禅寺（第94回） —— 226 格大关"""
    L = Level(226)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n给孤独园·布金禅寺', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 225, 13)
    _fill(L, 109, 212, 12, 4)
    npc(L, 111, 12, 'tudi', '这布金禅寺是给孤独园所在，当年须达多长者以黄金铺地买下此园。寺里锁着一位疯女子，其实是天竺国的真公主。', "This is the monastery of Anathapindika's garden, which Sudatta bought by paving it with gold. A madwoman is locked up here — she is really the true princess of Tianzhu.")
    L.ent('peach', 209, 12); L.ent('peach', 210, 12)
    L.plat(207, 10, 4); L.ent('jade', 208, 8)
    L.ent('checkpoint', 216, 12)
    L.ent('heart', 213, 9)
    sign(L, 218, 12, '给孤独园 · 布金禅寺', "Anathapindika's Garden · Bujin Monastery")
    L.ent('goal', 222, 12)
    L.ent('tree', 108, 12); L.ent('tree', 225, 12)
    return L


def build_l97():
    """96-1 · 寇员外（第96回） —— 228 格大关"""
    L = Level(228)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥金箍棒\\n铜台府·寇员外府', 'J = swing the golden staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 227, 13)
    _fill(L, 109, 214, 12, 4)
    npc(L, 111, 12, 'tudi', '铜台府地灵县的寇员外乐善好施，斋僧一万，今日功德圆满。可他夜遭强盗，竟被一脚踢死。', 'Kou, the rich man of Diling County, loved to give alms and had fed ten thousand monks; today the vow was fulfilled. But robbers came by night, and one kick killed him.')
    L.ent('peach', 211, 12); L.ent('peach', 212, 12)
    L.plat(209, 10, 4); L.ent('jade', 210, 8)
    L.ent('checkpoint', 218, 12)
    L.ent('heart', 215, 9)
    sign(L, 220, 12, '铜台府 · 寇员外府', 'Tongtai Prefecture · House of Kou')
    L.ent('goal', 224, 12)
    L.ent('tree', 108, 12); L.ent('tree', 227, 12)
    return L


def build_l98():
    """98-1 · 凌云渡（第98回） —— 230 格大关"""
    L = Level(230)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n灵山·凌云渡', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 229, 13)
    _fill(L, 109, 216, 12, 4)
    npc(L, 111, 12, 'tudi', '过了凌云渡，便是灵山。那船却是无底的，接引佛祖撑篙相渡——上得船去，凡胎自脱。', 'Cross Lingyun Ferry and Spirit Mountain lies before you. The boat has no bottom, and the Buddha Jieyin poles it across — step aboard and your mortal body falls away.')
    L.ent('peach', 213, 12); L.ent('peach', 214, 12)
    L.plat(211, 10, 4); L.ent('jade', 212, 8)
    L.ent('checkpoint', 220, 12)
    L.ent('heart', 217, 9)
    sign(L, 222, 12, '灵山 · 凌云渡', 'Spirit Mountain · Lingyun Ferry')
    L.ent('goal', 226, 12)
    L.ent('tree', 108, 12); L.ent('tree', 229, 12)
    return L


def build_l99():
    """98-2 · 无字真经（第98回） —— 232 格大关"""
    L = Level(232)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n藏经阁·无字经', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 231, 13)
    _fill(L, 109, 218, 12, 4)
    npc(L, 111, 12, 'tudi', '阿傩迦叶问我们要人事，我们没给，便传了无字白纸。燃灯古佛可怜，遣白雄尊者来点破。', 'Ananda and Kashyapa asked for a gift and got none, so they handed over blank scrolls. The Buddha Dipankara took pity and sent Bai Xiong to show us our mistake.')
    L.ent('peach', 215, 12); L.ent('peach', 216, 12)
    L.plat(213, 10, 4); L.ent('jade', 214, 8)
    L.ent('checkpoint', 222, 12)
    L.ent('heart', 219, 9)
    sign(L, 224, 12, '灵山 · 藏经阁', 'Spirit Mountain · Sutra Library')
    L.ent('goal', 228, 12)
    L.ent('tree', 108, 12); L.ent('tree', 231, 12)
    return L


def build_l100():
    """99-1 · 老鼋翻经（第99回） —— 234 格大关"""
    L = Level(234)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n通天河·晒经石', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 233, 13)
    _fill(L, 109, 220, 12, 4)
    npc(L, 111, 12, 'tudi', '那老鼋驮我们过通天河，只因忘了他所托之事，把身一幌，连人带经都落在水里。', 'The old soft-shelled turtle carried us over the Tongtian River; because we had forgotten what he asked, he shook us off, scriptures and all, into the water.')
    L.ent('peach', 217, 12); L.ent('peach', 218, 12)
    L.plat(215, 10, 4); L.ent('jade', 216, 8)
    L.ent('checkpoint', 224, 12)
    L.ent('heart', 221, 9)
    sign(L, 226, 12, '通天河 · 晒经石', 'Tongtian River · Sutra-Drying Stone')
    L.ent('goal', 230, 12)
    L.ent('tree', 108, 12); L.ent('tree', 233, 12)
    return L


def build_l101():
    """100-1 · 五圣成真（第100回） —— 236 格大关"""
    L = Level(236)
    L.ground(0, 18, 14)
    L.ent('player', 2, 13)
    sign(L, 4, 13, 'J 挥九环锡杖\\n灵山·受封', 'J = swing the nine-ring staff')
    _fill(L, 5, 17, 13, 1)
    # 第一段
    L.ground(19, 48, 13)
    _fill(L, 20, 47, 12, 2)
    L.plat(24, 10, 4); L.ent('jade', 25, 8)
    L.ent('checkpoint', 45, 12)
    # 涧（3 格跨度）
    L.water(50, 59, 16)
    L.plat(51, 12, 3); L.ent('jade', 52, 10)
    L.plat(55, 12, 3); L.ent('peach', 56, 10)
    # 中段
    L.ground(61, 96, 12)
    _fill(L, 62, 95, 11, 3)
    L.ent('heart', 72, 8)
    L.plat(76, 9, 4); L.ent('jade', 77, 7)
    L.plat(88, 9, 4); L.ent('peach', 89, 7)
    L.ent('checkpoint', 92, 11)
    # 第二道涧
    L.water(98, 106, 16)
    L.plat(99, 12, 3); L.ent('peach', 100, 10)
    L.plat(103, 12, 3); L.ent('jade', 104, 10)
    # 末段
    L.ground(107, 235, 13)
    _fill(L, 109, 222, 12, 4)
    npc(L, 111, 12, 'tudi', '八十一难已满，功德圆满。灵山法台之上，如来亲授封号——五圣成真。', 'Eighty-one trials are fulfilled and the merit complete. On the terrace at Spirit Mountain the Buddha confers their titles: five sages made true.')
    L.ent('peach', 219, 12); L.ent('peach', 220, 12)
    L.plat(217, 10, 4); L.ent('jade', 218, 8)
    L.ent('checkpoint', 226, 12)
    L.ent('heart', 223, 9)
    sign(L, 228, 12, '灵山 · 法台', 'Spirit Mountain · The Terrace')
    L.ent('goal', 232, 12)
    L.ent('tree', 108, 12); L.ent('tree', 235, 12)
    return L


def main():
    builders = [build_l1, build_l2, build_l3, build_l4, build_l5, build_l6, build_l7, build_l8, build_l9, build_l10, build_l11, build_l12, build_l13, build_l14, build_l15, build_l16, build_l17, build_l18, build_l19, build_l20, build_l21, build_l22, build_l23, build_l24, build_l25, build_l26, build_l27, build_l28, build_l29, build_l30, build_l31, build_l32, build_l33, build_l34, build_l35, build_l36, build_l37, build_l38, build_l39, build_l40, build_l41, build_l42, build_l43, build_l44, build_l45, build_l46, build_l47, build_l48, build_l49, build_l50, build_l51, build_l52, build_l53, build_l54, build_l55, build_l56, build_l57, build_l58, build_l59, build_l60, build_l61, build_l62, build_l63, build_l64, build_l65, build_l66, build_l67, build_l68, build_l69, build_l70, build_l71, build_l72, build_l73, build_l74, build_l75, build_l76, build_l77, build_l78, build_l79, build_l80, build_l81, build_l82, build_l83, build_l84, build_l85, build_l86, build_l87, build_l88, build_l89, build_l90, build_l91, build_l92, build_l93, build_l94, build_l95, build_l96, build_l97, build_l98, build_l99, build_l100, build_l101, build_s1, build_s2, build_s3, build_s4, build_s5]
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