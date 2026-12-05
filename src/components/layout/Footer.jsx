import { BRAND } from '../../data/homeData';

export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-bgv" aria-hidden="true">
        <video muted playsInline loop autoPlay preload="none" src={BRAND.heroVideo} />
        <div className="footer-bgv-fade" />
      </div>

      <div className="wrap footer-wrap">
        <div className="fg">
          <div>
            <a
              className="fbrand"
              href="#hero"
              onClick={(e) => onNavigate(e, '#hero')}
              aria-label={BRAND.name}
            >
              <img src={BRAND.logo} alt={BRAND.name} loading="lazy" />
              <span>{BRAND.name}</span>
            </a>
            <p className="fdesc">
              Blockchain, Web3, trading bots, MLM, CRM/ERP/POS, e-commerce, mobile apps, gaming,
              and digital marketing engineered to scale.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Blockchain, Web3 &amp; Smart Contracts
            </a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Trading Sites &amp; Algo Bots
            </a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>
              MLM, CRM, ERP &amp; POS
            </a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>
              Crypto Wallets &amp; Apps
            </a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>
              E-Commerce, Gaming &amp; Marketing
            </a>
          </div>

          <div>
            <h4>Company</h4>
            <a href="/about" onClick={(e) => onNavigate(e, '/about')}>
              About
            </a>
            <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>
              Marketing
            </a>
            <a href="/crm" onClick={(e) => onNavigate(e, '/crm')}>
              CRM
            </a>
            <a href="/mlm" onClick={(e) => onNavigate(e, '/mlm')}>
              MLM
            </a>
            <a href="/smart-contract" onClick={(e) => onNavigate(e, '/smart-contract')}>
              Smart Contracts
            </a>
            <a href="/algo-bot" onClick={(e) => onNavigate(e, '/algo-bot')}>
              Algo-Bot
            </a>
            <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')}>
              Gaming
            </a>
            <a href="/e-commerce" onClick={(e) => onNavigate(e, '/e-commerce')}>
              E-Commerce
            </a>
            <a href="#work" onClick={(e) => onNavigate(e, '#work')}>
              Work
            </a>
            <a href="#results" onClick={(e) => onNavigate(e, '#results')}>
              Results
            </a>
            <a href="#reviews" onClick={(e) => onNavigate(e, '#reviews')}>
              Reviews
            </a>
            <a href="#faq" onClick={(e) => onNavigate(e, '#faq')}>
              FAQ
            </a>
          </div>

          <div>
            <h4>Get in touch</h4>
            <a href={`tel:${BRAND.phoneRaw}`}>Call or text {BRAND.phone}</a>
            <a href={`tel:${BRAND.phoneAltRaw}`}>Call or text {BRAND.phoneAlt}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <a href="#book" onClick={(e) => onNavigate(e, '#book')}>
              Book a free call
            </a>
          </div>
        </div>

        <div className="fbot">
          <span>© 2026 {BRAND.name}. All rights reserved.</span>
          <span>
            <a href="#hero" onClick={(e) => onNavigate(e, '#hero')}>
              Privacy
            </a>{' '}
            /{' '}
            <a href="#hero" onClick={(e) => onNavigate(e, '#hero')}>
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
