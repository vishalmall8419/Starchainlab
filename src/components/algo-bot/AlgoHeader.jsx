import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALGO_BRAND, ALGO_NAV_ITEMS } from '../../data/algoBotData';

export function AlgoHeader({ isSticky, onNavigate, onScrollTo }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLink = (e, href) => {
    setDrawerOpen(false);
    onScrollTo(e, href);
  };

  return (
    <>
      <header className={`header-area header mt-20 mb-20${isSticky ? ' is-sticky' : ''}`}>
        <div className="menu-area">
          <div className="container">
            <div className="second-menu">
              <div className="row align-items-center">
                <div className="col-xl-2 col-lg-2 col-6">
                  <div className="logo">
                    <a
                      href="/"
                      onClick={(e) => onNavigate(e, '/')}
                      aria-label={`${ALGO_BRAND.company} home`}
                    >
                      <img src={ALGO_BRAND.logo} alt={ALGO_BRAND.company} />
                    </a>
                  </div>
                </div>

                <div className="col-xl-8 col-lg-8">
                  <div className="main-menu text-center">
                    <nav id="mobile-menu" aria-label="Algo-Bot navigation">
                      <div className="menu-outer">
                        <ul>
                          {ALGO_NAV_ITEMS.map((item) => (
                            <li key={item.label} className={item.sub ? 'has-sub' : undefined}>
                              <a href={item.href} onClick={(e) => handleLink(e, item.href)}>
                                {item.label}{' '}
                                {item.sub && <i className="fa-regular fa-angle-down" />}
                              </a>
                              {item.sub && (
                                <ul>
                                  {item.sub.map((subItem) => (
                                    <li key={subItem.label}>
                                      <a
                                        href={subItem.href}
                                        onClick={(e) => handleLink(e, subItem.href)}
                                      >
                                        {subItem.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </nav>
                  </div>
                </div>

                <div className="col-xl-2 col-lg-2 col-6 text-right">
                  <div className="login d-none d-xl-block">
                    <ul>
                      <li>
                        <motion.a
                          href="#cta"
                          onClick={(e) => handleLink(e, '#cta')}
                          className="btn"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          Get Started <i className="fa-light fa-arrow-right-long" />
                        </motion.a>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="mobile-menu-toggle"
                    aria-label="Open menu"
                    onClick={() => setDrawerOpen(true)}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="offcanvas-overly active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="offcanvas-menu active"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            >
              <span
                className="menu-close"
                role="button"
                tabIndex={0}
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                onKeyDown={(e) => e.key === 'Enter' && setDrawerOpen(false)}
              >
                ×
              </span>

              <form
                id="searchform"
                className="searchform"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDrawerOpen(false);
                  onScrollTo(e, '#services');
                }}
              >
                <input
                  type="text"
                  name="s"
                  id="search"
                  placeholder="Search strategies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" aria-label="Search">
                  <i className="fa fa-search" />
                </button>
              </form>

              <div className="menu-one-page-menu-container">
                <ul className="menu">
                  {ALGO_NAV_ITEMS.map((item) => (
                    <li key={item.label} className="menu-item">
                      <a href={item.href} onClick={(e) => handleLink(e, item.href)}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="menu-one-page-menu-container">
                <ul className="menu">
                  <li className="menu-item">
                    <a href={ALGO_BRAND.phoneHref}>
                      <span>{ALGO_BRAND.phone}</span>
                    </a>
                  </li>
                  <li className="menu-item">
                    <a href={`mailto:${ALGO_BRAND.email}`}>
                      <span>{ALGO_BRAND.email}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
