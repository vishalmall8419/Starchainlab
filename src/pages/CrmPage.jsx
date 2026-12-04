import { useEffect, useState } from 'react';
import {
  CRM_BRAND,
  CRM_ECOSYSTEM_TILES,
  CRM_FAQS,
  CRM_INDUSTRIES,
  CRM_PACKS,
  CRM_PAINS,
  CRM_STEPS,
  CRM_SYSTEMS,
  CRM_TIERS,
} from '../data/crmData';
import '../styles/crm-page.css';

export function CrmPage({ onNavigate }) {
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab CRM | Custom CRM, ERP, WhatsApp & POS Suite';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.crm-page .crm-rise'));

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

    const steps4 = document.querySelector('.crm-page .crm-steps4');
    const navEl = document.querySelector('.crm-page .crm-nav');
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
    <div className="crm-page">
      <header className="crm-nav">
        <div className="wrap crm-nav-in">
          <a
            className="crm-brand"
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={CRM_BRAND.company}
          >
            <img src={CRM_BRAND.logo} alt={CRM_BRAND.company} className="crm-logo-img" />
          </a>

          <nav className="crm-nav-links" aria-label="CRM sections">
            <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')}>
              [ MODULES ]
            </a>
            <a href="#industries" onClick={(e) => scrollToSection(e, '#industries')}>
              [ INDUSTRIES ]
            </a>
            <a href="#os" onClick={(e) => scrollToSection(e, '#os')}>
              [ PLANS ]
            </a>
            <a href="#faq" onClick={(e) => scrollToSection(e, '#faq')}>
              [ FAQ ]
            </a>
          </nav>

          <div className="crm-nav-right">
            <a className="crm-nav-cta-pill" href="#book" onClick={(e) => scrollToSection(e, '#book')}>
              Speak with us <span>·&gt;</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="crm-svh" aria-label="StarchainLab CRM Hero">
          <div className="wrap">
            <div className="crm-hero-top">
              <div className="crm-hero-headline">
                <div className="crm-hl-row crm-hl-1">
                  <span className="crm-word">
                    P
                    <span className="crm-star-o" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                      </svg>
                    </span>
                    WERFUL
                  </span>
                  <span className="crm-word">CRM</span>
                </div>
                <div className="crm-hl-row crm-hl-2">
                  <span className="crm-word">
                    S
                    <span className="crm-star-o" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                      </svg>
                    </span>
                    LUTI
                    <span className="crm-star-o" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                      </svg>
                    </span>
                    NS
                  </span>
                  <span className="crm-word">
                    F
                    <span className="crm-star-o" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                      </svg>
                    </span>
                    R
                  </span>
                </div>
                <div className="crm-hl-row crm-hl-3">
                  <span className="crm-word">
                    GR
                    <span className="crm-star-o" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                      </svg>
                    </span>
                    WING
                  </span>
                  <span className="crm-avatar-stack" aria-hidden="true">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      alt=""
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      alt=""
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                      alt=""
                    />
                  </span>
                  <span className="crm-word">BUSINESS</span>
                </div>
              </div>

              <p className="crm-hero-side-note">
                CRM built to connect with every customer and prospect — track WhatsApp chats,
                Meta leads, GST billing, and team follow-ups in one place.
              </p>
            </div>

            <div className="crm-hero-stage">
              <div className="crm-float-mini" aria-hidden="true">
                <div className="crm-mini-ico purple">◈</div>
                <small>Total Customers</small>
                <strong>$4,562</strong>
                <div className="crm-mini-foot">
                  <span>+12%</span> 28 days
                </div>
                <div className="crm-mini-bars purple">
                  <i style={{ height: '42%' }} />
                  <i style={{ height: '65%' }} />
                  <i style={{ height: '55%' }} />
                  <i style={{ height: '82%' }} />
                  <i style={{ height: '70%' }} />
                </div>
              </div>

              <div className="crm-dash-window" aria-label="StarchainLab CRM Dashboard Preview">
                <aside className="crm-dash-rail" aria-hidden="true">
                  <div className="crm-rail-logo">◆</div>
                  <div className="crm-rail-nav">
                    <span className="active">⊞</span>
                    <span>◫</span>
                    <span>◷</span>
                    <span>◎</span>
                  </div>
                </aside>

                <div className="crm-dash-main">
                  <div className="crm-dash-header">
                    <div>
                      <strong>CRM Dashboard</strong>
                      <small>Welcome back, StarchainLab</small>
                    </div>
                    <div className="crm-dash-tools">
                      <div className="crm-dash-search">
                        <span>🔍 Search...</span>
                        <kbd>⌘ K</kbd>
                      </div>
                      <div className="crm-dash-bell">🔔</div>
                    </div>
                  </div>

                  <div className="crm-dash-cards">
                    <div className="crm-dash-kpi">
                      <div className="crm-mini-ico purple">◈</div>
                      <small>Total Customers</small>
                      <strong>4,562</strong>
                      <div className="crm-dash-kpi-foot">
                        <div>
                          <span>+12%</span> 28 days
                        </div>
                        <div className="crm-mini-bars purple">
                          <i style={{ height: '40%' }} />
                          <i style={{ height: '62%' }} />
                          <i style={{ height: '50%' }} />
                          <i style={{ height: '84%' }} />
                          <i style={{ height: '74%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="crm-dash-kpi">
                      <div className="crm-mini-ico blue">🛍</div>
                      <small>Total Revenue</small>
                      <strong>₹56.1L</strong>
                      <div className="crm-dash-kpi-foot">
                        <div>
                          <span>+25%</span> This month
                        </div>
                        <div className="crm-mini-bars blue">
                          <i style={{ height: '35%' }} />
                          <i style={{ height: '58%' }} />
                          <i style={{ height: '75%' }} />
                          <i style={{ height: '90%' }} />
                          <i style={{ height: '68%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="crm-dash-kpi">
                      <div className="crm-mini-ico peach">◫</div>
                      <small>Total Deals</small>
                      <strong>2,543</strong>
                      <div className="crm-dash-kpi-foot">
                        <div>
                          <span>+19%</span> This month
                        </div>
                        <div className="crm-mini-bars peach">
                          <i style={{ height: '38%' }} />
                          <i style={{ height: '52%' }} />
                          <i style={{ height: '66%' }} />
                          <i style={{ height: '78%' }} />
                          <i style={{ height: '92%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="crm-dash-donut-card">
                      <div className="crm-donut-head">
                        <span>Leads by Source</span>
                        <span>•••</span>
                      </div>
                      <div className="crm-donut-wrap">
                        <svg viewBox="0 0 120 120" className="crm-donut-svg" aria-hidden="true">
                          <circle cx="60" cy="60" r="42" fill="none" stroke="#f1f5f9" strokeWidth="18" />
                          <circle
                            cx="60"
                            cy="60"
                            r="42"
                            fill="none"
                            stroke="#6d5dfc"
                            strokeWidth="18"
                            strokeDasharray="110 264"
                            strokeDashoffset="0"
                            transform="rotate(-90 60 60)"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="42"
                            fill="none"
                            stroke="#ffa8d5"
                            strokeWidth="18"
                            strokeDasharray="80 264"
                            strokeDashoffset="-110"
                            transform="rotate(-90 60 60)"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="42"
                            fill="none"
                            stroke="#fde08d"
                            strokeWidth="18"
                            strokeDasharray="74 264"
                            strokeDashoffset="-190"
                            transform="rotate(-90 60 60)"
                          />
                        </svg>
                        <div className="crm-donut-center">
                          <small>Total</small>
                          <strong>4,145</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section className="crm-painx">
          <div className="wrap">
            <span className="kick">Why Custom CRM</span>
            <h2>
              Generic CRMs force your team
              <br />
              <em className="g">into rigid monthly seats.</em>
            </h2>
            <p className="lede">
              Growing businesses outgrow spreadsheets and per-user SaaS tools fast. StarchainLab
              engineers your exact sales, inventory, and billing workflow in one unified platform.
            </p>
            <div className="crm-plist">
              {CRM_PAINS.map((p, idx) => (
                <div
                  className="crm-pl crm-rise"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  key={p.n}
                >
                  <span className="pn">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="crm-compare-strip">
              <div className="crm-cmp-card crm-rise">
                <h4>Typical SaaS CRMs (Zoho / HubSpot)</h4>
                <ul>
                  <li>✕ ₹1,200 – ₹3,500 per user every single month</li>
                  <li>✕ Rigid fields that don&apos;t match your Indian GST/POS flow</li>
                  <li>✕ Extra add-on charges for WhatsApp, workflows &amp; APIs</li>
                </ul>
              </div>
              <div className="crm-cmp-card win crm-rise" style={{ transitionDelay: '90ms' }}>
                <h4>StarchainLab Custom CRM + ERP</h4>
                <ul>
                  <li>✓ ₹0 per-seat fees — add 10 or 1,000 staff freely</li>
                  <li>✓ Built around your exact sales, stock &amp; approval workflow</li>
                  <li>✓ 100% source-code ownership on your own cloud</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="crm-how dark" id="how">
          <div className="wrap">
            <span className="kick">How we deploy</span>
            <h2>
              From scattered sheets to
              <br />
              <em className="g">one live command center.</em>
            </h2>
            <ol className="crm-steps4">
              {CRM_STEPS.map((st, idx) => (
                <li
                  key={st.n}
                  className="crm-rise"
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

        <div className="crm-oswrap">
          <div className="wrap">
            <a className="crm-osbar" href="#book" onClick={(e) => scrollToSection(e, '#book')}>
              <span>
                <b>ZERO SEAT FEES</b>Scale to 10 or 10,000 team members on your own cloud with full
                source ownership.
              </span>
              <i>Request Live Walkthrough →</i>
            </a>
          </div>
        </div>

        {/* 5 Core CRM Systems */}
        <section className="crm-bests-sec" id="modules">
          <div className="wrap">
            <span className="kick">Core CRM Architecture</span>
            <h2>
              Five engines that run
              <br />
              <em className="g">sales, stock &amp; billing.</em>
            </h2>
            <p className="lede">
              Every module is built in-house by StarchainLab engineers and tailored to your exact
              roles, branches, and revenue model.
            </p>

            <div className="crm-bests">
              {CRM_SYSTEMS.map((item, sysIdx) => {
                const mockRows = [
                  [
                    ['Lead #1042 · Meta Ad', 'Assigned: Priya', 'New'],
                    ['Lead #1041 · Website', 'Follow-up 2:30 PM', 'Hot'],
                    ['Lead #1039 · WhatsApp', 'Proposal Sent', 'Won'],
                  ],
                  [
                    ['WhatsApp Cloud API', 'Auto-Reply < 4s', 'Live'],
                    ['Meta Lead Form Webhook', 'Zero CSV Exports', 'Synced'],
                    ['Click-to-Call Log', 'Recording + Notes', 'Active'],
                  ],
                  [
                    ['Warehouse A · SKU-204', '420 Units Left', 'In Stock'],
                    ['GST Invoice #INV-882', '₹1,45,000 · Paid', 'Cleared'],
                    ['Branch POS · Indore', 'Real-Time Sync', 'Online'],
                  ],
                  [
                    ['Super-Admin', 'Full Audit + Billing', 'Root'],
                    ['Branch Manager', 'Team + Stock View', 'Scoped'],
                    ['Sales Executive', 'Assigned Leads Only', 'Masked'],
                  ],
                  [
                    ['Meta Ads ROI', '4.8x ROAS · 312 Leads', '+34%'],
                    ['Sales Rep Close Rate', '26.4% Avg Conversion', 'Top'],
                    ['Weekly Revenue', '₹14.8L Collected', 'Live'],
                  ],
                ][sysIdx] || [];

                return (
                  <article
                    key={item.num}
                    className={`crm-best crm-rise${item.dark ? ' n' : ''}`}
                  >
                    <div className="fm">
                      <div className="crm-mockup-box">
                        <div className="crm-mockup-head">
                          <span>{item.num}</span>
                          <span>LIVE MODULE</span>
                        </div>
                        <div className="crm-mockup-rows">
                          {mockRows.map(([title, sub, badge]) => (
                            <div className="crm-mockup-row" key={title}>
                              <div>
                                <b>{title}</b>
                                <div style={{ fontSize: 11.5, color: '#9fb0c3' }}>{sub}</div>
                              </div>
                              <span
                                className={`crm-mockup-badge${
                                  badge === 'Won' ||
                                  badge === 'Live' ||
                                  badge === 'Cleared' ||
                                  badge === 'Online'
                                    ? ' ok'
                                    : ''
                                }`}
                              >
                                {badge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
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
                          Book Module Demo →
                        </a>
                        <a
                          className="btn out"
                          href="#os"
                          onClick={(e) => scrollToSection(e, '#os')}
                        >
                          Compare Plans
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="crm-industries-sec dark" id="industries">
          <div className="wrap">
            <span className="kick">Built For Your Vertical</span>
            <h2>
              Tailored CRM workflows
              <br />
              <em className="g">across 6 core industries.</em>
            </h2>
            <p className="lede">
              Whether you manage site visits, clinic queues, student admissions, or multi-branch
              retail stock, your CRM speaks your team&apos;s exact language.
            </p>

            <div className="crm-ind-grid">
              {CRM_INDUSTRIES.map((ind, idx) => (
                <article
                  className="crm-ind-card crm-rise"
                  style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                  key={ind.title}
                >
                  <img src={ind.img} alt={ind.title} loading="lazy" />
                  <span className="crm-ind-tag">{ind.tag}</span>
                  <h3>{ind.title}</h3>
                  <p>{ind.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Modular Packs */}
        <section className="crm-packs-sec" id="packs">
          <div className="wrap">
            <span className="kick">Modular CRM Packs</span>
            <h2>
              Pick the modules.
              <br />
              <em className="g">Own the entire stack.</em>
            </h2>
            <p className="lede">
              Start with lead management today and snap on WhatsApp automation, GST billing, or
              field-sales tracking whenever you scale.
            </p>
          </div>

          <div className="crm-ticker" aria-hidden="true">
            <div className="crm-ticker-track">
              {[
                'Lead Pipeline',
                'WhatsApp API',
                'GST Invoicing',
                'Role Permissions',
                'Multi-Branch ERP',
                'Live Analytics',
                'Lead Pipeline',
                'WhatsApp API',
                'GST Invoicing',
                'Role Permissions',
                'Multi-Branch ERP',
                'Live Analytics',
              ].map((label, idx) => (
                <span key={`${label}-${idx}`}>{label}</span>
              ))}
            </div>
          </div>

          <div className="wrap">
            <div className="crm-shop">
              {CRM_PACKS.map((pk) => (
                <div className="crm-sk crm-rise" key={pk.n}>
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
                      Get {pk.badge} →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deployment Plans */}
        <section className="crm-os dark" id="os">
          <div className="wrap crm-osg">
            <div>
              <span className="kick">Deployment Models</span>
              <h2>
                Built for 10 users
                <br />
                <em className="g">or 10,000+ branches.</em>
              </h2>
              <p className="lede">
                Choose the CRM package that matches your team today — upgrade anytime with zero
                vendor lock-in.
              </p>
            </div>
            <div className="crm-tiers">
              {CRM_TIERS.map((tier, idx) => (
                <div
                  className={`crm-tier crm-rise${tier.hot ? ' hot' : ''}`}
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
        <section className="crm-faq" id="faq">
          <div className="wrap crm-faqg">
            <div>
              <span className="kick">FAQ</span>
              <h2>
                Questions before
                <br />
                we build.
              </h2>
              <p className="lede">
                Need a custom ERP or migration plan? Email{' '}
                <a href={`mailto:${CRM_BRAND.email}`} style={{ color: 'var(--crm-bl)' }}>
                  {CRM_BRAND.email}
                </a>{' '}
                or call {CRM_BRAND.phone}.
              </p>
            </div>
            <div className="crm-faql">
              {CRM_FAQS.map((f, idx) => (
                <details
                  key={f.q}
                  className="crm-rise"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Book Demo Form */}
        <section id="book" className="pad">
          <div className="wrap bookg">
            <div>
              <span className="kick">Free Architecture Demo</span>
              <h2>
                See your custom CRM
                <br />
                <em className="g">before you commit.</em>
              </h2>
              <p className="lede">
                Book a 20-minute live walkthrough with StarchainLab engineers. We&apos;ll map your
                pipeline, roles, and integrations and give you a clear build roadmap.
              </p>
              <ul className="book-bullets">
                <li>100% custom-owned code &amp; database</li>
                <li>Zero per-seat SaaS subscription fees</li>
                <li>Live demo with senior product engineers</li>
              </ul>
              <p className="callline" style={{ marginTop: 14 }}>
                <span>
                  Call or WhatsApp{' '}
                  <a href={`tel:${CRM_BRAND.phoneRaw}`}>{CRM_BRAND.phone}</a>
                </span>
              </p>
              <p style={{ fontWeight: 600 }}>
                Or email{' '}
                <a href={`mailto:${CRM_BRAND.email}`} style={{ color: 'var(--crm-bl)' }}>
                  {CRM_BRAND.email}
                </a>
              </p>
            </div>

            <div className="leadbox crm-rise">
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
                      Work email
                      <input name="email" type="email" required placeholder="you@company.com" />
                    </label>
                    <label>
                      Company / Team size
                      <input name="company" placeholder="e.g. Acme Realty · 25 users" />
                    </label>
                    <label className="full">
                      What CRM modules do you need?
                      <select name="module">
                        <option>Lead Pipeline + WhatsApp &amp; Meta Sync</option>
                        <option>Full CRM + Inventory ERP + GST POS</option>
                        <option>Role-Based Admin / HR / Branch Portal</option>
                        <option>Migration from Zoho / HubSpot / Excel</option>
                        <option>Custom Enterprise Architecture</option>
                      </select>
                    </label>
                    <label className="full">
                      Anything we should know?
                      <textarea
                        name="notes"
                        placeholder="Optional: your industry, current tools, or launch timeline"
                      />
                    </label>
                    <button className="btn cy" type="submit">
                      Book Free CRM Demo →
                    </button>
                  </form>
                ) : (
                  <div className="fmsg ok" role="status" aria-live="polite">
                    <strong>Thanks! StarchainLab received your CRM demo request.</strong> Our
                    product team will reach out on WhatsApp/call within 24 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem Tiles */}
        <section className="crm-tiles-sec">
          <div className="wrap">
            <span className="kick">More from StarchainLab</span>
            <h2>
              Engineering &amp; growth
              <br />
              <em className="g">under one roof.</em>
            </h2>
            <div className="crm-service-tiles">
              {CRM_ECOSYSTEM_TILES.map((t) => (
                <a
                  key={t.title}
                  className="crm-stile"
                  href={t.href}
                  onClick={(e) => onNavigate(e, t.href)}
                >
                  <img src={t.img} alt={t.title} loading="lazy" />
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="crm-footer">
        <div className="wrap">
          <div className="crm-fg">
            <div>
              <a
                className="crm-brand"
                href="/"
                onClick={(e) => onNavigate(e, '/')}
              >
                <img src={CRM_BRAND.logo} alt={CRM_BRAND.company} className="crm-logo-img" />
              </a>
              <p style={{ color: '#94a3b8', fontSize: 14.5, marginTop: 14, maxWidth: 320 }}>
                Custom CRM, ERP, POS, Web3, trading bots, and digital growth systems engineered
                100% in-house.
              </p>
            </div>
            <div>
              <h4>CRM Modules</h4>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')}>
                Visual Lead Pipeline
              </a>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')}>
                WhatsApp &amp; Meta Sync
              </a>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')}>
                Inventory &amp; GST POS
              </a>
              <a href="#industries" onClick={(e) => scrollToSection(e, '#industries')}>
                Industry Solutions
              </a>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')}>
                StarchainLab Home
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')}>
                About Us
              </a>
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>
                Marketiez Agency
              </a>
              <a href="#faq" onClick={(e) => scrollToSection(e, '#faq')}>
                FAQ
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href={`tel:${CRM_BRAND.phoneRaw}`}>{CRM_BRAND.phone}</a>
              <a href={`tel:${CRM_BRAND.phoneAltRaw}`}>{CRM_BRAND.phoneAlt}</a>
              <a href={`mailto:${CRM_BRAND.email}`}>{CRM_BRAND.email}</a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')}>
                Book a free demo
              </a>
            </div>
          </div>
          <div className="crm-fbot">
            <span>© 2026 {CRM_BRAND.company}. All rights reserved.</span>
            <span>{CRM_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
