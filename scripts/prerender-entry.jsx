import { renderToString } from 'react-dom/server';
import { PAGES } from '../src/routes.js';

export { ARTICLES } from '../src/content/articles.js';
export { FAQS } from '../src/content/faqs.js';

export const render = async (page, props = {}) => {
  const Page = await PAGES[page]();
  return renderToString(<Page {...props} />);
};
