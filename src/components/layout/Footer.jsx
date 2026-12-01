import { BRAND } from '../../data/homeData';
import { BrandMark } from '../common/BrandMark';

export function Footer({ onNavigate }) {
  return (
    <footer className="llq-footer">
      <div className="wrap">
        <div className="fg">
          <div>
            <BrandMark name={BRAND.name} onClick={(e) => onNavigate(e, '#top')} />
            <p style={{ maxWidth: '300px', opacity: 0.75, marginTop: '12px' }}>
              Blockchain, Web3, trading bots, MLM, CRM/ERP/POS, e-commerce, mobile apps, gaming,
              and digital marketing engineered to scale.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>Blockchain, Web3 &amp; Smart Contracts</a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>Trading Sites &amp; Algo Bots</a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>MLM, CRM, ERP &amp; POS</a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>Crypto Wallets &amp; Apps</a>
            <a href="#what" onClick={(e) => onNavigate(e, '#what')}>E-Commerce, Gaming &amp; Marketing</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#work" onClick={(e) => onNavigate(e, '#work')}>Work</a>
            <a href="#results" onClick={(e) => onNavigate(e, '#results')}>Results</a>
            <a href="#reviews" onClick={(e) => onNavigate(e, '#reviews')}>Reviews</a>
            <a href="#faq" onClick={(e) => onNavigate(e, '#faq')}>FAQ</a>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href={`tel:${BRAND.phoneRaw}`}>Call or text {BRAND.phone}</a>
            <a href={`tel:${BRAND.phoneAltRaw}`}>Call or text {BRAND.phoneAlt}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <a href="#book" onClick={(e) => onNavigate(e, '#book')}>Book a free call</a>
          </div>
        </div>

        <div className="fbot">
          <span>© 2026 {BRAND.name}. All rights reserved.</span>
          <span>
            <a href="#top" style={{ display: 'inline' }} onClick={(e) => onNavigate(e, '#top')}>
              Privacy
            </a>{' '}
            / {' '}
            <a href="#top" style={{ display: 'inline' }} onClick={(e) => onNavigate(e, '#top')}>
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
