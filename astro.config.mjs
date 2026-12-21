import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function redirectRootToWiki() {
  const middleware = (req, res, next) => {
    const pathname = (req.url ?? '').split('?')[0];
    if (pathname === '/' || pathname === '/index.html') {
      res.writeHead(302, { Location: '/my-wiki/' });
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'redirect-root-to-wiki',
    enforce: 'post',
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
    configurePreviewServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
  };
}

export default defineConfig({
  site: 'https://shubham-shukla-dev.github.io',
  base: '/my-wiki',
  output: 'static',
  vite: {
    plugins: [tailwindcss(), redirectRootToWiki()],
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
