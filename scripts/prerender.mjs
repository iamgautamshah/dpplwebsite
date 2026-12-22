/* Writes one complete HTML file per page into dist/, after the two Vite builds
   (the site itself, and scripts/prerender-entry.jsx for Node). */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { ARTICLES, FAQS, render } from './.prerender/prerender-entry.js';

const SITE = 'https://dppl.com.np';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ldjson = (o) => `    <script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`;
const ORG = { '@type': 'Organization', '@id': `${SITE}/#business`, name: 'Diamond Palace Pvt. Ltd.', url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 } };

let shell = readFileSync('dist/index.html', 'utf8');

// inline the site stylesheet so first paint needs no extra round trip
const cssLink = shell.match(/<link rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error('The site stylesheet was not found in dist/index.html');
const css = readFileSync(`dist${cssLink[1]}`, 'utf8');
shell = shell.replace(cssLink[0], () => `<style>${css}</style>`);
console.log(`inlined ${(css.length / 1024).toFixed(1)} KB of CSS`);

/* Each page's own script is a separate chunk. Naming it (and what it imports)
   in the head lets the browser fetch it alongside the main script. */
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
const CHUNK = { article: 'Journal', articles: 'Journal', privacy: 'Legal', terms: 'Legal', notFound: 'Legal' };
const entry = manifest['index.html'];
function chunksFor(page) {
  const name = CHUNK[page] ?? page[0].toUpperCase() + page.slice(1);
  const seen = new Set();
  const walk = (key) => {
    const c = manifest[key];
    if (!c) throw new Error(`No chunk for ${key}`);
    if (seen.has(c.file) || c.file === entry.file) return;
    seen.add(c.file);
    (c.imports ?? []).forEach(walk);
  };
  walk(`src/components/${name}.jsx`);
  return [...seen].filter((f) => !shell.includes(f));
}

// Pages that show the rate start fetching it at once, before React exists.
const RATE_PAGES = new Set(['home', 'rates']);
const RATE_PREFETCH = `<script>
      try {
        window.__rates = fetch('/api/silver', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; });
      } catch (e) {}
    </script>`;

const metaBlock = ({ title, description, canonical, type = 'website', robots = 'index,follow,max-image-preview:large', keywords }) => {
  const lines = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    keywords ? `<meta name="keywords" content="${esc(keywords)}" />` : null,
    canonical ? `<link rel="canonical" href="${canonical}" />` : null,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:type" content="${type}" />`,
    canonical ? `<meta property="og:url" content="${canonical}" />` : null,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg?v=20261222" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ].filter(Boolean);
  return lines.join('\n    ');
};

/* Files are written flat (privacy.html, not privacy/index.html). Cloudflare
   Pages serves a folder index at /privacy/ and redirects /privacy to it, which
   would make every canonical address a redirect. */
async function emit(file, page, meta, { slug, schema = [] } = {}) {
  let body = await render(page, slug ? { slug } : {});
  // React puts preload hints for the page's leading images first; they belong in the head
  const hints = body.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? '';
  body = body.slice(hints.length);
  const head = [
    metaBlock(meta),
    hints.replace(/></g, '>\n    <'),
    ...chunksFor(page).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].filter(Boolean).join('\n    ');
  const out = shell
    .replace(/<!--page-meta-->[\s\S]*?<!--\/page-meta-->/, () => head)
    .replace('<!--rate-prefetch-->', () => (RATE_PAGES.has(page) ? RATE_PREFETCH : ''))
    .replace('</head>', () => `${schema.map(ldjson).join('')}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${page}"${slug ? ` data-slug="${slug}"` : ''}>${body}</div>`);
  if (!out.includes('data-page=')) throw new Error(`${file}: #root was not filled`);
  writeFileSync(file, out);
  console.log(`  ${file}`);
}

console.log('prerendering:');
const plain = (t) => String(t).replace(/<[^>]+>/g, '');
await emit('dist/index.html', 'home', {
  title: "999 Silver Bars, Coins & Grains in Kathmandu | Today's Gold & Silver Price | Diamond Palace Pvt. Ltd.",
  description: "999 fine silver bars, coins and grains from Diamond Palace Pvt. Ltd. (DPPL) on New Road, Kathmandu, weighed in front of you and invoiced to the gram. Raw gold for businesses only. Today's gold and silver price per tola and 10 gram. आजको सुन चाँदीको मूल्य।",
  canonical: `${SITE}/`,
  keywords: 'gold price Nepal, today gold price Kathmandu, 24 carat gold price Nepal, gold rate Nepal today, raw gold for business Kathmandu, gold and silver price Nepal, sunko mulya, सुनको मूल्य, 24 क्यारेट सुन, Diamond Palace Pvt. Ltd., Diamond Palace Pvt Ltd Nepal, Diamond Palace Kathmandu, Diamond Palace silver, Diamond Palace New Road, Diamond Palace bullion, Diamond Palace Pvt. Ltd. silver price, DPPL, DPPL Nepal, DPPL silver, DPPL bullion, DPPL New Road Kathmandu, Diamond Palace Pvt. Ltd. Sasa Complex, डायमण्ड प्यालेस, डायमन्ड प्यालेस प्रा. लि., silver price Nepal, today silver price Kathmandu, best silver in Nepal, best silver in Kathmandu, silver dealer Kathmandu, silver importer Kathmandu, bullion Kathmandu, best bullion in Kathmandu, silver bar Nepal, 999 fine silver Nepal, buy silver Kathmandu, silver rate New Road, silver grains Nepal, chandi ko mulya, चाँदीको मूल्य, silver shop New Road Kathmandu',
}, {
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'The Diamond Palace Journal',
      itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: `${SITE}/articles/${a.slug}` })),
    },
    // built from the same list the page shows, so the two always match
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    },
  ],
});

await emit('dist/privacy.html', 'privacy', {
  title: 'Privacy Policy | Diamond Palace Pvt. Ltd., New Road, Kathmandu',
  description: 'How Diamond Palace Pvt. Ltd. handles cookies, Google advertising, analytics and enquiry information on dppl.com.np.',
  canonical: `${SITE}/privacy`,
});

await emit('dist/terms.html', 'terms', {
  title: 'Terms of Use | Diamond Palace Pvt. Ltd., New Road, Kathmandu',
  description: 'Terms governing use of dppl.com.np, including how the published gold and silver rates and making charges apply.',
  canonical: `${SITE}/terms`,
});

await emit('dist/articles.html', 'articles', {
  title: 'Gold & Silver Journal — History, Pricing & Buying Guides | Diamond Palace Pvt. Ltd.',
  description: 'Writing from a bullion counter on New Road: the history of gold and silver, gold in Nepal, how prices are set, how to verify a bar, and how to buy without being overcharged.',
  canonical: `${SITE}/articles`,
}, {
  schema: [{
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE}/articles#blog`,
    name: 'The Diamond Palace Journal',
    url: `${SITE}/articles`,
    inLanguage: 'en',
    publisher: ORG,
    blogPost: ARTICLES.map((a) => ({
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      url: `${SITE}/articles/${a.slug}`,
    })),
  }],
});

mkdirSync('dist/articles', { recursive: true });
for (const a of ARTICLES) {
  const url = `${SITE}/articles/${a.slug}`;
  await emit(`dist/articles/${a.slug}.html`, 'article', {
    title: `${a.title} | Diamond Palace Pvt. Ltd.`,
    description: a.description,
    canonical: url,
    type: 'article',
  }, {
    slug: a.slug,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.description,
        image: [`${SITE}/og-image.jpg`, `${SITE}/icon-512.png`],
        datePublished: a.date,
        dateModified: a.date,
        articleSection: a.category,
        inLanguage: 'en',
        author: ORG,
        publisher: ORG,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE}/articles` },
          { '@type': 'ListItem', position: 3, name: a.title, item: url },
        ],
      },
    ],
  });
}

// Standalone pages: products, today's rate, about, contact
const crumbs = (name, url) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: url },
  ],
});
const PAGES = [
  ['about', 'AboutPage', 'About us',
    'About Diamond Palace Pvt. Ltd. | Silver Bullion Dealer, New Road, Kathmandu',
    'Diamond Palace Pvt. Ltd., established 2080 B.S., sells 999 fine silver by weight from Sasa Complex, New Road, Kathmandu, and supplies raw gold to businesses only. How buying, invoicing and buy-back work.'],
  ['contact', 'ContactPage', 'Contact',
    'Contact & Directions | Diamond Palace Pvt. Ltd., Sasa Complex, New Road, Kathmandu',
    'Visit Diamond Palace Pvt. Ltd. at 5th Floor, Sasa Complex, New Road, Kathmandu. Open Sunday to Friday, 10:30 to 18:00. Call 01-5915052 or WhatsApp +977 9805617932.'],
  ['products', 'CollectionPage', 'Products',
    '999 Fine Silver Bars, Coins & Grains, and Raw Gold for Business | Diamond Palace Pvt. Ltd.',
    '999 fine silver bars of 100 g, 500 g and 1000 g, silver coins and grains, sold by weight at New Road, Kathmandu. Raw gold is available to business customers only.'],
  ['rates', 'WebPage', 'Today’s rate',
    'Today’s Gold & Silver Price in Nepal — Per Tola & 10 Gram | Diamond Palace Pvt. Ltd.',
    'Today’s 999.9 gold and 999 fine silver selling and buying rates in Nepal, per tola and per 10 grams, with a daily record of past rates. आजको सुन चाँदीको मूल्य।'],
];
for (const [slug, type, crumb, title, description] of PAGES) {
  const url = `${SITE}/${slug}`;
  await emit(`dist/${slug}.html`, slug, { title, description, canonical: url }, {
    schema: [
      { '@context': 'https://schema.org', '@type': type, '@id': `${url}#page`, url, name: title, description, inLanguage: 'en', isPartOf: { '@type': 'WebSite', url: `${SITE}/`, name: 'Diamond Palace Pvt. Ltd.' }, about: { '@id': `${SITE}/#business` } },
      crumbs(crumb, url),
    ],
  });
}

// served with a 404 status by Cloudflare; never canonical, never indexed
await emit('dist/404.html', 'notFound', {
  title: 'Page not found | Diamond Palace Pvt. Ltd.',
  description: 'That page could not be found. Browse today’s gold and silver price, our bullion, or the Diamond Palace Journal.',
  canonical: null,
  robots: 'noindex,follow',
});

rmSync('scripts/.prerender', { recursive: true, force: true });
rmSync('dist/.vite', { recursive: true, force: true });
