import { useState } from 'react';
import { ALGO_BOT_ASSETS, ALGO_BRAND } from '../../data/algoBotData';

export function AlgoFooter({ onNavigate, onScrollTo }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <>
      <footer
        id="footer"
        className="footer-bg footer-p pt-90 fix"
        style={{
          backgroundImage: `url(${ALGO_BOT_ASSETS.footerBg})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="footer-top pb-70">
          <div className="container f-logo-area">
            <div className="row mb-30">
              <div className="col-lg-6">
                <div className="f-widget-title">
                  <a
                    href="/"
                    onClick={(e) => onNavigate(e, '/')}
                    aria-label={ALGO_BRAND.company}
                  >
                    <img src={ALGO_BRAND.logo} alt={ALGO_BRAND.company} />
                  </a>
                </div>
              </div>
              <div className="col-lg-6 text-right">
                <div className="footer-social mt-10">
                  <a href="#footer" aria-label="Facebook" onClick={(e) => onScrollTo(e, '#footer')}>
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a href="#footer" aria-label="Instagram" onClick={(e) => onScrollTo(e, '#footer')}>
                    <i className="fab fa-instagram" />
                  </a>
                  <a href="#footer" aria-label="X" onClick={(e) => onScrollTo(e, '#footer')}>
                    <i className="fa-brands fa-x-twitter" />
                  </a>
                  <a href="#footer" aria-label="Behance" onClick={(e) => onScrollTo(e, '#footer')}>
                    <i className="fab fa-behance" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-4 col-lg-4 col-sm-6">
                <div className="footer-widget mb-30">
                  <div className="subricbe p-relative">
                    <h3>Subscribe our Newsletter</h3>
                    {!subscribed ? (
                      <form onSubmit={handleSubscribe} className="contact-form mt-30 p-relative">
                        <input
                          type="email"
                          className="header-input"
                          placeholder="Your Email..."
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <button type="submit" className="btn header-btn" aria-label="Subscribe">
                          <i className="fas fa-paper-plane" />
                        </button>
                      </form>
                    ) : (
                      <p className="mt-30" style={{ color: '#fff', fontWeight: 600 }}>
                        Subscribed to StarchainLab Algo-Bot updates ✓
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-xl-2 col-lg-2 col-sm-6 col-6">
                <div className="footer-widget mb-30">
                  <div className="footer-link bdr pl-50">
                    <ul>
                      <li>
                        <a href="#services" onClick={(e) => onScrollTo(e, '#services')}>
                          Trading Bots
                        </a>
                      </li>
                      <li>
                        <a href="#services-area2" onClick={(e) => onScrollTo(e, '#services-area2')}>
                          Showcase
                        </a>
                      </li>
                      <li>
                        <a href="#faq" onClick={(e) => onScrollTo(e, '#faq')}>
                          FAQ
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-2 col-lg-2 col-sm-6 col-6">
                <div className="footer-widget mb-30">
                  <div className="footer-link bdr pl-50">
                    <ul>
                      <li>
                        <a href="#about" onClick={(e) => onScrollTo(e, '#about')}>
                          About Us
                        </a>
                      </li>
                      <li>
                        <a href="#services" onClick={(e) => onScrollTo(e, '#services')}>
                          Latest Service
                        </a>
                      </li>
                      <li>
                        <a href="#process" onClick={(e) => onScrollTo(e, '#process')}>
                          Work Process
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-sm-6">
                <div className="footer-widget mb-30">
                  <div className="f-contact pl-50">
                    <ul>
                      <li>
                        <i className="icon fa fa-map-marker-check" />
                        <div className="text">
                          <h4>Address</h4>
                          {ALGO_BRAND.address}
                        </div>
                      </li>
                      <li>
                        <i className="icon fa fa-phone" />
                        <div className="text">
                          <h4>Call</h4>
                          <a href={ALGO_BRAND.phoneHref}>{ALGO_BRAND.phone}</a>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright-wrap">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                Copyright &amp; Design By <span>@{ALGO_BRAND.company}</span> - 2026. All Rights Reserved
              </div>
              <div className="col-lg-6 col-md-12 text-right">
                <ul>
                  <li>
                    <a href="#footer" onClick={(e) => onScrollTo(e, '#footer')}>
                      Privacy policy
                    </a>
                  </li>
                  <li>
                    <a href="#footer" onClick={(e) => onScrollTo(e, '#footer')}>
                      Terms of use
                    </a>
                  </li>
                  <li>
                    <a href="#footer" onClick={(e) => onScrollTo(e, '#footer')}>
                      Security
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <a
        id="scrollUp"
        href="#parallax"
        onClick={(e) => onScrollTo(e, '#parallax')}
        aria-label="Scroll to top"
        style={{ position: 'fixed', zIndex: 2147483647 }}
      >
        <i className="fas fa-level-up-alt" />
      </a>
    </>
  );
}
