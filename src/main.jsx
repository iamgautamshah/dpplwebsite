import { createRoot, hydrateRoot } from 'react-dom/client';
import { PAGES } from './routes.js';
import './index.css';

/* Every page is prerendered to HTML, and #root says which page it is
   (data-page, plus data-slug for an article). React attaches to that HTML
   rather than drawing the page a second time, so a refresh never flashes and
   images are never reloaded. The dev server has no prerendered HTML, so there
   the page is worked out from the address and rendered from scratch. */
const root = document.getElementById('root');

function fromAddress() {
  const [first, slug] = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase().split('/');
  if (first === 'articles' && slug) return { page: 'article', slug };
  if (!first) return { page: 'home' };
  return { page: first !== 'home' && first in PAGES && !slug ? first : 'notFound' };
}

const prerendered = root.hasChildNodes();
const { page, slug } = prerendered ? root.dataset : fromAddress();

PAGES[page]().then((Page) => {
  // Reveal animations are switched on only now, so a browser without
  // JavaScript is never left looking at elements parked at opacity 0.
  document.documentElement.dataset.js = '1';
  const app = <Page {...(slug ? { slug } : {})} />;
  if (prerendered) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
