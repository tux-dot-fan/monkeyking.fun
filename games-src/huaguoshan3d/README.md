# 美猴王 · 花果山 —— Three.js 3D 版（huaguoshan-next）

原 2D Canvas 版的 3D 重制。玩法 / 关卡数据 / 音效与旁白完全沿用原版（`src/game/` 直接复制自
`games/huaguoshan/js/` 的逻辑层，未改动玩法参数），渲染层用 **Three.js + WebGL** 重写。

## 技术栈

| 层 | 选型 |
|---|---|
| 渲染 | Three.js（WebGL2，GPU）—— 透视相机 3/4 俯视角、阴影贴图、InstancedMesh 瓦片、程序化低模角色 |
| 构建 | Vite 8 + TypeScript（`tsc --noEmit` 严格检查后 `vite build`） |
| 逻辑 | 原版 ES Module 逻辑：`config / engine / entities / world / i18n / music / voices` + 6 关关卡数据与剧情文案 |
| 音频 | Web Audio 程序化合成（音乐/音效）+ mp3 旁白（`public/audio/`） |
| 语言 | 中 / 英双语（`i18n.js` 原样沿用） |

## 目录

```
games-src/huaguoshan3d/
├── index.html             # DOM 壳（HUD / 菜单 / 序幕文字条），原版结构
├── vite.config.ts         # base=/games/huaguoshan-next/，outDir=../../games/huaguoshan-next
├── public/audio/          # 旁白 mp3
└── src/
    ├── main.ts            # 状态机 / 菜单 / HUD / 主循环（原 main.js 迁移）
    ├── style.css          # 原版样式（已去掉 backdrop-filter）
    ├── game/              # 原版玩法逻辑层（JS，allowJs 引入）
    └── render3d/
        ├── Renderer3D.ts  # 场景、相机、灯光、天空/云/远山、瓦片实例化、实体同步、粒子、气泡
        ├── MonkeyModel.ts # 程序化 3D 孙悟空（头身四肢尾巴金箍棒 + 跑/跳/挥棒/前空翻动画）
        ├── entities3d.ts  # 妖怪/蝙蝠/仙桃/灵石/木箱/存档旗/水帘洞/路牌/NPC/树竹石/云平台
        ├── Story3D.ts     # 序幕/结局幕的 3D 布景（19 个 scene 名各自一套搭景）
        └── theme.ts       # 四套主题配色（mountain/sea/town/underwater）
```

## 开发

```bash
cd games-src/huaguoshan3d
npm install
npm run dev        # http://127.0.0.1:5174/games/huaguoshan-next/
npm run typecheck  # tsc --noEmit
npm run build      # 输出到 ../../games/huaguoshan-next/
```

## 部署

**push 即部署**：Cloudflare Workers Builds 的 build command 已配置为

```
cd games-src/huaguoshan3d && npm ci && npm run build
```

构建产物落在 `games/huaguoshan-next/`（已 gitignore），随后 `npx wrangler deploy` 把整个仓库根目录
（含 `games/huaguoshan-next/`）作为静态资源上传。旧版 `games/huaguoshan/` 保持不动，两版可并行访问：
`/games/huaguoshan/`（2D 原版）与 `/games/huaguoshan-next/`（3D 版）。

`.assetsignore` 已排除 `games-src/`，源码与 node_modules 不会被上传。

## 建模 / 动效调试台（showcase）

`/games/huaguoshan-next/showcase.html` —— 独立页面，专门看和调模型/动效：

- 左边放大的玩家孙悟空，键盘控制：`A/D` 跑、`Space` 跳（空中再按=筋斗云前空翻）、
  `J` 挥棒（斩击弧+火星+飘字）、`H` 受击闪红、`K` 倒地、`B` 眨眼、`1` 护甲（胸甲/虎皮裙/凤翅）、
  `2` 金箍棒、`[` `]` 体型、`G` 模型廊开关、`T` 主题配色、`E` 特效测试、`R` 复位
- 右边两层展架：NPC（老猴/小猴/土地公）、敌人（小妖/蝙蝠精）、道具（仙桃/灵石/仙露/存档旗/路牌/水帘洞）、装饰（树/竹/石/筋斗云），都带名字标签
- 源码：`showcase.html` + `src/showcase.ts`（vite 多页面入口）
