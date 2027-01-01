import { defineConfig } from 'vite';

// 构建产物直接输出到仓库的 games/huaguoshan-next/，由 Workers Builds 执行 `npm run build` 后随根目录一起部署
export default defineConfig({
  base: '/games/huaguoshan-next/',
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        showcase: 'showcase.html',
        viewer: 'viewer.html',
      },
    },
    outDir: '../../games/huaguoshan-next',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
  },
  server: {
    port: 5174,
    host: '127.0.0.1',
  },
});
