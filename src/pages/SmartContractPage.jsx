import { useEffect, useState } from 'react';
import {
  SC_ARTICLES,
  SC_BRAND,
  SC_CASE_STUDIES,
  SC_CHALLENGES,
  SC_INDUSTRIES,
  SC_ONBOARD_STEPS,
  SC_SECURITY_PILLARS,
  SC_SPEED_TABS,
  SC_STATS,
} from '../data/smartContractData';
import '../styles/smart-contract-page.css';

export function SmartContractPage({ onNavigate }) {
  const [speedTab, setSpeedTab] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab | Audited Smart Contracts & Web3 Infrastructure';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.sc-page .sc-rise'));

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

    const navEl = document.querySelector('.sc-page .sc-nav');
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
    <div className="sc-page">
      <header className="sc-nav">
        <div className="sc-wrap sc-nav-in">
          <a
            className="sc-brand"
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={SC_BRAND.company}
          >
            <img src={SC_BRAND.logo} alt={SC_BRAND.company} className="sc-logo-img" />
          </a>

          <nav className="sc-nav-links" aria-label="Smart contract navigation">
            <a href="#solutions" onClick={(e) => scrollToSection(e, '#solutions')}>
              Solutions
            </a>
            <a href="#speed" onClick={(e) => scrollToSection(e, '#speed')}>
              Architecture
            </a>
            <a href="#cases" onClick={(e) => scrollToSection(e, '#cases')}>
              Case Studies
            </a>
            <a href="#security" onClick={(e) => scrollToSection(e, '#security')}>
              Security
            </a>
            <a href="#articles" onClick={(e) => scrollToSection(e, '#articles')}>
              Insights
            </a>
          </nav>

          <div>
            <a
              className="sc-btn sc-btn-mint"
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
            >
              Book Audit
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="sc-hero" aria-label="Smart Contract Hero">
          <div className="sc-wrap">
            <div className="sc-hero-top">
              <p className="sc-crumb">
                <a href="/" onClick={(e) => onNavigate(e, '/')}>
                  StarchainLab
                </a>{' '}
                / Smart Contracts &amp; Web3
              </p>
              <h1>Smart growth with smart contracts</h1>
              <p className="sc-hero-sub">
                Raise protocol trust, eliminate manual settlement risk and launch Web3 products
                faster — with StarchainLab&apos;s audited Solidity &amp; Rust architecture.
              </p>
              <div className="sc-hero-actions">
                <a
                  className="sc-btn sc-btn-mint"
                  href="#solutions"
                  onClick={(e) => scrollToSection(e, '#solutions')}
                >
                  Explore Solutions
                </a>
                <a
                  className="sc-btn sc-btn-outline"
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                >
                  Request Audit &amp; Quote
                </a>
              </div>
            </div>

            <div className="sc-hero-video-wrap sc-rise in">
              <video muted playsInline loop autoPlay preload="metadata">
                <source src={SC_BRAND.heroVideo} type="video/mp4" />
              </video>
              <div className="sc-video-pill">
                <i aria-hidden="true" />
                StarchainLab · Audited EVM &amp; Multi-Chain Engineering
              </div>
            </div>
          </div>
        </section>

        {/* Partner / Chain Strip */}
        <section className="sc-marquee-sec">
          <div className="sc-wrap">
            <p className="sc-marquee-label">
              Production smart contracts deployed across leading EVM &amp; high-throughput networks
            </p>
            <div className="sc-marquee-track">
              <span>Ethereum</span>
              <span>Polygon</span>
              <span>BNB Chain</span>
              <span>Arbitrum</span>
              <span>Base</span>
              <span>Solana</span>
              <span>Avalanche</span>
            </div>
          </div>
        </section>

        {/* Statement + Stats */}
        <section className="sc-statement-sec">
          <div className="sc-wrap sc-statement-grid">
            <div>
              <h2>
                We are the Web3 engineering studio connecting ambitious founders and enterprises who
                stake, swap, tokenize and settle — with speed, security and zero hassle.
              </h2>
            </div>
            <div className="sc-stats-grid">
              {SC_STATS.map((st, idx) => (
                <div
                  className="sc-stat-card sc-rise"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={st.label}
                >
                  <strong>{st.value}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Right Solution for Every Challenge */}
        <section className="sc-solutions-sec" id="solutions">
          <div className="sc-wrap">
            <div className="sc-sec-head">
              <h2>The right solution for every on-chain challenge</h2>
              <p>
                Modular, gas-optimized smart contracts tailored to your exact tokenomics and product
                roadmap.
              </p>
            </div>
            <div className="sc-cards-3">
              {SC_CHALLENGES.map((item, idx) => (
                <article
                  className="sc-sol-card sc-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={item.title}
                >
                  <img src={item.img} alt={item.title} loading="lazy" />
                  <div className="sc-sol-body">
                    <span className="sc-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Built for Speed (Sage Green Interactive Showcase) */}
        <section className="sc-speed-sec" id="speed">
          <div className="sc-wrap sc-speed-grid">
            <div>
              <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>Contracts built for speed</h2>
              <p style={{ marginTop: 14, color: '#3f463f', fontSize: 16.5 }}>
                Clean ABI design, sub-second L2 settlement, and effortless wallet UX out of the
                box.
              </p>
              <div className="sc-speed-tabs">
                {SC_SPEED_TABS.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.label}
                    className={`sc-speed-tab${speedTab === idx ? ' active' : ''}`}
                    onClick={() => setSpeedTab(idx)}
                  >
                    <strong>{tab.title}</strong>
                    <span>{tab.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sc-speed-phone sc-rise">
              <img
                src={SC_SPEED_TABS[speedTab].img}
                alt={SC_SPEED_TABS[speedTab].title}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="sc-cases-sec" id="cases">
          <div className="sc-wrap">
            <div className="sc-sec-head">
              <h2>Case studies</h2>
              <p>Verified production deployments engineered in-house by StarchainLab.</p>
            </div>
            <div className="sc-cards-3">
              {SC_CASE_STUDIES.map((cs, idx) => (
                <article
                  className="sc-sol-card sc-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={cs.title}
                >
                  <img src={cs.img} alt={cs.title} loading="lazy" />
                  <div className="sc-sol-body">
                    <span className="sc-case-metric">{cs.metric}</span>
                    <h3>{cs.title}</h3>
                    <p>{cs.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Solutions */}
        <section className="sc-ind-sec">
          <div className="sc-wrap">
            <div className="sc-sec-head">
              <h2>Industry solutions</h2>
              <p>Battle-tested smart contract patterns across high-growth Web3 verticals.</p>
            </div>
            <div className="sc-cards-4">
              {SC_INDUSTRIES.map((ind, idx) => (
                <article
                  className="sc-ind-card sc-rise"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={ind.title}
                >
                  <img src={ind.img} alt={ind.title} loading="lazy" />
                  <div>
                    <h3>{ind.title}</h3>
                    <p>{ind.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bank-Grade Security */}
        <section className="sc-security-sec" id="security">
          <div className="sc-wrap">
            <h2>Bank-grade security for every transaction</h2>
            <p style={{ marginTop: 14, color: '#c5cbc5', maxWidth: 620, fontSize: 16.5 }}>
              Every line of Solidity and Rust goes through automated fuzzing, static analysis, and
              senior peer audit before mainnet deployment.
            </p>
            <div className="sc-sec-cards">
              {SC_SECURITY_PILLARS.map((sec, idx) => (
                <div
                  className="sc-sec-card sc-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={sec.title}
                >
                  <div className="sc-sec-dot" aria-hidden="true" />
                  <h3>{sec.title}</h3>
                  <p>{sec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get Started Quickly */}
        <section className="sc-steps-sec">
          <div className="sc-wrap">
            <div className="sc-sec-head">
              <h2>Get started quickly</h2>
              <p>From tokenomics spec to audited mainnet deployment in weeks.</p>
            </div>
            <div className="sc-cards-3">
              {SC_ONBOARD_STEPS.map((st, idx) => (
                <div
                  className="sc-step-card sc-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <span className="sc-step-num">Step {st.n}</span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Articles */}
        <section className="sc-articles-sec" id="articles">
          <div className="sc-wrap">
            <div className="sc-sec-head">
              <h2>Latest articles</h2>
              <p>Engineering notes from StarchainLab&apos;s blockchain &amp; security team.</p>
            </div>
            <div className="sc-cards-3">
              {SC_ARTICLES.map((art, idx) => (
                <article
                  className="sc-sol-card sc-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={art.title}
                >
                  <img src={art.img} alt={art.title} loading="lazy" />
                  <div className="sc-sol-body">
                    <span className="sc-tag">{art.tag}</span>
                    <h3>{art.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA + Form */}
        <section className="sc-cta-sec" id="book">
          <div className="sc-wrap sc-cta-grid">
            <div>
              <h2>Launch confidently today with audited smart contracts</h2>
              <p>
                Share your protocol scope, target chain, and timeline — our blockchain architects
                will respond with a technical plan within 24 hours.
              </p>
              <p style={{ marginTop: 18 }}>
                Call or WhatsApp: <strong>{SC_BRAND.phone}</strong> ·{' '}
                <strong>{SC_BRAND.email}</strong>
              </p>
            </div>

            <div className="sc-form-card sc-rise">
              {!formSent ? (
                <form
                  className="sc-form"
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
                    <input name="email" type="email" required placeholder="you@protocol.io" />
                  </label>
                  <label>
                    Target Blockchain
                    <input name="chain" placeholder="Ethereum, Polygon, BSC, Solana..." />
                  </label>
                  <label className="full">
                    Contract Scope
                    <select name="scope">
                      <option>Custom Token + Staking / Vesting</option>
                      <option>DeFi DEX / Swap / Yield Vault</option>
                      <option>Smart Contract Security Audit</option>
                      <option>Web3 Wallet + dApp Integration</option>
                      <option>Enterprise Escrow / RWA Tokenization</option>
                    </select>
                  </label>
                  <label className="full">
                    Project Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: tokenomics summary, audit timeline, or repo link"
                    />
                  </label>
                  <button className="sc-btn sc-btn-dark" type="submit">
                    Request Smart Contract Consultation
                  </button>
                </form>
              ) : (
                <div className="sc-form-ok" role="status" aria-live="polite">
                  <strong>Thanks! StarchainLab received your smart contract inquiry.</strong> Our
                  blockchain team will reach out within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="sc-footer">
        <div className="sc-wrap">
          <div className="sc-fg">
            <div>
              <a className="sc-brand" href="/" onClick={(e) => onNavigate(e, '/')}>
                <img
                  src={SC_BRAND.logo}
                  alt={SC_BRAND.company}
                  className="sc-logo-img"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              </a>
              <p style={{ color: '#c5cbc5', fontSize: 14.5, marginTop: 14, maxWidth: 300 }}>
                Audited smart contracts, DeFi protocols, crypto wallets, CRM/ERP &amp; growth
                engineering built 100% in-house.
              </p>
            </div>
            <div>
              <h4>Smart Contracts</h4>
              <a href="#solutions" onClick={(e) => scrollToSection(e, '#solutions')}>
                DeFi &amp; Staking
              </a>
              <a href="#speed" onClick={(e) => scrollToSection(e, '#speed')}>
                Multi-Chain Architecture
              </a>
              <a href="#security" onClick={(e) => scrollToSection(e, '#security')}>
                Security Audits
              </a>
              <a href="#cases" onClick={(e) => scrollToSection(e, '#cases')}>
                Case Studies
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
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>
                Marketiez Agency
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href={`tel:${SC_BRAND.phoneRaw}`}>{SC_BRAND.phone}</a>
              <a href={`tel:${SC_BRAND.phoneAltRaw}`}>{SC_BRAND.phoneAlt}</a>
              <a href={`mailto:${SC_BRAND.email}`}>{SC_BRAND.email}</a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')}>
                Book contract audit
              </a>
            </div>
          </div>
          <div className="sc-fbot">
            <span>© 2026 {SC_BRAND.company}. All rights reserved.</span>
            <span>{SC_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
