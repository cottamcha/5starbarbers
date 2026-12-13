import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITE_URL || 'https://five-stars-hair-masters-preston.mightylake1.chatgpt.site',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
