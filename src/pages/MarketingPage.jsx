import { useEffect, useState } from 'react';
import {
  MARKETIEZ_BEST_SYSTEMS,
  MARKETIEZ_BRAND,
  MARKETIEZ_FAQS,
  MARKETIEZ_PACKS,
  MARKETIEZ_PAINS,
  MARKETIEZ_REELS,
  MARKETIEZ_SERVICES_TILES,
  MARKETIEZ_STEPS,
  MARKETIEZ_TIERS,
} from '../data/marketingData';
import '../styles/marketing-page.css';

export function MarketingPage({ onNavigate }) {
  const [activeReel, setActiveReel] = useState(null);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'Marketiez | Performance Marketing, Reels & Brand Growth Agency';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.mkt-page .mkt-rise'));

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

    const steps4 = document.querySelector('.mkt-page .mkt-steps4');
    const navEl = document.querySelector('.mkt-page .mkt-nav');
    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const h = window.innerHeight || 800;
      if (steps4) {
        const rect = steps4.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (h * 0.9 - rect.top) / (h * 0.55)));
        steps4.style.setProperty('--sl', `${(prefersReduced ? 1 : progress) * 100}%`);
      }
      if (navEl) {
        navEl.classList.toggle('sh', window.scrollY > 40);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    updateScrollEffects();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      document.title = prevTitle;
      if (io) io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mkt-page">
      <header className="mkt-nav">
        <div className="wrap mkt-nav-in">
          <a
            className="mkt-brand"
            href="/marketing"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={MARKETIEZ_BRAND.name}
          >
            <img
              src="/marketing-assets/img/marketiez-logo.webp"
              alt={MARKETIEZ_BRAND.name}
              className="mkt-logo-img"
            />
          </a>

          <nav className="mkt-nav-links" aria-label="Marketiez sections">
            <a href="#top" onClick={(e) => scrollToSection(e, '#top')}>
              Systems
            </a>
            <a href="#reels" onClick={(e) => scrollToSection(e, '#reels')}>
              Reels
            </a>
            <a href="#packs" onClick={(e) => scrollToSection(e, '#packs')}>
              Services
            </a>
            <a href="#os" onClick={(e) => scrollToSection(e, '#os')}>
              Plans
            </a>
            <a href="#faq" onClick={(e) => scrollToSection(e, '#faq')}>
              FAQ
            </a>
          </nav>

          <div className="mkt-nav-right">
            <a className="mkt-nav-phone" href={`tel:${MARKETIEZ_BRAND.phoneRaw}`}>
              {MARKETIEZ_BRAND.phone}
            </a>
            <a className="btn cy" href="#book" onClick={(e) => scrollToSection(e, '#book')}>
              Book a Free Call
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mkt-svh" aria-label="Marketiez Hero">
          <div className="bg">
            <video
              muted
              playsInline
              loop
              autoPlay
              preload="metadata"
              poster={MARKETIEZ_BRAND.heroPoster}
            >
              <source src={MARKETIEZ_BRAND.heroVideo} type="video/mp4" />
            </video>
          </div>
          <div className="wrap">
            <div className="cp">
              <p className="crumb">
                <a href="/" onClick={(e) => onNavigate(e, '/')}>
                  StarchainLab
                </a>{' '}
                / {MARKETIEZ_BRAND.name}
              </p>
              <span className="kick">Performance Marketing &amp; Reels Studio</span>
              <h1>
                Content, ads &amp; strategy. <em className="g">Built to convert.</em>
              </h1>
              <p className="sub">
                Marketiez helps ambitious brands get seen, remembered, and chosen — combining viral
                Instagram Reels, Meta &amp; Google Ads, SEO, and high-converting lead funnels under
                one roof.
              </p>
              <div className="ctas">
                <a className="btn cy" href="#reels" onClick={(e) => scrollToSection(e, '#reels')}>
                  Watch Our Reels →
                </a>
                <a className="btn out" href="#book" onClick={(e) => scrollToSection(e, '#book')}>
                  Book Free Audit
                </a>
              </div>
              <div className="mkt-chipsrow">
                <span>Viral Reels Studio</span>
                <span>Meta &amp; Google Ads</span>
                <span>Qualified Lead Funnels</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section className="mkt-painx dark">
          <div className="wrap">
            <span className="kick">Why Marketiez</span>
            <h2>
              Attention is easy to buy.
              <br />
              <em className="g">Trust and leads take strategy.</em>
            </h2>
            <p className="lede">
              Most businesses post random reels or boost posts without a system. We align creative
              storytelling with performance marketing so every view builds revenue.
            </p>
            <div className="mkt-plist">
              {MARKETIEZ_PAINS.map((p, idx) => (
                <div
                  className="mkt-pl mkt-rise"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  key={p.n}
                >
                  <span className="pn">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mkt-how dark" id="how">
          <div className="wrap">
            <span className="kick">How it works</span>
            <h2>
              From brand audit to
              <br />
              <em className="g">consistent enquiries in weeks.</em>
            </h2>
            <ol className="mkt-steps4">
              {MARKETIEZ_STEPS.map((st, idx) => (
                <li
                  key={st.n}
                  className="mkt-rise"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <b>{st.n}</b>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="mkt-oswrap">
          <div className="wrap">
            <a className="mkt-osbar" href="#reels" onClick={(e) => scrollToSection(e, '#reels')}>
              <span>
                <b>@marketiez.__</b>Watch 12 real reels &amp; brand campaigns we produced.
              </span>
              <i>See 12 Reels →</i>
            </a>
          </div>
        </div>

        {/* 5 Best Systems */}
        <section className="mkt-bests-sec" id="top">
          <div className="wrap">
            <span className="kick">Core Growth Systems</span>
            <h2>
              Five engines that each
              <br />
              <em className="g">drive measurable growth.</em>
            </h2>
            <p className="lede">
              Every service Marketiez runs is engineered to turn cold scrollers into warm leads.
            </p>

            <div className="mkt-bests">
              {MARKETIEZ_BEST_SYSTEMS.map((item) => (
                <article
                  key={item.num}
                  className={`mkt-best mkt-rise${item.dark ? ' n' : ''}`}
                >
                  <div className="fm">
                    {item.mediaType === 'video' ? (
                      <div className="phone">
                        <video
                          muted
                          playsInline
                          loop
                          autoPlay
                          preload="none"
                          poster={item.poster}
                        >
                          <source src={item.video} type="video/mp4" />
                        </video>
                      </div>
                    ) : (
                      <>
                        <div className="shot b">
                          <img src={item.backImg} alt="" loading="lazy" />
                        </div>
                        <div className="shot">
                          <img src={item.frontImg} alt={item.title} loading="lazy" />
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ft">
                    <div className="num">{item.num}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <ul>
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div className="row">
                      <a
                        className="btn cy"
                        href="#book"
                        onClick={(e) => scrollToSection(e, '#book')}
                      >
                        Get Started →
                      </a>
                      <a
                        className="btn out"
                        href="#reels"
                        onClick={(e) => scrollToSection(e, '#reels')}
                      >
                        See Reels
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 12 Instagram Reels Section */}
        <section className="mkt-reels-sec" id="reels" aria-label="Marketiez Instagram Reels">
          <div className="wrap">
            <div className="mkt-reels-head">
              <div>
                <span className="kick">Instagram Reels · @marketiez.__</span>
                <h2>
                  12 Reels that <em className="g">stop the scroll.</em>
                </h2>
                <p className="lede">
                  Real reels from Marketiez — creative hooks, brand storytelling, and high-retention
                  edits built to turn attention into enquiries.
                </p>
              </div>
              <a
                className="btn cy"
                href={MARKETIEZ_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow @marketiez.__ →
              </a>
            </div>

            <div className="mkt-reels-grid">
              {MARKETIEZ_REELS.map((reel, idx) => (
                <article
                  className="mkt-reel-card mkt-rise"
                  style={{ transitionDelay: `${(idx % 4) * 70}ms` }}
                  key={reel.id}
                  onClick={() => {
                    if (reel.videoSrc || reel.embedUrl) {
                      setActiveReel(reel);
                    } else {
                      window.open(reel.url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                >
                  <div className="mkt-reel-media">
                    {reel.videoSrc ? (
                      <video
                        src={reel.videoSrc}
                        poster={reel.poster}
                        muted
                        loop
                        playsInline
                        preload="none"
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                      />
                    ) : (
                      <img src={reel.poster} alt={reel.title} loading="lazy" />
                    )}
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mkt-reel-ig-link"
                      aria-label={`Open ${reel.title} on Instagram`}
                      title="Watch on Instagram"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                    <button
                      type="button"
                      className="mkt-reel-play"
                      aria-label={`Play ${reel.title}`}
                    >
                      ▶
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Growth Packs */}
        <section className="mkt-packs-sec" id="packs">
          <div className="wrap">
            <span className="kick">Service Packs</span>
            <h2>
              Pick the goal.
              <br />
              <em className="g">Scale the channel.</em>
            </h2>
            <p className="lede">
              Modular marketing packs designed for founders, local brands, and high-growth D2C
              companies.
            </p>
          </div>

          <div className="mkt-ticker" aria-hidden="true">
            <div className="mkt-ticker-track">
              {[
                'Reels Studio',
                'Meta Ads',
                'Google Search',
                'Local SEO',
                'Lead Funnels',
                'Brand Identity',
                'Reels Studio',
                'Meta Ads',
                'Google Search',
                'Local SEO',
                'Lead Funnels',
                'Brand Identity',
              ].map((label, idx) => (
                <span key={`${label}-${idx}`}>{label}</span>
              ))}
            </div>
          </div>

          <div className="wrap">
            <div className="mkt-shop">
              {MARKETIEZ_PACKS.map((pk) => (
                <div className="mkt-sk mkt-rise" key={pk.n}>
                  <span className="n">{pk.n}</span>
                  <div className="hd">
                    <h3>{pk.title}</h3>
                    <p>{pk.desc}</p>
                    <div className="thumbs">
                      {pk.thumbs.map((src) => (
                        <img key={src} src={src} alt="" loading="lazy" />
                      ))}
                    </div>
                  </div>
                  <div className="dt">
                    <div className="inc">
                      {pk.items.map((it) => (
                        <span key={it}>{it}</span>
                      ))}
                    </div>
                  </div>
                  <div className="buy">
                    <a
                      className="btn cy"
                      href="#book"
                      onClick={(e) => scrollToSection(e, '#book')}
                    >
                      Book {pk.badge} →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full Growth OS Tiers */}
        <section className="mkt-os dark" id="os">
          <div className="wrap mkt-osg">
            <div>
              <span className="kick">Engagement Models</span>
              <h2>
                Want all of it?
                <br />
                <em className="g">Marketiez Growth OS.</em>
              </h2>
              <p className="lede">
                Reels production, social media management, Meta &amp; Google Ads, and conversion
                tracking managed by one dedicated team.
              </p>
            </div>
            <div className="mkt-tiers">
              {MARKETIEZ_TIERS.map((tier, idx) => (
                <div
                  className={`mkt-tier mkt-rise${tier.hot ? ' hot' : ''}`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  key={tier.name}
                >
                  <span className="tn">{tier.tag}</span>
                  <h3>{tier.name}</h3>
                  <p>{tier.desc}</p>
                  <a
                    className="btn cy"
                    href="#book"
                    onClick={(e) => scrollToSection(e, '#book')}
                  >
                    {tier.cta} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mkt-faq" id="faq">
          <div className="wrap mkt-faqg">
            <div>
              <span className="kick">FAQ</span>
              <h2>
                Questions before
                <br />
                we launch.
              </h2>
              <p className="lede">
                Need a custom plan? Email{' '}
                <a href={`mailto:${MARKETIEZ_BRAND.email}`} style={{ color: 'var(--mkt-bl)' }}>
                  {MARKETIEZ_BRAND.email}
                </a>{' '}
                or call {MARKETIEZ_BRAND.phone}.
              </p>
            </div>
            <div className="mkt-faql">
              {MARKETIEZ_FAQS.map((f, idx) => (
                <details
                  key={f.q}
                  className="mkt-rise"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Book Strategy Call */}
        <section id="book" className="pad">
          <div className="wrap bookg">
            <div>
              <span className="kick">Free Growth Audit</span>
              <h2>
                Let&apos;s scale your
                <br />
                <em className="g">brand with Marketiez.</em>
              </h2>
              <p className="lede">
                Book a free 20-minute strategy call. We will audit your Instagram, ads, and funnel
                and share a clear 30-day growth roadmap.
              </p>
              <ul className="book-bullets">
                <li>Free, no obligation</li>
                <li>No long-term lock-in contracts</li>
                <li>Direct strategy team — Reels, Meta &amp; Google Ads</li>
              </ul>
              <p className="callline" style={{ marginTop: 14 }}>
                <span>
                  Call or WhatsApp{' '}
                  <a href={`tel:${MARKETIEZ_BRAND.phoneRaw}`}>{MARKETIEZ_BRAND.phone}</a>
                </span>
              </p>
              <p style={{ fontWeight: 600 }}>
                Or email{' '}
                <a href={`mailto:${MARKETIEZ_BRAND.email}`} style={{ color: 'var(--mkt-bl)' }}>
                  {MARKETIEZ_BRAND.email}
                </a>
              </p>
            </div>

            <div className="leadbox mkt-rise">
              <div className="lpane">
                {!formSent ? (
                  <form
                    className="lform"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSent(true);
                    }}
                  >
                    <label>
                      Your name
                      <input name="name" required placeholder="Your full name" />
                    </label>
                    <label>
                      Phone / WhatsApp
                      <input name="phone" type="tel" required placeholder="+91 ..." />
                    </label>
                    <label>
                      Email
                      <input name="email" type="email" required placeholder="you@brand.com" />
                    </label>
                    <label>
                      Brand / Instagram Handle
                      <input name="brand" placeholder="@yourbrand" />
                    </label>
                    <label className="full">
                      What do you need?
                      <select name="service">
                        <option>Instagram Reels &amp; Social Media Management</option>
                        <option>Meta &amp; Google Performance Ads</option>
                        <option>Full Marketiez Growth OS</option>
                        <option>SEO &amp; Google Maps</option>
                        <option>Branding &amp; Website Funnel</option>
                      </select>
                    </label>
                    <label className="full">
                      Anything we should know?
                      <textarea
                        name="notes"
                        placeholder="Optional: your goals, monthly ad budget, or Instagram link"
                      />
                    </label>
                    <button className="btn cy" type="submit">
                      Request Free Audit →
                    </button>
                  </form>
                ) : (
                  <div className="fmsg ok" role="status" aria-live="polite">
                    <strong>Thanks! Marketiez got your request.</strong> Our team will reach out on
                    WhatsApp/call within 24 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Services Tiles */}
        <section className="mkt-tiles-sec">
          <div className="wrap">
            <span className="kick">More from Marketiez</span>
            <h2>Everything your brand needs to grow.</h2>
            <div className="mkt-service-tiles">
              {MARKETIEZ_SERVICES_TILES.map((t) => (
                <a
                  className="mkt-stile"
                  href="#book"
                  key={t.title}
                  onClick={(e) => scrollToSection(e, '#book')}
                >
                  <img src={t.img} alt="" loading="lazy" />
                  <b>{t.title}</b>
                  <span>{t.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mkt-footer">
        <div className="wrap">
          <div className="mkt-fg">
            <div>
              <span className="mkt-logo-pill">
                <img
                  src="/marketing-assets/img/marketiez-logo.webp"
                  alt={MARKETIEZ_BRAND.name}
                  className="mkt-logo-img"
                />
              </span>
              <p style={{ maxWidth: 280, opacity: 0.75, marginTop: 14, fontSize: 14.5 }}>
                Creative reels, Meta &amp; Google Ads, SEO, and conversion funnels engineered for
                brand growth.
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <a href="#top" onClick={(e) => scrollToSection(e, '#top')}>
                Viral Reels Studio
              </a>
              <a href="#top" onClick={(e) => scrollToSection(e, '#top')}>
                Meta &amp; Google Ads
              </a>
              <a href="#packs" onClick={(e) => scrollToSection(e, '#packs')}>
                SEO &amp; Google Maps
              </a>
              <a href="#packs" onClick={(e) => scrollToSection(e, '#packs')}>
                Brand Identity
              </a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')}>
                StarchainLab Home
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')}>
                About
              </a>
              <a href="#reels" onClick={(e) => scrollToSection(e, '#reels')}>
                12 Reels Showcase
              </a>
              <a
                href={MARKETIEZ_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram {MARKETIEZ_BRAND.handle}
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href={`tel:${MARKETIEZ_BRAND.phoneRaw}`}>{MARKETIEZ_BRAND.phone}</a>
              <a href={`mailto:${MARKETIEZ_BRAND.email}`}>{MARKETIEZ_BRAND.email}</a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')}>
                Book a free audit
              </a>
            </div>
          </div>
          <div className="mkt-fbot">
            <span>© 2026 {MARKETIEZ_BRAND.name}. All rights reserved.</span>
            <span>{MARKETIEZ_BRAND.location}</span>
          </div>
        </div>
      </footer>

      {activeReel && (
        <div
          className="mkt-reel-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
        >
          <div className="mkt-reel-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mkt-reel-modal-close"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel"
            >
              ✕
            </button>
            {activeReel.videoSrc ? (
              <video
                className="mkt-reel-video-player"
                src={activeReel.videoSrc}
                poster={activeReel.poster}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <div className="mkt-reel-iframe-crop">
                <iframe
                  className="mkt-reel-iframe"
                  src={activeReel.embedUrl}
                  title={activeReel.title}
                  allow="autoplay; encrypted-media"
                  scrolling="no"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
