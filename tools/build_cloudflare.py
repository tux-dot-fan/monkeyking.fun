#!/usr/bin/env python3
"""生成 Cloudflare Pages 需要的两个文件：sitemap.xml 和 _redirects

用法（在仓库根目录）:
    python3 tools/build_cloudflare.py

- sitemap.xml：扫描仓库里所有 .html（去掉 404.html），目录页写成带斜杠的 URL
- _redirects：tools/legacy_redirects.json 里的旧链接（Grav 时代的 chapter-N-slug）→ 现地址 301，
  再加上 /grav /cms /editor /admin 这些已经下线的入口重定向到首页
"""
import datetime
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://monkeyking.fun'


def build_sitemap():
    urls = []
    for root, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d not in ('functions', 'tools', 'node_modules')]
        for fn in files:
            if not fn.endswith('.html'):
                continue
            rel = os.path.relpath(os.path.join(root, fn), ROOT).replace(os.sep, '/')
            if rel == '404.html':
                continue
            urls.append(BASE + '/' + rel)
    urls = sorted(set(urls))
    today = datetime.date.today().isoformat()
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    out += ['  <url><loc>%s</loc><lastmod>%s</lastmod></url>' % (u, today) for u in urls]
    out.append('</urlset>')
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(out) + '\n')
    return len(urls)


def build_redirects():
    p = os.path.join(ROOT, 'tools', 'legacy_redirects.json')
    legacy = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
    lines = ['# Cloudflare Pages 重定向（由 tools/build_cloudflare.py 生成，别手改）',
             '# 旧 Grav 章节链接 → 现在的真实目录（301）']
    for old in sorted(legacy):
        lines.append('%s  %s  301' % (old, legacy[old]))
    lines += ['', '# 已下线的入口',
              '/grav/*           /  301',
              '/cms/*            /  301',
              '/editor/*         /  301',
              '/admin            /  301',
              '/admin-tina/*     /  301',
              '', '# 目录补斜杠',
              '/games            /games/            301',
              '/games/huaguoshan /games/huaguoshan/  301']
    with open(os.path.join(ROOT, '_redirects'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    return len(legacy)


if __name__ == '__main__':
    n_sm = build_sitemap()
    n_rd = build_redirects()
    print('sitemap.xml: %d 条 URL' % n_sm)
    print('_redirects: %d 条旧链接 301' % n_rd)
