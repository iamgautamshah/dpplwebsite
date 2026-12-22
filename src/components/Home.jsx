import { useEffect, useRef, useState } from 'react';
import { ARTICLE_COUNT, CARDS } from 'virtual:article-cards';
import { FAQS } from '../content/faqs.js';
import { getRates, useParallax, useReveal } from '../lib/ui.jsx';
import { IMG, RawGold, SilverShelf } from './bullion.jsx';
import { Footer, MAPS_URL, Nav, PhoneIcon, WA, WaIcon } from './layout.jsx';
import KathmanduMap from './KathmanduMap.jsx';
import PriceCard from './PriceCard.jsx';

const Ledger = ({ children, light = false }) => (
  <p className={`flex items-center gap-3.5 mb-4 text-[0.64rem] tracking-[0.42em] uppercase ${light ? 'text-[#8A8271]' : 'text-steel'}`}>
    <span className="hallmark" aria-hidden="true" />
    <span>{children}</span>
    <span className={`flex-1 h-px ${light ? 'bg-[#1C222E]/15' : 'bg-silver/15'}`} aria-hidden="true" />
  </p>
);

/* ── the display case ────────────────────────────────────────────────────
   The bullion itself is the first thing on the page: a pouch of silver grains,
   a silver bar and a Lakshmi Ganesh coin standing on a lit ledge, with their
   reflections. The one moment of motion is a light passing across the bar. It starts
   and ends invisible, so it cannot flash when React replaces the
   prerendered page. */
const Piece = ({ cls, img, glint = false, priority = false }) => (
  <div className={`piece ${cls}`}>
    <img src={img.src} alt="" width={img.w} height={img.h} decoding="async" {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
    {glint && <span className="glint" aria-hidden="true" style={{ WebkitMaskImage: `url(${img.src})`, maskImage: `url(${img.src})` }} />}
    <img src={img.src} alt="" aria-hidden="true" className="mirror" width={img.w} height={img.h} decoding="async" loading="lazy" />
  </div>
);

function Hero() {
  return (
    <section id="home" className="vault relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-6 sm:pt-12 lg:pt-14 pb-6 lg:pb-12 grid lg:grid-cols-[0.95fr_1.15fr] gap-2 lg:gap-10 items-center">
        <div className="order-2 lg:order-1 max-w-xl">
          <h1 className="engraved font-display text-silverhi leading-[1.08] text-[clamp(2rem,4.5vw,3.45rem)]">
            Fine silver, sold by weight.
          </h1>
          <p className="mt-5 max-w-[34rem] text-[1.02rem] leading-relaxed text-silver/80">
            999 fine silver bars, coins and grains from our counter on New Road, Kathmandu. Every piece is weighed in
            front of you and invoiced to the gram. Raw gold is supplied to businesses only.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a href="#products" className="btn-gold">See the bullion</a>
            <a href="/quotation" className="btn-line">Request a quotation</a>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="display" role="img" aria-label="Silver grains, a 999 fine silver bar and a Lakshmi Ganesh silver coin from Diamond Palace Pvt. Ltd.">
            <Piece cls="piece-grains" img={IMG.grains} priority />
            <Piece cls="piece-bar" img={IMG.silverBar} glint priority />
            <Piece cls="piece-coin" img={IMG.coin} priority />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Today's selling rate in one line, under the display — the full board is
   further down the page. */
function RateStrip() {
  const [p, setP] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    getRates().then((d) => alive && setP(d)).catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, []);
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const gold = p?.gold?.tolaSale;
  const silver = p?.tolaSale;
  return (
    <div className="border-y border-gold/20 bg-[#070B15]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-3 flex flex-wrap items-baseline gap-x-7 gap-y-1.5 text-[0.9rem]">
        <span className="text-silver/60">Today’s selling rate, per tola</span>
        {failed ? (
          <span className="text-silver/80">is published each morning.</span>
        ) : (
          <>
            <span className="text-silver/85">Gold 999.9 <b className="tnum font-semibold text-gold">{gold ? rs(gold) : '…'}</b></span>
            <span className="text-silver/85">Silver 999 <b className="tnum font-semibold text-silverhi">{silver ? rs(silver) : '…'}</b></span>
          </>
        )}
        <a href="/rates" className="sm:ml-auto text-gold border-b border-gold/40 pb-0.5 transition-colors hover:text-gold-light">See the full rate board</a>
      </div>
    </div>
  );
}

// The full rate board mounts when it scrolls into view, so its set-down
// animation plays where the visitor can see it rather than off-screen.
function WhenVisible({ children, minHeight }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={on ? undefined : { minHeight }}>{on && children}</div>;
}

function RatesSection() {
  return (
    <section id="rates" className="px-3 sm:px-6 md:px-12 py-8 sm:py-14">
      <div className="frame grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-14 items-center max-w-7xl mx-auto p-5 sm:p-8 md:p-12">
        <div>
          <h2 className="engraved font-display text-silverhi text-[clamp(1.6rem,3.4vw,2.3rem)]">Today’s gold and silver rate</h2>
          <p className="prose-justify mt-4 max-w-lg text-[0.98rem] leading-relaxed text-silver/80">
            The day’s sale and purchase rates per tola and per 10 grams, published each morning from the Kathmandu bullion
            market. The rate is for the metal by weight; making charges are added per bar or coin.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/quotation" className="btn-gold">Request a quotation</a>
            <a href={WA('Hello Diamond Palace Pvt. Ltd., I would like to know today’s gold and silver price.')} target="_blank" rel="noopener noreferrer" className="btn-wa"><WaIcon /> Ask on WhatsApp</a>
          </div>
          <p className="mt-6 text-sm text-silver/70">
            Past days’ rates are on the <a href="/rates#history" className="text-gold border-b border-gold/40 hover:border-gold">rate page</a>.
          </p>
        </div>
        <div className="relative w-full max-w-[420px] mx-auto lg:mx-0 lg:w-[420px]">
          <WhenVisible minHeight={340}><PriceCard /></WhenVisible>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal();
  useParallax();
  return (
    <main className="relative z-10 bg-[#0B0F16]">
      <a href="#products" className="skip-link">Skip to content</a>
      <Nav current="home" />
      <Hero />
      <RateStrip />

      <section id="products" className="px-5 sm:px-8 md:px-12 pt-16 sm:pt-24 pb-10 sm:pb-16">
        <div className="max-w-7xl mx-auto">
          <SilverShelf />
          <RawGold />
        </div>
      </section>

      <RatesSection />

      <section id="articles" className="px-3 sm:px-6 md:px-12 py-8 sm:py-14">
        <div className="frame max-w-7xl mx-auto p-5 sm:p-8 md:p-12">
          <div data-rv>
            <Ledger>The DPPL Journal</Ledger>
            <h2 className="engraved font-display text-silverhi text-[clamp(2rem,4.6vw,3rem)]">Understand the metal before you buy it.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {CARDS.map((a, i) => (
              <article key={a.slug} data-rv data-rv-d={String(i % 2)} className="flex flex-col rounded-2xl border border-silver/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-gold/35 hover:bg-white/[0.04]">
                <p className="text-[0.6rem] tracking-[0.34em] uppercase text-gold mb-3">{a.category}</p>
                <h3 className="font-display text-silverhi text-xl leading-snug">
                  <a href={`/articles/${a.slug}`} className="transition-colors hover:text-gold">{a.title}</a>
                </h3>
                <p className="mt-3 text-sm text-silver/70 leading-relaxed flex-1">{a.teaser}</p>
                <a href={`/articles/${a.slug}`} className="mt-4 self-start text-[0.72rem] tracking-[0.22em] uppercase text-gold border-b border-gold/40 pb-1">Read the article →</a>
              </article>
            ))}
          </div>
          <a href="/articles" className="btn-line inline-block mt-8">READ ALL {ARTICLE_COUNT} ARTICLES →</a>
        </div>
      </section>

      <section id="about" className="px-3 sm:px-6 md:px-12 py-8 sm:py-14">
        <div className="frame max-w-7xl mx-auto grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start p-5 sm:p-8 md:p-12">
          <img data-rv src="/images/logo-gold-square.webp" alt="Diamond Palace Pvt. Ltd. official seal — est. 2080 B.S., Kathmandu" loading="lazy" decoding="async" width="512" height="512" data-parallax="0.08" className="parallax w-52 md:w-64 rounded-3xl mx-auto" />
          <div data-rv>
            <Ledger>Provenance</Ledger>
            <h2 className="engraved font-display text-silverhi text-[clamp(1.5rem,3.6vw,2.4rem)]">Diamond Palace Pvt. Ltd.</h2>
            <p className="prose-justify mt-4 max-w-3xl text-silver/80 leading-loose text-[0.95rem]">
              Diamond Palace Pvt. Ltd. was established in 2080 B.S. with a simple conviction: that buying precious metal in Nepal should be as transparent as buying rice. From the 5th floor of Sasa Complex on New Road — the street where Kathmandu has traded for over a century — we deal in fine metal by weight: 999 silver in bars of 100 g, 500 g and 1 kg and in loose grains for jewellers and manufacturers. For businesses that work the metal we also supply raw gold.</p>
            <p className="prose-justify mt-4 max-w-3xl text-silver/80 leading-loose text-[0.95rem]">
              Every bar we sell carries the DPPL diamond stamp, is weighed on calibrated scales in front of the customer, and leaves the counter with a full VAT invoice. Every bar we sold, we also buy back — at the purchase rate published on this page, the same day. That is the whole business model: honest metal, honest weight, honest paper.
            </p>
            <div className="flex flex-wrap gap-10 mt-8">
              {[['999', 'Silver fineness'], ['2080', 'Established B.S.'], ['100%', 'Invoiced sales']].map(([v, l]) => (
                <div key={l}>
                  <b className="block font-display font-normal text-3xl text-gold">{v}</b>
                  <span className="text-[0.7rem] tracking-[0.26em] uppercase text-steel">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="px-3 sm:px-6 md:px-12 py-8 sm:py-14">
        <div className="frame max-w-7xl mx-auto p-5 sm:p-8 md:p-12">
          <div data-rv>
            <Ledger>Common questions</Ledger>
            <h2 className="engraved font-display text-silverhi text-[clamp(2rem,4.6vw,3rem)]">Buying bullion in Kathmandu</h2>
          </div>
          <div className="mt-8 divide-y divide-silver/10">
            {FAQS.map((f, i) => (
              <details key={f.q} data-rv data-rv-d={String(i % 3)} className="group py-5">
                <summary className="flex items-start gap-4 cursor-pointer list-none">
                  <span className="hallmark mt-2 shrink-0" aria-hidden="true" />
                  <h3 className="flex-1 font-body font-medium text-silverhi text-[1.02rem] leading-snug transition-colors group-hover:text-gold">{f.q}</h3>
                  <span className="mt-1 text-gold text-lg leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="prose-justify mt-3 pl-7 text-[0.95rem] leading-relaxed text-silver/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-3 sm:px-6 md:px-12 py-8 sm:py-14">
        <div className="frame max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 p-5 sm:p-8 md:p-12">
          <div data-rv>
            <Ledger>The counter</Ledger>
            <h2 className="engraved font-display text-silverhi text-[clamp(2rem,4.6vw,3rem)]">Visit the counter.</h2>
            <address className="mt-6 not-italic text-lg leading-relaxed text-silver/85">
              <b className="text-gold font-medium">Diamond Palace Pvt. Ltd.</b><br />5th Floor, Sasa Complex<br />New Road, Kathmandu 44600, Nepal
            </address>
            <ul className="mt-6 space-y-3.5 text-[0.95rem] text-silver/85">
              <li className="flex gap-4">
                <span className="w-[4.5rem] shrink-0 pt-1 font-mono text-[0.6rem] tracking-[0.24em] text-gold/80">HOURS</span>
                <span>Sun – Fri · 10:30 – 18:00 NPT<br /><span className="text-steel text-sm">Closed Saturdays and public holidays</span></span>
              </li>
              <li className="flex gap-4 items-center">
                <span className="w-[4.5rem] shrink-0 font-mono text-[0.6rem] tracking-[0.24em] text-gold/80">COUNTER</span>
                <a href="tel:+97715915052" className="tnum transition-colors hover:text-gold">01-5915052</a>
              </li>
              <li className="flex gap-4 items-center">
                <span className="w-[4.5rem] shrink-0 font-mono text-[0.6rem] tracking-[0.24em] text-gold/80">MOBILE</span>
                <a href="tel:+9779805617932" className="tnum transition-colors hover:text-gold">+977 9805617932</a>
              </li>
              <li className="flex gap-4 items-center">
                <span className="w-[4.5rem] shrink-0 font-mono text-[0.6rem] tracking-[0.24em] text-gold/80">EMAIL</span>
                <a href="mailto:dppl2080@gmail.com" className="break-all transition-colors hover:text-gold">dppl2080@gmail.com</a>
              </li>
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a href="tel:+97715915052" className="btn-gold inline-flex items-center justify-center gap-2"><PhoneIcon /> CALL US</a>
              <a href={WA('Hello Diamond Palace Pvt. Ltd., I have an enquiry.')} target="_blank" rel="noopener noreferrer" className="btn-wa"><WaIcon /> WHATSAPP</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-line inline-flex items-center justify-center">GOOGLE MAPS ↗</a>
            </div>
          </div>
          <div className="border border-gold/30 rounded-2xl overflow-hidden min-h-[340px] relative bg-[#0A0E15]">
            <KathmanduMap className="absolute inset-0 w-full h-full" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
