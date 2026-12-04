import { useEffect, useState } from 'react';
import {
  MLM_BLOG_POSTS,
  MLM_BRAND,
  MLM_HERO_PILLARS,
  MLM_HOW_STEPS,
  MLM_NETWORK_BADGES,
  MLM_ROTATING_WORDS,
  MLM_SPOTLIGHT_FEATURES,
  MLM_TESTIMONIALS,
} from '../data/mlmData';
import '../styles/mlm-page.css';

export function MlmPage({ onNavigate }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab MLM | Grow Your Network Marketing Business & Team';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.mlm-page .mlm-rise'));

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

    const navEl = document.querySelector('.mlm-page .mlm-nav');
    const onScroll = () => {
      if (navEl) {
        navEl.classList.toggle('sh', window.scrollY > 40);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const wordTimer = prefersReduced
      ? null
      : window.setInterval(() => {
          setWordIndex((prev) => (prev + 1) % MLM_ROTATING_WORDS.length);
        }, 2200);

    return () => {
      document.title = prevTitle;
      if (io) io.disconnect();
      if (wordTimer) window.clearInterval(wordTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mlm-page">
      <header className="mlm-nav">
        <div className="mlm-wrap mlm-nav-in">
          <a
            className="mlm-brand"
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={MLM_BRAND.company}
          >
            <img src={MLM_BRAND.logo} alt={MLM_BRAND.company} className="mlm-logo-img" />
          </a>

          <nav className="mlm-nav-links" aria-label="MLM navigation">
            <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
              Features
            </a>
            <a href="#how" onClick={(e) => scrollToSection(e, '#how')}>
              How It Works
            </a>
            <a href="#testimonials" onClick={(e) => scrollToSection(e, '#testimonials')}>
              Testimonials
            </a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')}>
              Pricing
            </a>
            <a href="#blog" onClick={(e) => scrollToSection(e, '#blog')}>
              Blog
            </a>
          </nav>

          <div className="mlm-nav-right">
            <a
              className="mlm-btn mlm-btn-pink"
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
            >
              Book Free Demo
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          className="mlm-hero"
          style={{ backgroundImage: `url(${MLM_BRAND.heroBg})` }}
          aria-label="StarchainLab MLM Hero"
        >
          <div className="mlm-wrap">
            <p className="mlm-crumb">
              <a href="/" onClick={(e) => onNavigate(e, '/')}>
                StarchainLab
              </a>{' '}
              / MLM &amp; Network Marketing Software
            </p>
            <h1>Grow Your Network Marketing Business &amp; Team</h1>
            <p className="sub">
              Build authentic distributor relationships, automate Binary, Matrix &amp; Unilevel
              payouts, and scale faster with StarchainLab&apos;s custom MLM &amp; CRM platform.
            </p>
            <div className="ctas">
              <a
                className="mlm-btn mlm-btn-pink"
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
              >
                Start Your Custom Build
              </a>
              <a
                className="mlm-btn mlm-btn-outline"
                href="#features"
                onClick={(e) => scrollToSection(e, '#features')}
              >
                Watch Demo &amp; Features
              </a>
            </div>

            <div className="mlm-pillars">
              {MLM_HERO_PILLARS.map((item, idx) => (
                <div
                  className="mlm-pillar mlm-rise"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={item.title}
                >
                  <div className="mlm-pillar-ico" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Counter Band */}
        <section className="mlm-counter-band">
          <div className="mlm-wrap">
            <h2>150+ Networks &amp; 150,000+ Distributors Powered! 👍❤️</h2>
          </div>
        </section>

        {/* Build a Client / Distributor Base of People Who Trust You */}
        <section className="mlm-trust-sec">
          <div className="mlm-wrap mlm-trust-grid">
            <div className="mlm-trust-img mlm-rise">
              <img
                src={MLM_BRAND.trustImg}
                alt="Build Relationships with StarchainLab MLM & CRM"
                loading="lazy"
              />
            </div>
            <div>
              <h2>Build a Network of People who Trust Your System!</h2>
              <p>
                StarchainLab gives founders and field leaders a transparent back-office, live
                genealogy tree, automated e-wallets, and built-in prospect CRM so nobody ever falls
                through the cracks.
              </p>
              <ul className="mlm-trust-list">
                <li>Real-time PV / BV / CV matching &amp; carry-forward calculation</li>
                <li>Automated PAN/Aadhaar KYC, TDS &amp; GST billing</li>
                <li>Built-in WhatsApp notifications for signups, payouts &amp; ranks</li>
              </ul>
              <a
                className="mlm-btn mlm-btn-pink"
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
              >
                Get a Free Architecture Walkthrough
              </a>
            </div>
          </div>
        </section>

        {/* Feel Confident Banner */}
        <section
          className="mlm-feel-band"
          style={{ backgroundImage: `url(${MLM_BRAND.confidenceBg})` }}
        >
          <div className="mlm-wrap">
            <h2>
              Feel <span className="mlm-rotating-word">{MLM_ROTATING_WORDS[wordIndex]}</span>
              <br />
              and Grow Your Business!
            </h2>
            <p className="mlm-feel-sub">Easy Setup. Stay productive. Amazing Results!</p>
          </div>
        </section>

        {/* Features Spotlight */}
        <section className="mlm-spotlight-sec" id="features">
          <div className="mlm-wrap">
            <div className="mlm-sec-head">
              <h2>Features Spotlight</h2>
              <p>
                Everything your network marketing company needs — engineered cleanly in-house by
                StarchainLab.
              </p>
            </div>
            <div className="mlm-spot-list">
              {MLM_SPOTLIGHT_FEATURES.map((feat) => (
                <article className="mlm-spot-row mlm-rise" key={feat.title}>
                  <div className="mlm-spot-media">
                    <img src={feat.img} alt={feat.title} loading="lazy" />
                  </div>
                  <div className="mlm-spot-body">
                    <h3>{feat.title}</h3>
                    <p>{feat.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Manage Your Business Like a Boss */}
        <section
          className="mlm-boss-band"
          style={{ backgroundImage: `url(${MLM_BRAND.bossBg})` }}
        >
          <div className="mlm-wrap">
            <h2>Manage your business like a boss!</h2>
            <p>
              Control every compensation plan, franchise stockist, payout cycle, and distributor
              leaderboard from one unified StarchainLab command center.
            </p>
            <a
              className="mlm-btn mlm-btn-pink"
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
            >
              Request Live Admin Demo
            </a>
          </div>
        </section>

        {/* How Does It Work */}
        <section className="mlm-how-sec" id="how">
          <div className="mlm-wrap">
            <div className="mlm-sec-head">
              <h2>How Does it Work?</h2>
              <p>Three simple steps from compensation plan blueprint to live network launch.</p>
            </div>
            <div className="mlm-how-grid">
              {MLM_HOW_STEPS.map((st, idx) => (
                <article
                  className="mlm-how-card mlm-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <img src={st.img} alt={st.title} loading="lazy" />
                  <div className="mlm-how-body">
                    <span className="mlm-how-step">Step {st.n}</span>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials & Supported Models */}
        <section className="mlm-testi-sec" id="testimonials">
          <div className="mlm-wrap">
            <div className="mlm-sec-head">
              <h2>What are Network Leaders Saying?</h2>
              <p>Trusted by founders across wellness, direct selling, fintech, and e-commerce.</p>
            </div>
            <div className="mlm-testi-grid">
              {MLM_TESTIMONIALS.map((t, idx) => (
                <article
                  className="mlm-testi-card mlm-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={t.name}
                >
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <div className="mlm-testi-author">
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mlm-badges-wrap">
              <h3>Top Leaders from Over 80+ Network Models Supported</h3>
              <div className="mlm-badges">
                {MLM_NETWORK_BADGES.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Simple Pricing */}
        <section className="mlm-pricing-sec" id="pricing">
          <div className="mlm-wrap">
            <div className="mlm-sec-head">
              <h2>Simple Pricing</h2>
              <p>Own your platform with zero per-distributor SaaS fees.</p>
            </div>
            <div className="mlm-pricing-grid">
              <div className="mlm-price-card mlm-rise">
                <span className="mlm-price-tag">Starter Plan</span>
                <h3>Core MLM Engine</h3>
                <p>
                  Binary, Matrix, or Unilevel software with distributor portal, genealogy tree,
                  e-pin &amp; payout ledger.
                </p>
                <a
                  className="mlm-btn mlm-btn-purple"
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                >
                  Get Starter Quote
                </a>
              </div>

              <div className="mlm-price-card hot mlm-rise" style={{ transitionDelay: '80ms' }}>
                <span className="mlm-price-tag">Most Popular</span>
                <h3>Growth MLM + E-Com</h3>
                <p>
                  Hybrid compensation engine, repurchase store, GST invoicing, KYC, WhatsApp alerts
                  &amp; built-in prospect CRM.
                </p>
                <a
                  className="mlm-btn mlm-btn-pink"
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                >
                  Launch Growth Suite
                </a>
              </div>

              <div className="mlm-price-card mlm-rise" style={{ transitionDelay: '160ms' }}>
                <span className="mlm-price-tag">Enterprise</span>
                <h3>Custom + Mobile Apps</h3>
                <p>
                  Full source-code ownership, native Android/iOS apps, multi-country payouts &amp;
                  Web3/crypto wallet support.
                </p>
                <a
                  className="mlm-btn mlm-btn-purple"
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                >
                  Book Architecture Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Latest from the Blog */}
        <section className="mlm-blog-sec" id="blog">
          <div className="mlm-wrap">
            <div className="mlm-sec-head">
              <h2>Latest from the StarchainLab Blog</h2>
              <p>Practical guides for scaling direct selling teams and automated payout systems.</p>
            </div>
            <div className="mlm-blog-grid">
              {MLM_BLOG_POSTS.map((post, idx) => (
                <article
                  className="mlm-blog-card mlm-rise"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={post.title}
                >
                  <img src={post.img} alt={post.title} loading="lazy" />
                  <div className="mlm-blog-body">
                    <h3>{post.title}</h3>
                    <p>{post.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA + Demo Form */}
        <section
          className="mlm-cta-sec"
          id="book"
          style={{ backgroundImage: `url(${MLM_BRAND.ctaBg})` }}
        >
          <div className="mlm-wrap mlm-cta-grid">
            <div className="mlm-cta-copy">
              <h2>Grow your business with confidence</h2>
              <p>
                Book a free live walkthrough with StarchainLab engineers. We&apos;ll review your
                compensation plan and show you how fast your custom MLM + CRM platform can go live.
              </p>
              <p>
                Call or WhatsApp: <strong>{MLM_BRAND.phone}</strong> · Email:{' '}
                <strong>{MLM_BRAND.email}</strong>
              </p>
            </div>

            <div className="mlm-form-card mlm-rise">
              {!formSent ? (
                <form
                  className="mlm-form"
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
                    <input name="email" type="email" required placeholder="you@company.com" />
                  </label>
                  <label>
                    Network / Brand Name
                    <input name="company" placeholder="Your brand name" />
                  </label>
                  <label className="full">
                    Compensation Plan Type
                    <select name="plan">
                      <option>Binary / Matching Plan</option>
                      <option>Unilevel / Generation Repurchase Plan</option>
                      <option>Forced Matrix / Board Plan</option>
                      <option>Hybrid (Binary + Repurchase + E-Com)</option>
                      <option>Web3 / Crypto MLM Platform</option>
                    </select>
                  </label>
                  <label className="full">
                    Project Details
                    <textarea
                      name="notes"
                      placeholder="Optional: payout cycle, number of levels, mobile app or e-commerce needs"
                    />
                  </label>
                  <button className="mlm-btn mlm-btn-pink" type="submit">
                    Book Free MLM Demo
                  </button>
                </form>
              ) : (
                <div className="mlm-form-ok" role="status" aria-live="polite">
                  <strong>Thanks! StarchainLab received your MLM demo request.</strong> Our team
                  will reach out on WhatsApp/call within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="mlm-footer">
        <div className="mlm-wrap">
          <div className="mlm-fg">
            <div>
              <a className="mlm-brand" href="/" onClick={(e) => onNavigate(e, '/')}>
                <img src={MLM_BRAND.logo} alt={MLM_BRAND.company} className="mlm-logo-img" />
              </a>
              <p style={{ color: '#cbd5e1', fontSize: 14, marginTop: 14, maxWidth: 300 }}>
                Grow your team. Grow your business. Custom MLM software, CRM/ERP, Web3 &amp; growth
                systems engineered in-house.
              </p>
            </div>
            <div>
              <h4>Features</h4>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
                Compensation Engines
              </a>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
                Genealogy &amp; Back-Office
              </a>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
                E-Wallet &amp; Payouts
              </a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')}>
                Pricing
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
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>
                Marketiez Agency
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')}>
                About Us
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href={`tel:${MLM_BRAND.phoneRaw}`}>{MLM_BRAND.phone}</a>
              <a href={`tel:${MLM_BRAND.phoneAltRaw}`}>{MLM_BRAND.phoneAlt}</a>
              <a href={`mailto:${MLM_BRAND.email}`}>{MLM_BRAND.email}</a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')}>
                Book a free demo
              </a>
            </div>
          </div>
          <div className="mlm-fbot">
            <span>© 2026 {MLM_BRAND.company}. All rights reserved.</span>
            <span>{MLM_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
