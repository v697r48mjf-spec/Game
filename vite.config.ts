import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const EXTERNAL_IMPORT_MAP_RE = /^(three(\/addons\/.*)?|trystero\/torrent)$/;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.zip': 'application/zip',
  '.md': 'text/markdown; charset=utf-8',
};

export default defineConfig(() => {
  const rootDir = __dirname;
  return {
    base: './',
    plugins: [
      {
        name: 'skybound-static-importmap',
        enforce: 'pre',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
              return next();
            }
            let pathname = '';
            try {
              pathname = decodeURIComponent(req.url.split('?')[0]);
            } catch {
              return next();
            }
            const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
            const allowed =
              rel === 'index.html' ||
              rel === 'styles.css' ||
              rel === 'README.md' ||
              rel === 'skybound-github-pages.zip' ||
              /^js\/[a-zA-Z0-9_-]+\.js$/.test(rel);
            if (!allowed) return next();
            const fullPath = path.resolve(rootDir, rel);
            if (!fullPath.startsWith(rootDir + path.sep) || !fs.existsSync(fullPath)) {
              return next();
            }
            const ext = path.extname(fullPath);
            res.statusCode = 200;
            res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'no-cache');
            if (req.method === 'HEAD') {
              res.end();
              return;
            }
            fs.createReadStream(fullPath).pipe(res);
          });
        },
        resolveId(source) {
          if (EXTERNAL_IMPORT_MAP_RE.test(source)) {
            return {id: source, external: true};
          }
          return null;
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, {recursive: true});
          }
          for (const entry of ['index.html', 'styles.css', 'README.md', '.nojekyll', 'skybound-github-pages.zip']) {
            const srcPath = path.resolve(rootDir, entry);
            if (fs.existsSync(srcPath)) {
              fs.copyFileSync(srcPath, path.resolve(distDir, entry));
            }
          }
          const jsSrc = path.resolve(rootDir, 'js');
          const jsDist = path.resolve(distDir, 'js');
          if (fs.existsSync(jsSrc)) {
            fs.cpSync(jsSrc, jsDist, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        external: (id) => EXTERNAL_IMPORT_MAP_RE.test(id),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
