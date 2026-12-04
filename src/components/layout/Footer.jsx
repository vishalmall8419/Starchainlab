import { BRAND } from '../../data/homeData';

const linkCls =
  'block text-[#d5dde6] mb-[10px] max-[560px]:text-[13.5px] max-[560px]:leading-[1.4] max-[560px]:mb-2 transition-colors duration-200 hover:text-[var(--cy)]';
const headingCls =
  'font-[family-name:var(--b)] text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--cy)] mb-4';

export function Footer({ onNavigate }) {
  return (
    <footer className="relative overflow-hidden bg-[#020609] border-t border-[var(--line)] pt-[72px] pb-[96px] max-[560px]:pt-[52px] text-[var(--mut)] text-[14.5px]">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          className="h-full w-full object-cover opacity-[0.28]"
          muted
          playsInline
          loop
          autoPlay
          preload="none"
          src={BRAND.heroVideo}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,9,0.85)_0%,rgba(2,6,9,0.7)_50%,rgba(2,6,9,0.94)_100%)]" />
      </div>

      <div className="relative z-[2] mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="grid grid-cols-[1.4fr_1fr_0.8fr_1fr] gap-10 max-[900px]:grid-cols-2 max-[900px]:gap-8 max-[560px]:grid-cols-2 max-[560px]:gap-x-4 max-[560px]:gap-y-6">
          <div className="max-[560px]:col-span-full">
            <a
              className="inline-flex items-center gap-[10px]"
              href="#hero"
              onClick={(e) => onNavigate(e, '#hero')}
              aria-label={BRAND.name}
            >
              <img className="h-[26px] w-auto brightness-0 invert" src={BRAND.logo} alt={BRAND.name} loading="lazy" />
              <span className="font-[family-name:var(--d)] text-[22px] uppercase text-white tracking-[0.04em]">
                {BRAND.name}
              </span>
            </a>
            <p className="max-w-[320px] mt-[14px] text-[#c4ced8] leading-[1.6]">
              Blockchain, Web3, trading bots, MLM, CRM/ERP/POS, e-commerce, mobile apps, gaming,
              and digital marketing engineered to scale.
            </p>
          </div>

          <div>
            <h4 className={headingCls}>Services</h4>
            <a className={linkCls} href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Blockchain, Web3 &amp; Smart Contracts
            </a>
            <a className={linkCls} href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Trading Sites &amp; Algo Bots
            </a>
            <a className={linkCls} href="#what" onClick={(e) => onNavigate(e, '#what')}>
              MLM, CRM, ERP &amp; POS
            </a>
            <a className={linkCls} href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Crypto Wallets &amp; Apps
            </a>
            <a className={linkCls} href="#what" onClick={(e) => onNavigate(e, '#what')}>
              E-Commerce, Gaming &amp; Marketing
            </a>
          </div>

          <div>
            <h4 className={headingCls}>Company</h4>
            <a className={linkCls} href="/about" onClick={(e) => onNavigate(e, '/about')}>
              About
            </a>
            <a className={linkCls} href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>
              Marketing
            </a>
            <a className={linkCls} href="/crm" onClick={(e) => onNavigate(e, '/crm')}>
              CRM
            </a>
            <a className={linkCls} href="/mlm" onClick={(e) => onNavigate(e, '/mlm')}>
              MLM
            </a>
            <a className={linkCls} href="/smart-contract" onClick={(e) => onNavigate(e, '/smart-contract')}>
              Smart Contracts
            </a>
            <a className={linkCls} href="/algo-bot" onClick={(e) => onNavigate(e, '/algo-bot')}>
              Algo-Bot
            </a>
            <a className={linkCls} href="/gaming" onClick={(e) => onNavigate(e, '/gaming')}>
              Gaming
            </a>
            <a className={linkCls} href="#work" onClick={(e) => onNavigate(e, '#work')}>
              Work
            </a>
            <a className={linkCls} href="#results" onClick={(e) => onNavigate(e, '#results')}>
              Results
            </a>
            <a className={linkCls} href="#reviews" onClick={(e) => onNavigate(e, '#reviews')}>
              Reviews
            </a>
            <a className={linkCls} href="#faq" onClick={(e) => onNavigate(e, '#faq')}>
              FAQ
            </a>
          </div>

          <div className="max-[560px]:col-span-full">
            <h4 className={headingCls}>Get in touch</h4>
            <a className={linkCls} href={`tel:${BRAND.phoneRaw}`}>Call or text {BRAND.phone}</a>
            <a className={linkCls} href={`tel:${BRAND.phoneAltRaw}`}>Call or text {BRAND.phoneAlt}</a>
            <a className={linkCls} href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <a className={linkCls} href="#book" onClick={(e) => onNavigate(e, '#book')}>
              Book a free call
            </a>
          </div>
        </div>

        <div className="mt-12 max-[560px]:mt-8 pt-6 border-t border-[var(--line)] flex justify-between max-[560px]:justify-center max-[560px]:text-center max-[560px]:text-[13px] items-center flex-wrap gap-4 text-[var(--mut)]">
          <span>© 2026 {BRAND.name}. All rights reserved.</span>
          <span>
            <a className="hover:text-white" href="#hero" onClick={(e) => onNavigate(e, '#hero')}>
              Privacy
            </a>{' '}
            /{' '}
            <a className="hover:text-white" href="#hero" onClick={(e) => onNavigate(e, '#hero')}>
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
