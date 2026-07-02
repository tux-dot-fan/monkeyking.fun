#!/usr/bin/env python3
"""
Markdown Editor with auto-publish and multi-article support
Access: https://monkeyking.fun/editor/
- /editor/                    → article list + editor
- /editor/new                → new article (POST title)
- /editor/article/<slug>      → load existing article
- /editor/save               → save + publish
"""

import os, re, uuid, markdown, html as html_mod
from datetime import datetime
from flask import Flask, render_template, request, send_from_directory, jsonify, make_response

app = Flask(__name__)
app.config['UPLOAD_FOLDER']   = os.path.join(os.path.dirname(__file__), 'uploads')
app.config['ARTICLES_DIR']    = '/var/www/monkeyking/articles'
EDITOR_SECRET                  = '876400aa'

os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
EDITOR_PREFIX = '/editor'


# ── helpers ──────────────────────────────────────────────────────────────────

def extract_title(content):
    m = re.search(r'^#\s+(.+)$', content, re.MULTILINE)
    return m.group(1).strip() if m else '无标题'

def slugify(text):
    text = re.sub(r'[^\w\s\u4e00-\u9fff-]', '', text)
    text = re.sub(r'[\s]+', '-', text)
    text = re.sub(r'-+', '-', text)
    return text.strip('-')[:60]

def article_slug(title):
    """Derive URL slug from title."""
    n = re.search(r'第(\d+)篇', title)
    if n: return f'a{n.group(1).zfill(3)}'
    return slugify(title)

def get_article_list():
    articles = []
    base = app.config['ARTICLES_DIR']
    if not os.path.isdir(base): return articles
    for slug in os.listdir(base):
        md_path = os.path.join(base, slug, 'content.md')
        html_path = os.path.join(base, slug, 'index.html')
        if os.path.isfile(md_path):
            with open(md_path, encoding='utf-8') as f:
                t = extract_title(f.read())
        elif os.path.isfile(html_path):
            with open(html_path, encoding='utf-8') as f:
                h = f.read()
                m = re.search(r'<title>(.+?)</title>', h)
                t = m.group(1) if m else slug
        else:
            continue
        try:
            mtime = datetime.fromtimestamp(os.path.getmtime(md_path)).strftime('%Y-%m-%d') if os.path.isfile(md_path) else ''
        except OSError:
            mtime = ''
        articles.append({'slug': slug, 'title': t, 'date': mtime, 'url': f'/articles/{slug}/'})
    articles.sort(key=lambda x: x['date'], reverse=True)
    return articles

def markdown_to_html(content, title, slug):
    body = markdown.markdown(content, extensions=['tables','fenced_code','codehilite'])
    pub_date = datetime.now().strftime('%Y-%m-%d')
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="/css/novel.css">
<style>
  body {{ background: #fafafa; }}
  .article-container {{ max-width: 800px; margin: 0 auto; padding: 40px 20px; }}
  .article-header {{ margin-bottom: 2em; }}
  .article-header h1 {{ font-size: 1.8em; color: #1a1a1a; border-bottom: 2px solid #0e639c; padding-bottom: 0.3em; }}
  .article-meta {{ font-size: 0.85em; color: #888; margin-top: 0.5em; }}
  .article-content {{ background: #fff; padding: 2em; border-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }}
  .article-content h1 {{ font-size: 1.5em; margin: 1.5em 0 0.5em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }}
  .article-content h2 {{ font-size: 1.3em; margin: 1.3em 0 0.5em; }}
  .article-content h3 {{ font-size: 1.1em; margin: 1em 0 0.4em; }}
  .article-content p {{ line-height: 1.8; margin: 0.8em 0; color: #333; }}
  .article-content img {{ max-width: 100%; border-radius: 4px; margin: 1em 0; }}
  .article-content pre {{ background: #f5f5f5; padding: 1em; border-radius: 4px; overflow-x: auto; margin: 1em 0; }}
  .article-content code {{ font-family: Consolas, monospace; font-size: 0.9em; }}
  .article-content blockquote {{ border-left: 4px solid #0e639c; padding-left: 1em; margin: 1em 0; color: #555; }}
  .article-content table {{ border-collapse: collapse; width: 100%; margin: 1em 0; }}
  .article-content th, .article-content td {{ border: 1px solid #ddd; padding: 8px 12px; }}
  .article-content th {{ background: #f5f5f5; }}
  .article-content ul, .article-content ol {{ padding-left: 2em; margin: 0.8em 0; }}
  .article-content a {{ color: #0e639c; }}
  .back-link {{ margin-top: 2em; }}
  .back-link a {{ color: #0e639c; text-decoration: none; font-size: 0.9em; }}
  .back-link a:hover {{ text-decoration: underline; }}
</style>
</head>
<body>
<header class="site-header">
  <nav>
    <a href="/articles/">所有文章</a>
    <a href="/">首页</a>
  </nav>
</header>
<main class="article-container">
  <div class="article-header">
    <h1>{title}</h1>
    <div class="article-meta">发布日期：{pub_date}</div>
  </div>
  <div class="article-content">
    {body}
  </div>
  <div class="back-link">
    <a href="/articles/">&larr; 返回文章列表</a>
  </div>
</main>
<footer class="site-footer">
  <p>monkeyking.fun</p>
</footer>
<script src="/js/reading-progress.js"></script>
</body>
</html>'''


# ── routes ────────────────────────────────────────────────────────────────────

@app.before_request
def handle_preflight():
    if request.method == 'OPTIONS':
        r = make_response('', 200)
        r.headers['Access-Control-Allow-Origin'] = '*'
        r.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
        r.headers['Access-Control-Allow-Headers'] = 'Content-Type'
        return r

@app.after_request
def add_cors(r):
    r.headers['Access-Control-Allow-Origin'] = '*'
    return r


@app.route(f'{EDITOR_PREFIX}/')
def editor_home():
    """List all articles and show new-article form."""
    articles = get_article_list()
    return render_template('editor.html', content='', images=[], title='', articles=articles, current_slug=None)


@app.route(f'{EDITOR_PREFIX}/article/<slug>')
def load_article(slug):
    """Load a specific article into the editor."""
    md_path = os.path.join(app.config['ARTICLES_DIR'], slug, 'content.md')
    if os.path.isfile(md_path):
        with open(md_path, encoding='utf-8') as f:
            content = f.read()
    else:
        content = ''
    try:
        images = sorted(os.listdir(app.config['UPLOAD_FOLDER']), reverse=True)
    except OSError:
        images = []
    title = extract_title(content)
    articles = get_article_list()
    return render_template('editor.html', content=content, images=images, title=title,
                           articles=articles, current_slug=slug)


@app.route(f'{EDITOR_PREFIX}/new', methods=['POST'])
def new_article():
    """Create a new article (empty with title in heading)."""
    data = request.get_json()
    if not data or data.get('secret') != EDITOR_SECRET:
        return jsonify({'error': 'Unauthorized'}), 401
    title = data.get('title', '新文章').strip()
    slug = article_slug(title)
    # ensure unique
    base = app.config['ARTICLES_DIR']
    original_slug = slug
    counter = 1
    while os.path.isdir(os.path.join(base, slug)):
        slug = f'{original_slug}-{counter}'
        counter += 1
    article_dir = os.path.join(base, slug)
    os.makedirs(article_dir, exist_ok=True)
    md = f'# {title}\n\n'
    with open(os.path.join(article_dir, 'content.md'), 'w', encoding='utf-8') as f:
        f.write(md)
    return jsonify({'ok': True, 'slug': slug, 'title': title})


@app.route(f'{EDITOR_PREFIX}/save', methods=['POST', 'OPTIONS'])
def save():
    if request.method == 'OPTIONS':
        return '', 200
    data = request.get_json()
    if not data: return jsonify({'error': 'No data'}), 400
    if data.get('secret') != EDITOR_SECRET: return jsonify({'error': 'Unauthorized'}), 401

    content   = data.get('content', '')
    slug      = data.get('slug', '').strip()
    title     = extract_title(content)

    if not slug:
        # derive from title
        slug = article_slug(title)
    slug = slugify(slug)[:60] or slugify(title)

    article_dir = os.path.join(app.config['ARTICLES_DIR'], slug)
    os.makedirs(article_dir, exist_ok=True)

    # Save source
    with open(os.path.join(article_dir, 'content.md'), 'w', encoding='utf-8') as f:
        f.write(content)

    # Publish HTML
    html = markdown_to_html(content, title, slug)
    with open(os.path.join(article_dir, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

    return jsonify({
        'ok': True, 'title': title, 'slug': slug,
        'url': f'/articles/{slug}/',
        'articles': get_article_list()
    })


@app.route(f'{EDITOR_PREFIX}/upload', methods=['POST', 'OPTIONS'])
def upload():
    if request.method == 'OPTIONS': return '', 200
    if request.form.get('secret') != EDITOR_SECRET: return jsonify({'error': 'Unauthorized'}), 401
    if 'image' not in request.files: return jsonify({'error': 'No image'}), 400
    file = request.files['image']
    if not file.filename: return jsonify({'error': 'No selected file'}), 400
    ext = file.filename.rsplit('.',1)[-1].lower() if '.' in file.filename else ''
    ext = f'.{ext}' if ext else ''
    fname = f'{uuid.uuid4().hex[:8]}{ext}'
    fpath = os.path.join(app.config['UPLOAD_FOLDER'], fname)
    if os.path.exists(fpath):
        fname = f'{uuid.uuid4().hex}{ext}'
        fpath = os.path.join(app.config['UPLOAD_FOLDER'], fname)
    file.save(fpath)
    return jsonify({'url': f'![{fname}](/editor/uploads/{fname})', 'filename': fname})


@app.route(f'{EDITOR_PREFIX}/uploads/<path:fname>')
def uploaded_file(fname):
    return send_from_directory(app.config['UPLOAD_FOLDER'], fname)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
