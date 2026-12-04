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
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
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
    <div
      ref={pageRef}
      className="min-h-screen overflow-x-clip bg-[#f3f3f4] text-[#111111]"
      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Top GSAP Scroll Progress Bar */}
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 z-80 h-[3px] bg-black/5"
        aria-hidden="true"
      >
        <div
          className="gm-top-progress-fill h-full w-0"
          style={{ background: 'linear-gradient(90deg, #b91c1c 0%, #ef4444 100%)' }}
        />
      </div>

      {/* Royal Casino Navbar (Transparent at top -> dark on scroll) */}
      <header
        className={`fixed top-[3px] left-0 right-0 z-60 border-b transition-all duration-300 ${
          navSolid
            ? 'border-white/10 bg-[#111111]/95 backdrop-blur-md shadow-[0_12px_30px_-16px_rgba(0,0,0,0.45)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-[min(1280px,100%-36px)] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <a
              href="/"
              onClick={(e) => onNavigate(e, '/')}
              aria-label={GAMING_BRAND.company}
              className="inline-flex items-center gap-2 no-underline"
            >
              <img
                src={GAMING_BRAND.logo}
                alt={GAMING_BRAND.company}
                className={`block h-7 w-auto transition-all duration-300 ${
                  navSolid ? 'brightness-0 invert' : 'brightness-0'
                }`}
              />
            </a>

            <nav className="hidden lg:flex items-center gap-2" aria-label="Gaming navigation">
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
                  className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold no-underline transition-all ${
                    isHome
                      ? navSolid
                        ? 'bg-white/15 text-white'
                        : 'bg-white text-[#111111] shadow-xs'
                      : navSolid
                        ? 'text-white/75 hover:text-white'
                        : 'text-slate-600 hover:text-[#111111]'
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#games"
              onClick={(e) => scrollToSection(e, '#games')}
              aria-label="Browse games"
              className={`hidden sm:grid h-10 w-10 place-items-center rounded-full border no-underline transition-colors ${
                navSolid
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-black/10 bg-white text-[#111111]'
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </a>
            <a
              href="#engine"
              onClick={(e) => scrollToSection(e, '#engine')}
              className={`hidden sm:inline-flex h-10 items-center rounded-full border px-5 text-[13.5px] font-semibold no-underline transition-colors ${
                navSolid
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  : 'border-black/10 bg-white text-[#111111] hover:bg-slate-100'
              }`}
            >
              Live Demo
            </a>
            <a
              href="#book"
              onClick={(e) => scrollToSection(e, '#book')}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#b91c1c] px-5.5 text-[13.5px] font-bold text-white no-underline shadow-[0_10px_24px_-8px_rgba(185,28,28,0.55)] transition-all hover:bg-[#991b1b]"
            >
              Build Now <span>→</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Exact Royal Casino 3-Column Editorial Hero */}
        <section
          className="relative overflow-hidden pt-[84px] pb-12"
          id="hero"
          aria-label="StarchainLab Gaming Platforms Hero"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
        >
          <div className="mx-auto grid w-[min(1280px,100%-36px)] grid-cols-1 items-center gap-5 lg:grid-cols-[0.82fr_1.32fr_0.86fr]">
            {/* Left Column */}
            <div className="flex flex-col justify-between gap-7">
              <div>
                <p className="gm-hero-anim gm-slide-text mb-3 text-xs font-bold tracking-[0.18em] text-[#c81e1e] uppercase">
                  {slide.eyebrow}
                </p>
                <h1
                  className="gm-hero-anim gm-slide-text text-[clamp(40px,4.2vw,60px)] leading-[0.98] font-extrabold tracking-[-0.03em] uppercase"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  <span className="block text-[#111111]">{slide.titleTop}</span>
                  <span className="block text-[#c81e1e]">{slide.titleAccent}</span>
                </h1>
                <p className="gm-hero-anim gm-slide-text mt-4 max-w-[350px] text-[14.5px] leading-[1.6] text-slate-600">
                  {slide.desc}
                </p>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="gm-hero-anim mt-6 inline-flex h-12 items-center gap-3 rounded-full bg-[#b91c1c] px-7 text-sm font-bold text-white no-underline shadow-[0_14px_28px_-10px_rgba(185,28,28,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#991b1b]"
                >
                  Build Your Platform <span>→</span>
                </a>
              </div>

              {/* 3 Stats with vertical dividers */}
              <div className="gm-hero-anim grid max-w-[340px] grid-cols-3 divide-x divide-slate-300 border-t border-slate-200 pt-5">
                <div className="pr-3">
                  <strong className="block text-xl font-extrabold text-[#111111]">500+</strong>
                  <span className="text-[11.5px] text-slate-500">Game Modules</span>
                </div>
                <div className="px-3">
                  <strong className="block text-xl font-extrabold text-[#111111]">24/7</strong>
                  <span className="text-[11.5px] text-slate-500">Live Support</span>
                </div>
                <div className="pl-3">
                  <strong className="block text-xl font-extrabold text-[#111111]">50K+</strong>
                  <span className="text-[11.5px] text-slate-500">Concurrent</span>
                </div>
              </div>

              {/* Bottom-left avatar stack */}
              <div className="gm-hero-anim flex items-center gap-3">
                <div className="flex items-center">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
                  ].map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className={`h-9 w-9 rounded-full border-2 border-[#f3f3f4] object-cover ${
                        i > 0 ? '-ml-2.5' : ''
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs leading-tight">
                  <strong className="block text-[#111111]">Join 50+ Operators</strong>
                  <span className="text-slate-500">Platforms Worldwide</span>
                </div>
                <a
                  href="#games"
                  onClick={(e) => scrollToSection(e, '#games')}
                  aria-label="Explore game modules"
                  className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-slate-300 bg-white text-sm text-[#111111] no-underline transition-colors hover:border-[#b91c1c] hover:text-[#b91c1c]"
                >
                  →
                </a>
              </div>
            </div>

            {/* Centerpiece: Exact 3D Royal Queen + Floating Cards with GSAP 3D Parallax */}
            <div className="gm-center-stage relative mx-auto flex w-full max-w-[540px] items-center justify-center [perspective:1100px]">
              <div
                ref={centerCardRef}
                className="gm-center-float group relative w-full overflow-hidden rounded-[28px] will-change-transform"
              >
                <div
                  className="pointer-events-none absolute inset-x-10 bottom-2 top-10 -z-1 rounded-[32px] bg-[#b91c1c]/30 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <img
                  src={slide.centerImg}
                  alt="StarchainLab Custom Casino & Gaming Platform Showcase"
                  className="mx-auto block h-auto w-full max-h-[600px] object-contain drop-shadow-[0_30px_50px_rgba(18,8,10,0.32)] transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[320%] group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Right Column: Tracker + 2 Stacked Dark Crimson Spotlight Cards */}
            <div className="relative flex flex-col justify-between gap-6">
              {/* Giant Faint Spade Watermark */}
              <div
                className="pointer-events-none absolute -top-6 right-8 select-none text-[180px] leading-none text-black/[0.035]"
                aria-hidden="true"
              >
                ♠
              </div>

              {/* 01 - 04 Live GSAP Scroll Tracker */}
              <div className="relative z-2 flex items-center justify-end">
                <div className="flex items-center gap-2 lg:flex-col">
                  {GAMING_TRACKER_SECTIONS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        onClick={(e) => scrollToSection(e, `#${sec.id}`)}
                        title={sec.label}
                        className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold no-underline transition-all ${
                          isActive
                            ? 'border-2 border-[#b91c1c] bg-white text-[#b91c1c] shadow-sm'
                            : 'text-slate-400 hover:text-[#111111]'
                        }`}
                      >
                        {sec.num}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* 2 Dark Crimson Feature Cards */}
              <div className="relative z-2 grid gap-4">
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
                    className="group relative flex h-[144px] items-end overflow-hidden rounded-[18px] bg-[#12080a] p-5 text-white no-underline shadow-[0_24px_48px_-20px_rgba(18,8,10,0.45)]"
                  >
                    <img
                      src={c.img}
                      alt={c.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(18,8,10,0.12) 0%, rgba(18,8,10,0.92) 88%)',
                      }}
                    />
                    <div className="relative z-2 flex w-full items-center justify-between gap-3">
                      <div>
                        <strong className="block text-base font-bold">{c.title}</strong>
                        <span className="text-xs text-white/75">{c.sub}</span>
                      </div>
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-white text-sm font-bold text-[#111111] transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Bottom Slide Controls */}
              <div className="relative z-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setSlideIdx((p) => (p - 1 + GAMING_HERO_SLIDES.length) % GAMING_HERO_SLIDES.length)
                  }
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-slate-300 bg-white text-sm text-[#111111] hover:border-[#b91c1c]"
                >
                  ←
                </button>
                <div className="flex items-center gap-1.5">
                  {GAMING_HERO_SLIDES.map((s, i) => (
                    <span
                      key={s.titleTop}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        slideIdx === i ? 'bg-[#b91c1c]' : 'bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => setSlideIdx((p) => (p + 1) % GAMING_HERO_SLIDES.length)}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-slate-300 bg-white text-sm text-[#111111] hover:border-[#b91c1c]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="border-y border-slate-200 bg-white py-8">
          <div className="mx-auto grid w-[min(1280px,100%-36px)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GAMING_STATS.map((st) => (
              <div
                className="gm-reveal-card border-l-2 border-[#b91c1c] px-4 py-2"
                key={st.label}
              >
                <strong
                  className="block text-[clamp(26px,2.8vw,36px)] font-extrabold text-[#111111]"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {st.value}
                </strong>
                <span className="text-xs font-medium text-slate-500">{st.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* All Types of Casino & Multiplayer Games */}
        <section className="bg-[#f3f3f4] py-[clamp(68px,8vw,112px)]" id="games">
          <div className="mx-auto w-[min(1280px,100%-36px)]">
            <div className="mb-11 max-w-[760px]">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.16em] text-[#b91c1c] uppercase">
                What StarchainLab Builds &amp; Provides
              </span>
              <h2
                className="text-[clamp(32px,4.2vw,54px)] font-extrabold tracking-[-0.025em] text-[#111111]"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Every flagship casino &amp;{' '}
                <span className="text-[#c81e1e]">multiplayer game under one roof.</span>
              </h2>
              <p className="mt-3 text-base text-slate-600">
                From Aviator/Crash, Teen Patti &amp; Colour Prediction to Roulette, Mines, Slots
                and Sportsbooks — engineered 100% in-house with custom themes and provably fair math.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {GAMING_CATALOG.map((item) => (
                <article
                  key={item.title}
                  className="gm-reveal-card group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_20px_50px_-28px_rgba(0,0,0,0.16)] transition-all hover:-translate-y-1.5 hover:border-[#b91c1c]/45"
                >
                  <div className="relative h-48 overflow-hidden bg-[#12080a]">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 right-3.5 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-bold tracking-[0.12em] text-[#b91c1c]">
                      {item.tag}
                    </span>
                    <h3
                      className="mt-2 mb-2 text-[22px] font-extrabold text-[#111111]"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.55] text-slate-600">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Live Engine & Telemetry (Dark Crimson Contrast Band) */}
        <section className="bg-[#12080a] py-[clamp(68px,8vw,112px)] text-white" id="engine">
          <div className="mx-auto grid w-[min(1280px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-3 inline-block text-xs font-bold tracking-[0.16em] text-[#ef4444] uppercase">
                Real-Time Engine
              </span>
              <h2
                className="mb-3.5 text-[clamp(30px,3.8vw,48px)] font-extrabold text-white"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                {GAMING_ENGINE_MODES[engineTab].title}
              </h2>
              <p className="mb-6 text-base text-slate-300">
                {GAMING_ENGINE_MODES[engineTab].desc}
              </p>
              <div className="mb-6 flex flex-wrap gap-2.5">
                {GAMING_ENGINE_MODES.map((m, idx) => (
                  <button
                    type="button"
                    key={m.key}
                    onClick={() => setEngineTab(idx)}
                    className={`cursor-pointer rounded-full border px-4.5 py-2.5 text-[13.5px] font-bold transition-all ${
                      engineTab === idx
                        ? 'border-[#b91c1c] bg-[#b91c1c] text-white'
                        : 'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <a
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6.5 text-sm font-bold text-[#111111] no-underline transition-colors hover:bg-[#f3f3f4]"
              >
                See Live Admin + Game Demo →
              </a>
            </div>

            <div className="gm-reveal-card rounded-[22px] border border-[#ef4444]/35 bg-[#1b0c10] p-6 shadow-[0_32px_70px_-24px_rgba(185,28,28,0.35)]">
              <div className="mb-3.5 flex justify-between border-b border-white/10 pb-3.5 text-[11.5px] font-bold tracking-[0.1em] text-[#ef4444]">
                <span>ENGINE STREAM · {GAMING_ENGINE_MODES[engineTab].label.toUpperCase()}</span>
                <span>WS CONNECTED</span>
              </div>
              <div className="grid gap-2.5">
                {GAMING_ENGINE_MODES[engineTab].telemetry.map(([left, mid, right]) => (
                  <div
                    key={left}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/5 px-4 py-3.5 text-[13.5px]"
                  >
                    <div>
                      <strong>{left}</strong>
                      <small className="block text-[11.5px] text-slate-400">{mid}</small>
                    </div>
                    <span className="rounded-full bg-emerald-500/18 px-3 py-1 text-[11.5px] font-bold text-emerald-400">
                      {right}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Platform Core & Packages */}
        <section className="bg-white py-[clamp(68px,8vw,112px)]" id="infra">
          <div className="mx-auto w-[min(1280px,100%-36px)]">
            <div className="mb-11 max-w-[740px]">
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.16em] text-[#b91c1c] uppercase">
                Complete Platform Core
              </span>
              <h2
                className="text-[clamp(32px,4.2vw,54px)] font-extrabold text-[#111111]"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Wallets, agents, KYC &amp;{' '}
                <span className="text-[#c81e1e]">anti-fraud ready on day one.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {GAMING_INFRA_PILLARS.map((p) => (
                <div
                  className="gm-reveal-card rounded-[20px] border border-slate-200 bg-[#f3f3f4] px-6 py-7"
                  key={p.num}
                >
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#b91c1c]">
                    {p.num} / INFRASTRUCTURE
                  </span>
                  <h3
                    className="mt-2.5 mb-2 text-2xl font-extrabold text-[#111111]"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[14.5px] text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {GAMING_TIERS.map((tier) => (
                <div
                  className={`gm-reveal-card flex flex-col rounded-[22px] border px-6 py-7.5 ${
                    tier.hot
                      ? 'border-[#b91c1c] bg-[#12080a] text-white shadow-[0_28px_60px_-24px_rgba(185,28,28,0.45)]'
                      : 'border-slate-200 bg-[#f3f3f4] text-[#111111]'
                  }`}
                  key={tier.name}
                >
                  <span
                    className={`text-[11px] font-bold tracking-[0.12em] ${
                      tier.hot ? 'text-[#ef4444]' : 'text-[#b91c1c]'
                    }`}
                  >
                    {tier.tag}
                  </span>
                  <h3
                    className="mt-2.5 mb-3 text-[25px] font-extrabold"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`mb-6 flex-1 text-[14.5px] ${
                      tier.hot ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {tier.desc}
                  </p>
                  <a
                    href="#book"
                    onClick={(e) => scrollToSection(e, '#book')}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-[#991b1b]"
                  >
                    {tier.cta} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Launch / Demo Form */}
        <section className="bg-[#f3f3f4] py-[clamp(68px,8vw,112px)]" id="book">
          <div className="mx-auto grid w-[min(1280px,100%-36px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="mb-2.5 inline-block text-xs font-bold tracking-[0.16em] text-[#b91c1c] uppercase">
                Launch Your Gaming Platform
              </span>
              <h2
                className="text-[clamp(32px,4vw,52px)] font-extrabold text-[#111111]"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Ready to ship your{' '}
                <span className="text-[#c81e1e]">casino or multiplayer app?</span>
              </h2>
              <p className="mt-3.5 text-base text-slate-600">
                Tell us which games you want to launch — our gaming architects will demonstrate
                live builds and share a clear timeline &amp; cost breakdown.
              </p>
              <p className="mt-5 font-bold text-[#111111]">
                Call / WhatsApp: {GAMING_BRAND.phone} · {GAMING_BRAND.email}
              </p>
            </div>

            <div className="gm-reveal-card rounded-[22px] border border-slate-200 bg-white p-[clamp(24px,3vw,34px)] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.18)]">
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
                      placeholder="Full name"
                      className="min-h-[46px] w-full rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                    Phone / WhatsApp
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      className="min-h-[46px] w-full rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@brand.com"
                      className="min-h-[46px] w-full rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                    Target Platform
                    <input
                      name="platform"
                      placeholder="Web + Android APK + iOS"
                      className="min-h-[46px] w-full rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    />
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                    Games / Platform Scope
                    <select
                      name="scope"
                      className="min-h-[46px] w-full rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    >
                      <option>Full Multi-Game Casino Suite (Aviator, Teen Patti, Slots, Mines)</option>
                      <option>Aviator / Crash + Colour Trading Platform</option>
                      <option>Teen Patti / Poker / Rummy Multiplayer</option>
                      <option>Sportsbook &amp; Live Odds Exchange</option>
                      <option>Crypto / Web3 Casino with USDT Wallet</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-xs font-bold tracking-[0.08em] text-slate-600 uppercase">
                    Project Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: payment gateways, custom theme, or launch timeline"
                      className="min-h-[92px] w-full resize-y rounded-[10px] border border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[14.5px] font-normal text-[#111111]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-bold text-white hover:bg-[#991b1b]"
                  >
                    Book Live Gaming Demo →
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-xl border border-emerald-500/45 bg-emerald-50 p-4.5 text-[15.5px] text-emerald-900"
                  role="status"
                  aria-live="polite"
                >
                  <strong>Thanks! StarchainLab received your gaming platform request.</strong> Our
                  team will reach out on WhatsApp/call within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#111111] pt-[clamp(52px,6vw,80px)] pb-7.5 text-white">
        <div className="mx-auto w-[min(1280px,100%-36px)]">
          <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="inline-flex items-center">
                <img
                  src={GAMING_BRAND.logo}
                  alt={GAMING_BRAND.company}
                  className="h-[30px] w-auto brightness-0 invert"
                />
              </a>
              <p className="mt-3.5 max-w-[300px] text-sm text-slate-400">
                Real-time casino platforms, multiplayer card games, Web3, CRM/ERP &amp; algo bots
                engineered 100% in-house.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-[13.5px] font-bold tracking-[0.1em] text-[#ef4444] uppercase">
                Gaming Suite
              </h4>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Aviator &amp; Crash
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Teen Patti &amp; Poker
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Colour Trading &amp; WinGo
              </a>
              <a href="#games" onClick={(e) => scrollToSection(e, '#games')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Slots, Mines &amp; Roulette
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-[13.5px] font-bold tracking-[0.1em] text-[#ef4444] uppercase">
                StarchainLab
              </h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Home
              </a>
              <a href="/smart-contract" onClick={(e) => onNavigate(e, '/smart-contract')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Smart Contracts
              </a>
              <a href="/algo-bot" onClick={(e) => onNavigate(e, '/algo-bot')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                Algo-Bot
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                CRM &amp; ERP
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-[13.5px] font-bold tracking-[0.1em] text-[#ef4444] uppercase">
                Get in touch
              </h4>
              <a href={`tel:${GAMING_BRAND.phoneRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {GAMING_BRAND.phone}
              </a>
              <a href={`tel:${GAMING_BRAND.phoneAltRaw}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {GAMING_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${GAMING_BRAND.email}`} className="mb-2 block text-sm text-slate-300 no-underline hover:text-white">
                {GAMING_BRAND.email}
              </a>
            </div>
          </div>
          <div className="mt-9.5 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4.5 text-[13px] text-slate-500">
            <span>© 2026 {GAMING_BRAND.company}. All rights reserved.</span>
            <span>{GAMING_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
