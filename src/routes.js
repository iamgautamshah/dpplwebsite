/* One entry per kind of page. Each is its own chunk, so a visitor downloads
   only the page they opened. scripts/prerender.mjs reads the same names. */
export const PAGES = {
  home: () => import('./components/Home.jsx').then((m) => m.default),
  products: () => import('./components/Products.jsx').then((m) => m.default),
  rates: () => import('./components/Rates.jsx').then((m) => m.default),
  about: () => import('./components/About.jsx').then((m) => m.default),
  contact: () => import('./components/Contact.jsx').then((m) => m.default),
  articles: () => import('./components/Journal.jsx').then((m) => m.ArticlesIndex),
  article: () => import('./components/Journal.jsx').then((m) => m.ArticlePage),
  privacy: () => import('./components/Legal.jsx').then((m) => m.Privacy),
  terms: () => import('./components/Legal.jsx').then((m) => m.Terms),
  notFound: () => import('./components/Legal.jsx').then((m) => m.NotFound),
};
