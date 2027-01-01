# Monkey King World — monkeyking.fun

《西游记》主题内容站 + 网页小游戏（《美猴王 · 花果山》）。纯静态，无 PHP、无构建步骤，直接托管在 Cloudflare Pages。

## 目录结构

```
index.html              首页
stories/                文章（含 journey-to-west 英文全本 100 回、黑神话攻略、讨论页）
fiction/                小说
novels/  articles/  categories/  tags/
gallery/  images/  assets/  ebooks/  quiz/  wallpapers/  preview/
games/                  游戏厅 + games/huaguoshan/（美猴王 · 花果山，原生 Canvas）
  ├─ index.html         关卡/玩法
  ├─ js/                引擎、关卡（每关一个目录 levels/l1..l6）、美术（art/）、配音（voices.js）
  ├─ audio/             老者旁白 + NPC 语音（mp3）
  ├─ tools/             level_build.py（关卡编译器）、autoplay.js（自动试玩机器人）
  └─ docs/              关卡对齐表、第一回设计稿
functions/_middleware.js   Cloudflare Pages 中间件：/remark42 /api /auth /web /img /upload 回源到老服务器（留言系统）
_headers                 缓存策略
_redirects               301 规则（旧 Grav 章节链接 → 现在的地址；由 tools/build_cloudflare.py 生成）
404.html  robots.txt  sitemap.xml
tools/build_cloudflare.py 重新生成 sitemap.xml 与 _redirects
tools/legacy_redirects.json  旧链接映射表
```

## 本地预览

```bash
python3 -m http.server 8099 --bind 127.0.0.1     # 站点
# 游戏： http://127.0.0.1:8099/games/huaguoshan/
```

## 部署（Cloudflare Worker + Workers Builds，push 即自动部署）

| 项 | 值 |
|---|---|
| Worker 名 | `monkeyking-fun`（自定义域 `monkeyking.fun`、`www.monkeyking.fun`→301 到裸域；备用 https://monkeyking-fun.dean-sinaean.workers.dev） |
| 触发分支 | `master`（仓库根即部署根，Build command 留空，Deploy command `npx wrangler deploy`） |
| 配置 | `wrangler.jsonc`（`assets.directory = "."`，`_headers` / `_redirects` / `404.html` 原生生效） |
| 回源 | `worker.js` 把 `/remark42 /api /auth /web /img /upload` 前缀转发到 `ORIGIN_HOST`（在 `wrangler.jsonc` 的 `vars` 改） |
| `.assetsignore` | 排除 `.git`、`.wrangler`、`tools/`、`README.md`、`functions/` 等非站点文件 |

改完内容 `git push origin master` 后，Cloudflare Workers Builds 会自动跑 `npx wrangler deploy`（约 30 秒），无需手动部署。

备注：`functions/_middleware.js` 是老的 Pages 中间件，Workers 下不再使用（等价逻辑已搬进 `worker.js`）。
DNS：`origin` A 记录指向老服务器 IP（灰云，不代理），供 `worker.js` 回源 Remark42。

## 改内容之后

```bash
python3 tools/build_cloudflare.py     # 重建 sitemap.xml 与 _redirects（加/删页面后跑一下）
git add -A && git commit -m "..." && git push
```

## 游戏开发（games/huaguoshan）

- 关卡数据由 `tools/level_build.py` 生成到 `js/levels/l<N>/level.js`
  ```bash
  cd games/huaguoshan && python3 tools/level_build.py     # 改关卡改这个脚本
  ```
- 每关目录 `js/levels/l<N>/`：`level.js`(数据) `story.js`(序幕/结局幕文案) `art.js`(本关美术) `music.js`(本关 BGM)
- 公共美术在 `js/art/`（core/monkey/people/entities/scenery），画面调度在 `js/render.js`
- 自动试玩：打开游戏页后在控制台跑 `tools/autoplay.js` 里的 `__test.init(idx)` / `__test.run(n)`
- 旁白语音用 `edge-tts` 生成，文件命名 `s<关号>_<幕号>_<zh|en>.mp3`、结局幕 `o<关号>_<幕号>_*.mp3`
