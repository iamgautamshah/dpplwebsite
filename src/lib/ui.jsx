import { useEffect } from 'react';

// One shared request for the day's rates. A failure is never cached — caching
// it once meant a single network hiccup left the page stuck forever.
let cached = null;
const usable = (d) => d && Number.isFinite(d.tolaSale) && Number.isFinite(d.tolaPurchase);

export function getRates(refresh = false) {
  // the inline head script already has this in flight on a fresh page load
  if (!refresh && !cached && typeof window !== 'undefined' && window.__rates) {
    cached = window.__rates.then((d) => {
      if (!usable(d)) throw new Error('no rate');
      return d;
    }).catch((err) => { cached = null; throw err; });
    window.__rates = null;
    return cached;
  }
  if (refresh || !cached) {
    cached = fetch('/api/silver', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!usable(d)) throw new Error('no rate');
        return d;
      })
      .catch((err) => {
        cached = null;          // let the next attempt try again
        throw err;
      });
  }
  return cached;
}

/** A slow parallax drift, batched into one frame like the scroll bar. */
export function useParallax() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll('[data-parallax]')];
    if (!els.length) return;
    let ticking = false;
    const frame = () => {
      ticking = false;
      const mid = innerHeight / 2;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) continue;
        const depth = Number(el.dataset.parallax) || 0.06;
        el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - mid) * -depth).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    frame();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-rv]');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }),
      { threshold: 0.1 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
