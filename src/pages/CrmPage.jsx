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

const STAR_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="block h-[56%] w-[56%]">
    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
  </svg>
);

export function CrmPage({ onNavigate }) {
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab CRM | Custom CRM, ERP, WhatsApp & POS Suite';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.crm-page .rise-el'));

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
    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const h = window.innerHeight || 800;
      if (steps4) {
        const rect = steps4.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (h * 0.9 - rect.top) / (h * 0.55)));
        steps4.style.setProperty('--sl', `${(prefersReduced ? 1 : progress) * 100}%`);
      }
      setNavSolid(window.scrollY > 40);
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
    <div
      className="crm-page min-h-screen overflow-x-clip bg-white text-[#0b0f14]"
      style={{ fontFamily: 'var(--b)' }}
    >
      {/* Transparent -> Dark Animated Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-60 border-b transition-all duration-300 ${
          navSolid
            ? 'border-white/10 bg-[#0f101a]/95 backdrop-blur-md shadow-[0_12px_34px_-18px_rgba(0,0,0,0.78)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] w-[min(1220px,100%-36px)] items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={CRM_BRAND.company}
            className="inline-flex items-center"
          >
            <img
              src={CRM_BRAND.logo}
              alt={CRM_BRAND.company}
              className={`block h-[34px] w-auto transition-all duration-300 ${
                navSolid ? 'brightness-0 invert' : 'brightness-0'
              }`}
            />
          </a>

          <nav className="hidden md:flex items-center gap-5.5" aria-label="CRM sections">
            {[
              ['#modules', '[ MODULES ]'],
              ['#industries', '[ INDUSTRIES ]'],
              ['#os', '[ PLANS ]'],
              ['#faq', '[ FAQ ]'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToSection(e, href)}
                className={`text-[13.5px] font-semibold no-underline transition-colors ${
                  navSolid
                    ? 'text-[#dbe4ef] hover:text-[#7c69ef]'
                    : 'text-[#0b0f14] hover:text-[#4f9cff]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#book"
            onClick={(e) => scrollToSection(e, '#book')}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-[0.06em] no-underline transition-all ${
              navSolid
                ? 'border-[#7c69ef] bg-[#7c69ef]/10 text-[#7c69ef] hover:bg-[#7c69ef] hover:text-white'
                : 'border-[#0b0f14] bg-white/75 text-[#0b0f14] hover:bg-[#0b0f14] hover:text-white'
            }`}
          >
            START FOR FREE <span>·&gt;</span>
          </a>
        </div>
      </header>

      <main>
        {/* Trioli-Style Hero */}
        <section
          className="relative overflow-hidden bg-white pt-[114px]"
          style={{
            backgroundImage:
              'radial-gradient(45% 45% at 15% 75%, rgba(210,206,255,0.45), transparent 70%), radial-gradient(50% 50% at 85% 65%, rgba(198,228,255,0.55), transparent 70%), linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 100% 100%, 54px 54px, 54px 54px',
          }}
          aria-label="StarchainLab CRM Hero"
        >
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_240px]">
              <div className="grid gap-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                <div className="flex flex-wrap items-center gap-[0.24em] text-[clamp(34px,4.9vw,66px)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#0b0f14]">
                  <span className="inline-flex items-center">
                    P
                    <span
                      className="mx-[0.02em] inline-grid h-[0.78em] w-[0.78em] flex-none -translate-y-[0.03em] place-items-center rounded-full border-[0.125em] border-[#0b0f14] text-[#0b0f14]"
                      aria-hidden="true"
                    >
                      {STAR_SVG}
                    </span>
                    WERFUL
                  </span>
                  <span>CRM</span>
                </div>
                <div className="flex flex-wrap items-center gap-[0.24em] text-[clamp(34px,4.9vw,66px)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#0b0f14] lg:pl-[clamp(0px,14vw,200px)]">
                  <span className="inline-flex items-center">
                    S
                    <span
                      className="mx-[0.02em] inline-grid h-[0.78em] w-[0.78em] flex-none -translate-y-[0.03em] place-items-center rounded-full border-[0.125em] border-[#0b0f14] text-[#0b0f14]"
                      aria-hidden="true"
                    >
                      {STAR_SVG}
                    </span>
                    LUTI
                    <span
                      className="mx-[0.02em] inline-grid h-[0.78em] w-[0.78em] flex-none -translate-y-[0.03em] place-items-center rounded-full border-[0.125em] border-[#0b0f14] text-[#0b0f14]"
                      aria-hidden="true"
                    >
                      {STAR_SVG}
                    </span>
                    NS
                  </span>
                  <span className="inline-flex items-center">
                    F
                    <span
                      className="mx-[0.02em] inline-grid h-[0.78em] w-[0.78em] flex-none -translate-y-[0.03em] place-items-center rounded-full border-[0.125em] border-[#0b0f14] text-[#0b0f14]"
                      aria-hidden="true"
                    >
                      {STAR_SVG}
                    </span>
                    R
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-[0.24em] text-[clamp(34px,4.9vw,66px)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#0b0f14] lg:pl-[clamp(0px,10vw,140px)]">
                  <span className="inline-flex items-center">
                    GR
                    <span
                      className="mx-[0.02em] inline-grid h-[0.78em] w-[0.78em] flex-none -translate-y-[0.03em] place-items-center rounded-full border-[0.125em] border-[#0b0f14] text-[#0b0f14]"
                      aria-hidden="true"
                    >
                      {STAR_SVG}
                    </span>
                    WING
                  </span>
                  <span className="mx-1 inline-flex items-center" aria-hidden="true">
                    {[
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
                      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
                    ].map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        className={`h-[clamp(36px,4.2vw,54px)] w-[clamp(36px,4.2vw,54px)] rounded-full border-2 border-white object-cover shadow-md ${
                          i > 0 ? '-ml-2.5' : ''
                        }`}
                      />
                    ))}
                  </span>
                  <span>BUSINESS</span>
                </div>
              </div>

              <p className="pt-2 text-left text-[13.5px] leading-[1.55] text-slate-600 lg:text-right">
                StarchainLab builds &amp; provides custom CRM, ERP, WhatsApp automation, and GST
                POS systems — zero per-seat SaaS fees.
              </p>
            </div>

            <div className="relative mt-[clamp(30px,4.5vw,52px)]">
              <div
                className="hidden lg:block absolute -top-7 -left-4.5 z-4 w-[170px] -rotate-10 rounded-2xl border border-slate-900/8 bg-white/96 p-3.5 shadow-[0_24px_48px_-18px_rgba(109,93,252,0.3)]"
                aria-hidden="true"
              >
                <div className="grid h-7.5 w-7.5 place-items-center rounded-[9px] bg-[#7c69ef] text-[13px] text-white">
                  ◈
                </div>
                <small className="mt-2 block text-[10.5px] text-slate-500">Total Customers</small>
                <strong className="mt-0.5 mb-1 block text-xl font-extrabold text-[#0b0f14]">
                  4,562
                </strong>
                <div className="text-[10px] text-slate-500">
                  <span className="font-bold text-emerald-500">+12%</span> 28 days
                </div>
                <div className="mt-2 flex h-6 items-end gap-[3px]">
                  {['42%', '65%', '55%', '82%', '70%'].map((h, i) => (
                    <i key={i} className="block w-1.5 rounded bg-[#a799ff]" style={{ height: h }} />
                  ))}
                </div>
              </div>

              <div
                className="mx-auto grid w-[min(940px,100%)] grid-cols-1 gap-5 rounded-t-[26px] border-[6px] border-b-0 border-white/90 bg-white/86 p-4 sm:grid-cols-[54px_1fr] sm:px-6 sm:pt-5 sm:pb-7 shadow-[0_34px_90px_-24px_rgba(109,93,252,0.28)] backdrop-blur-lg"
                aria-label="StarchainLab CRM Dashboard Preview"
              >
                <aside className="hidden sm:flex flex-col items-center gap-3.5" aria-hidden="true">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[#0b0f14] text-base text-white">
                    ◆
                  </div>
                  <div className="grid justify-items-center gap-3.5 rounded-full bg-[#0b0f14] px-[7px] py-2.5 text-sm text-slate-400">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0b0f14]">
                      ⊞
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full">◫</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full">◷</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full">◎</span>
                  </div>
                </aside>

                <div className="min-w-0">
                  <div className="mb-4.5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <strong className="block text-[19px] font-bold text-[#0b0f14]">
                        CRM Dashboard
                      </strong>
                      <small className="text-xs text-slate-500">Welcome back, StarchainLab</small>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center justify-between gap-7 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500">
                        <span>🔍 Search...</span>
                        <kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                          ⌘ K
                        </kbd>
                      </div>
                      <div className="grid h-8.5 w-8.5 place-items-center rounded-full border border-slate-200 bg-white text-sm">
                        🔔
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.15fr]">
                    {[
                      ['purple', '◈', 'Total Customers', '4,562', '+12%', '28 days', '#7c69ef', '#a799ff'],
                      ['blue', '🛍', 'Total Revenue', '₹56.1L', '+25%', 'This month', '#4f9cff', '#93c5fd'],
                      ['peach', '◫', 'Total Deals', '2,543', '+19%', 'This month', '#f59e7a', '#fdba9a'],
                    ].map(([, ico, label, val, pct, sub, bg, bar]) => (
                      <div
                        key={label}
                        className="rounded-[18px] border border-slate-100 bg-white p-4 shadow-[0_12px_26px_-18px_rgba(15,23,42,0.16)]"
                      >
                        <div
                          className="grid h-7.5 w-7.5 place-items-center rounded-[9px] text-[13px] text-white"
                          style={{ background: bg }}
                        >
                          {ico}
                        </div>
                        <small className="mt-3 block text-[11.5px] text-slate-500">{label}</small>
                        <strong className="mt-1 mb-2 block text-[26px] font-extrabold text-[#0b0f14]">
                          {val}
                        </strong>
                        <div className="flex items-end justify-between gap-2 text-[11px] text-slate-500">
                          <div>
                            <span className="font-bold text-emerald-500">{pct}</span> {sub}
                          </div>
                          <div className="flex h-6 items-end gap-[3px]">
                            {['40%', '62%', '50%', '84%', '74%'].map((h, i) => (
                              <i
                                key={i}
                                className="block w-1.5 rounded"
                                style={{ height: h, background: bar }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="rounded-[18px] border border-slate-100 bg-white p-4 shadow-[0_12px_26px_-18px_rgba(15,23,42,0.16)]">
                      <div className="mb-2.5 flex justify-between text-[12.5px] font-bold text-[#0b0f14]">
                        <span>Leads by Source</span>
                        <span>•••</span>
                      </div>
                      <div className="relative mx-auto h-[116px] w-[116px]">
                        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
                          <circle cx="60" cy="60" r="42" fill="none" stroke="#f1f5f9" strokeWidth="18" />
                          <circle cx="60" cy="60" r="42" fill="none" stroke="#6d5dfc" strokeWidth="18" strokeDasharray="110 264" strokeDashoffset="0" transform="rotate(-90 60 60)" />
                          <circle cx="60" cy="60" r="42" fill="none" stroke="#ffa8d5" strokeWidth="18" strokeDasharray="80 264" strokeDashoffset="-110" transform="rotate(-90 60 60)" />
                          <circle cx="60" cy="60" r="42" fill="none" stroke="#fde08d" strokeWidth="18" strokeDasharray="74 264" strokeDashoffset="-190" transform="rotate(-90 60 60)" />
                        </svg>
                        <div className="absolute inset-0 grid place-content-center text-center">
                          <small className="text-[10px] text-slate-500">Total</small>
                          <strong className="text-[17px] font-extrabold text-[#0b0f14]">4,145</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points + Comparison */}
        <section className="border-t border-[#6d5dfc]/12 bg-[#f7f7fc] py-[clamp(72px,9vw,118px)] text-[#0b0f14]">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Why Custom CRM
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] tracking-[0.01em] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Generic CRMs force your team
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                into rigid monthly seats.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
              StarchainLab designs and delivers custom CRM, ERP &amp; POS software tailored to your
              exact sales pipeline, inventory, and billing workflow.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4.5 md:grid-cols-3">
              {CRM_PAINS.map((p, idx) => (
                <div
                  className="rise-el rounded-[18px] border border-slate-900/8 bg-white px-6 py-7 shadow-[0_18px_40px_-24px_rgba(109,93,252,0.18)]"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  key={p.n}
                >
                  <span className="mb-3.5 block text-xs font-bold tracking-[0.16em] text-[#7c69ef]">
                    {p.n}
                  </span>
                  <h3
                    className="mb-2.5 text-[clamp(24px,2.3vw,32px)] uppercase"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.55] text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8.5 grid grid-cols-1 gap-4.5 lg:grid-cols-2">
              <div className="rise-el rounded-[18px] border border-slate-900/8 bg-white p-6.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.12)]">
                <h4 className="mb-3 text-[22px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                  Typical SaaS CRMs (Zoho / HubSpot)
                </h4>
                <ul className="grid gap-2 text-[14.5px] text-slate-600">
                  <li>✕ ₹1,200 – ₹3,500 per user every single month</li>
                  <li>✕ Rigid fields that don&apos;t match your Indian GST/POS flow</li>
                  <li>✕ Extra add-on charges for WhatsApp, workflows &amp; APIs</li>
                </ul>
              </div>
              <div
                className="rise-el rounded-[18px] border border-[#6d5dfc]/35 p-6.5 text-white"
                style={{
                  background: 'linear-gradient(160deg, #141628 0%, #1d2140 100%)',
                  transitionDelay: '90ms',
                }}
              >
                <h4 className="mb-3 text-[22px] text-white uppercase" style={{ fontFamily: 'var(--d)' }}>
                  StarchainLab Custom CRM + ERP
                </h4>
                <ul className="grid gap-2 text-[14.5px] text-slate-200">
                  <li>✓ ₹0 per-seat fees — add 10 or 1,000 staff freely</li>
                  <li>✓ Built around your exact sales, stock &amp; approval workflow</li>
                  <li>✓ 100% source-code ownership on your own cloud</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-[#141628] py-[clamp(72px,9vw,118px)] text-white" id="how">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#7c69ef] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> How we deploy
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              From scattered sheets to
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                one live command center.
              </em>
            </h2>
            <ol className="crm-steps4 relative mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {CRM_STEPS.map((st, idx) => (
                <li
                  key={st.n}
                  className="rise-el border-t border-white/18 pt-5"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <b className="mb-3 block text-[13px] text-[#7c69ef]">{st.n}</b>
                  <h3 className="mb-2 text-[26px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {st.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#c3cfdc]">{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="bg-[#0f101a] pt-5.5 pb-14">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <a
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#7c69ef]/35 px-6.5 py-5 text-white no-underline"
              style={{
                background: 'linear-gradient(100deg, rgba(124,105,239,0.16), rgba(79,156,255,0.16))',
              }}
            >
              <span>
                <b className="mr-2.5 text-[#7c69ef]">ZERO SEAT FEES</b>Scale to 10 or 10,000 team
                members on your own cloud with full source ownership.
              </span>
              <i className="font-bold not-italic text-[#7c69ef]">Request Live Walkthrough →</i>
            </a>
          </div>
        </div>

        {/* 5 Core CRM Systems */}
        <section className="bg-white py-[clamp(72px,9vw,118px)]" id="modules">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Core CRM Architecture
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Five engines that run
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                sales, stock &amp; billing.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
              Every module is built in-house by StarchainLab engineers and tailored to your exact
              roles, branches, and revenue model.
            </p>

            <div className="mt-10 grid gap-[clamp(22px,3vw,38px)]">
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
                    className={`rise-el grid grid-cols-1 overflow-hidden rounded-[22px] border lg:grid-cols-[1fr_1.05fr] ${
                      item.dark
                        ? 'border-transparent text-white shadow-[0_30px_80px_-50px_rgba(6,17,28,0.4)]'
                        : 'border-slate-900/10 bg-[#f7f7fc] shadow-[0_30px_80px_-50px_rgba(6,17,28,0.4)]'
                    }`}
                    style={
                      item.dark
                        ? { background: 'linear-gradient(160deg, #07121f, #102a4e)' }
                        : undefined
                    }
                  >
                    <div
                      className={`grid min-h-[380px] place-items-center p-6 ${
                        sysIdx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                      style={{ background: 'linear-gradient(160deg, #07121f, #0f2a4d)' }}
                    >
                      <div className="w-[min(86%,410px)] rounded-2xl border border-[#7c69ef]/35 bg-[#0b1626] p-4.5 text-white shadow-[0_32px_64px_-24px_rgba(0,0,0,0.75)]">
                        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-bold text-[#7c69ef] uppercase">
                          <span>{item.num}</span>
                          <span>LIVE MODULE</span>
                        </div>
                        <div className="grid gap-2.5">
                          {mockRows.map(([title, sub, badge]) => (
                            <div
                              className="flex items-center justify-between gap-2.5 rounded-[10px] border border-white/8 bg-white/5 px-3 py-2.5 text-[13px]"
                              key={title}
                            >
                              <div>
                                <b className="font-semibold text-white">{title}</b>
                                <div className="text-[11.5px] text-slate-300">{sub}</div>
                              </div>
                              <span
                                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                                  ['Won', 'Live', 'Cleared', 'Online'].includes(badge)
                                    ? 'bg-emerald-400/16 text-emerald-400'
                                    : 'bg-[#7c69ef]/20 text-[#a5b4fc]'
                                }`}
                              >
                                {badge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-[clamp(24px,4vw,52px)]">
                      <div
                        className={`mb-3.5 text-[13px] font-semibold tracking-[0.14em] ${
                          item.dark ? 'text-[#7c69ef]' : 'text-[#4f9cff]'
                        }`}
                      >
                        {item.num}
                      </div>
                      <h3
                        className="text-[clamp(32px,4vw,56px)] uppercase"
                        style={{ fontFamily: 'var(--d)' }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-3.5 max-w-[480px] leading-[1.55] ${
                          item.dark ? 'text-[#c3cfdc]' : 'text-[#33404f]'
                        }`}
                      >
                        {item.desc}
                      </p>
                      <ul className="my-5.5 grid gap-2.5">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-[15px] font-semibold">
                            <span className="mt-0.5 grid h-4.5 w-4.5 flex-none place-items-center rounded-full bg-[#7c69ef] text-[10px] text-white">
                              ✓
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href="#book"
                          onClick={(e) => scrollToSection(e, '#book')}
                          className="btn cy"
                        >
                          Book Module Demo →
                        </a>
                        <a
                          href="#os"
                          onClick={(e) => scrollToSection(e, '#os')}
                          className={`btn out ${item.dark ? 'border-white/30 text-white' : ''}`}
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
        <section className="bg-[#0f101a] py-[clamp(72px,9vw,118px)] text-white" id="industries">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#7c69ef] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Built For Your Vertical
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Tailored CRM workflows
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                across 6 core industries.
              </em>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4.5 md:grid-cols-2 lg:grid-cols-3">
              {CRM_INDUSTRIES.map((ind, idx) => (
                <article
                  className="rise-el relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[18px] border border-white/14 bg-[#0b1626] p-6 transition-all hover:-translate-y-1 hover:border-[#7c69ef]/60"
                  style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                  key={ind.title}
                >
                  <img
                    src={ind.img}
                    alt={ind.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-38"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(5,9,15,0.18) 0%, rgba(5,9,15,0.92) 85%)',
                    }}
                  />
                  <span className="relative z-1 mb-2.5 text-[11px] font-bold tracking-[0.14em] text-[#7c69ef]">
                    {ind.tag}
                  </span>
                  <h3 className="relative z-1 mb-2 text-[28px] text-white uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {ind.title}
                  </h3>
                  <p className="relative z-1 text-[14.5px] text-[#c3cfdc]">{ind.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Modular Packs + Ticker */}
        <section className="bg-white py-[clamp(72px,9vw,118px)]" id="packs">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Modular CRM Packs
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Pick the modules.
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                Own the entire stack.
              </em>
            </h2>
          </div>

          <div className="my-6 overflow-hidden border-y border-slate-900/12 py-3.5" aria-hidden="true">
            <div className="animate-mkt-tick flex w-max gap-9">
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
                <span
                  key={`${label}-${idx}`}
                  className="text-2xl text-[#0b0f14] opacity-78"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <div className="mt-5 border-t border-[#0b0f14]">
              {CRM_PACKS.map((pk) => (
                <div
                  key={pk.n}
                  className="group rise-el relative isolate grid grid-cols-1 items-center gap-6 overflow-hidden border-b border-slate-900/14 px-4 py-[clamp(22px,3vw,34px)] lg:grid-cols-[60px_1.1fr_1fr_170px]"
                >
                  <span className="pointer-events-none absolute inset-0 -z-1 origin-left scale-x-0 bg-[#141628] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="text-sm font-bold text-[#4f9cff] transition-colors group-hover:text-[#7c69ef]">
                    {pk.n}
                  </span>
                  <div>
                    <h3
                      className="text-[clamp(28px,3vw,44px)] uppercase transition-all duration-300 group-hover:translate-x-2 group-hover:text-white"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {pk.title}
                    </h3>
                    <p className="mt-2 text-[15.5px] text-slate-600 transition-colors group-hover:text-[#c3cfdc]">
                      {pk.desc}
                    </p>
                    <div className="mt-3.5 flex">
                      {pk.thumbs.map((src, i) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          className={`-mr-3.5 aspect-[4/5] w-16 rounded-lg border border-slate-900/12 bg-white object-cover transition-transform duration-300 ${
                            i % 2 === 0
                              ? '-rotate-3 group-hover:-translate-y-1 group-hover:-rotate-6'
                              : 'translate-y-1 rotate-3 group-hover:translate-y-0.5 group-hover:rotate-6'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pk.items.map((it) => (
                      <span
                        key={it}
                        className="rounded-full border border-slate-900/16 bg-white px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors group-hover:border-white/22 group-hover:bg-white/8 group-hover:text-white"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                  <div className="flex lg:justify-end">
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
        <section className="bg-[#0f101a] py-[clamp(72px,9vw,118px)] text-white" id="os">
          <div className="mx-auto grid w-[min(1220px,100%-36px)] gap-10">
            <div>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#7c69ef] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> Deployment Models
              </span>
              <h2
                className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Built for 10 users
                <br />
                <em
                  className="not-italic bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
                >
                  or 10,000+ branches.
                </em>
              </h2>
            </div>
            <div className="grid w-full grid-cols-1 gap-4.5 md:grid-cols-2 lg:grid-cols-3">
              {CRM_TIERS.map((tier, idx) => (
                <div
                  className={`rise-el flex min-w-0 flex-col rounded-2xl border px-6 py-7 ${
                    tier.hot
                      ? 'border-[#7c69ef]'
                      : 'border-white/14 bg-white/4'
                  }`}
                  style={{
                    transitionDelay: `${idx * 100}ms`,
                    background: tier.hot
                      ? 'linear-gradient(180deg, rgba(124,105,239,0.2), rgba(79,156,255,0.08))'
                      : undefined,
                  }}
                  key={tier.name}
                >
                  <span className="text-[11.5px] font-bold tracking-[0.12em] text-[#7c69ef] uppercase">
                    {tier.tag}
                  </span>
                  <h3 className="mt-3 text-[28px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {tier.name}
                  </h3>
                  <p className="mt-3 mb-5.5 flex-1 text-[14.5px] leading-[1.55] text-[#c3cfdc]">
                    {tier.desc}
                  </p>
                  <a
                    className="btn cy w-full"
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
        <section className="bg-white py-[clamp(64px,8vw,108px)]" id="faq">
          <div className="mx-auto grid w-[min(1220px,100%-36px)] grid-cols-1 gap-11 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> FAQ
              </span>
              <h2
                className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Questions before
                <br />
                we build.
              </h2>
              <p className="mt-3.5 text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
                Need a custom ERP or migration plan? Email{' '}
                <a href={`mailto:${CRM_BRAND.email}`} className="text-[#4f9cff]">
                  {CRM_BRAND.email}
                </a>{' '}
                or call {CRM_BRAND.phone}.
              </p>
            </div>
            <div>
              {CRM_FAQS.map((f, idx) => (
                <details
                  key={f.q}
                  className="rise-el border-t border-slate-900/10 py-4.5"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <summary className="cursor-pointer text-[17px] font-bold">{f.q}</summary>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Book Demo Form */}
        <section
          id="book"
          className="relative overflow-hidden py-[clamp(72px,9vw,120px)] text-[#0b0f14]"
          style={{
            background:
              'radial-gradient(60% 70% at 85% 20%, rgba(124,105,239,0.16), transparent 60%), radial-gradient(50% 60% at 15% 80%, rgba(79,156,255,0.12), transparent 60%), linear-gradient(180deg, #f5f9fd 0%, #eef5fb 100%)',
          }}
        >
          <div className="mx-auto grid w-[min(1220px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> Free Architecture Demo
              </span>
              <h2
                className="text-[clamp(40px,5.4vw,72px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                See your custom CRM
                <br />
                <em
                  className="not-italic bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
                >
                  before you commit.
                </em>
              </h2>
              <p className="mt-3.5 text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
                Book a 20-minute live walkthrough with StarchainLab engineers. We&apos;ll map your
                pipeline, roles, and integrations and give you a clear build roadmap.
              </p>
              <ul className="my-5.5 grid gap-2.5 font-semibold">
                {[
                  '100% custom-owned code & database',
                  'Zero per-seat SaaS subscription fees',
                  'Live demo with senior product engineers',
                ].map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#7c69ef] shadow-[0_0_0_4px_rgba(124,105,239,0.22)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3.5 text-[17px] font-bold">
                Call or WhatsApp{' '}
                <a href={`tel:${CRM_BRAND.phoneRaw}`} className="text-[#4f9cff]">
                  {CRM_BRAND.phone}
                </a>
              </p>
              <p className="font-semibold">
                Or email{' '}
                <a href={`mailto:${CRM_BRAND.email}`} className="text-[#4f9cff]">
                  {CRM_BRAND.email}
                </a>
              </p>
            </div>

            <div className="rise-el overflow-hidden rounded-[18px] border border-slate-900/10 bg-white shadow-[0_40px_90px_-30px_rgba(6,17,28,0.32)]">
              <div className="p-[clamp(22px,3vw,32px)]">
                {!formSent ? (
                  <form
                    className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSent(true);
                    }}
                  >
                    <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Your name
                      <input
                        name="name"
                        required
                        placeholder="Your full name"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Phone / WhatsApp
                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 ..."
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Work email
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Company / Team size
                      <input
                        name="company"
                        placeholder="e.g. Acme Realty · 25 users"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      What CRM modules do you need?
                      <select
                        name="module"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      >
                        <option>Lead Pipeline + WhatsApp &amp; Meta Sync</option>
                        <option>Full CRM + Inventory ERP + GST POS</option>
                        <option>Role-Based Admin / HR / Branch Portal</option>
                        <option>Migration from Zoho / HubSpot / Excel</option>
                        <option>Custom Enterprise Architecture</option>
                      </select>
                    </label>
                    <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Anything we should know?
                      <textarea
                        name="notes"
                        placeholder="Optional: your industry, current tools, or launch timeline"
                        className="min-h-[100px] w-full resize-y rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <button
                      className="md:col-span-2 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--cy)] px-[26px] text-[16.5px] font-semibold whitespace-nowrap text-[#02121c] transition-[transform,background,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:bg-[var(--gl)] hover:shadow-[0_10px_30px_-10px_rgba(0,213,232,0.7)]"
                      type="submit"
                    >
                      Book Free CRM Demo →
                    </button>
                  </form>
                ) : (
                  <div
                    className="rounded-xl border border-[#9be3c2] bg-[#e9fbf3] p-4.5 text-base leading-[1.55] text-[#0b3b2a]"
                    role="status"
                    aria-live="polite"
                  >
                    <strong>Thanks! StarchainLab received your CRM demo request.</strong> Our
                    product team will reach out on WhatsApp/call within 24 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem Tiles */}
        <section className="bg-white py-[clamp(48px,6vw,84px)]">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#4f9cff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> More from StarchainLab
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Engineering &amp; growth
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #6d5dfc 0%, #4f9cff 100%)' }}
              >
                under one roof.
              </em>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CRM_ECOSYSTEM_TILES.map((t) => (
                <a
                  key={t.title}
                  className="group relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0b1626] p-5.5 text-white no-underline"
                  href={t.href}
                  onClick={(e) => onNavigate(e, t.href)}
                >
                  <img
                    src={t.img}
                    alt={t.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-52 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(5,9,15,0.12), rgba(5,9,15,0.9) 82%)',
                    }}
                  />
                  <h3 className="relative z-1 mb-1.5 text-[26px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {t.title}
                  </h3>
                  <p className="relative z-1 text-sm text-[#dbe4ef]">{t.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0f101a] pt-[clamp(56px,7vw,90px)] pb-8.5 text-white">
        <div className="mx-auto w-[min(1220px,100%-36px)]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="inline-flex items-center">
                <img
                  src={CRM_BRAND.logo}
                  alt={CRM_BRAND.company}
                  className="h-[34px] w-auto brightness-0 invert"
                />
              </a>
              <p className="mt-3.5 max-w-[320px] text-[14.5px] text-slate-400">
                Custom CRM, ERP, POS, Web3, trading bots, and digital growth systems engineered
                100% in-house.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#7c69ef] uppercase" style={{ fontFamily: 'var(--d)' }}>
                CRM Modules
              </h4>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Visual Lead Pipeline
              </a>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                WhatsApp &amp; Meta Sync
              </a>
              <a href="#modules" onClick={(e) => scrollToSection(e, '#modules')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Inventory &amp; GST POS
              </a>
              <a href="#industries" onClick={(e) => scrollToSection(e, '#industries')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Industry Solutions
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#7c69ef] uppercase" style={{ fontFamily: 'var(--d)' }}>
                Explore
              </h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                StarchainLab Home
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                About Us
              </a>
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Marketiez Agency
              </a>
              <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Gaming Platforms
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#7c69ef] uppercase" style={{ fontFamily: 'var(--d)' }}>
                Get in touch
              </h4>
              <a href={`tel:${CRM_BRAND.phoneRaw}`} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                {CRM_BRAND.phone}
              </a>
              <a href={`tel:${CRM_BRAND.phoneAltRaw}`} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                {CRM_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${CRM_BRAND.email}`} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                {CRM_BRAND.email}
              </a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#7c69ef]">
                Book a free demo
              </a>
            </div>
          </div>
          <div className="mt-10.5 flex flex-wrap justify-between gap-3 border-t border-white/12 pt-5 text-[13.5px] text-slate-400">
            <span>© 2026 {CRM_BRAND.company}. All rights reserved.</span>
            <span>{CRM_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
