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

export function MlmPage({ onNavigate }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab MLM | Custom Network Marketing & Payout Software';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.mlm-page .rise-el'));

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
    <div
      className="mlm-page min-h-screen overflow-x-clip bg-white text-[#555555] leading-[1.65]"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Transparent -> Animated Dark Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-60 border-b transition-all duration-300 ${
          navSolid
            ? 'border-white/10 bg-[#141418]/95 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] w-[min(1140px,100%-36px)] items-center justify-between gap-4.5">
          <a
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            aria-label={MLM_BRAND.company}
            className="inline-flex items-center"
          >
            <img
              src={MLM_BRAND.logo}
              alt={MLM_BRAND.company}
              className="block h-8 w-auto brightness-0 invert"
            />
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="MLM navigation">
            {[
              ['#features', 'Features'],
              ['#how', 'How It Works'],
              ['#testimonials', 'Testimonials'],
              ['#pricing', 'Pricing'],
              ['#blog', 'Guides'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToSection(e, href)}
                className="text-[14.5px] font-medium text-white/92 no-underline transition-colors hover:text-[#ff5481]"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#book"
            onClick={(e) => scrollToSection(e, '#book')}
            className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(255,84,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#ff1754]"
          >
            Book Free Demo
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          className="relative min-h-[620px] bg-cover bg-center pt-[136px] pb-[84px] text-center text-white"
          style={{ backgroundImage: `url(${MLM_BRAND.heroBg})` }}
          aria-label="StarchainLab MLM Hero"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(34,32,48,0.72) 0%, rgba(28,26,42,0.64) 100%)',
            }}
          />
          <div className="relative z-2 mx-auto w-[min(1140px,100%-36px)]">
            <p className="mb-3.5 text-[12.5px] font-medium tracking-[0.08em] text-white/78 uppercase">
              <a
                href="/"
                onClick={(e) => onNavigate(e, '/')}
                className="text-[#26d6b0] no-underline"
              >
                StarchainLab
              </a>{' '}
              / MLM &amp; Network Marketing Software
            </p>
            <h1 className="mx-auto max-w-[820px] text-[clamp(36px,4.8vw,58px)] leading-[1.18] font-black tracking-[-0.015em] text-white">
              Grow Your Network Marketing Business &amp; Team
            </h1>
            <p className="mx-auto mt-4.5 max-w-[680px] text-[clamp(16.5px,1.5vw,20px)] text-white/92">
              StarchainLab builds and provides complete Binary, Matrix, Unilevel &amp; Hybrid MLM
              software — with live genealogy trees, automated e-wallets, KYC, and repurchase stores.
            </p>
            <div className="mt-7.5 flex flex-wrap justify-center gap-3.5">
              <a
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(255,84,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#ff1754]"
              >
                Start Your Custom Build
              </a>
              <a
                href="#features"
                onClick={(e) => scrollToSection(e, '#features')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border-2 border-white bg-white/12 px-7 py-3 text-[15px] font-bold text-white no-underline transition-all hover:bg-white hover:text-[#222222]"
              >
                Explore MLM Features
              </a>
            </div>

            <div className="mt-13 grid grid-cols-1 gap-4.5 text-left md:grid-cols-2 lg:grid-cols-4">
              {MLM_HERO_PILLARS.map((item, idx) => (
                <div
                  className="rise-el rounded-[10px] bg-white/96 px-5 py-6 text-[#555555] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={item.title}
                >
                  <div
                    className="mb-3 grid h-[42px] w-[42px] place-items-center rounded-full bg-[#ff5481]/14 text-lg font-bold text-[#ff5481]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-[#222222]">{item.title}</h3>
                  <p className="text-sm leading-[1.5]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Counter Band */}
        <section className="border-b border-[#e6e6e6] bg-[#f7f6f4] py-7 text-center">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <h2 className="text-[clamp(24px,2.8vw,34px)] font-bold text-[#45435a]">
              150+ Networks &amp; 150,000+ Distributors Powered! 👍❤️
            </h2>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-white py-[clamp(56px,7vw,90px)]">
          <div className="mx-auto grid w-[min(1140px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="rise-el">
              <img
                src={MLM_BRAND.trustImg}
                alt="Build Relationships with StarchainLab MLM & CRM"
                loading="lazy"
                className="block h-auto w-full rounded-[10px]"
              />
            </div>
            <div>
              <h2 className="text-[clamp(28px,3.2vw,40px)] font-bold text-[#222222]">
                Build a Network of People who Trust Your System!
              </h2>
              <p className="mt-3.5 text-base">
                StarchainLab provides founders and field leaders with a transparent back-office, live
                genealogy tree, automated e-wallets, and built-in prospect CRM so nobody ever falls
                through the cracks.
              </p>
              <ul className="my-5.5 grid gap-2.5">
                {[
                  'Real-time PV / BV / CV matching & carry-forward calculation',
                  'Automated PAN/Aadhaar KYC, TDS & GST billing',
                  'Built-in WhatsApp notifications for signups, payouts & ranks',
                ].map((txt) => (
                  <li key={txt} className="flex items-start gap-2.5 font-medium text-[#222222]">
                    <span className="font-black text-[#26d6b0]">✓</span>
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(255,84,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#ff1754]"
              >
                Get a Free Architecture Walkthrough
              </a>
            </div>
          </div>
        </section>

        {/* Feel Confident Banner */}
        <section
          className="relative bg-cover bg-center py-[clamp(64px,8vw,100px)] text-center text-white"
          style={{ backgroundImage: `url(${MLM_BRAND.confidenceBg})` }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[#45435a]/82" />
          <div className="relative z-2 mx-auto w-[min(1140px,100%-36px)]">
            <h2 className="text-[clamp(32px,4.2vw,52px)] font-bold text-white">
              Feel{' '}
              <span className="border-b-[3px] border-[#ff5481] px-1.5 text-[#26d6b0]">
                {MLM_ROTATING_WORDS[wordIndex]}
              </span>
              <br />
              and Grow Your Business!
            </h2>
            <p className="mt-4 text-lg text-white/90">
              Easy Setup. Stay productive. Amazing Results!
            </p>
          </div>
        </section>

        {/* Features Spotlight */}
        <section className="bg-[#f7f6f4] py-[clamp(64px,8vw,96px)]" id="features">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <div className="mx-auto mb-12 max-w-[720px] text-center">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold text-[#222222]">
                Features Spotlight
              </h2>
              <p className="mt-3 text-[16.5px]">
                Everything your network marketing company needs — engineered cleanly in-house by
                StarchainLab.
              </p>
            </div>
            <div className="grid gap-11">
              {MLM_SPOTLIGHT_FEATURES.map((feat, idx) => (
                <article
                  className="rise-el grid grid-cols-1 items-center gap-10 rounded-xl border border-[#e6e6e6] bg-white p-[clamp(24px,3.5vw,42px)] shadow-[0_14px_36px_-22px_rgba(0,0,0,0.18)] lg:grid-cols-2"
                  key={feat.title}
                >
                  <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                    <img
                      src={feat.img}
                      alt={feat.title}
                      loading="lazy"
                      className="block h-auto w-full rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-[clamp(22px,2.4vw,30px)] font-bold text-[#222222]">
                      {feat.title}
                    </h3>
                    <p className="mt-3.5 text-[15.5px]">{feat.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Manage Like a Boss */}
        <section
          className="relative bg-cover bg-center py-[clamp(58px,7vw,88px)] text-center text-white"
          style={{ backgroundImage: `url(${MLM_BRAND.bossBg})` }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[#7355ff]/84" />
          <div className="relative z-2 mx-auto w-[min(1140px,100%-36px)]">
            <h2 className="text-[clamp(30px,4vw,48px)] font-bold text-white">
              Manage your business like a boss!
            </h2>
            <p className="mx-auto mt-3.5 mb-6.5 max-w-[640px] text-[17px] text-white/92">
              Control every compensation plan, franchise stockist, payout cycle, and distributor
              leaderboard from one unified StarchainLab command center.
            </p>
            <a
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(255,84,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#ff1754]"
            >
              Request Live Admin Demo
            </a>
          </div>
        </section>

        {/* How Does It Work */}
        <section className="bg-white py-[clamp(64px,8vw,96px)]" id="how">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <div className="mx-auto mb-12 max-w-[720px] text-center">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold text-[#222222]">
                How Does it Work?
              </h2>
              <p className="mt-3 text-[16.5px]">
                Three simple steps from compensation plan blueprint to live network launch.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {MLM_HOW_STEPS.map((st, idx) => (
                <article
                  className="rise-el overflow-hidden rounded-[10px] border border-[#e6e6e6] bg-[#f7f6f4] transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <img
                    src={st.img}
                    alt={st.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5.5">
                    <span className="mb-2 inline-block text-xs font-bold tracking-[0.08em] text-[#ff5481] uppercase">
                      Step {st.n}
                    </span>
                    <h3 className="mb-2 text-xl font-bold text-[#222222]">{st.title}</h3>
                    <p className="text-[14.5px]">{st.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials & Supported Models */}
        <section className="bg-[#f7f6f4] py-[clamp(64px,8vw,96px)]" id="testimonials">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <div className="mx-auto mb-12 max-w-[720px] text-center">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold text-[#222222]">
                What are Network Leaders Saying?
              </h2>
              <p className="mt-3 text-[16.5px]">
                Trusted by founders across wellness, direct selling, fintech, and e-commerce.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5.5 md:grid-cols-2 lg:grid-cols-3">
              {MLM_TESTIMONIALS.map((t, idx) => (
                <article
                  className="rise-el flex flex-col justify-between gap-4 rounded-[10px] border border-[#e6e6e6] bg-white px-5.5 py-6.5"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={t.name}
                >
                  <p className="text-[15px] italic">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <strong className="block text-[15px] text-[#222222]">{t.name}</strong>
                    <span className="text-[13px] font-medium text-[#ff5481]">{t.role}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <h3 className="mb-4 text-[22px] font-bold text-[#222222]">
                Top Leaders from Over 80+ Network Models Supported
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {MLM_NETWORK_BADGES.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-[#e6e6e6] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#45435a]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Simple Pricing */}
        <section className="bg-white py-[clamp(64px,8vw,96px)]" id="pricing">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <div className="mx-auto mb-12 max-w-[720px] text-center">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold text-[#222222]">
                Simple Pricing
              </h2>
              <p className="mt-3 text-[16.5px]">
                Own your platform with zero per-distributor SaaS fees.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5.5 md:grid-cols-2 lg:grid-cols-3">
              <div className="rise-el flex flex-col rounded-xl border border-[#e6e6e6] bg-white px-6 py-8 text-center shadow-[0_12px_32px_-22px_rgba(0,0,0,0.2)]">
                <span className="text-xs font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                  Starter Plan
                </span>
                <h3 className="mt-2.5 text-[26px] font-bold text-[#222222]">Core MLM Engine</h3>
                <p className="mt-3 mb-6 flex-1 text-[14.5px]">
                  Binary, Matrix, or Unilevel software with distributor portal, genealogy tree,
                  e-pin &amp; payout ledger.
                </p>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#7355ff] px-7 py-3 text-[15px] font-bold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#5c3ee8]"
                >
                  Get Starter Quote
                </a>
              </div>

              <div
                className="rise-el flex flex-col rounded-xl border-2 border-[#ff5481] bg-white px-6 py-8 text-center shadow-[0_22px_48px_-22px_rgba(255,84,129,0.35)]"
                style={{ transitionDelay: '80ms' }}
              >
                <span className="text-xs font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                  Most Popular
                </span>
                <h3 className="mt-2.5 text-[26px] font-bold text-[#222222]">Growth MLM + E-Com</h3>
                <p className="mt-3 mb-6 flex-1 text-[14.5px]">
                  Hybrid compensation engine, repurchase store, GST invoicing, KYC, WhatsApp alerts
                  &amp; built-in prospect CRM.
                </p>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(255,84,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#ff1754]"
                >
                  Launch Growth Suite
                </a>
              </div>

              <div
                className="rise-el flex flex-col rounded-xl border border-[#e6e6e6] bg-white px-6 py-8 text-center shadow-[0_12px_32px_-22px_rgba(0,0,0,0.2)]"
                style={{ transitionDelay: '160ms' }}
              >
                <span className="text-xs font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                  Enterprise
                </span>
                <h3 className="mt-2.5 text-[26px] font-bold text-[#222222]">
                  Custom + Mobile Apps
                </h3>
                <p className="mt-3 mb-6 flex-1 text-[14.5px]">
                  Full source-code ownership, native Android/iOS apps, multi-country payouts &amp;
                  Web3/crypto wallet support.
                </p>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#7355ff] px-7 py-3 text-[15px] font-bold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#5c3ee8]"
                >
                  Book Architecture Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Latest from Blog */}
        <section className="bg-[#f7f6f4] py-[clamp(64px,8vw,96px)]" id="blog">
          <div className="mx-auto w-[min(1140px,100%-36px)]">
            <div className="mx-auto mb-12 max-w-[720px] text-center">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold text-[#222222]">
                Latest from the StarchainLab Blog
              </h2>
              <p className="mt-3 text-[16.5px]">
                Practical guides for scaling direct selling teams and automated payout systems.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5.5 md:grid-cols-2 lg:grid-cols-3">
              {MLM_BLOG_POSTS.map((post, idx) => (
                <article
                  className="rise-el overflow-hidden rounded-[10px] border border-[#e6e6e6] bg-white transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={post.title}
                >
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="mb-2 text-[19px] font-bold text-[#222222]">{post.title}</h3>
                    <p className="text-sm">{post.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA + Demo Form */}
        <section
          className="relative bg-cover bg-center py-[clamp(68px,8vw,108px)] text-white"
          id="book"
          style={{ backgroundImage: `url(${MLM_BRAND.ctaBg})` }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[#222030]/84" />
          <div className="relative z-2 mx-auto grid w-[min(1140px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 className="text-[clamp(32px,4vw,48px)] font-bold text-white">
                Grow your business with confidence
              </h2>
              <p className="mt-3.5 text-[16.5px] text-white/90">
                Book a free live walkthrough with StarchainLab engineers. We&apos;ll review your
                compensation plan and show you how fast your custom MLM + CRM platform can go live.
              </p>
              <p className="mt-3.5 text-[16.5px] text-white/90">
                Call or WhatsApp: <strong>{MLM_BRAND.phone}</strong> · Email:{' '}
                <strong>{MLM_BRAND.email}</strong>
              </p>
            </div>

            <div className="rise-el rounded-xl bg-white p-[clamp(22px,3vw,32px)] text-[#222222] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)]">
              {!formSent ? (
                <form
                  className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSent(true);
                  }}
                >
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Your name
                    <input
                      name="name"
                      required
                      placeholder="Full name"
                      className="min-h-[46px] w-full rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Phone / WhatsApp
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      className="min-h-[46px] w-full rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="min-h-[46px] w-full rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Network / Brand Name
                    <input
                      name="company"
                      placeholder="Your brand name"
                      className="min-h-[46px] w-full rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    />
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Compensation Plan Type
                    <select
                      name="plan"
                      className="min-h-[46px] w-full rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    >
                      <option>Binary / Matching Plan</option>
                      <option>Unilevel / Generation Repurchase Plan</option>
                      <option>Forced Matrix / Board Plan</option>
                      <option>Hybrid (Binary + Repurchase + E-Commerce)</option>
                      <option>Web3 / Crypto Smart Contract MLM</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.06em] text-[#555555] uppercase">
                    Project Details
                    <textarea
                      name="notes"
                      placeholder="Optional: payout cycle, number of levels, mobile app or e-commerce needs"
                      className="min-h-[92px] w-full resize-y rounded-lg border border-[#e6e6e6] bg-white px-3 py-2.5 text-[15px] font-normal text-[#222222]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md bg-[#ff5481] px-7 py-3 text-[15px] font-bold text-white transition-all hover:bg-[#ff1754]"
                  >
                    Book Free MLM Demo
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-[10px] border border-[#9be3c2] bg-[#e9fbf3] p-4.5 text-[15.5px] text-[#0b3b2a]"
                  role="status"
                  aria-live="polite"
                >
                  <strong>Thanks! StarchainLab received your MLM demo request.</strong> Our team
                  will reach out on WhatsApp/call within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#202020] pt-[clamp(52px,6vw,80px)] pb-7.5 text-white">
        <div className="mx-auto w-[min(1140px,100%-36px)]">
          <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="inline-flex items-center">
                <img
                  src={MLM_BRAND.logo}
                  alt={MLM_BRAND.company}
                  className="h-8 w-auto brightness-0 invert"
                />
              </a>
              <p className="mt-3.5 max-w-[300px] text-sm text-slate-300">
                Grow your team. Grow your business. Custom MLM software, genealogy engines, CRM/ERP,
                Web3 &amp; growth systems engineered in-house.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                Features
              </h4>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Compensation Engines
              </a>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Genealogy &amp; Back-Office
              </a>
              <a href="#features" onClick={(e) => scrollToSection(e, '#features')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                E-Wallet &amp; Payouts
              </a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Pricing
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                StarchainLab
              </h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Home
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                CRM &amp; ERP
              </a>
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Marketiez Agency
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                About Us
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-sm font-bold tracking-[0.1em] text-[#ff5481] uppercase">
                Get in touch
              </h4>
              <a href={`tel:${MLM_BRAND.phoneRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                {MLM_BRAND.phone}
              </a>
              <a href={`tel:${MLM_BRAND.phoneAltRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                {MLM_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${MLM_BRAND.email}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                {MLM_BRAND.email}
              </a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-[#ff5481]">
                Book a free demo
              </a>
            </div>
          </div>
          <div className="mt-9.5 flex flex-wrap justify-between gap-3 border-t border-white/12 pt-4.5 text-[13px] text-slate-400">
            <span>© 2026 {MLM_BRAND.company}. All rights reserved.</span>
            <span>{MLM_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
