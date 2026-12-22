import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* The home page shows four article cards and the number of articles. This
   module carries just that, so the text of every article is not shipped to
   everyone who opens the home page. */
const articleCards = () => ({
  name: 'article-cards',
  resolveId: (id) => (id === 'virtual:article-cards' ? '\0article-cards' : null),
  async load(id) {
    if (id !== '\0article-cards') return null;
    const { ARTICLES } = await import('./src/content/articles.js');
    const cards = ARTICLES.slice(0, 4).map(({ slug, title, category, teaser }) => ({ slug, title, category, teaser }));
    return `export const CARDS = ${JSON.stringify(cards)};\nexport const ARTICLE_COUNT = ${ARTICLES.length};`;
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), articleCards()],
  publicDir: isSsrBuild ? false : 'public',
  build: {
    // phones from about 2021 on still get the site; the default target is newer
    target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'],
    manifest: !isSsrBuild,
  },
  server: { proxy: { '/api': 'http://localhost:8788' } },
}));
