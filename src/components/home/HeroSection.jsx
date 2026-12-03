import { useEffect, useRef } from 'react';

const RING_IMAGES = [
  { src: '/img/work/trading.jpg', label: 'Trading & Algo Bots' },
  { src: '/img/work/web3-wallet.jpg', label: 'Web3 & Crypto Wallets' },
  { src: '/img/work/mlm-network.jpg', label: 'MLM & Genealogy' },
  { src: '/img/work/crm-erp.jpg', label: 'CRM, ERP & POS' },
  { src: '/img/work/ecommerce.jpg', label: 'E-Commerce' },
  { src: '/img/work/mobile-app.jpg', label: 'Android & iOS Apps' },
  { src: '/img/work/gaming.jpg', label: 'Gaming Platforms' },
  { src: '/img/work/smart-contract.jpg', label: 'Smart Contracts' },
  { src: '/re-assets/ring/keel.webp', label: 'Custom Platform' },
  { src: '/re-assets/ring/simplesolutionsmd.webp', label: 'Enterprise Portal' },
  { src: '/re-assets/ring/veine.webp', label: 'Brand Experience' },
  { src: '/re-assets/ring/bb.webp', label: 'B2B Marketplace' },
  { src: '/re-assets/ring/crest.webp', label: 'SaaS Dashboard' },
  { src: '/re-assets/ring/lumen.webp', label: 'Service Booking' },
  { src: '/re-assets/ring/propowerwash.webp', label: 'Lead Engine' },
  { src: '/re-assets/ring/kelvin.webp', label: 'Automation Suite' },
  { src: '/re-assets/ring/alderstone.webp', label: 'Client Portal' },
  { src: '/re-assets/ring/halcyon.webp', label: 'Real Estate Tech' },
  { src: '/re-assets/ring/blndtger.webp', label: 'D2C Storefront' },
  { src: '/re-assets/ring/twilightcomix.webp', label: 'Retail E-Commerce' },
  { src: '/re-assets/ring/blackwick.webp', label: 'Ordering App' },
  { src: '/re-assets/ring/aurelia.webp', label: 'Hospitality Suite' },
  { src: '/re-assets/ring/meridian.webp', label: 'Booking Platform' },
  { src: '/re-assets/ring/eatmeltemi.webp', label: 'POS & Ordering' },
  { src: '/re-assets/ring/canalhouse.webp', label: 'Loyalty App' },
  { src: '/re-assets/ring/obsidianrow.webp', label: 'Inventory Portal' },
  { src: '/re-assets/ring/kairostime.webp', label: 'Luxury Commerce' },
];

const STRIP_ITEMS = [
  'Blockchain & Web3',
  'Smart Contracts',
  'Crypto Wallets',
  'Trading Platforms',
  'Algo Bots',
  'MLM Software',
  'CRM · ERP · POS',
  'E-Commerce',
  'Android & iOS Apps',
  'Colour Trading & Teen Patti',
  'Digital Marketing',
];

export function HeroSection({ onNavigate, onOpenVsl, onOpenWork }) {
  const heroRef = useRef(null);
  const coreRef = useRef(null);
  const astroRef = useRef(null);
  const fadeRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const hero = heroRef.current;
    const core = coreRef.current;
    const astro = astroRef.current;
    const fade = fadeRef.current;
    const cards = cardRefs.current.filter(Boolean);
    if (!hero || !core || !astro || !fade || cards.length === 0) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let geo = { cw: 140, ch: 93, R: 400, cx: 600, cy: 500, step: 17 };
    let off = 0;
    let last = 0;
    let paused = false;
    let rafId = 0;
    let fallRaf = 0;

    const place = () => {
      const n = cards.length;
      const { step, R, cx, cy, cw, ch } = geo;
      const span = n * step;
      cards.forEach((c, i) => {
        const d = ((((i * step + off) % span) + span) % span) - span / 2;
        const t = (d * Math.PI) / 180;
        const x = cx + R * Math.sin(t) - cw / 2;
        const y = cy - R * Math.cos(t) - ch / 2;
        const e = Math.max(0, (Math.abs(d) - 58) / 32);
        c.style.opacity = String(Math.max(0, 1 - e));
        c.style.filter = e > 0 ? `blur(${(e * 7).toFixed(1)}px)` : 'none';
        c.style.visibility = Math.abs(d) > 92 ? 'hidden' : 'visible';
        c.style.transform = `translate3d(${x}px,${y}px,0) rotate(${d}deg) scale(${1 - e * 0.15})`;
      });
    };

    const fadeFit = () => {
      const h1 = core.querySelector('h1');
      if (!h1) return;
      const h = hero.getBoundingClientRect();
      const t = h1.getBoundingClientRect();
      const lift = window.innerWidth < 761 ? -46 : -34;
      const fromBottom = ((h.bottom - t.top + lift) / Math.max(1, h.height)) * 100;
      fade.style.setProperty('--fadeA', `${fromBottom}%`);
      fade.style.setProperty('--fadeB', `${fromBottom + (window.innerWidth < 761 ? 9 : 14)}%`);
    };

    const layout = () => {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const mob = W < 760;
      const cw = mob ? Math.min(84, W * 0.22) : Math.max(110, Math.min(165, W * 0.1));
      const ch = (cw * 2) / 3;
      const R = mob ? W * 0.6 : Math.min(W * 0.46, H * 0.78);
      const cy = mob ? 380 : H * 0.98;
      const step = mob ? 22 : 17;
      geo = { cw, ch, R, cx: W / 2, cy, step };
      cards.forEach((c) => c.style.setProperty('--cw', `${cw}px`));

      if (!mob) {
        const hr = hero.getBoundingClientRect();
        const fits = () => {
          const r = core.getBoundingClientRect();
          const top = r.top - hr.top;
          return Math.hypot(r.width / 2, cy - top) <= R - Math.hypot(cw, ch) / 2 - 14;
        };
        const sw = Math.round(Math.min(800, W * 0.5));
        core.style.setProperty('--sw', `${sw}px`);
        let lo = 30;
        let hi = 118;
        for (let k = 0; k < 12; k += 1) {
          const m = (lo + hi) / 2;
          core.style.setProperty('--hs', `${m}px`);
          if (fits()) lo = m;
          else hi = m;
        }
        core.style.setProperty('--hs', `${Math.max(lo * 0.88, Math.min(76, W * 0.055))}px`);
      }
      place();
      fadeFit();
    };

    const tick = (t) => {
      const dt = last ? Math.min(50, t - last) : 16;
      last = t;
      if (!paused && !reduce) {
        off += dt * 0.004;
        place();
      }
      rafId = requestAnimationFrame(tick);
    };

    const onPointerEnter = () => {
      paused = true;
    };
    const onPointerLeave = () => {
      paused = false;
    };

    cards.forEach((c) => {
      c.addEventListener('pointerenter', onPointerEnter);
      c.addEventListener('pointerleave', onPointerLeave);
    });

    const updateFall = () => {
      fallRaf = 0;
      if (reduce) return;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight * 0.75)));
      astro.style.setProperty('--fall', p.toFixed(3));
    };

    const onScroll = () => {
      if (!fallRaf) fallRaf = requestAnimationFrame(updateFall);
    };

    window.addEventListener('resize', layout);
    window.addEventListener('scroll', onScroll, { passive: true });
    layout();
    updateFall();
    const fadeTimer = setTimeout(fadeFit, 300);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(fallRaf);
      clearTimeout(fadeTimer);
      window.removeEventListener('resize', layout);
      window.removeEventListener('scroll', onScroll);
      cards.forEach((c) => {
        c.removeEventListener('pointerenter', onPointerEnter);
        c.removeEventListener('pointerleave', onPointerLeave);
      });
    };
  }, []);

  return (
    <>
      <section className="hero" id="hero" ref={heroRef}>
        <div className="hbgimg" aria-hidden="true">
          <img className="moonbig" src="/re-assets/hero/moon-big.webp" alt="" />
        </div>
        <div className="hastro" ref={astroRef} aria-hidden="true">
          <img src="/re-assets/hero/astro-cut.webp" alt="" fetchPriority="high" />
        </div>
        <div className="hfade" ref={fadeRef} aria-hidden="true" />

        <div className="ring" id="ring" aria-hidden="true">
          {RING_IMAGES.map((item, idx) => (
            <figure
              className="rk"
              key={`${item.src}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.label}`}
              onClick={() => onOpenWork?.(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenWork?.(item);
                }
              }}
            >
              <img src={item.src} alt="" />
            </figure>
          ))}
        </div>

        <div className="hcore" id="hcore" ref={coreRef}>
          <span className="pill rv">
            <span className="avs">
              <i>W3</i>
              <i>AI</i>
              <i>+</i>
            </span>
            Custom Web3, software &amp; apps for growing businesses
          </span>
          <h1 className="rv d1">
            Platforms that <br className="dk" />
            <br className="mb" />
            lead <em>the market.</em>
          </h1>
          <p className="sub rv d2">
            People judge your brand in seconds. We engineer Web3, trading bots, MLM, ERP &amp;
            mobile apps that make you the obvious choice and turn users into customers.
          </p>
          <div className="ctas rv d3">
            <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
              Book a Free Strategy Call
            </a>
            <button
              className="btn hplay"
              id="hvsl"
              type="button"
              aria-label="Watch our video"
              onClick={onOpenVsl}
            >
              <span className="pi" />
              Watch 2:00
            </button>
            <a className="btn out" href="#results" onClick={(e) => onNavigate(e, '#results')}>
              See Client Results
            </a>
          </div>
        </div>
      </section>

      <div className="strip" aria-label="Capabilities">
        <div className="tr">
          {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} aria-hidden={idx >= STRIP_ITEMS.length ? 'true' : undefined}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
