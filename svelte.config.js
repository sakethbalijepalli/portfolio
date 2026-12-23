import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    // Static previews link to .html files, which the crawler does not know about.
    prerender: { crawl: !process.env.VITE_STATIC_PREVIEW }
  }
};
