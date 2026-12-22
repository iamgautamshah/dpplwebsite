import { useEffect, useRef, useState } from 'react';

export const WA = (msg) => `https://wa.me/9779805617932?text=${encodeURIComponent(msg)}`;
export const MAPS_URL = 'https://maps.app.goo.gl/5yAecqdMx1nu1hKc8';

export const PhoneIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

export const WaIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7-3.9-3.4-4-3.6-.9-1.2-.9-2.3.6-1.6.8-1.8.4-.3.6-.3h.4c.2 0 .4-.1.6.4l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.4-.1.7s.8 1.3 1.7 2.1c1.2 1 2.1 1.3 2.4 1.5s.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.2.5.2.6.4s0 .9-.4 1.5z" /></svg>
);

const SOCIALS = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/dppl2080',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" /></svg>
    ),
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/dppl2080',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>
    ),
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@dppl2080',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 2h-3v13.2a2.7 2.7 0 1 1-2.2-2.7v-3a5.7 5.7 0 1 0 5.2 5.7V9.3a7 7 0 0 0 4 1.3V7.5a4 4 0 0 1-4-4z" /></svg>
    ),
  },
];

export function Nav({ current = null }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef(null);
  const lastY = useRef(0);
  const openRef = useRef(false);
  openRef.current = open;

  useEffect(() => {
    // batched into one frame, and driven by transform so no layout is forced
    let ticking = false;
    const frame = () => {
      ticking = false;
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (openRef.current) setOpen(false);                    // scrolling dismisses the menu
      if (y > lastY.current + 6 && y > 90) setHidden(true);   // scrolling down → tuck away
      else if (y < lastY.current - 4 || y < 90) setHidden(false); // scrolling up → return
      lastY.current = y;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    };
    frame();
    addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey); };
  }, []);

  // Every menu item opens its own page. HOME, clicked while already on the
  // home page, scrolls back to the top instead of reloading.
  const links = [
    { key: 'home', label: 'HOME', url: '/', scroll: true },
    { key: 'products', label: 'PRODUCTS', url: '/products' },
    { key: 'rates', label: 'TODAY\u2019S RATE', url: '/rates' },
    { key: 'articles', label: 'JOURNAL', url: '/articles' },
    { key: 'about', label: 'ABOUT US', url: '/about' },
    { key: 'contact', label: 'CONTACT', url: '/contact' },
    { key: 'quotation', label: 'QUOTATION', url: '/quotation' },
  ];
  const go = (e, l) => { setOpen(false); if (l.scroll && location.pathname === '/') { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); } };

  return (
    <nav className={`vt-nav sticky top-0 z-40 bg-[#0A0E16]/95 backdrop-blur-sm border-b border-silver/10 transition-transform duration-300 ${hidden && !open ? '-translate-y-full' : ''}`}>
      <div ref={bar} className="absolute top-0 left-0 h-[2px] w-full bg-gold origin-left will-change-transform" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      <div className="flex items-center justify-between gap-4 px-4 md:px-12 py-3">
        <a href="/" onClick={(e) => go(e, links[0])} className="flex items-center gap-3">
          <img src="/images/logo-gold.webp" alt="Diamond Palace Pvt. Ltd. — home" className="h-11 w-auto" width="420" height="279" />
        </a>
        <ul className="hidden lg:flex gap-7 items-center">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={l.url}
                onClick={(e) => go(e, l)}
                aria-current={current === l.key ? 'page' : undefined}
                className={`block py-1 text-[0.7rem] tracking-[0.2em] transition-colors duration-300 hover:text-gold ${current === l.key ? 'text-gold' : 'text-silver/90'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="lg:hidden border border-silver/25 rounded-lg p-2.5 text-silver transition-colors hover:border-gold hover:text-gold"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      <div className={`lg:hidden absolute top-full left-0 right-0 z-50 origin-top transition-all duration-300 ${open ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-95 pointer-events-none invisible'}`}>
        <ul className="bg-[#05080F] border-b border-gold/30 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] py-2">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={l.url}
                onClick={(e) => go(e, l)}
                aria-current={current === l.key ? 'page' : undefined}
                className={`block px-6 py-4 text-center text-[0.8rem] tracking-[0.24em] transition-colors hover:text-gold hover:bg-silver/[0.04] ${current === l.key ? 'text-gold' : 'text-silver'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-silver/10 px-4 sm:px-6 md:px-12 py-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <img src="/images/logo-gold.webp" alt="Diamond Palace Pvt. Ltd." className="h-9 w-auto" width="420" height="279" />
          <p className="text-xs text-steel leading-relaxed tracking-wide">
            <span className="font-display text-silver tracking-[0.14em] text-sm">Diamond Palace Pvt. Ltd.</span><br />Est. 2080 B.S.
          </p>
        </div>
          <div className="text-xs text-steel leading-relaxed tracking-wide sm:text-right">
            <p>5th Floor, Sasa Complex, New Road, Kathmandu<br />© 2026 Diamond Palace Pvt. Ltd. All rights reserved.</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
              <a href="/about" className="transition-colors hover:text-gold">About us</a>
              <a href="/contact" className="transition-colors hover:text-gold">Contact</a>
              <a href="/products" className="transition-colors hover:text-gold">Products</a>
              <a href="/rates" className="transition-colors hover:text-gold">Today’s rate</a>
              <a href="/quotation" className="transition-colors hover:text-gold">Quotation</a>
              <a href="/articles" className="transition-colors hover:text-gold">Journal</a>
              <a href="/privacy" className="transition-colors hover:text-gold">Privacy Policy</a>
              <a href="/terms" className="transition-colors hover:text-gold">Terms of Use</a>
              <a href="mailto:dppl2080@gmail.com" className="transition-colors hover:text-gold">dppl2080@gmail.com</a>
            </p>
            <p className="mt-4 flex gap-3 sm:justify-end">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                   className="w-9 h-9 rounded-full border border-silver/20 flex items-center justify-center text-silver/70 transition-all hover:border-gold hover:text-gold hover:-translate-y-0.5">
                  {s.icon}
                </a>
              ))}
            </p>
          </div>
        </div>
      </footer>
  );
}

/* The frame every page except the home page shares: the site menu, a lit
   title band, the content, and the site footer. Products, Today's rate, the
   journal, About us, Contact and the legal pages all open in it, so moving
   between them always looks and behaves the same. */
export function Page({ current = null, title, intro, before = null, meta = null, narrow = false, children }) {
  return (
    <main className="relative z-10 bg-[#0B0F16] min-h-screen">
      <a href="#content" className="skip-link">Skip to content</a>
      <Nav current={current} />
      <header className="vault border-b border-gold/15">
        <div className={`${narrow ? 'max-w-4xl' : 'max-w-6xl'} mx-auto px-8 sm:px-14 md:px-[4.5rem] pt-12 sm:pt-16 pb-10 sm:pb-12`}>
          {before}
          <h1 className="engraved font-display text-silverhi leading-[1.1] text-[clamp(1.9rem,4.6vw,3.1rem)]">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-silver/80">{intro}</p>}
          {meta}
        </div>
      </header>
      <div id="content" className={`${narrow ? 'max-w-4xl' : 'max-w-6xl'} mx-auto px-3 sm:px-6 py-8 sm:py-12`}>
        <div className="frame p-5 sm:p-8 md:p-12">{children}</div>
      </div>
      <Footer />
    </main>
  );
}

export const H2 = ({ children, id }) => (
  <h2 id={id} className="font-display text-silverhi text-[clamp(1.3rem,3vw,1.75rem)] mt-12 first:mt-0 mb-4">{children}</h2>
);
export const P = ({ children }) => <p className="prose-justify mt-4 text-[0.98rem] leading-relaxed text-silver/80 max-w-3xl">{children}</p>;
export const A = ({ href, children }) => <a href={href} className="text-gold border-b border-gold/40 hover:border-gold">{children}</a>;
