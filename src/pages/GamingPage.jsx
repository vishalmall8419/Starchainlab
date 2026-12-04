import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GAMING_BRAND,
  GAMING_CATALOG,
  GAMING_ENGINE_MODES,
  GAMING_HERO_SLIDES,
  GAMING_INFRA_PILLARS,
  GAMING_STATS,
  GAMING_TIERS,
  GAMING_TRACKER_SECTIONS,
} from '../data/gamingData';
import '../styles/gaming-page.css';

gsap.registerPlugin(ScrollTrigger);

export function GamingPage({ onNavigate }) {
  const pageRef = useRef(null);
  const centerCardRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [engineTab, setEngineTab] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const slide = GAMING_HERO_SLIDES[slideIdx];

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab Gaming | Custom Casino & Gaming Platforms';

    const ctx = gsap.context(() => {
      gsap.from('.gm-hero-anim', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gm-center-stage', {
        scale: 0.92,
        y: 26,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.gm-center-float', {
        y: -8,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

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

      GAMING_TRACKER_SECTIONS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(sec.id),
          onEnterBack: () => setActiveSection(sec.id),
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

  useEffect(() => {
    if (!centerCardRef.current) return;
    gsap.fromTo(
      '.gm-slide-text',
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [slideIdx]);

  const handleHeroPointerMove = (e) => {
    const el = centerCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: nx * 10,
      rotateX: -ny * 10,
      transformPerspective: 1000,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  const handleHeroPointerLeave = () => {
    const el = centerCardRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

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
          className="gm-hero"
          id="hero"
          aria-label="StarchainLab Gaming Platforms Hero"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
        >
          <div className="gm-wrap gm-hero-grid">
            <div className="gm-hero-left">
              <div>
                <p className="gm-hero-anim gm-slide-text gm-eyebrow">{slide.eyebrow}</p>
                <h1 className="gm-hero-anim gm-slide-text gm-h1">
                  <span className="gm-h1-dark">{slide.titleTop}</span>
                  <span className="gm-h1-red">{slide.titleAccent}</span>
                </h1>
                <p className="gm-hero-anim gm-slide-text gm-hero-desc">{slide.desc}</p>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="gm-hero-anim gm-hero-btn"
                >
                  Build Your Platform <span>→</span>
                </a>
              </div>

              <div className="gm-hero-anim gm-hero-kpis">
                <div className="gm-hero-kpi">
                  <strong>500+</strong>
                  <span>Game Modules</span>
                </div>
                <div className="gm-hero-kpi">
                  <strong>24/7</strong>
                  <span>Live Support</span>
                </div>
                <div className="gm-hero-kpi">
                  <strong>50K+</strong>
                  <span>Concurrent</span>
                </div>
              </div>

              <div className="gm-hero-anim gm-avatars-row">
                <div className="gm-avatars">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
                  ].map((src) => (
                    <img key={src} src={src} alt="" />
                  ))}
                </div>
                <div className="gm-avatars-text">
                  <strong>Join 50+ Operators</strong>
                  <span>Platforms Worldwide</span>
                </div>
                <a
                  href="#games"
                  onClick={(e) => scrollToSection(e, '#games')}
                  aria-label="Explore game modules"
                  className="gm-circle-link"
                >
                  →
                </a>
              </div>
            </div>

            <div className="gm-center-stage">
              <div ref={centerCardRef} className="gm-center-float">
                <div className="gm-center-glow" aria-hidden="true" />
                <img
                  src={slide.centerImg}
                  alt="StarchainLab Custom Casino & Gaming Platform Showcase"
                  className="gm-center-img"
                />
                <div className="gm-center-shine" aria-hidden="true" />
              </div>
            </div>

            <div className="gm-hero-right">
              <div className="gm-spade-wm" aria-hidden="true">
                ♠
              </div>

              <div className="gm-tracker-wrap">
                <div className="gm-tracker">
                  {GAMING_TRACKER_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => scrollToSection(e, `#${sec.id}`)}
                      title={sec.label}
                      className={`gm-tracker-dot${activeSection === sec.id ? ' active' : ''}`}
                    >
                      {sec.num}
                    </a>
                  ))}
                </div>
              </div>

              <div className="gm-spot-list">
                {[
                  {
                    title: 'Live Casino',
                    sub: 'Real-time crash & tables.',
                    img: GAMING_BRAND.liveCasinoImg,
                    target: '#games',
                  },
                  {
                    title: 'Poker Games',
                    sub: 'Strategy & Teen Patti.',
                    img: GAMING_BRAND.pokerImg,
                    target: '#engine',
                  },
                ].map((c) => (
                  <a
                    key={c.title}
                    href={c.target}
                    onClick={(e) => scrollToSection(e, c.target)}
                    className="gm-spot-card"
                  >
                    <img src={c.img} alt={c.title} />
                    <div className="gm-spot-fade" />
                    <div className="gm-spot-body">
                      <div>
                        <strong>{c.title}</strong>
                        <span>{c.sub}</span>
                      </div>
                      <span className="gm-spot-arrow">→</span>
                    </div>
                  </a>
                ))}
              </div>

              <div className="gm-slide-ctrls">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setSlideIdx((p) => (p - 1 + GAMING_HERO_SLIDES.length) % GAMING_HERO_SLIDES.length)
                  }
                  className="gm-slide-btn"
                >
                  ←
                </button>
                <div className="gm-slide-dots">
                  {GAMING_HERO_SLIDES.map((s, i) => (
                    <span
                      key={s.titleTop}
                      className={`gm-slide-dot${slideIdx === i ? ' active' : ''}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => setSlideIdx((p) => (p + 1) % GAMING_HERO_SLIDES.length)}
                  className="gm-slide-btn"
                >
                  →
                </button>
              </div>
            </div>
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
