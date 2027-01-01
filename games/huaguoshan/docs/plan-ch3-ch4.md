# 下一步关卡规划（第三回 → 第四回）

> **进度**：✅ l6 收尾（3-1 龙宫借宝：结局幕「定海神针」+ 只奖 item.staff + 宽度 150→114 + 去掉龙宫小妖改海胆礁石）
> ✅ l7 新增（3-2 四海献披挂：92 格 · 结局幕「一身披挂」+ item.armor · 四位龙王 NPC 立绘）
> ✅ 防泄漏：index.html 描述、ctrl.attack/tips 按 form.staff 动态（出拳/挥棒）、win.teaser 中性化、item.armor 改名锁子黄金甲
> ✅ l8 七圣结拜（3-3 · 100 格 · 六王立绘 + 结拜香案终点 + 「七弟兄」结局幕；注意此关仍称美猴王，齐天大圣要到 4-1 末自封）
> ✅ 性能：整关瓦片离屏缓存 + 水下 FX 重写 + 背景缓存 1/4 帧（L7 1.03→0.65 core，fps 46→60）
> ✅ l9 大闹地府（3-4 · 100 格 · 新 theme underworld 幽冥界：鬼门关/冥月/血河/刀山/鬼火；鬼卒&鬼火为敌、牛头马面&阎罗 NPC、森罗殿判台终点；序幕「醉后勾魂」+ 结局幕「勾生死簿」）
> ✅ l10 官封弼马温（4-1 · 100 格 · 新 theme heaven 云海天宫：玉砖/金桥/云海/天马/雷丸/金灯柱；太白金星宣诏序幕 + 「自封齐天大圣」大旗结局幕，reward=item.qitian，齐天大圣首次出现）
> ✅ l11 天兵捉猴王（4-2 · 100 格 · theme battle = huaguo 派生：天兵/飞将换皮、巨灵神/哪吒/李天王立绘、帅营终点 goalKind=camp；序幕「天兵压境」+ 结局幕「齐天大圣府」二次招安，form 起用齐天大圣，reward=item.mansion）
> ✅ l12 看管蟠桃园（5-1 · 100 格 · 新 theme peachgarden 粉霞桃林：粉玉砖/云隙/桃枝荆棘；桃树/宫灯/玉碑；守园力士&仙鹤换皮；终点「九千年大桃树」goalKind=peachtree；土地公/七仙女立绘；序幕「土地引路」+ 结局幕「定身七仙女」）
> ✅ l13 蟠桃胜会（5-2 · 100 格 · theme yaochi = peachgarden 派生：终点换「瑶池胜会」仙宴长案 goalKind=banquet；赤脚大仙立绘；序幕「瑶池偷宴」+ 结局幕「兜率偷丹」八卦炉/丹架/金丹）
> ✅ l14 二郎捉圣（5-3 · 100 格 · theme erlang = battle 派生：哮天犬/梅山飞将换皮；二郎神/太上老君立绘；终点「天罗地网」goalKind=net；序幕「二郎下界」+ 结局幕「天罗地网」）
> ✅ fix(input): 跳跃不灵敏 —— 见下方「跳跃修复」
> ✅ l15 八卦炉（5-4 · 100 格 · theme furnace = heaven 派生：终点换八卦炉 goalKind=cauldron；序幕「斩妖台·刀雷不伤」+ 结局幕「踢翻丹炉·火眼金睛」；reward=item.eyes；第五回完结）
> ✅ l16 大闹天宫（6-1 · theme lingxiao = heaven 派生：雷将/雷部飞将换皮；通明殿门 goalKind=hall；序幕「打上灵霄」+ 结局幕「宣请如来」；如来新立绘 drawRulaiArt）
> ✅ l17 五行山（6-2 · theme palm = heaven 派生：背景叠加天边五指远柱；终点「如来掌心」goalKind=palm；序幕「掌中世界」9/10 + 结局幕「五行山压顶」8/10；reward=item.seal 六字真言帖；第六回完结 / 第七回开场）
> ✅ l18 两界山（7-1 · **hero: tangseng**（唐僧为主角，hp 4 / 九环锡杖 reach 62 / 袈裟飘二段）；theme liangjie = huaguo 派生秋色枫叶；终点「压帖石山」goalKind=sealrock（揭帖飞升+山裂金光）；序幕「唐僧西行」+ 结局幕「揭帖出山」；reward=item.disciple 大徒弟孙悟空；第三回/第七回开头）
> ✅ **多主角系统（heroes.js）**：wukong（棍+筋斗云）/ tangseng（锡杖/袈裟飘/4心）/ bajie（九齿钉耙 reach70 慢重/贪吃吃桃双倍分+回血/4心）/ sha（降妖宝杖/水行不淹/4心）/ dragon（白龙马：最快/三段跳/水行/快攻）；关卡 meta 写 hero: '<id>' 即切换主角，HUD 与按键文案（ctrl/pad/tips/i18n）随主角变
> ✅ **FX 层（fx.js）**：fxRing/fxStar/fxFlash/fxPillar/fxBolt/screenFlash；分级拾取特效 fxPickPeach（小环）/ fxPickJade（双环+光柱+闪）/ fxPickHeart（三环+光柱+屏幕闪+震屏）/ fxPickRelic（通关震撼级）/ fxKill；环用 source-over + 暗边 + 白芯（浅色天空也看得清）；光柱改双层柔边
> ✅ l19 鹰愁涧（7-2 · **hero: dragon 白龙马**；theme yingchou = mountain 派生：幽涧压暗 + 两道瀑布视差 + 涧底水雾；终点「深潭·白龙破水」goalKind=pool（S 形龙身+背鳍+龙头+角+须+涟漪+水珠）；序幕「白龙吞马」+ 结局幕「化马驮师」（观音白衣净瓶杨柳莲台 + 龙→马变化 + 唐僧骑马；按 vision 修 3 轮：莲座底座/净瓶对比/骑上去不翻转/锡杖不挡脸 → 10/10）；reward=item.disciple2 二徒弟白龙马；chapter.ch15）
> ✅ **支线系统（side: true）**：meta 写 side: True + chapter 'side'，主数组末尾追加；选关界面按 chapter 自动分组为「支线」；main.js nextLevel() 自动跳过支线，不占主线顺序；关卡可单独打、随时回头打。
> ✅ s1 观音寻人（第8回 · **hero: guanyin 观音菩萨**（净瓶甘露/莲步腾云两段/莲台渡水/4心）；theme changan = town 派生（城楼城墙垛口+灯笼串+暖金调）；终点「袈裟锡杖摊」goalKind=market（红白布棚+锦襕袈裟+九环锡杖+匾「锦襕袈裟」）；序幕「如来造经·观音领旨」（雷音寺+如来+经卷+五宝之光）+ 结局幕「长安卖宝」；reward=item.cassock 锦襕袈裟）
> ✅ s2 江流儿（第9回 · hero: tangseng；theme jiangliu = sea 派生（暮色江流+金山寺塔 + 芦苇随风）；终点「江边木匣」goalKind=river（漂来木匣+襁褓婴儿+涟漪+佛光）；序幕「抛绣球」（彩楼/绣球飞落/状元接球）+ 结局幕「江流儿出世」（月夜江面+温娇含泪+木匣顺流+法明长老）；reward=item.jiangliu）
> ⬜ s3 唐王游地府（第10-11回 · hero: taizong 唐太宗）/ s4 水陆大会（第12回 · hero: tangseng，赐锦襕袈裟+九环锡杖）/ s5 双叉岭遇虎（第13回 · hero: tangseng，太白金星解厄）
> ⬜ l20 高老庄（第18-19回 · hero: bajie 猪八戒）/ l21 流沙河（第22回 · hero: sha 沙僧）
>
> 【发布约定】用户定：不要每关 push+deploy，攒 4–5 关一起发。当前本地已做未发布：l16、l17（发布后清空此条）

> 原则不变（Dean）：一关只讲一件小事 · 每关 40–70 秒 · 宽 ~90–120 格 · 每关自带 序幕 1–3 幕 + 结局幕 1–2 幕 + 自己的 BGM + 自己的场景美术 ·
> **故事线严格按原著顺序推进：没到的东西绝不在美术 / 文案 / HUD / 关卡选择里提前出现。**

## 0. 现状盘点（2D 版 l1–l6）

| 关 | 名称 | chapter | 形态 form | 宽 | 结局幕 |
|---|---|---|---|---|---|
| l1 | 1-1 · 水帘洞 | ch1 | stone（无云无棒无甲） | 160 | 2 幕（一跃入洞 / 洞天福地） |
| l2 | 2-1 · 怕死出海 | ch1 | seeker | 70 | 1 幕 |
| l3 | 2-2 · 竹筏渡海 | ch1 | seeker | 90 | 1 幕 |
| l4 | 2-3 · 学人礼 | ch1 | seeker | 80 | 1 幕 |
| l5 | 2-4 · 得名悟空 | ch1 | seeker（reward item.72） | 95 | 1 幕 |
| l6 | 3-1 · 东海龙宫 | ch2 ⚠️ | cloud（有筋斗云、无棒无甲） | 150 ⚠️ | **空 ⚠️** |

结论：故事刚好停在「进水晶宫前」。**金箍棒 / 披挂 都还没到手**（l6 的 reward 写了 `item.staff + item.armor` 但结局幕是空的，等于没演）。

## 1. 下一步要补的关卡（按原著顺推）

### A. 先把 l6 收尾（不算新关，但必须做）
- l6 定格为 **3-1 · 龙宫借宝**：海底路线 → 水晶宫；结局幕 1 幕演「定海神针 → 如意金箍棒」
- reward 只给 `item.staff`（**去掉 item.armor**，甲是下一关的事）
- 宽度 150 → 压到 ~110 格（现在超出 90–120 规则）
- `chapter` 从 ch2 改 **ch3**（第三回 · 四海千山皆拱伏）；i18n `chapter.ch2` 的第二回“悟彻菩提真妙理”实际被跳过，建议合并：第一回=ch1，第三回起 = ch2（或补 ch2 标题占位）——待定
- 敌人：龙宫里现在有 walker/flyer，原著此处无战事 → 改成海胆/礁石机关 + 虾兵蟹将 NPC（非敌对）

### B. 新增关卡（每关一个目录 `levels/l<N>/`）

| 新关 | 名称 | 回目 | 场景 theme | 玩法 / 新元素 | 敌人 | NPC | 奖励（解锁） |
|---|---|---|---|---|---|---|---|
| l7 | 3-2 · 四海献披挂 | 第三回 | underwater（复用） | 短关 45–60s：试金箍棒（新：挥棒打珊瑚/开石门）→ 海底回廊 | 海胆、水流 | 东海龙王、三海龙王、龟丞相 | `item.armor` → 下一关起 `armor:true`（锁子黄金甲·凤翅紫金冠·藕丝步云履） |
| l8 | 3-3 · 七圣结拜 | 第三回 | mountain（复用/cape 版） | 花果山，牛魔王等六王来访：跑跳 + 比试（不真打） | 无 | 牛魔王、蛟/鹏/狮驼/猕猴/禺狨王（**6 个新立绘**） | 称号「齐天大圣」（form.name 改；甲+棒+云）。结局幕：六个兄弟举杯「齐天大圣」 |
| l9 | 3-4 · 大闹地府 | 第三回 | **新 theme: underworld**（幽冥界，暗色+鬼火/奈何桥/森罗殿） | 被勾魂 → 闯鬼门关 → 打鬼差 → 勾生死簿（新：可打死的敌人 + 勾册触发结局） | **新** 鬼卒 / 牛头马面 | 二鬼差、十殿阎罗 | 结局幕：阎罗上表天庭（引出第四回） |
| l10 | 4-1 · 官封弼马温 | 第四回 | **新 theme: heaven**（御马监/云海天宫） | 天庭场景跑图 + 养天马（新：天马 NPC 图案/互动） → 得知「未入流」→ 推倒公案，一筋斗回花果山 | 无（或天丁小校） | 太白金星、御马监监丞、天马 | 结局幕：花果山竖起「齐天大圣」旗（自封）；`item.title2` |
| l11 | 4-2 · 天兵捉猴王 | 第四回 | mountain + heaven 混合 | 天庭来剿：先巨灵神（中 boss 1）→ 哪吒（boss 2，三头六臂/风火轮） | 巨灵神、哪吒、天兵 | 李天王、太白金星（二次招安） | 结局幕：太白金星再至，「齐天大圣府」有官无禄（留扣子接第五回蟠桃） |

### C. 后续批次（先不排期，只留接口）
第五回起：蟠桃园 → 蟠桃会偷酒 → 兜率宫偷仙丹 → 天罗地网 → 二郎神（含变化）→ 八卦炉（火眼金睛）→ 大闹天宫 → 如来五行山。**这批的角色（二郎神、太上老君、如来、观音）现在一律不出现在任何 Art / 文案里。**

## 2. 防泄露红线（现存问题要改）

| 位置 | 现在写的 | 问题 | 改法 |
|---|---|---|---|
| `index.html` meta description | 「挥起金箍棒打妖怪…两关可玩」 | 1) 数量错（6 关）2) 前 6 关主角根本没棒 | 改通用文案：「跑跳、渡海、拜师…」不提金箍棒 |
| i18n `ctrl.attack` | 「挥金箍棒」 | 石猴/寻道者形态是**空手出拳** | 按 form.staff 动态：「出拳」/「挥棒」 |
| i18n `tips.keyboard` | 「J 挥金箍棒」 | 同上 | 同上 |
| i18n `win.teaser` | 「下一关：大闹天宫、七十二变」 | **提前剧透**还没做的内容，且 72 变已在 l5 当奖励发过 | 中性化：「下一关：×××，敬请期待」或留空 |
| `l6` reward | `item.staff + item.armor` | 甲不该在龙宫给（原著是四海龙王后送） | 拆到 l6 / l7 |
| l6 chapter | `ch2` | 内容属第三回 | 改 `ch3`（或重排章节表） |
| 关卡名编号 | l2–l5 叫「2-x」但 chapter=ch1 | 编号与回目口径不一 | 统一成按回目：1-x / 2-x / 3-x…（或全改成 章-序号） |

## 3. 每新增一关的工作量清单（照抄即可）

1. `js/levels/l<N>/level.js`（用 `tools/level_build.py` 生成 ASCII 网格 + 实体）
2. `js/levels/l<N>/story.js`（INTRO / OUTRO 各幕：scene / title / text zh+en）
3. `js/levels/l<N>/art.js`（若新场景；复用已有 theme 可不写）
4. `js/levels/l<N>/music.js`（BGM 曲谱；可选，缺省用主题曲）
5. `js/levels/index.js` 注册 LEVELS / INTROS / OUTROS / THEMES
6. 语音：`audio/s<N>_<幕>_zh.mp3` + `_en.mp3`、`audio/o<N>_<幕>_*.mp3`（edge-tts）
7. i18n：新增 `chapter.chN`、NPC 台词英文、奖励 `item.*`
8. 新角色立绘：`js/art/people.js`（牛魔王/鬼差/阎罗/太白金星/天马/巨灵神/哪吒…）
9. 新敌人逻辑：`js/entities.js` + `js/art/entities.js`（鬼卒、boss）
10. 新 theme 渲染：`js/render.js` + `js/levels/<关卡>/art.js`（underworld / heaven）
