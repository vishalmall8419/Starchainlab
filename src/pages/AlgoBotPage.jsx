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

export function AlgoBotPage({ onNavigate }) {
  const [execTab, setExecTab] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab Algo-Bot | Custom Trading Bots for Every Market';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.algo-page .rise-el'));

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

    const onScroll = () => setNavSolid(window.scrollY > 40);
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

  const cardBg = {
    cool: 'bg-gradient-to-br from-[#f5f9ff] to-white',
    warm: 'bg-gradient-to-br from-[#fff5f5] to-white',
    blush: 'bg-gradient-to-br from-[#fff7f9] to-white',
  };

  return (
    <div
      className="algo-page min-h-screen overflow-x-clip bg-white text-[#1b254b] leading-[1.55]"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--b), sans-serif" }}
    >
      {/* Transparent -> Dark Animated Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-60 border-b transition-all duration-300 ${
          navSolid
            ? 'bg-[#0f1324]/95 backdrop-blur-md border-white/10 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-[min(1180px,100%-40px)] items-center justify-between gap-5">
          <a
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={ALGO_BRAND.company}
            className="inline-flex items-center"
          >
            <img
              src={ALGO_BRAND.logo}
              alt={ALGO_BRAND.company}
              className={`block h-[30px] w-auto transition-all duration-300 ${
                navSolid ? 'brightness-0 invert' : 'brightness-0'
              }`}
            />
          </a>

          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Algo-Bot navigation"
          >
            {[
              ['#top', 'Home'],
              ['#about', 'Markets'],
              ['#features', 'Features'],
              ['#pricing', 'Pricing'],
              ['#contact', 'Contact'],
            ].map(([href, label], idx) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToSection(e, href)}
                className={`text-[15px] font-semibold no-underline transition-colors ${
                  navSolid
                    ? idx === 0
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                    : idx === 0
                      ? 'text-[#1b254b]'
                      : 'text-slate-500 hover:text-[#1b254b]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero matching reference image */}
        <section
          className="relative overflow-hidden pt-[120px] pb-[72px]"
          style={{
            background:
              'radial-gradient(50% 55% at 12% 75%, rgba(224,242,254,0.85), transparent 70%), radial-gradient(45% 55% at 50% 45%, rgba(255,236,240,0.78), transparent 70%), radial-gradient(50% 55% at 88% 30%, rgba(238,242,255,0.85), transparent 70%), #ffffff',
          }}
          aria-label="Algo-Bot Hero"
        >
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-10">
              <div>
                <h1 className="text-[clamp(42px,5.2vw,68px)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#1b254b]">
                  Zero-hassle
                  <br />
                  algotrading
                </h1>
                <p className="mt-4 max-w-[460px] text-[16.5px] text-slate-500">
                  StarchainLab engineers and provides custom algo-trading bots for Indian F&amp;O,
                  equities, commodities, crypto &amp; global markets — built 100% in-house.
                </p>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="mt-7 inline-flex min-h-[50px] min-w-[210px] items-center justify-center rounded-lg bg-[#5b54a8] px-7 py-3 text-[15.5px] font-bold text-white no-underline shadow-[0_14px_28px_-10px_rgba(91,84,168,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#48428d]"
                >
                  Build Your Algo Bot
                </a>
              </div>

              <div className="relative grid min-h-[360px] place-items-center">
                <span className="absolute top-[8%] left-[44%] z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1b254b]/10 bg-white/92 px-3.5 py-2 text-[13px] font-bold text-[#1b254b] shadow-md">
                  🐍 python
                </span>
                <span className="absolute top-[24%] left-[16%] z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1b254b]/10 bg-white/92 px-3.5 py-2 text-[13px] font-bold text-amber-500 shadow-md">
                  ₿ Crypto
                </span>
                <span className="absolute top-[26%] right-[8%] z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1b254b]/10 bg-white/92 px-3.5 py-2 text-[13px] font-bold text-sky-600 shadow-md">
                  Nasdaq
                </span>
                <span className="absolute bottom-[24%] left-[10%] z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1b254b]/10 bg-white/92 px-3.5 py-2 text-[13px] font-bold text-red-600 shadow-md">
                  NSE
                </span>
                <span className="absolute right-[6%] bottom-[24%] z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1b254b]/10 bg-white/92 px-3.5 py-2 text-[13px] font-bold text-sky-700 shadow-md">
                  BSE
                </span>
                <img
                  src={ALGO_BRAND.monkeyImg}
                  alt="Zen Algo Trading Mascot"
                  className="animate-algo-float relative z-2 block h-auto w-[min(290px,75%)] mix-blend-multiply"
                />
              </div>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
              {ALGO_HERO_CARDS.map((card, idx) => (
                <article
                  key={card.title}
                  className={`rise-el in relative flex min-h-[190px] items-center justify-between overflow-hidden rounded-[14px] border border-white/80 px-6 py-7 shadow-[0_22px_48px_-24px_rgba(27,37,75,0.2)] transition-all hover:-translate-y-1 hover:shadow-[0_28px_54px_-22px_rgba(91,84,168,0.28)] ${cardBg[card.tint]}`}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <div className="relative z-2 max-w-[62%]">
                    <h3 className="mb-2 text-[19px] font-extrabold text-[#1b254b]">
                      {card.title}
                    </h3>
                    <p className="text-[13px] font-semibold text-[#e86b66]">{card.sub}</p>
                  </div>
                  <img
                    src={card.img}
                    alt={card.title}
                    className="pointer-events-none absolute right-1.5 bottom-0 h-[90%] w-auto object-contain mix-blend-multiply"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brokers Strip */}
        <section
          className="border-y border-[#1b254b]/10 bg-[#f8f9fc] py-8.5 text-center"
          id="about"
        >
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <p className="mb-4 text-[13px] font-bold tracking-[0.1em] text-slate-500 uppercase">
              We Build Bots Across Every Major Indian &amp; Global Market
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {ALGO_BROKERS.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-[#1b254b]/10 bg-white px-4 py-2 text-[13.5px] font-semibold text-[#1b254b]"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-[clamp(68px,8vw,108px)]" id="features">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="mx-auto mb-11.5 max-w-[700px] text-center">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                What StarchainLab Provides
              </span>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold tracking-[-0.025em] text-[#1b254b]">
                Custom algo-trading bots &amp; platforms for all markets
              </h2>
              <p className="mt-3 text-[16.5px] text-slate-500">
                From private NSE/BSE options &amp; crypto bots to full multi-broker Algo SaaS
                platforms, we engineer, backtest, and deploy everything in-house.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ALGO_FEATURES.map((f, idx) => (
                <article
                  className="rise-el rounded-2xl border border-[#1b254b]/10 bg-white px-[22px] py-[26px] transition-all hover:-translate-y-1 hover:shadow-[0_22px_44px_-26px_rgba(27,37,75,0.24)]"
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  key={f.num}
                >
                  <span className="mb-3.5 inline-block rounded-full bg-[#5b54a8]/10 px-2.5 py-1 text-xs font-extrabold text-[#5b54a8]">
                    {f.num}
                  </span>
                  <h3 className="mb-2 text-xl font-extrabold text-[#1b254b]">{f.title}</h3>
                  <p className="text-[14.5px] text-slate-500">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Execution Preview */}
        <section className="bg-[#f8f9fc] py-[clamp(68px,8vw,108px)]">
          <div className="mx-auto grid w-[min(1180px,100%-40px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                Live Execution Engine
              </span>
              <h2 className="mb-3.5 text-[clamp(28px,3.6vw,44px)] font-extrabold tracking-[-0.025em] text-[#1b254b]">
                {ALGO_EXECUTION_TABS[execTab].headline}
              </h2>
              <p className="mb-6 text-slate-500">{ALGO_EXECUTION_TABS[execTab].desc}</p>
              <div className="grid gap-3">
                {ALGO_EXECUTION_TABS.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.label}
                    onClick={() => setExecTab(idx)}
                    className={`cursor-pointer rounded-[14px] border bg-white px-5 py-4.5 text-left transition-all ${
                      execTab === idx
                        ? 'border-[#5b54a8] shadow-[0_14px_32px_-18px_rgba(91,84,168,0.35)]'
                        : 'border-[#1b254b]/10'
                    }`}
                  >
                    <strong className="mb-1 block text-[17px] text-[#1b254b]">{tab.label}</strong>
                    <span className="text-sm text-slate-500">{tab.headline}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rise-el rounded-[18px] border border-[#5b54a8]/45 bg-[#0f1324] p-[22px] text-white shadow-[0_32px_70px_-26px_rgba(15,19,36,0.65)]">
              <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3 text-xs font-bold text-indigo-300">
                <span>STARCHAINLAB ALGO ENGINE · LIVE STREAM</span>
                <span>LATENCY 14ms</span>
              </div>
              <div className="grid gap-2.5">
                {ALGO_EXECUTION_TABS[execTab].logs.map(([time, title, status, type]) => (
                  <div
                    key={time + title}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-white/10 bg-white/5 px-3.5 py-3 text-[13px]"
                  >
                    <div>
                      <strong>{title}</strong>
                      <small className="block text-[11px] text-slate-400">{time}</small>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold ${
                        type === 'ok'
                          ? 'bg-emerald-400/15 text-emerald-400'
                          : 'bg-indigo-400/20 text-indigo-300'
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-[clamp(68px,8vw,108px)]">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="mx-auto mb-11.5 max-w-[680px] text-center">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                Simple 3-Step Launch
              </span>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold text-[#1b254b]">
                From idea to automated execution
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {ALGO_STEPS.map((st, idx) => (
                <div
                  className="rise-el rounded-2xl border border-[#1b254b]/10 bg-white px-[22px] py-[26px]"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <span className="mb-3.5 inline-block rounded-full bg-[#5b54a8]/10 px-2.5 py-1 text-xs font-extrabold text-[#5b54a8]">
                    Step {st.n}
                  </span>
                  <h3 className="mb-2 text-xl font-extrabold text-[#1b254b]">{st.title}</h3>
                  <p className="text-[14.5px] text-slate-500">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing / Build Tiers */}
        <section className="bg-[#f8f9fc] py-[clamp(68px,8vw,108px)]" id="pricing">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="mx-auto mb-11.5 max-w-[680px] text-center">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                Custom Engineering &amp; SaaS
              </span>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold text-[#1b254b]">
                Choose the algo build that fits your desk
              </h2>
              <p className="mt-3 text-[16.5px] text-slate-500">
                Zero recurring per-trade tax. Full source code &amp; cloud ownership.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ALGO_TIERS.map((tier, idx) => (
                <div
                  className={`rise-el flex flex-col rounded-[18px] bg-white px-6 py-7 ${
                    tier.hot
                      ? 'border-2 border-[#5b54a8] shadow-[0_24px_52px_-24px_rgba(91,84,168,0.35)]'
                      : 'border border-[#1b254b]/10'
                  }`}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={tier.name}
                >
                  <span className="mb-1 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                    {tier.tag}
                  </span>
                  <h3 className="mt-2.5 text-[23px] font-extrabold text-[#1b254b]">{tier.name}</h3>
                  <p className="mt-3 mb-5.5 flex-1 text-[14.5px] text-slate-500">{tier.desc}</p>
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, '#contact')}
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-[#5b54a8] px-6 py-3 text-[15.5px] font-bold text-white no-underline transition-all hover:bg-[#48428d]"
                  >
                    {tier.cta} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-[clamp(68px,8vw,108px)]">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="mx-auto mb-11.5 max-w-[680px] text-center">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                FAQ
              </span>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold text-[#1b254b]">
                Common questions
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {ALGO_FAQS.map((f) => (
                <div
                  className="rise-el rounded-2xl border border-[#1b254b]/10 bg-white px-[22px] py-[26px]"
                  key={f.q}
                >
                  <h3 className="text-lg font-extrabold text-[#1b254b]">{f.q}</h3>
                  <p className="mt-2.5 text-[14.5px] text-slate-500">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Demo Form */}
        <section className="bg-[#f8f9fc] py-[clamp(68px,8vw,108px)]" id="contact">
          <div className="mx-auto grid w-[min(1180px,100%-40px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.14em] text-[#5b54a8] uppercase">
                Get Started
              </span>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold text-[#1b254b]">
                Launch your algo bot or trading platform today
              </h2>
              <p className="mt-3.5 text-base text-slate-500">
                Share your strategy rules, target market (NSE/BSE, MCX, Crypto, Forex), or SaaS
                platform vision — our quant &amp; full-stack team will reply within 24 hours.
              </p>
              <p className="mt-4.5 font-bold text-[#1b254b]">
                Call / WhatsApp: {ALGO_BRAND.phone} · {ALGO_BRAND.email}
              </p>
            </div>

            <div className="rise-el rounded-[18px] border border-[#1b254b]/10 bg-white p-[clamp(22px,3vw,32px)] shadow-[0_24px_54px_-26px_rgba(27,37,75,0.2)]">
              {!formSent ? (
                <form
                  className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSent(true);
                  }}
                >
                  <label className="grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    Your name
                    <input
                      name="name"
                      required
                      placeholder="Full name"
                      className="min-h-[46px] w-full rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    Phone / WhatsApp
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      className="min-h-[46px] w-full rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@desk.com"
                      className="min-h-[46px] w-full rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    Target Market / Broker
                    <input
                      name="broker"
                      placeholder="Zerodha, Dhan, Binance..."
                      className="min-h-[46px] w-full rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    />
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    What do you want to build?
                    <select
                      name="type"
                      className="min-h-[46px] w-full rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    >
                      <option>Custom Strategy Bot (Options / Equity / Crypto)</option>
                      <option>Full Branded Algo SaaS Platform</option>
                      <option>TradingView Webhook + Multi-Broker Execution</option>
                      <option>Copy-Trading / PMS Account Mirroring</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-[12.5px] font-bold text-[#1b254b]">
                    Strategy or Platform Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: indicators, entry/exit logic, or timeline"
                      className="min-h-[90px] w-full resize-y rounded-lg border border-[#1b254b]/15 px-3 py-2.5 text-[14.5px] font-normal"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 mt-1 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#5b54a8] px-6 py-3 text-[15.5px] font-bold text-white transition-all hover:bg-[#48428d]"
                  >
                    Request Algo Demo &amp; Quote
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-[10px] border border-[#9be3c2] bg-[#e9fbf3] p-4.5 text-[15px] text-[#0b3b2a]"
                  role="status"
                  aria-live="polite"
                >
                  <strong>Thanks! StarchainLab received your algo-bot request.</strong> Our quant
                  engineering team will reach out within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0f1324] pt-[clamp(52px,6vw,80px)] pb-7.5 text-white">
        <div className="mx-auto w-[min(1180px,100%-40px)]">
          <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="inline-flex items-center">
                <img
                  src={ALGO_BRAND.logo}
                  alt={ALGO_BRAND.company}
                  className="h-[30px] w-auto brightness-0 invert"
                />
              </a>
              <p className="mt-3.5 max-w-[300px] text-sm text-slate-300">
                Custom algo-trading bots for all markets, multi-broker SaaS platforms, CRM/ERP
                &amp; Web3 systems engineered 100% in-house.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.08em] text-indigo-300 uppercase">
                Algo-Bot
              </h4>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Strategy Builder
              </a>
              <a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Supported Markets
              </a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Packages
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Request Demo
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.08em] text-indigo-300 uppercase">
                StarchainLab
              </h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Home
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                CRM &amp; ERP
              </a>
              <a href="/mlm" onClick={(e) => onNavigate(e, '/mlm')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                MLM Software
              </a>
              <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Gaming Platforms
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.08em] text-indigo-300 uppercase">
                Get in touch
              </h4>
              <a href={`tel:${ALGO_BRAND.phoneRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {ALGO_BRAND.phone}
              </a>
              <a href={`tel:${ALGO_BRAND.phoneAltRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {ALGO_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${ALGO_BRAND.email}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {ALGO_BRAND.email}
              </a>
            </div>
          </div>
          <div className="mt-9.5 flex flex-wrap justify-between gap-3 border-t border-white/12 pt-4.5 text-[13px] text-slate-400">
            <span>© 2026 {ALGO_BRAND.company}. All rights reserved.</span>
            <span>{ALGO_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
