import { BRAND, NAV_DROPDOWN_ITEMS, NAV_LINKS } from '../../data/homeData';
import { BrandMark } from '../common/BrandMark';
import { Button } from '../common/Button';

export function Navbar({ isPre, isSolid, isHidden, isMenuOpen, onToggleMenu, onCloseMenu, onNavigate }) {
  const headerClasses = [
    'nav',
    isPre ? 'pre' : '',
    isSolid ? 'solid' : '',
    isHidden ? 'hide' : '',
    isMenuOpen ? 'menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClasses} id="nav">
        <div className="in">
          <BrandMark name={BRAND.short} onClick={(e) => onNavigate(e, '#top')} />

          <nav className="links" aria-label="Main navigation">
            <div className="dd">
              <button type="button" aria-haspopup="true" aria-expanded="false">
                Services ▾
              </button>
              <div className="menu">
                <div className="menu-grid">
                  {NAV_DROPDOWN_ITEMS.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="menu-card"
                      onClick={(e) => onNavigate(e, item.href)}
                    >
                      <span className="menu-thumb">
                        <img src={item.img} alt={item.title} loading="lazy" />
                      </span>
                      <span className="menu-copy">
                        <span className="menu-tag">{item.tag}</span>
                        <b>{item.title}</b>
                        <small>{item.desc}</small>
                      </span>
                      <span className="menu-arr" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
                <a className="menu-foot" href="#book" onClick={(e) => onNavigate(e, '#book')}>
                  <span>Not sure which stack fits your business? Get a free architecture roadmap.</span>
                  <b>Book a free call →</b>
                </a>
              </div>
            </div>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => onNavigate(e, link.href)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a className="ph" href={`tel:${BRAND.phoneRaw}`}>
              {BRAND.phone}
            </a>
            <Button variant="pri" href="#book" showArrow onClick={(e) => onNavigate(e, '#book')}>
              Book a free call
            </Button>
            <button
              type="button"
              className={`burger${isMenuOpen ? ' open' : ''}`}
              id="burger"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              onClick={onToggleMenu}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div id="mob" className={isMenuOpen ? 'open' : ''}>
        <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>
          Services
        </a>
        <div className="sub">
          <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>Blockchain &amp; Web3</a>
          <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>Trading &amp; Algo Bots</a>
          <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>MLM, CRM, ERP &amp; POS</a>
          <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>Wallets &amp; Smart Contracts</a>
          <a href="#what" onClick={(e) => { onCloseMenu(); onNavigate(e, '#what'); }}>E-Commerce, Apps &amp; Gaming</a>
        </div>
        <a href="#work" onClick={(e) => { onCloseMenu(); onNavigate(e, '#work'); }}>Work</a>
        <a href="#results" onClick={(e) => { onCloseMenu(); onNavigate(e, '#results'); }}>Results</a>
        <a href="#faq" onClick={(e) => { onCloseMenu(); onNavigate(e, '#faq'); }}>FAQ</a>
        <a href="#book" onClick={(e) => { onCloseMenu(); onNavigate(e, '#book'); }}>Book a free call</a>
      </div>
    </>
  );
}
