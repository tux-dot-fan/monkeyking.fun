// ============================================================
//  functions/_middleware.js —— Cloudflare Pages 中间件
//  静态页走 Pages；留言系统（Remark42）等动态接口回源到老服务器
//  需要 Pages 环境变量 ORIGIN_HOST（默认 https://origin.monkeyking.fun）
// ============================================================
const PROXY_PREFIXES = ['/remark42', '/api', '/auth', '/web', '/img', '/upload'];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const p = url.pathname;
  const hit = PROXY_PREFIXES.some((pre) => p === pre || p.startsWith(pre + '/'));
  if (!hit) return context.next();

  const origin = (context.env && context.env.ORIGIN_HOST) || 'https://origin.monkeyking.fun';
  const target = new URL(p + url.search, origin);
  const req = context.request;
  const init = { method: req.method, headers: req.headers, redirect: 'manual' };
  if (req.method !== 'GET' && req.method !== 'HEAD') init.body = req.body;
  const upstream = await fetch(new Request(target.toString(), init));
  const res = new Response(upstream.body, upstream);
  res.headers.set('X-Proxied-By', 'pages-middleware');
  return res;
}
