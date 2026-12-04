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
      <section
        className="relative h-[100vh] h-[100svh] max-[760px]:!h-auto p-0 overflow-hidden bg-[radial-gradient(60%_50%_at_50%_0%,#DDF3FB,transparent_70%),linear-gradient(180deg,#F7FAFC,#EAF3FA)] text-[#0B0F14]"
        id="hero"
        ref={heroRef}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(6,17,28,0.035)_0_2px,transparent_2px_26px)] [mask-image:linear-gradient(90deg,transparent_40%,#000)] [-webkit-mask-image:linear-gradient(90deg,transparent_40%,#000)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            className="absolute left-1/2 top-[12%] max-[760px]:top-[200px] w-[min(62vw,1100px)] max-[760px]:w-[150vw] h-auto max-w-none -translate-x-1/2 opacity-60"
            src="/re-assets/hero/moon-big.webp"
            alt=""
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden" ref={astroRef} aria-hidden="true">
          <img
            className="absolute left-1/2 -top-[1%] max-[760px]:top-[90px] h-[104%] max-[760px]:h-auto w-auto max-[760px]:w-[200%] max-w-none [transform:translateX(-50%)_translateY(calc(var(--fall,0)*62vh))_rotate(calc(var(--fall,0)*9deg))] opacity-[calc(1-var(--fall,0)*var(--fall,0))] will-change-transform"
            src="/re-assets/hero/astro-cut.webp"
            alt=""
            fetchPriority="high"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(0deg,rgba(244,248,252,0.97)_0,rgba(244,248,252,0.95)_var(--fadeA,50%),rgba(244,248,252,0)_var(--fadeB,62%))]"
          ref={fadeRef}
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 z-[2] max-[760px]:translate-y-5" id="ring" aria-hidden="true">
          {RING_IMAGES.map((item, idx) => (
            <figure
              className="pointer-events-auto absolute left-0 top-0 m-0 w-[var(--cw,160px)] cursor-pointer overflow-hidden rounded-[14px] border border-[#e3e8ee] bg-[#0b1626] shadow-[0_20px_40px_-22px_rgba(6,17,28,0.45)] transition-[opacity,border-color,box-shadow] duration-200 will-change-transform hover:border-[var(--cy)] hover:shadow-[0_0_0_2px_#00D5E8,0_24px_50px_-18px_rgba(0,213,232,0.55)]"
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
              <img className="aspect-[3/2] w-full object-cover object-top" src={item.src} alt="" />
            </figure>
          ))}
        </div>

        <div
          className="pointer-events-none absolute max-[760px]:!relative left-1/2 max-[760px]:!left-auto bottom-[9vh] max-[760px]:!bottom-auto z-[5] flex w-max max-w-[calc(100%-40px)] -translate-x-1/2 max-[760px]:!translate-x-0 max-[760px]:mx-auto max-[760px]:pt-[320px] max-[760px]:pb-10 flex-col items-center text-center [&>*]:pointer-events-auto"
          id="hcore"
          ref={coreRef}
        >
          <span className="rv max-[760px]:!absolute max-[760px]:top-[74px] max-[760px]:left-1/2 max-[760px]:-translate-x-1/2 max-[760px]:z-[6] inline-flex items-center gap-[9px] max-[620px]:gap-1.5 rounded-full border border-white/75 bg-[linear-gradient(135deg,rgba(255,255,255,0.62),rgba(255,255,255,0.22))] py-1 pr-3.5 pl-[5px] max-[620px]:py-1 max-[620px]:pr-2.5 max-[620px]:pl-1 text-[13px] max-[620px]:text-[11px] max-[620px]:leading-[1.25] font-semibold text-[#0B0F14] max-[620px]:max-w-[calc(100vw-28px)] max-[760px]:whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(255,255,255,0.25),0_8px_26px_-12px_rgba(6,17,28,0.28)] backdrop-blur-[14px] backdrop-saturate-[160%]">
            <span className="flex flex-none">
              <i className="grid h-6 w-6 max-[620px]:h-5 max-[620px]:w-5 place-items-center rounded-full border-2 border-white/85 bg-[#00D5E8] text-[9px] max-[620px]:text-[8px] font-bold not-italic leading-none text-[#02121c]">
                W3
              </i>
              <i className="-ml-[5px] grid h-6 w-6 max-[620px]:h-5 max-[620px]:w-5 place-items-center rounded-full border-2 border-white/85 bg-[#39F4FF] text-[9px] max-[620px]:text-[8px] font-bold not-italic leading-none text-[#02121c]">
                AI
              </i>
              <i className="-ml-[5px] grid h-6 w-6 max-[620px]:h-5 max-[620px]:w-5 place-items-center rounded-full border-2 border-white/85 bg-[#7fb6ff] text-[9px] max-[620px]:text-[8px] font-bold not-italic leading-none text-[#02121c]">
                +
              </i>
            </span>
            Custom Web3, software &amp; apps for growing businesses
          </span>
          <h1 className="rv d1 mx-auto mt-3.5 mb-3 max-[760px]:!mt-0 inline-block max-w-none whitespace-nowrap text-[var(--hs,56px)] max-[760px]:!text-[min(12.2vw,56px)] leading-[0.98] max-[760px]:!leading-none text-[#0B0F14]">
            Platforms that <br className="max-[760px]:hidden" />
            <br className="hidden max-[760px]:inline" />
            lead <em className="not-italic text-[#0077FF]">the market.</em>
          </h1>
          <p className="rv d2 mx-auto mb-5 max-w-[var(--sw,62ch)] text-[15px] text-[#3d4a57]">
            People judge your brand in seconds. We engineer Web3, trading bots, MLM, ERP &amp;
            mobile apps that make you the obvious choice and turn users into customers.
          </p>
          <div className="rv d3 mt-2 inline-flex flex-nowrap max-[760px]:flex-wrap justify-center gap-2.5">
            <a
              className="max-[760px]:flex-[1_1_100%] inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] font-semibold text-[15px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
              href="#book"
              onClick={(e) => onNavigate(e, '#book')}
            >
              Book a Free Strategy Call
            </a>
            <button
              className="max-[760px]:flex-[1_1_100%] inline-flex items-center justify-center gap-2.5 min-h-[46px] px-5 rounded-[4px] font-semibold text-[15px] whitespace-nowrap border-[1.5px] border-[#0B0F14] bg-transparent text-[#0B0F14] opacity-95 transition-[transform,background] duration-200 hover:bg-[rgba(127,127,127,0.12)]"
              id="hvsl"
              type="button"
              aria-label="Watch our video"
              onClick={onOpenVsl}
            >
              <span className="relative h-[26px] w-[26px] flex-none rounded-full bg-[var(--cta-grad)] after:content-[''] after:absolute after:left-[10px] after:top-[7px] after:border-l-[9px] after:border-l-[#02121c] after:border-y-[6px] after:border-y-transparent" />
              Watch 2:00
            </button>
            <a
              className="max-[760px]:flex-[1_1_100%] inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] font-semibold text-[15px] whitespace-nowrap border-[1.5px] border-[#0B0F14] text-[#0B0F14] transition-[background,color] duration-200 hover:bg-[#0B0F14] hover:text-white"
              href="#results"
              onClick={(e) => onNavigate(e, '#results')}
            >
              See Client Results
            </a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-[#111] bg-black py-11" aria-label="Capabilities">
        <div className="flex w-max items-center gap-[70px] max-[620px]:gap-[44px] [animation:slide_34s_linear_infinite]">
          {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, idx) => (
            <span
              className="flex items-center gap-[70px] max-[620px]:gap-[44px] whitespace-nowrap font-[family-name:var(--d)] text-[30px] max-[620px]:text-[24px] uppercase text-[#5b6876] after:content-[''] after:h-[10px] after:w-[10px] after:rotate-45 after:bg-[var(--cy)]"
              key={`${item}-${idx}`}
              aria-hidden={idx >= STRIP_ITEMS.length ? 'true' : undefined}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
