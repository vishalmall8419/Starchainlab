import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GAMING_BRAND,
  GAMING_CATALOG,
  GAMING_ENGINE_MODES,
  GAMING_INFRA_PILLARS,
  GAMING_STATS,
  GAMING_TIERS,
} from '../data/gamingData';
import { SectionPocketHeroes } from '../shaders/aura-weekly-november-2026/SectionPocketHeroes';
import '../shaders/threeui.css';
import '../styles/gaming-page.css';

gsap.registerPlugin(ScrollTrigger);

export function GamingPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [engineTab, setEngineTab] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab Gaming | Custom Casino & Gaming Platforms';

    const ctx = gsap.context(() => {
      gsap.to('.gm-top-progress-fill', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });

      gsap.utils.toArray('.gm-reveal-card').forEach((card, i) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          delay: (i % 3) * 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, pageRef);

    const onScroll = () => setNavSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.title = prevTitle;
      ctx.revert();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="gm-page">
      <div className="gm-top-progress" aria-hidden="true">
        <div className="gm-top-progress-fill" />
      </div>

      <header className={`gm-nav${navSolid ? ' solid' : ''}`}>
        <div className="gm-wrap gm-nav-in">
          <div className="gm-nav-left">
            <a
              href="/"
              onClick={(e) => onNavigate(e, '/')}
              aria-label={GAMING_BRAND.company}
              className="gm-brand"
            >
              <img src={GAMING_BRAND.logo} alt={GAMING_BRAND.company} />
            </a>

            <nav className="gm-links" aria-label="Gaming navigation">
              {[
                ['#hero', 'Home', true],
                ['#games', 'Games', false],
                ['#engine', 'Engine', false],
                ['#infra', 'Platform', false],
                ['#book', 'Contact', false],
              ].map(([href, label, isHome]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => scrollToSection(e, href)}
                  className={`gm-link${isHome ? ' active' : ''}`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="gm-nav-right">
            <a
              href="#games"
              onClick={(e) => scrollToSection(e, '#games')}
              aria-label="Browse games"
              className="gm-icon-btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </a>
            <a
              href="#engine"
              onClick={(e) => scrollToSection(e, '#engine')}
              className="gm-ghost-btn"
            >
              Live Demo
            </a>
            <a
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
              className="gm-cta-btn"
            >
              Build Now <span>→</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          className="gm-hero-pocket"
          id="hero"
          aria-label="Pocket Quest Heroes"
        >
          <div className="shader-frame gm-pocket-frame">
            <SectionPocketHeroes />
          </div>
        </section>

        <section className="gm-stats-band">
          <div className="gm-wrap gm-stats-grid">
            {GAMING_STATS.map((st) => (
              <div className="gm-reveal-card gm-stat-item" key={st.label}>
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="gm-sec gm-sec-light" id="games">
          <div className="gm-wrap">
            <div className="gm-sec-head">
              <span className="gm-sec-kick">What StarchainLab Builds &amp; Provides</span>
              <h2 className="gm-h2">
                Every flagship casino &amp; <span>multiplayer game under one roof.</span>
              </h2>
              <p className="gm-sec-sub">
                From Aviator/Crash, Teen Patti &amp; Colour Prediction to Roulette, Mines, Slots
                and Sportsbooks — engineered 100% in-house with custom themes and provably fair math.
              </p>
            </div>

            <div className="gm-cat-grid">
              {GAMING_CATALOG.map((item) => (
                <article key={item.title} className="gm-reveal-card gm-cat-card">
                  <div className="gm-cat-media">
                    <img src={item.img} alt={item.title} loading="lazy" />
                    <span className="gm-cat-badge">{item.badge}</span>
                  </div>
                  <div className="gm-cat-body">
                    <span className="gm-cat-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gm-sec gm-sec-dark" id="engine">
          <div className="gm-wrap gm-two-col">
            <div>
              <span className="gm-sec-kick">Real-Time Engine</span>
              <h2 className="gm-h2">{GAMING_ENGINE_MODES[engineTab].title}</h2>
              <p className="gm-engine-desc">{GAMING_ENGINE_MODES[engineTab].desc}</p>
              <div className="gm-tabs">
                {GAMING_ENGINE_MODES.map((m, idx) => (
                  <button
                    type="button"
                    key={m.key}
                    onClick={() => setEngineTab(idx)}
                    className={`gm-tab${engineTab === idx ? ' active' : ''}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <a
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
                className="gm-white-btn"
              >
                See Live Admin + Game Demo →
              </a>
            </div>

            <div className="gm-reveal-card gm-telemetry">
              <div className="gm-telemetry-head">
                <span>ENGINE STREAM · {GAMING_ENGINE_MODES[engineTab].label.toUpperCase()}</span>
                <span>WS CONNECTED</span>
              </div>
              <div className="gm-telemetry-rows">
                {GAMING_ENGINE_MODES[engineTab].telemetry.map(([left, mid, right]) => (
                  <div key={left} className="gm-telemetry-row">
                    <div>
                      <strong>{left}</strong>
                      <small>{mid}</small>
                    </div>
                    <span className="gm-telemetry-pill">{right}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="gm-sec gm-sec-white" id="infra">
          <div className="gm-wrap">
            <div className="gm-sec-head">
              <span className="gm-sec-kick">Complete Platform Core</span>
              <h2 className="gm-h2">
                Wallets, agents, KYC &amp; <span>anti-fraud ready on day one.</span>
              </h2>
            </div>

            <div className="gm-infra-grid">
              {GAMING_INFRA_PILLARS.map((p) => (
                <div className="gm-reveal-card gm-infra-card" key={p.num}>
                  <span>{p.num} / INFRASTRUCTURE</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="gm-tiers-grid">
              {GAMING_TIERS.map((tier) => (
                <div
                  className={`gm-reveal-card gm-tier${tier.hot ? ' hot' : ''}`}
                  key={tier.name}
                >
                  <span className="gm-tier-tag">{tier.tag}</span>
                  <h3>{tier.name}</h3>
                  <p>{tier.desc}</p>
                  <a
                    href="#book"
                    onClick={(e) => scrollToSection(e, '#book')}
                    className="gm-tier-btn"
                  >
                    {tier.cta} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gm-sec gm-sec-light" id="book">
          <div className="gm-wrap gm-two-col">
            <div>
              <span className="gm-sec-kick">Launch Your Gaming Platform</span>
              <h2 className="gm-h2">
                Ready to ship your <span>casino or multiplayer app?</span>
              </h2>
              <p className="gm-sec-sub">
                Tell us which games you want to launch — our gaming architects will demonstrate
                live builds and share a clear timeline &amp; cost breakdown.
              </p>
              <p style={{ marginTop: '20px', fontWeight: 700, color: '#111111' }}>
                Call / WhatsApp: {GAMING_BRAND.phone} · {GAMING_BRAND.email}
              </p>
            </div>

            <div className="gm-reveal-card gm-form-box">
              {!formSent ? (
                <form
                  className="gm-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSent(true);
                  }}
                >
                  <label className="gm-field">
                    Your name
                    <input name="name" required placeholder="Full name" />
                  </label>
                  <label className="gm-field">
                    Phone / WhatsApp
                    <input name="phone" type="tel" required placeholder="+91 ..." />
                  </label>
                  <label className="gm-field">
                    Email
                    <input name="email" type="email" required placeholder="you@brand.com" />
                  </label>
                  <label className="gm-field">
                    Target Platform
                    <input name="platform" placeholder="Web + Android APK + iOS" />
                  </label>
                  <label className="gm-field gm-form-full">
                    Games / Platform Scope
                    <select name="scope">
                      <option>Full Multi-Game Casino Suite (Aviator, Teen Patti, Slots, Mines)</option>
                      <option>Aviator / Crash + Colour Trading Platform</option>
                      <option>Teen Patti / Poker / Rummy Multiplayer</option>
                      <option>Sportsbook &amp; Live Odds Exchange</option>
                      <option>Crypto / Web3 Casino with USDT Wallet</option>
                    </select>
                  </label>
                  <label className="gm-field gm-form-full">
                    Project Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: payment gateways, custom theme, or launch timeline"
                    />
                  </label>
                  <button type="submit" className="gm-form-submit gm-form-full">
                    Book Live Gaming Demo →
                  </button>
                </form>
              ) : (
                <div className="gm-form-ok" role="status" aria-live="polite">
                  <strong>Thanks! StarchainLab received your gaming platform request.</strong> Our
                  team will reach out on WhatsApp/call within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="gm-footer">
        <div className="gm-wrap">
          <div className="gm-footer-grid">
            <div className="gm-footer-span2">
              <a
                href="/"
                onClick={(e) => onNavigate(e, '/')}
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                <img
                  src={GAMING_BRAND.logo}
                  alt={GAMING_BRAND.company}
                  className="gm-footer-logo"
                />
              </a>
              <p className="gm-footer-desc">
                Real-time casino platforms, multiplayer card games, Web3, CRM/ERP &amp; algo bots
                engineered 100% in-house.
              </p>
            </div>
            <div>
              <h4>Gaming Suite</h4>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="gm-footer-link">
                Aviator &amp; Crash
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="gm-footer-link">
                Teen Patti &amp; Poker
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="gm-footer-link">
                Colour Trading &amp; WinGo
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="gm-footer-link">
                Slots, Mines &amp; Roulette
              </a>
            </div>
            <div>
              <h4>StarchainLab</h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="gm-footer-link">
                Home
              </a>
              <a href="/smart-contract" onClick={(e) => onNavigate(e, '/smart-contract')} className="gm-footer-link">
                Smart Contracts
              </a>
              <a href="/algo-bot" onClick={(e) => onNavigate(e, '/algo-bot')} className="gm-footer-link">
                Algo-Bot
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} className="gm-footer-link">
                CRM &amp; ERP
              </a>
            </div>
            <div className="gm-footer-span2">
              <h4>Get in touch</h4>
              <a href={`tel:${GAMING_BRAND.phoneRaw}`} className="gm-footer-link">
                {GAMING_BRAND.phone}
              </a>
              <a href={`tel:${GAMING_BRAND.phoneAltRaw}`} className="gm-footer-link">
                {GAMING_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${GAMING_BRAND.email}`} className="gm-footer-link">
                {GAMING_BRAND.email}
              </a>
            </div>
          </div>
          <div className="gm-footer-bot">
            <span>© 2026 {GAMING_BRAND.company}. All rights reserved.</span>
            <span>{GAMING_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
