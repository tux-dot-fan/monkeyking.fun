// ============================================================
//  worker.js —— Cloudflare Worker 入口（静态站 + 老服务器回源）
//
//  静态页面/资源由 Workers Static Assets 直接返回（assets.directory = "."）
//  留言系统（Remark42）等动态接口按前缀回源到老服务器：
//    ORIGIN_HOST 默认 https://origin.monkeyking.fun，可在 wrangler.jsonc 的 vars 里改
//  只对 PROXY_PREFIXES 开 run_worker_first，所以普通页面请求不经过 Worker 代码
// ============================================================
const PROXY_PREFIXES = ['/remark42', '/api', '/auth', '/web', '/img', '/upload'];

function isProxyPath(pathname) {
  return PROXY_PREFIXES.some((pre) => pathname === pre || pathname.startsWith(pre + '/'));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (isProxyPath(url.pathname)) {
      const origin = (env && env.ORIGIN_HOST) || 'https://origin.monkeyking.fun';
      const target = new URL(url.pathname + url.search, origin);
      const init = {
        method: request.method,
        headers: request.headers,
        redirect: 'manual',
      };
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        init.body = request.body;
      }
      const upstream = await fetch(new Request(target.toString(), init));
      const res = new Response(upstream.body, upstream);
      res.headers.set('X-Proxied-By', 'monkeyking-worker');
      return res;
    }

    return env.ASSETS.fetch(request);
  },
};
