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

export function MarketingPage({ onNavigate }) {
  const [activeReel, setActiveReel] = useState(null);
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'Marketiez | Performance Marketing, Reels & Brand Growth Agency';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.mkt-page .rise-el'));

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

  useEffect(() => {
    if (!activeReel) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="mkt-page min-h-screen overflow-x-clip bg-white text-[#0b0f14]"
      style={{ fontFamily: 'var(--b)' }}
    >
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-60 border-b border-white/10 bg-[#07090e]/92 backdrop-blur-lg transition-shadow ${
          navSolid ? 'shadow-[0_12px_34px_-18px_rgba(0,0,0,0.75)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[74px] w-[min(1220px,100%-36px)] items-center justify-between gap-4">
          <a
            href="/marketing"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={MARKETIEZ_BRAND.name}
            className="inline-flex items-center"
          >
            <img
              src="/marketing-assets/img/marketiez-logo.webp"
              alt={MARKETIEZ_BRAND.name}
              className="block h-[34px] w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-5.5" aria-label="Marketiez sections">
            {[
              ['#top', 'Systems'],
              ['#reels', 'Reels'],
              ['#packs', 'Services'],
              ['#os', 'Plans'],
              ['#faq', 'FAQ'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToSection(e, href)}
                className="text-[13.5px] font-semibold text-[#dbe4ef] no-underline transition-colors hover:text-[#a7dc00]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3.5">
            <a
              href={`tel:${MARKETIEZ_BRAND.phoneRaw}`}
              className="hidden md:inline text-[13px] font-semibold text-[#a7dc00] no-underline"
            >
              {MARKETIEZ_BRAND.phone}
            </a>
            <a
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0044ff] px-5.5 py-2.5 text-sm font-bold text-white no-underline shadow-[0_12px_26px_-10px_rgba(0,68,255,0.45)] transition-colors hover:bg-[#0035cc]"
            >
              Book a Free Call
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          className="relative flex min-h-[90vh] items-end overflow-hidden bg-white pt-[120px] pb-[70px]"
          aria-label="Marketiez Hero"
        >
          <div className="absolute inset-0">
            <img
              src={MARKETIEZ_BRAND.heroPoster}
              alt=""
              className="animate-kenburns h-full w-full object-cover object-[70%_50%]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.94) 36%, rgba(255,255,255,0.56) 56%, rgba(255,255,255,0) 76%), linear-gradient(0deg, #ffffff 0%, rgba(255,255,255,0) 24%)',
              }}
            />
          </div>

          <div className="relative z-2 mx-auto w-[min(1220px,100%-36px)]">
            <div className="hero-stagger max-w-[720px]">
              <p className="mb-4.5 flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">
                <a
                  href="/"
                  onClick={(e) => onNavigate(e, '/')}
                  className="text-[#0044ff] no-underline"
                >
                  StarchainLab
                </a>{' '}
                / {MARKETIEZ_BRAND.name}
              </p>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> Performance Marketing &amp; Reels Studio
              </span>
              <h1
                className="text-[clamp(46px,6.2vw,90px)] leading-[0.96] tracking-[0.01em] text-[#0b0f14] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Content, ads &amp; strategy.{' '}
                <em
                  className="not-italic bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                  }}
                >
                  Built to convert.
                </em>
              </h1>
              <p className="mt-5 max-w-[590px] text-[clamp(16.5px,1.45vw,20px)] leading-[1.55] text-slate-700">
                Marketiez provides end-to-end Instagram Reels production, Meta &amp; Google Ads
                management, Local SEO, social media handling, and lead-gen funnels under one roof.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#reels"
                  onClick={(e) => scrollToSection(e, '#reels')}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0044ff] px-6 py-3 text-[15px] font-bold text-white no-underline shadow-[0_12px_26px_-10px_rgba(0,68,255,0.45)] transition-colors hover:bg-[#0035cc]"
                >
                  Watch Our Reels →
                </a>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full border-[1.5px] border-[#0b0f14] bg-white/75 px-6 py-3 text-[15px] font-bold text-[#0b0f14] no-underline transition-colors hover:bg-[#0b0f14] hover:text-white"
                >
                  Book Free Audit
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Viral Reels Studio', 'Meta & Google Ads', 'Qualified Lead Funnels'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-slate-900/14 bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#0b0f14]"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section className="bg-[#07090e] py-[clamp(72px,9vw,118px)] text-white">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#a7dc00] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Why Marketiez
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Attention is easy to buy.
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                }}
              >
                Trust and leads take strategy.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-[#b7c5d6]">
              Most businesses post random reels or boost posts without a system. We align creative
              storytelling with performance marketing so every view builds revenue.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-4.5 md:grid-cols-3">
              {MARKETIEZ_PAINS.map((p, idx) => (
                <div
                  className="rise-el rounded-2xl border border-white/12 bg-white/3 px-6 py-7"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  key={p.n}
                >
                  <span className="mb-3.5 block text-xs font-bold tracking-[0.16em] text-[#a7dc00]">
                    {p.n}
                  </span>
                  <h3
                    className="mb-2.5 text-[clamp(24px,2.3vw,32px)] uppercase"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.55] text-[#b7c5d6]">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-[#0b1120] py-[clamp(72px,9vw,118px)] text-white" id="how">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#a7dc00] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> How it works
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              From brand audit to
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                }}
              >
                consistent enquiries in weeks.
              </em>
            </h2>
            <ol className="mkt-steps4 relative mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {MARKETIEZ_STEPS.map((st, idx) => (
                <li
                  key={st.n}
                  className="rise-el border-t border-white/18 pt-5"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <b className="mb-3 block text-[13px] text-[#a7dc00]">{st.n}</b>
                  <h3 className="mb-2 text-[26px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {st.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#c3cfdc]">{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="bg-[#07090e] pt-5.5 pb-14">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <a
              href="#reels"
              onClick={(e) => scrollToSection(e, '#reels')}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#a7dc00]/35 px-6.5 py-5 text-white no-underline"
              style={{
                background: 'linear-gradient(100deg, rgba(167,220,0,0.14), rgba(0,68,255,0.16))',
              }}
            >
              <span>
                <b className="mr-2.5 text-[#a7dc00]">@marketiez.__</b>Watch 12 real reels &amp;
                brand campaigns we produced.
              </span>
              <i className="font-bold not-italic text-[#a7dc00]">See 12 Reels →</i>
            </a>
          </div>
        </div>

        {/* 5 Core Growth Systems */}
        <section className="bg-white py-[clamp(72px,9vw,118px)]" id="top">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Core Growth Systems
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Five services Marketiez
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                }}
              >
                delivers for growing brands.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
              Every service Marketiez provides is engineered to turn cold scrollers into warm
              enquiries.
            </p>

            <div className="mt-10 grid gap-[clamp(22px,3vw,38px)]">
              {MARKETIEZ_BEST_SYSTEMS.map((item, idx) => (
                <article
                  key={item.num}
                  className={`group rise-el grid grid-cols-1 overflow-hidden rounded-[22px] border lg:grid-cols-[1fr_1.05fr] ${
                    item.dark
                      ? 'border-transparent text-white shadow-[0_30px_80px_-50px_rgba(6,17,28,0.4)]'
                      : 'border-slate-900/12 bg-[#f4f7fa] shadow-[0_30px_80px_-50px_rgba(6,17,28,0.4)]'
                  }`}
                  style={
                    item.dark
                      ? { background: 'linear-gradient(160deg, #0b1626, #13305a)' }
                      : undefined
                  }
                >
                  <div
                    className={`relative grid min-h-[410px] place-items-center overflow-hidden ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                    style={{ background: 'linear-gradient(160deg, #07121f, #0f2a4d)' }}
                  >
                    {item.mediaType === 'video' ? (
                      <div className="relative z-1 aspect-[9/19] w-[min(46%,220px)] overflow-hidden rounded-[28px] border-[6px] border-[#05090f] bg-black shadow-[0_36px_70px_-28px_rgba(0,0,0,0.85)]">
                        <video
                          muted
                          playsInline
                          loop
                          autoPlay
                          preload="none"
                          poster={item.poster}
                          className="block h-full w-full object-cover"
                        >
                          <source src={item.video} type="video/mp4" />
                        </video>
                      </div>
                    ) : (
                      <>
                        <div className="absolute top-[10%] right-[6%] z-0 aspect-[4/5] w-[min(42%,210px)] rotate-7 overflow-hidden rounded-[14px] bg-white opacity-90 shadow-[0_36px_70px_-28px_rgba(0,0,0,0.75)] transition-transform duration-700 group-hover:-translate-y-[2%] group-hover:rotate-9 group-hover:scale-[1.02]">
                          <img
                            src={item.backImg}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="relative z-1 aspect-[4/5] w-[min(64%,310px)] translate-y-[6%] -rotate-4 overflow-hidden rounded-[14px] bg-white shadow-[0_36px_70px_-28px_rgba(0,0,0,0.75)] transition-transform duration-700 group-hover:translate-y-[2%] group-hover:-rotate-2 group-hover:scale-[1.02]">
                          <img
                            src={item.frontImg}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex flex-col justify-center p-[clamp(24px,4vw,52px)]">
                    <div
                      className={`mb-3.5 text-[13px] font-semibold tracking-[0.14em] ${
                        item.dark ? 'text-[#a7dc00]' : 'text-[#0044ff]'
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
                          <span className="mt-0.5 grid h-4.5 w-4.5 flex-none place-items-center rounded-full bg-[#a7dc00] text-[10px] text-[#02121c]">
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
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0044ff] px-5.5 py-2.5 text-sm font-bold text-white no-underline hover:bg-[#0035cc]"
                      >
                        Get Started →
                      </a>
                      <a
                        href="#reels"
                        onClick={(e) => scrollToSection(e, '#reels')}
                        className={`inline-flex min-h-[48px] items-center justify-center rounded-full border px-5.5 py-2.5 text-sm font-bold no-underline ${
                          item.dark
                            ? 'border-white/30 text-white hover:bg-white hover:text-[#0b0f14]'
                            : 'border-[#0b0f14] text-[#0b0f14] hover:bg-[#0b0f14] hover:text-white'
                        }`}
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
        <section
          className="bg-[#07090e] py-[clamp(72px,9vw,118px)] text-white"
          id="reels"
          aria-label="Marketiez Instagram Reels"
        >
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#a7dc00] uppercase">
                  <span className="h-0.5 w-4.5 bg-current" /> Instagram Reels · @marketiez.__
                </span>
                <h2
                  className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  12 Reels that{' '}
                  <em
                    className="not-italic bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                    }}
                  >
                    stop the scroll.
                  </em>
                </h2>
                <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-[#b7c5d6]">
                  Real reels produced by Marketiez — creative hooks, brand storytelling, and
                  high-retention edits built to turn attention into enquiries.
                </p>
              </div>
              <a
                href={MARKETIEZ_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0044ff] px-5.5 py-2.5 text-sm font-bold text-white no-underline hover:bg-[#0035cc]"
              >
                Follow @marketiez.__ →
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4.5">
              {MARKETIEZ_REELS.map((reel, idx) => (
                <article
                  className="group rise-el relative cursor-pointer overflow-hidden rounded-[18px] border border-white/12 bg-[#0b1626] transition-all hover:-translate-y-1 hover:border-[#a7dc00]/65 hover:shadow-[0_24px_50px_-24px_rgba(0,68,255,0.55)]"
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
                  <div className="relative aspect-[9/16] overflow-hidden bg-[#06111c]">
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
                        className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={reel.poster}
                        alt={reel.title}
                        loading="lazy"
                        className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${reel.title} on Instagram`}
                      title="Watch on Instagram"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-2.5 right-2.5 z-2 grid h-8.5 w-8.5 place-items-center rounded-full border border-white/22 bg-[#020609]/72 text-white no-underline backdrop-blur-md transition-all hover:scale-110 hover:border-[#a7dc00] hover:bg-[#020609]/92 hover:text-[#a7dc00]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                    <button
                      type="button"
                      aria-label={`Play ${reel.title}`}
                      className="absolute top-1/2 left-1/2 grid h-13 w-13 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/92 pl-0.5 text-lg text-[#0b0f14] shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-110"
                    >
                      ▶
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Service Packs */}
        <section className="bg-white py-[clamp(72px,9vw,118px)]" id="packs">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> Service Packs
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Pick the goal.
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                }}
              >
                Scale the channel.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
              Modular marketing services we provide for founders, local brands, and high-growth
              D2C companies.
            </p>
          </div>

          <div className="my-6 overflow-hidden border-y border-slate-900/12 py-3.5" aria-hidden="true">
            <div className="animate-mkt-tick flex w-max gap-9">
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
              {MARKETIEZ_PACKS.map((pk) => (
                <div
                  className="group rise-el relative isolate grid grid-cols-1 items-center gap-6 overflow-hidden border-b border-slate-900/14 px-4 py-[clamp(22px,3vw,34px)] lg:grid-cols-[60px_1.1fr_1fr_170px]"
                  key={pk.n}
                >
                  <span className="pointer-events-none absolute inset-0 -z-1 origin-left scale-x-0 bg-[#0b1120] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="text-sm font-bold text-[#0044ff] transition-colors group-hover:text-[#a7dc00]">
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
                      href="#book"
                      onClick={(e) => scrollToSection(e, '#book')}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0044ff] px-5 py-2.5 text-sm font-bold text-white no-underline hover:bg-[#0035cc]"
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
        <section className="bg-[#07090e] py-[clamp(72px,9vw,118px)] text-white" id="os">
          <div className="mx-auto grid w-[min(1220px,100%-36px)] gap-10">
            <div>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#a7dc00] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> Engagement Models
              </span>
              <h2
                className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Want all of it?
                <br />
                <em
                  className="not-italic bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                  }}
                >
                  Marketiez Growth OS.
                </em>
              </h2>
              <p className="mt-3.5 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-[#b7c5d6]">
                Reels production, social media management, Meta &amp; Google Ads, and conversion
                tracking managed by one dedicated team.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 gap-4.5 md:grid-cols-2 lg:grid-cols-3">
              {MARKETIEZ_TIERS.map((tier, idx) => (
                <div
                  className={`rise-el flex min-w-0 flex-col rounded-2xl border px-6 py-7 ${
                    tier.hot
                      ? 'border-[#a7dc00]'
                      : 'border-white/14 bg-white/4'
                  }`}
                  style={{
                    transitionDelay: `${idx * 100}ms`,
                    background: tier.hot
                      ? 'linear-gradient(180deg, rgba(0,68,255,0.18), rgba(167,220,0,0.08))'
                      : undefined,
                  }}
                  key={tier.name}
                >
                  <span className="text-[11.5px] font-bold tracking-[0.12em] text-[#a7dc00] uppercase">
                    {tier.tag}
                  </span>
                  <h3 className="mt-3 text-[28px] uppercase" style={{ fontFamily: 'var(--d)' }}>
                    {tier.name}
                  </h3>
                  <p className="mt-3 mb-5.5 flex-1 text-[14.5px] leading-[1.55] text-[#c3cfdc]">
                    {tier.desc}
                  </p>
                  <a
                    href="#book"
                    onClick={(e) => scrollToSection(e, '#book')}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0044ff] px-5.5 py-2.5 text-sm font-bold text-white no-underline hover:bg-[#0035cc]"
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
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> FAQ
              </span>
              <h2
                className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Questions before
                <br />
                we launch.
              </h2>
              <p className="mt-3.5 text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
                Need a custom plan? Email{' '}
                <a href={`mailto:${MARKETIEZ_BRAND.email}`} className="text-[#0044ff]">
                  {MARKETIEZ_BRAND.email}
                </a>{' '}
                or call {MARKETIEZ_BRAND.phone}.
              </p>
            </div>
            <div>
              {MARKETIEZ_FAQS.map((f, idx) => (
                <details
                  key={f.q}
                  className="rise-el border-t border-slate-900/12 py-4.5"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <summary className="cursor-pointer text-[17px] font-bold">{f.q}</summary>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Book Strategy Call */}
        <section
          id="book"
          className="relative overflow-hidden py-[clamp(72px,9vw,120px)] text-[#0b0f14]"
          style={{
            background:
              'radial-gradient(60% 70% at 85% 20%, rgba(167,220,0,0.14), transparent 60%), radial-gradient(50% 60% at 15% 80%, rgba(0,68,255,0.1), transparent 60%), linear-gradient(180deg, #f5f9fd 0%, #eef5fb 100%)',
          }}
        >
          <div className="mx-auto grid w-[min(1220px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
                <span className="h-0.5 w-4.5 bg-current" /> Free Growth Audit
              </span>
              <h2
                className="text-[clamp(40px,5.4vw,72px)] leading-[0.96] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Let&apos;s scale your
                <br />
                <em
                  className="not-italic bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                  }}
                >
                  brand with Marketiez.
                </em>
              </h2>
              <p className="mt-3.5 text-[clamp(16px,1.35vw,19px)] leading-[1.55] text-slate-600">
                Book a free 20-minute strategy call. We will audit your Instagram, ads, and funnel
                and share a clear 30-day growth roadmap.
              </p>
              <ul className="my-5.5 grid gap-2.5 font-semibold">
                {[
                  'Free, no obligation',
                  'No long-term lock-in contracts',
                  'Direct strategy team — Reels, Meta & Google Ads',
                ].map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#a7dc00] shadow-[0_0_0_4px_rgba(167,220,0,0.25)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3.5 text-[17px] font-bold">
                Call or WhatsApp{' '}
                <a href={`tel:${MARKETIEZ_BRAND.phoneRaw}`} className="text-[#0044ff]">
                  {MARKETIEZ_BRAND.phone}
                </a>
              </p>
              <p className="font-semibold">
                Or email{' '}
                <a href={`mailto:${MARKETIEZ_BRAND.email}`} className="text-[#0044ff]">
                  {MARKETIEZ_BRAND.email}
                </a>
              </p>
            </div>

            <div className="rise-el overflow-hidden rounded-[18px] border border-slate-900/12 bg-white shadow-[0_40px_90px_-30px_rgba(6,17,28,0.32)]">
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
                      Email
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="you@brand.com"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Brand / Instagram Handle
                      <input
                        name="brand"
                        placeholder="@yourbrand"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      What do you need?
                      <select
                        name="service"
                        className="min-h-[48px] w-full rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      >
                        <option>Instagram Reels &amp; Social Media Management</option>
                        <option>Meta &amp; Google Performance Ads</option>
                        <option>Full Marketiez Growth OS</option>
                        <option>SEO &amp; Google Maps</option>
                        <option>Branding &amp; Website Funnel</option>
                      </select>
                    </label>
                    <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                      Anything we should know?
                      <textarea
                        name="notes"
                        placeholder="Optional: your goals, monthly ad budget, or Instagram link"
                        className="min-h-[100px] w-full resize-y rounded-[10px] border border-slate-900/12 bg-white px-3.5 py-2.5 text-[15.5px] font-medium text-[#0b0f14] normal-case"
                      />
                    </label>
                    <button
                      className="md:col-span-2 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#0044ff] px-6 py-3 text-[16.5px] font-bold text-white hover:bg-[#0035cc]"
                      type="submit"
                    >
                      Request Free Audit →
                    </button>
                  </form>
                ) : (
                  <div
                    className="rounded-xl border border-[#9be3c2] bg-[#e9fbf3] p-4.5 text-base leading-[1.55] text-[#0b3b2a]"
                    role="status"
                    aria-live="polite"
                  >
                    <strong>Thanks! Marketiez got your request.</strong> Our team will reach out on
                    WhatsApp/call within 24 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Services Tiles */}
        <section className="bg-white pt-5 pb-[clamp(64px,8vw,108px)]">
          <div className="mx-auto w-[min(1220px,100%-36px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#0044ff] uppercase">
              <span className="h-0.5 w-4.5 bg-current" /> More from Marketiez
            </span>
            <h2
              className="text-[clamp(38px,5vw,68px)] leading-[0.96] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Everything a brand needs
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #0044ff 0%, #2563eb 55%, #ff6b00 100%)',
                }}
              >
                to dominate online.
              </em>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {MARKETIEZ_SERVICES_TILES.map((t) => (
                <a
                  key={t.title}
                  className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0b1626] p-5.5 text-white no-underline"
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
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
                      background: 'linear-gradient(180deg, rgba(5,9,15,0.1), rgba(5,9,15,0.88) 80%)',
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

      <footer className="bg-[#07090e] pt-[clamp(56px,7vw,90px)] pb-8.5 text-white">
        <div className="mx-auto w-[min(1220px,100%-36px)]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a
                href="/marketing"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex rounded-[10px] bg-white px-3.5 py-2"
              >
                <img
                  src="/marketing-assets/img/marketiez-logo.webp"
                  alt={MARKETIEZ_BRAND.name}
                  className="block h-[34px] w-auto"
                />
              </a>
              <p className="mt-3.5 max-w-[320px] text-[14.5px] text-slate-400">
                Performance marketing, Instagram Reels production, Meta &amp; Google Ads, SEO, and
                brand growth — a StarchainLab venture.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#a7dc00] uppercase" style={{ fontFamily: 'var(--d)' }}>
                Services
              </h4>
              <a href="#top" onClick={(e) => scrollToSection(e, '#top')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                Viral Reels Production
              </a>
              <a href="#top" onClick={(e) => scrollToSection(e, '#top')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                Meta &amp; Google Ads
              </a>
              <a href="#packs" onClick={(e) => scrollToSection(e, '#packs')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                SEO &amp; Google Maps
              </a>
              <a href="#os" onClick={(e) => scrollToSection(e, '#os')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                Marketiez Growth OS
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#a7dc00] uppercase" style={{ fontFamily: 'var(--d)' }}>
                Explore
              </h4>
              <a href="#reels" onClick={(e) => scrollToSection(e, '#reels')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                12 Instagram Reels
              </a>
              <a href={MARKETIEZ_BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                @marketiez.__
              </a>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                StarchainLab Home
              </a>
              <a href="/about" onClick={(e) => onNavigate(e, '/about')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                About StarchainLab
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-[15px] tracking-[0.12em] text-[#a7dc00] uppercase" style={{ fontFamily: 'var(--d)' }}>
                Get in touch
              </h4>
              <a href={`tel:${MARKETIEZ_BRAND.phoneRaw}`} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                {MARKETIEZ_BRAND.phone}
              </a>
              <a href={`mailto:${MARKETIEZ_BRAND.email}`} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                {MARKETIEZ_BRAND.email}
              </a>
              <a href="#book" onClick={(e) => scrollToSection(e, '#book')} className="mb-2.5 block text-[14.5px] text-[#c3cfdc] no-underline hover:text-[#a7dc00]">
                Book a free audit
              </a>
            </div>
          </div>
          <div className="mt-10.5 flex flex-wrap justify-between gap-3 border-t border-white/12 pt-5 text-[13.5px] text-slate-400">
            <span>© 2026 {MARKETIEZ_BRAND.name}. All rights reserved.</span>
            <span>{MARKETIEZ_BRAND.location}</span>
          </div>
        </div>
      </footer>

      {activeReel && (
        <div
          className="fixed inset-0 z-120 grid place-items-center bg-[#020609]/85 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative aspect-[9/16] w-[min(390px,100%)] max-h-[88vh] overflow-hidden rounded-[22px] border border-white/16 bg-[#07090e] shadow-[0_40px_100px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel"
              className="absolute top-3 right-3 z-5 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/25 bg-[#07090e]/75 text-white backdrop-blur-md"
            >
              ✕
            </button>
            {activeReel.videoSrc ? (
              <video
                src={activeReel.videoSrc}
                poster={activeReel.poster}
                controls
                autoPlay
                playsInline
                className="block h-full w-full bg-black object-cover"
              />
            ) : (
              <div className="relative h-full w-full overflow-hidden bg-black">
                <iframe
                  src={`${activeReel.embedUrl}?cr=1&v=14`}
                  title={activeReel.title}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  scrolling="no"
                  className="absolute -top-[58px] left-0 h-[calc(100%+126px)] w-full border-0 bg-black"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
