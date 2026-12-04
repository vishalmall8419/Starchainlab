import { useEffect, useState } from 'react';
import {
  ALGO_BRAND,
  ALGO_BROKERS,
  ALGO_EXECUTION_TABS,
  ALGO_FAQS,
  ALGO_FEATURES,
  ALGO_HERO_CARDS,
  ALGO_STEPS,
  ALGO_TIERS,
} from '../data/algoBotData';
import '../styles/algo-bot-page.css';

export function AlgoBotPage({ onNavigate }) {
  const [execTab, setExecTab] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab Algo-Bot | Zero-Hassle Algotrading & Custom Bots';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.algo-page .algo-rise'));

    let io;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      riseEls.forEach((el) => el.classList.add('in'));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
      );
      riseEls.forEach((el) => io.observe(el));
    }

    const navEl = document.querySelector('.algo-page .algo-nav');
    const onScroll = () => {
      if (navEl) {
        navEl.classList.toggle('sh', window.scrollY > 40);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.title = prevTitle;
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="algo-page">
      <header className="algo-nav">
        <div className="algo-wrap algo-nav-in">
          <a
            className="algo-brand"
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={ALGO_BRAND.company}
          >
            <img src={ALGO_BRAND.logo} alt={ALGO_BRAND.company} className="algo-logo-img" />
          </a>

          <nav className="algo-nav-links" aria-label="Algo-Bot navigation">
            <a href="#top" onClick={(e) => scrollToSection(e, '#top')}>
              Home
            </a>
            <a href="#about" onClick={(e) => scrollToSection(e, '#about')}>
              About
            </a>
            <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
              Features
            </a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')}>
              Pricing
            </a>
            <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero matching reference image */}
        <section className="algo-hero" aria-label="Algo-Bot Hero">
          <div className="algo-wrap">
            <div className="algo-hero-main">
              <div>
                <h1>
                  Zero-hassle
                  <br />
                  algotrading
                </h1>
                <p className="algo-hero-sub">
                  Build, backtest, and automate options, equity &amp; crypto bots across Indian and
                  global brokers — engineered in-house by StarchainLab.
                </p>
                <a
                  className="algo-btn-primary"
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                >
                  Let's Talk
                </a>
              </div>

              <div className="algo-monkey-stage">
                <span className="algo-badge py">🐍 python</span>
                <span className="algo-badge btc">₿ Crypto</span>
                <span className="algo-badge nasdaq">Nasdaq</span>
                <span className="algo-badge nse">NSE</span>
                <span className="algo-badge bse">BSE</span>
                <img
                  src={ALGO_BRAND.monkeyImg}
                  alt="Zen Algo Trading Mascot"
                  className="algo-monkey-img"
                />
              </div>
            </div>

            <div className="algo-hero-cards">
              {ALGO_HERO_CARDS.map((card, idx) => (
                <article
                  key={card.title}
                  className={`algo-hcard ${card.tint} algo-rise in`}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <div className="algo-hcard-copy">
                    <h3>{card.title}</h3>
                    <p>{card.sub}</p>
                  </div>
                  <img src={card.img} alt={card.title} className="algo-hcard-img" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brokers Strip */}
        <section className="algo-brokers-sec" id="about">
          <div className="algo-wrap">
            <p>One-Click Broker &amp; Exchange Integrations</p>
            <div className="algo-broker-pills">
              {ALGO_BROKERS.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="algo-sec" id="features">
          <div className="algo-wrap">
            <div className="algo-sec-head">
              <span className="algo-kick">Platform Capabilities</span>
              <h2>Everything you need for calm, automated trading</h2>
              <p>
                Whether you want a private Python quant bot or a full commercial Algo SaaS like
                AlgoRupiya, StarchainLab ships it end-to-end.
              </p>
            </div>
            <div className="algo-grid-3">
              {ALGO_FEATURES.map((f, idx) => (
                <article
                  className="algo-fcard algo-rise"
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  key={f.num}
                >
                  <span className="algo-fnum">{f.num}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Execution Preview */}
        <section className="algo-sec alt">
          <div className="algo-wrap algo-exec-grid">
            <div>
              <span className="algo-kick">Live Execution Engine</span>
              <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', marginBottom: 14 }}>
                {ALGO_EXECUTION_TABS[execTab].headline}
              </h2>
              <p style={{ color: 'var(--al-muted)', marginBottom: 24 }}>
                {ALGO_EXECUTION_TABS[execTab].desc}
              </p>
              <div className="algo-tabs">
                {ALGO_EXECUTION_TABS.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.label}
                    className={`algo-tab${execTab === idx ? ' active' : ''}`}
                    onClick={() => setExecTab(idx)}
                  >
                    <strong>{tab.label}</strong>
                    <span>{tab.headline}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="algo-terminal algo-rise">
              <div className="algo-term-head">
                <span>STARCHAINLAB ALGO ENGINE · LIVE STREAM</span>
                <span>LATENCY 14ms</span>
              </div>
              <div className="algo-term-rows">
                {ALGO_EXECUTION_TABS[execTab].logs.map(([time, title, status, type]) => (
                  <div className="algo-term-row" key={time + title}>
                    <div>
                      <strong>{title}</strong>
                      <small>{time}</small>
                    </div>
                    <span className={`algo-term-status ${type}`}>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="algo-sec">
          <div className="algo-wrap">
            <div className="algo-sec-head">
              <span className="algo-kick">Simple 3-Step Launch</span>
              <h2>From idea to automated execution</h2>
            </div>
            <div className="algo-grid-3">
              {ALGO_STEPS.map((st, idx) => (
                <div
                  className="algo-fcard algo-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <span className="algo-fnum">Step {st.n}</span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing / Build Tiers */}
        <section className="algo-sec alt" id="pricing">
          <div className="algo-wrap">
            <div className="algo-sec-head">
              <span className="algo-kick">Custom Engineering &amp; SaaS</span>
              <h2>Choose the algo build that fits your desk</h2>
              <p>Zero recurring per-trade tax. Full source code &amp; cloud ownership.</p>
            </div>
            <div className="algo-grid-3">
              {ALGO_TIERS.map((tier, idx) => (
                <div
                  className={`algo-tier algo-rise${tier.hot ? ' hot' : ''}`}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={tier.name}
                >
                  <span className="algo-kick" style={{ marginBottom: 4 }}>
                    {tier.tag}
                  </span>
                  <h3>{tier.name}</h3>
                  <p>{tier.desc}</p>
                  <a
                    className="algo-btn-primary"
                    style={{ marginTop: 0, width: '100%' }}
                    href="#contact"
                    onClick={(e) => scrollToSection(e, '#contact')}
                  >
                    {tier.cta} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="algo-sec">
          <div className="algo-wrap">
            <div className="algo-sec-head">
              <span className="algo-kick">FAQ</span>
              <h2>Common questions</h2>
            </div>
            <div className="algo-grid-3">
              {ALGO_FAQS.map((f) => (
                <div className="algo-fcard algo-rise" key={f.q}>
                  <h3>{f.q}</h3>
                  <p style={{ marginTop: 10 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Demo Form */}
        <section className="algo-sec alt" id="contact">
          <div className="algo-wrap algo-contact-grid">
            <div>
              <span className="algo-kick">Get Started</span>
              <h2 style={{ fontSize: 'clamp(30px, 3.8vw, 48px)' }}>
                Launch your algo bot or trading platform today
              </h2>
              <p style={{ marginTop: 14, color: 'var(--al-muted)', fontSize: 16 }}>
                Share your strategy rules, target broker (Zerodha, Dhan, Angel One, Binance), or
                SaaS platform vision — our quant &amp; full-stack team will reply within 24 hours.
              </p>
              <p style={{ marginTop: 18, fontWeight: 700 }}>
                Call / WhatsApp: {ALGO_BRAND.phone} · {ALGO_BRAND.email}
              </p>
            </div>

            <div className="algo-form-card algo-rise">
              {!formSent ? (
                <form
                  className="algo-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSent(true);
                  }}
                >
                  <label>
                    Your name
                    <input name="name" required placeholder="Full name" />
                  </label>
                  <label>
                    Phone / WhatsApp
                    <input name="phone" type="tel" required placeholder="+91 ..." />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" required placeholder="you@desk.com" />
                  </label>
                  <label>
                    Target Broker / Exchange
                    <input name="broker" placeholder="Zerodha, Dhan, Binance..." />
                  </label>
                  <label className="full">
                    What do you want to build?
                    <select name="type">
                      <option>Custom Strategy Bot (Options / Equity / Crypto)</option>
                      <option>Full Branded Algo SaaS Platform (like AlgoRupiya)</option>
                      <option>TradingView Webhook + Multi-Broker Execution</option>
                      <option>Copy-Trading / PMS Account Mirroring</option>
                    </select>
                  </label>
                  <label className="full">
                    Strategy or Platform Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: indicators, entry/exit logic, or timeline"
                    />
                  </label>
                  <button className="algo-btn-primary" type="submit">
                    Request Algo Demo &amp; Quote
                  </button>
                </form>
              ) : (
                <div className="algo-form-ok" role="status" aria-live="polite">
                  <strong>Thanks! StarchainLab received your algo-bot request.</strong> Our quant
                  engineering team will reach out within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="algo-footer">
        <div className="algo-wrap">
          <div className="algo-fg">
            <div>
              <a className="algo-brand" href="/" onClick={(e) => onNavigate(e, '/')}>
                <img
                  src={ALGO_BRAND.logo}
                  alt={ALGO_BRAND.company}
                  className="algo-logo-img"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              </a>
              <p style={{ color: '#cbd5e1', fontSize: 14, marginTop: 14, maxWidth: 300 }}>
                Zero-hassle algotrading bots, multi-broker SaaS platforms, CRM/ERP &amp; Web3
                systems engineered 100% in-house.
              </p>
            </div>
            <div>
              <h4>Algo-Bot</h4>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
                Strategy Builder
              </a>
              <a href="#about" onClick={(e) => scrollToSection(e, '#about')}>
                Supported Brokers
              </a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')}>
                Packages
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>
                Request Demo
              </a>
            </div>
            <div>
              <h4>StarchainLab</h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')}>
                Home
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')}>
                CRM &amp; ERP
              </a>
              <a href="/mlm" onClick={(e) => onNavigate(e, '/mlm')}>
                MLM Software
              </a>
              <a href="/smart-contract" onClick={(e) => onNavigate(e, '/smart-contract')}>
                Smart Contracts
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href={`tel:${ALGO_BRAND.phoneRaw}`}>{ALGO_BRAND.phone}</a>
              <a href={`tel:${ALGO_BRAND.phoneAltRaw}`}>{ALGO_BRAND.phoneAlt}</a>
              <a href={`mailto:${ALGO_BRAND.email}`}>{ALGO_BRAND.email}</a>
            </div>
          </div>
          <div className="algo-fbot">
            <span>© 2026 {ALGO_BRAND.company}. All rights reserved.</span>
            <span>{ALGO_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
