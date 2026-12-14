import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// base './' lets the built site run from any folder or sub-path of a static host.
export default defineConfig(({ mode, command }) => ({
  resolve: { alias: { '#barid-review-assets': fileURLToPath(new URL(command === 'serve' || mode === 'help-preview' ? './src/data/baridReviewAssets.js' : './src/data/baridReviewDisabled.js', import.meta.url)), '#sendme-help-content': fileURLToPath(new URL(command === 'serve' || mode === 'help-preview' ? './src/data/sendmeReviewContent.js' : './src/data/sendmePublicContent.js', import.meta.url)) } },
  base: './',
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  build: { sourcemap: false },
  plugins: [react(), { name: 'sendme-preview-noindex', transformIndexHtml() { return mode === 'help-preview' ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }] : []; } }],
}));
