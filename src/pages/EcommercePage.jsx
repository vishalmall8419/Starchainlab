import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initEcommerceAnimations, initMagicCursor } from './ecommerceAnimations';
import '../styles/ecommerce-page.css';

gsap.registerPlugin(ScrollTrigger);

const AGNTIX_CSS_FILES = [
  '/agntix/_next/static/chunks/b5bb3db5a82320c2.css',
  '/agntix/_next/static/chunks/296b11194d15ffd6.css',
  '/agntix/_next/static/chunks/528fc8df933fd07c.css',
  '/agntix/_next/static/chunks/d97dde31d07d053c.css',
];

const AGNTIX_BODY_CLASSES = [
  'tp-magic-cursor',
  'inter_7db5d568-module__bYszna__variable',
  'besley_5922fc2a-module__yjd7_W__variable',
  'space_grotesk_fda1581d-module__XRjTfa__variable',
  'playfair_display_9334921f-module__ipJndG__variable',
  'satisfy_f309ba80-module__2NfX6W__variable',
  'teko_7b77c0ed-module__GqLOmq__variable',
  'phudu_763a161a-module__NrgXHG__variable',
  'poppins_837b773c-module__2PwXsq__variable',
  'onest_981270ba-module__OOlgpW__variable',
];

const HERO_TRAIL_IMAGES = [
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80',
];

const DNA_STEPS = [
  {
    num: '001',
    title: 'Custom Storefronts',
    desc: 'We engineer bespoke e-commerce websites from scratch — fast, mobile-first storefronts tailored to your brand identity and product catalog.',
  },
  {
    num: '002',
    title: 'Conversion-\nFirst UX',
    desc: 'Every product page, smart filter, cart drawer, and one-click checkout flow is crafted to turn first-time visitors into repeat buyers.',
  },
  {
    num: '003',
    title: 'Multi-Vendor Scale',
    desc: 'Launch full marketplaces with vendor onboarding, automated split commissions, SKU management, and real-time order tracking.',
  },
  {
    num: '004',
    title: 'Data-Driven Insights',
    desc: 'Built-in analytics, Razorpay/Stripe/UPI & COD integrations, and live inventory sync so every business decision is backed by real data.',
  },
];

const RECENT_PROJECTS = [
  {
    num: '01',
    title: 'Multi-Vendor Marketplace',
    category: 'Marketplace Platform',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    num: '02',
    title: 'D2C Fashion Store',
    category: 'Enterprise Storefront',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '03',
    title: 'Headless Commerce UI',
    category: 'Design Framework',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '04',
    title: 'Mobile Shopping App',
    category: 'Native Commerce',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
  },
];

const SHOWCASE_COL_1 = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1000&q=80',
];

const SHOWCASE_COL_2 = [
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
];

const SHOWCASE_COL_3 = [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
];

const EXPERTISE_ITEMS = [
  {
    num: '01',
    title: 'custom storefronts',
    img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '02',
    title: 'UI / ux store design',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '03',
    title: 'Multi-Vendor Marketplaces',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    num: '04',
    title: 'Checkout & Payments',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '05',
    title: 'Mobile Shopping Apps',
    img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '06',
    title: 'ERP & Inventory Sync',
    img: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
  },
];

const TESTIMONIALS = [
  {
    name: 'Andrew Gross',
    role: 'CEO & Co-Founder',
    quote: '"StarchainLab rebuilt our entire D2C storefront and doubled our mobile checkout conversion in weeks."',
  },
  {
    name: 'Matthew Blake',
    role: 'Chief Executive Officer',
    quote: '"Their speed, custom cart architecture, and swift execution truly impressed us on this store launch."',
  },
  {
    name: 'Jonathan Cross',
    role: 'Founder & Chief Executive',
    quote: '"From vendor dashboards to UPI & Razorpay payouts, everything came together seamlessly."',
  },
  {
    name: 'Benjamin Hayes',
    role: 'CEO & Head of Innovation',
    quote: '"I was blown away by how fast our multi-vendor marketplace scaled under peak sale traffic."',
  },
  {
    name: 'William Tate',
    role: 'Managing Partner & CEO',
    quote: '"I was amazed by their engineering efficiency and clean source code ownership from day one."',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Andrew',
    role: 'Commerce Architect',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    colCls: 'mt-160',
    thumbCls: 'studio-team-thumb-1',
  },
  {
    name: 'Sophia',
    role: 'UI/UX Lead',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    colCls: 'text-xl-end',
    thumbCls: 'studio-team-thumb-3',
  },
  {
    name: 'Emma',
    role: 'Frontend Engineer',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    colCls: 'mt-160',
    thumbCls: 'studio-team-thumb-2',
  },
  {
    name: 'James',
    role: 'Backend & Payments',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    colCls: 'text-xl-end',
    thumbCls: 'studio-team-thumb-4',
  },
  {
    name: 'Oliver',
    role: 'Mobile App Lead',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    colCls: 'mt-160',
    thumbCls: 'studio-team-thumb-1',
  },
  {
    name: 'Charlotte',
    role: 'Growth & CRO',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    colCls: 'text-xl-end',
    thumbCls: 'studio-team-thumb-3',
  },
];

const BRAND_LOGOS = [
  { src: '/agntix/_next/icon-1.png', w: 146, h: 77, alt: 'Brand 1' },
  { src: '/agntix/_next/icon-2.png', w: 91, h: 48, alt: 'Brand 2' },
  { src: '/agntix/_next/icon-3.png', w: 73, h: 75, alt: 'Brand 3' },
  { src: '/agntix/_next/icon-4.png', w: 76, h: 62, alt: 'Brand 4' },
  { src: '/agntix/_next/icon-5.png', w: 97, h: 45, alt: 'Brand 5' },
  { src: '/agntix/_next/icon-1.png', w: 146, h: 77, alt: 'Brand 1' },
  { src: '/agntix/_next/icon-2.png', w: 91, h: 48, alt: 'Brand 2' },
];

const ArrowLine = ({ width = 102, strokeWidth }) => (
  <svg width={width} height="9" viewBox={`0 0 ${width} 9`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d={
        width === 202
          ? 'M198 8L201.5 4.5L198 1M1 4H201V5H1V4Z'
          : 'M98 8L101.5 4.5L98 1M1 4H101V5H1V4Z'
      }
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const StarIcon = () => (
  <span>
    <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8.99994 0L11.0206 6.21885H17.5594L12.2694 10.0623L14.29 16.2812L8.99994 12.4377L3.70987 16.2812L5.7305 10.0623L0.44043 6.21885H6.97931L8.99994 0Z"
        fill="#FFCF27"
      />
    </svg>
  </span>
);

export function EcommercePage({ onNavigate }) {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const trailRefs = useRef([]);
  const lastMouseRef = useRef({ x: 0, y: 0, idx: 0, z: 1 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [animReady, setAnimReady] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab | Custom E-Commerce Websites & Marketplace Studio';

    let cancelled = false;
    const linkPromises = [];
    const injectedLinks = AGNTIX_CSS_FILES.map((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.agntix = '1';
      linkPromises.push(
        new Promise((resolve) => {
          link.addEventListener('load', resolve, { once: true });
          link.addEventListener('error', resolve, { once: true });
        })
      );
      document.head.appendChild(link);
      return link;
    });

    AGNTIX_BODY_CLASSES.forEach((cls) => document.body.classList.add(cls));

    // Smooth scroll (Lenis) synced with GSAP ScrollTrigger
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    const cleanupCursor = initMagicCursor(rootRef.current);
    let cleanupAnim = () => {};

    // Wait for template CSS + fonts so SplitText measures correct lines
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    Promise.race([Promise.all([...linkPromises, fontsReady]), timeout]).then(() => {
      if (cancelled) return;
      cleanupAnim = initEcommerceAnimations(rootRef.current);
      setAnimReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelled = true;
      document.title = prevTitle;
      window.removeEventListener('load', onLoad);
      cleanupAnim();
      cleanupCursor();
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
      injectedLinks.forEach((link) => link.remove());
      AGNTIX_BODY_CLASSES.forEach((cls) => document.body.classList.remove(cls));
    };
  }, []);

  // Offcanvas: lock smooth scroll + stagger menu links in
  useEffect(() => {
    const lenis = lenisRef.current;
    if (menuOpen) {
      lenis?.stop();
      const items = rootRef.current?.querySelectorAll('.tp-offcanvas-menu li');
      if (items?.length) {
        gsap.fromTo(
          items,
          { y: 60, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08, delay: 0.25, ease: 'power3.out' }
        );
      }
    } else {
      lenis?.start();
    }
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleHeroMouseMove = (e) => {
    const heroRect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - heroRect.left;
    const y = e.clientY - heroRect.top;
    const last = lastMouseRef.current;
    const dx = x - last.x;
    const dy = y - last.y;
    if (Math.hypot(dx, dy) < 85) return;

    const imgEl = trailRefs.current[last.idx % HERO_TRAIL_IMAGES.length];
    last.x = x;
    last.y = y;
    last.idx += 1;
    last.z += 1;
    if (!imgEl) return;

    gsap.killTweensOf(imgEl);
    gsap.set(imgEl, {
      x: x - 110,
      y: y - 135,
      scale: 0.25,
      rotation: (Math.random() - 0.5) * 14,
      opacity: 0,
      zIndex: last.z,
    });
    gsap
      .timeline()
      .to(imgEl, {
        opacity: 1,
        scale: 1,
        x: x - 110 + dx * 0.25,
        y: y - 135 + dy * 0.25,
        duration: 0.35,
        ease: 'power3.out',
      })
      .to(imgEl, {
        opacity: 0,
        scale: 0.2,
        duration: 0.55,
        delay: 0.18,
        ease: 'power2.in',
      });
  };

  // Expertise hover image follows the cursor with a soft lag
  const handleServiceMouseMove = (e) => {
    const img = e.currentTarget.querySelector('.studio-service-reveal-img');
    if (!img) return;
    const rect = e.currentTarget.getBoundingClientRect();
    gsap.to(img, {
      left: e.clientX - rect.left,
      top: e.clientY - rect.top,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const scrollToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(selector);
    if (!target) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, { duration: 1.4, force: true });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className={`ec-agntix-root${animReady ? '' : ' ec-anim-pending'}`}>
      {/* Magic cursor */}
      <div className="ec-cursor" aria-hidden="true">
        <span className="ec-cursor-label">View</span>
      </div>

      <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn" onClick={scrollToTop} aria-label="Back to top">
          <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 6L6 1L1 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <header>
        <div className="tp-header-5-area header-transparent pt-25 header-style-light">
          <div className="container container-1830">
            <div className="row align-items-center">
              <div className="col-xl-12">
                <div className="tp-header-5-box d-flex align-items-center justify-content-between">
                  <div className="tp-header-5-logo">
                    <a href="/" onClick={(e) => onNavigate(e, '/')}>
                      <img
                        alt="StarchainLab"
                        src="/img/starchain-logo.webp"
                        style={{ height: '30px', width: 'auto', filter: 'brightness(0)' }}
                      />
                    </a>
                  </div>
                  <div className="tp-header-5-menu-bar">
                    <button
                      type="button"
                      className="tp-header-5-bar tp-offcanvas-open-btn"
                      aria-label="Open menu"
                      onClick={() => setMenuOpen(true)}
                    >
                      <span />
                      <span />
                    </button>
                  </div>
                  <div className="tp-header-5-button d-none d-md-block">
                    <a className="tp-btn-red-border" href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>
                      Get in Touch
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Offcanvas Navigation Drawer */}
      <div className={`tp-offcanvas-2-area p-relative offcanvas-2-white-bg${menuOpen ? ' opened' : ''}`}>
        <div className="tp-offcanvas-2-bg is-left left-box" />
        <div className="tp-offcanvas-2-bg is-right right-box d-none d-md-block" />
        <div className="tp-offcanvas-2-wrapper">
          <div className="tp-offcanvas-2-left left-box">
            <div className="tp-offcanvas-2-left-wrap d-flex justify-content-between align-items-center">
              <div className="tp-offcanvas-2-logo">
                <a href="/" onClick={(e) => onNavigate(e, '/')}>
                  <img
                    alt="StarchainLab"
                    className="logo-2"
                    src="/img/starchain-logo.webp"
                    style={{ height: '30px', width: 'auto', filter: 'brightness(0)' }}
                  />
                </a>
              </div>
              <div className="tp-offcanvas-2-close text-end">
                <button type="button" className="tp-offcanvas-2-close-btn" onClick={() => setMenuOpen(false)}>
                  <span className="text">
                    <span>close</span>
                  </span>
                  <span className="d-inline-block">
                    <span>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32.621" height="1.00918" transform="matrix(0.704882 0.709325 -0.704882 0.709325 1.0061 0)" fill="currentColor" />
                        <rect width="32.621" height="1.00918" transform="matrix(0.704882 -0.709325 0.704882 0.709325 0 23.2842)" fill="currentColor" />
                      </svg>
                    </span>
                  </span>
                </button>
              </div>
            </div>
            <div className="tp-offcanvas-menu counter-row">
              <nav>
                <ul>
                  <li>
                    <a href="/" onClick={(e) => onNavigate(e, '/')}>Home</a>
                  </li>
                  <li>
                    <a href="#ec-about" onClick={(e) => scrollToSection(e, '#ec-about')}>About E-Commerce</a>
                  </li>
                  <li>
                    <a href="#ec-projects" onClick={(e) => scrollToSection(e, '#ec-projects')}>Case Studies</a>
                  </li>
                  <li>
                    <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>Expertise</a>
                  </li>
                  <li>
                    <a href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>Contact Us</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div className="tp-offcanvas-2-right right-box d-none d-md-flex align-items-center justify-content-between">
            <div className="tp-offcanvas-2-right-info">
              <h4>E-Commerce Studio</h4>
              <a href="mailto:hello@starchainlab.com">hello@starchainlab.com</a>
              <a href="tel:+919104379253">+91 91043 79253</a>
              <p style={{ marginTop: '24px', fontSize: '15px', color: 'rgba(14,15,17,0.65)' }}>
                Bhopal · Pan-India · Global Delivery
              </p>
              <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  ['/crm', 'CRM & ERP'],
                  ['/marketing', 'Marketing'],
                  ['/smart-contract', 'Smart Contracts'],
                  ['/algo-bot', 'Algo-Bot'],
                  ['/gaming', 'Gaming'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={(e) => onNavigate(e, href)}
                    style={{
                      fontSize: '13.5px',
                      padding: '8px 16px',
                      borderRadius: '999px',
                      border: '1px solid rgba(14,15,17,0.18)',
                      marginBottom: 0,
                    }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            {/* Hero Section with Agntix Mouse Image Trail */}
            <div className="studio-hero-area p-relative fix pb-80" onMouseMove={handleHeroMouseMove}>
              <div className="content z-index-2 d-none d-md-block">
                {HERO_TRAIL_IMAGES.map((img, i) => (
                  <div
                    className="content__img"
                    key={img}
                    ref={(el) => {
                      trailRefs.current[i] = el;
                    }}
                  >
                    <div className="content__img-inner" style={{ backgroundImage: `url(${img})` }} />
                  </div>
                ))}
              </div>
              <div className="container container-1830">
                <div className="studio-hero-bg">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="studio-hero-info z-index-5 d-flex justify-content-md-between justify-content-center align-items-center">
                        <a href="mailto:hello@starchainlab.com">@starchainlab</a>
                        <span>
                          E-Commerce <br /> Studio
                        </span>
                        <a href="mailto:hello@starchainlab.com">hello@starchainlab.com</a>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="studio-hero-content text-center tp-text-perspective">
                        <h2 className="studio-hero-title">StarchainLab</h2>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Banner Section */}
            <div className="studio-hero-banner-area">
              <div className="studio-hero-banner mb-20">
                <img
                  alt="E-Commerce Platform Showcase"
                  loading="lazy"
                  width="1920"
                  height="1440"
                  className="w-100"
                  style={{ color: 'transparent', width: '100%', height: 'auto' }}
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80"
                />
              </div>
              <div className="container container-1830">
                <div className="row">
                  <div className="col-xl-12">
                    <div className="studio-hero-banner-text d-flex justify-content-start justify-content-md-between align-items-center">
                      <span>We</span>
                      <span>build</span>
                      <span>custom</span>
                      <span>high-converting</span>
                      <span>e-commerce</span>
                      <span>websites</span>
                      <span>&amp;</span>
                      <span>marketplaces</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="studio-about-area pt-200 pb-140" id="ec-about">
              <div className="container container-1830">
                <div className="studio-about-wrap">
                  <div className="row align-items-start">
                    <div className="col-xl-10">
                      <div className="studio-about-title-box mb-80">
                        <span className="tp-section-subtitle-clash clash-subtitle-pos">
                          Our <br /> Services
                          <i>
                            <ArrowLine width={102} />
                          </i>
                        </span>
                        <h3 className="tp-section-title-clash tp-text-revel-anim">
                          <span className="clash-subtitle-space-1">We build</span>
                          <br /> custom e-commerce stores.
                        </h3>
                      </div>
                    </div>
                    <div className="col-xl-2 d-none d-xl-block">
                      <div className="studio-about-thumb tp_fade_anim" data-delay="0.2">
                        <img
                          alt="E-Commerce Design"
                          loading="lazy"
                          width="270"
                          height="180"
                          style={{ color: 'transparent', width: '100%', height: 'auto' }}
                          src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row align-items-end">
                    <div className="col-xl-4 col-lg-6 col-md-6">
                      <div className="studio-about-thumb thumb-1 tp_fade_anim" data-fade-from="left" data-fade-offset="60">
                        <img
                          alt="Storefront Architecture"
                          loading="lazy"
                          width="460"
                          height="580"
                          style={{ color: 'transparent', width: '100%', height: 'auto', objectFit: 'cover' }}
                          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
                        />
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                      <div className="studio-about-content tp_text_anim">
                        <p className="mb-30">
                          StarchainLab engineers custom e-commerce websites, D2C storefronts, and
                          multi-vendor marketplaces for ambitious brands &amp; enterprises.
                        </p>
                        <p className="mb-40">
                          From ultra-fast product discovery to UPI, Razorpay, Stripe &amp; ERP
                          inventory sync, we build commerce platforms you 100% own.
                        </p>
                        <div className="tp_fade_anim" data-delay="0.3">
                          <a
                            className="tp-btn-red-border"
                            href="#ec-contact"
                            onClick={(e) => scrollToSection(e, '#ec-contact')}
                          >
                            Get in Touch
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 d-none d-xl-block">
                      <div
                        className="studio-about-thumb text-end text-xxl-start tp_fade_anim"
                        data-fade-from="right"
                        data-fade-offset="60"
                      >
                        <img
                          alt="Mobile Commerce"
                          loading="lazy"
                          width="220"
                          height="308"
                          style={{ color: 'transparent', objectFit: 'cover' }}
                          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Step DNA Section */}
            <div className="studio-step-area pt-100 pb-195">
              <div className="container-fluid">
                <div className="row justify-content-center">
                  <div className="col-xl-8">
                    <div className="studio-about-title-box text-center mb-80">
                      <h3 className="tp-section-title-clash tp-text-revel-anim">
                        our 50+ high-converting stores&apos; DNA
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-12">
                    <div className="studio-step-wrap">
                      <div className="swiper studio-step-slider-active">
                        <div className="swiper-wrapper">
                          {DNA_STEPS.map((step, idx) => (
                            <div className="swiper-slide" key={step.num}>
                              <div
                                className="studio-step-item text-center tp_fade_anim"
                                data-delay={(idx * 0.15).toFixed(2)}
                                data-fade-offset="60"
                              >
                                <span>[ {step.num} ]</span>
                                <h4 className="studio-step-title">
                                  {step.title.split('\n').map((line, i) => (
                                    <span key={line}>
                                      {i > 0 && <br />}
                                      {line}
                                    </span>
                                  ))}
                                </h4>
                                <p>{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Projects / Case Studies */}
            <div className="studio-project-area studio-project-ptb pb-60" id="ec-projects">
              <div className="container container-1830">
                <div className="studio-project-top-wrap mb-70">
                  <div className="row">
                    <div className="col-xxl-4 col-xl-2">
                      <div className="studio-project-subtitle-box">
                        <h3 className="tp-section-subtitle-clash color-red mb-0">
                          Our <br /> case studies
                          <i>
                            <ArrowLine width={102} strokeWidth="1.5" />
                          </i>
                        </h3>
                      </div>
                    </div>
                    <div className="col-xxl-8 col-xl-10">
                      <div className="studio-project-title-wrap">
                        <div className="row align-items-end">
                          <div className="col-xl-8 col-lg-9">
                            <div className="studio-project-title-box">
                              <h3 className="tp-section-title-clash mb-0 tp-text-revel-anim">
                                OUR RECENT PROJECTS
                              </h3>
                            </div>
                          </div>
                          <div className="col-xl-4 col-lg-3">
                            <div className="studio-project-btn text-start text-lg-end tp_fade_anim" data-delay="0.2">
                              <a
                                className="tp-btn-red-border"
                                href="#ec-contact"
                                onClick={(e) => scrollToSection(e, '#ec-contact')}
                              >
                                Launch your store
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="studio-project-wrap">
                  {RECENT_PROJECTS.map((proj) => (
                    <div className="studio-project-item mb-80" key={proj.num}>
                      <div className="row">
                        <div className="col-xl-4">
                          <div className="studio-project-content-wrap d-flex align-items-start tp_fade_anim">
                            <div className="studio-project-number">
                              <span>{proj.num}</span>
                              <i>
                                <ArrowLine width={202} strokeWidth="1.5" />
                              </i>
                            </div>
                            <div className="studio-project-content">
                              <h4 className="studio-project-title-sm">
                                <a href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>
                                  {proj.title}
                                </a>
                              </h4>
                              <span>{proj.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-8">
                          <div className="not-hide-cursor">
                            <a
                              className="cursor-hide"
                              data-cursor="View"
                              href="#ec-contact"
                              onClick={(e) => scrollToSection(e, '#ec-contact')}
                            >
                              <div className="studio-project-thumb">
                                <img
                                  alt={proj.title}
                                  loading="lazy"
                                  width="1092"
                                  height="630"
                                  style={{ color: 'transparent', width: '100%', height: 'auto' }}
                                  src={proj.img}
                                />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Dark Showcase Grid with Scroll Parallax */}
            <div className="studio-showcase-area mb-200 black-bg">
              <div className="container-fluid">
                <div className="studio-showcase-wrap">
                  <div className="studio-showcase-main d-flex">
                    <div className="studio-showcase-item ec-showcase-slow d-none d-md-block">
                      {SHOWCASE_COL_1.map((src, i) => (
                        <div className="studio-showcase-thumb mb-30" key={`c1-${i}`}>
                          <img alt={`Showcase 1-${i + 1}`} loading="lazy" style={{ color: 'transparent', width: '100%', height: 'auto' }} src={src} />
                        </div>
                      ))}
                    </div>
                    <div className="studio-showcase-item ec-showcase-fast">
                      {SHOWCASE_COL_2.map((src, i) => (
                        <div className="studio-showcase-thumb mb-30" key={`c2-${i}`}>
                          <img alt={`Showcase 2-${i + 1}`} loading="lazy" style={{ color: 'transparent', width: '100%', height: 'auto' }} src={src} />
                        </div>
                      ))}
                    </div>
                    <div className="studio-showcase-item ec-showcase-slow d-none d-md-block">
                      {SHOWCASE_COL_3.map((src, i) => (
                        <div className="studio-showcase-thumb mb-30" key={`c3-${i}`}>
                          <img alt={`Showcase 3-${i + 1}`} loading="lazy" style={{ color: 'transparent', width: '100%', height: 'auto' }} src={src} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services / Expertise List with Cursor-Following Image Reveal */}
            <div className="studio-service-area pb-200" id="ec-services">
              <div className="container container-1830">
                <div className="studio-service-wrap">
                  <div className="row">
                    <div className="col-xl-9">
                      <div className="studio-service-title-box mb-90">
                        <span className="tp-section-subtitle-clash clash-subtitle-pos">
                          Our <br /> Services
                          <i>
                            <ArrowLine width={102} />
                          </i>
                        </span>
                        <h3 className="tp-section-title-clash tp-text-revel-anim">
                          <span className="clash-subtitle-space-1">Explore</span>
                          <br />
                          Our Expertise
                        </h3>
                      </div>
                    </div>
                    <div className="col-xl-12">
                      <div className="studio-service-item-wrap">
                        <div className="tp-award-item-wrap p-relative">
                          {EXPERTISE_ITEMS.map((item) => (
                            <a key={item.num} href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>
                              <div className="tp-award-item hover-reveal-item p-relative" onMouseMove={handleServiceMouseMove}>
                                <div className="row align-items-center">
                                  <div className="col-md-8">
                                    <div className="tp-award-box-left z-index-3">
                                      <span className="tp-award-year">{item.num}</span>
                                      <span className="tp-award-text">{item.title}</span>
                                    </div>
                                  </div>
                                  <div className="col-md-4">
                                    <div className="tp-award-box-right z-index-3 d-flex justify-content-start justify-content-md-end">
                                      <span className="tp-award-icon">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path
                                            d="M1 11L11 1M11 1H1M11 1V11"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="studio-service-reveal-img" style={{ backgroundImage: `url(${item.img})` }} />
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clients Marquee (PNGs Preserved) */}
            <div className="des-brand-area pb-200">
              <div className="container container-1830">
                <div className="row">
                  <div className="col-xl-6">
                    <div className="des-brand-title-box mb-40">
                      <h3 className="tp-section-subtitle-clash color-red mb-0">
                        Our clients
                        <i>
                          <ArrowLine width={102} />
                        </i>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
              <div className="des-brand-moving-wrap">
                <div className="des-brand-moving-top moving-text pb-10">
                  <div className="des-brand-item wrapper-text black-style d-flex align-items-center">
                    {BRAND_LOGOS.map((b, i) => (
                      <div className="des-brand-item-inner" key={`bt-${i}`}>
                        <img alt={b.alt} loading="lazy" width={b.w} height={b.h} src={b.src} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="des-brand-moving-bottom moving-text">
                  <div className="des-brand-item wrapper-text black-style d-flex align-items-center">
                    {BRAND_LOGOS.map((b, i) => (
                      <div className="des-brand-item-inner" key={`bb-${i}`}>
                        <img alt={b.alt} loading="lazy" width={b.w} height={b.h} src={b.src} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Awards & Recognition (PNGs Preserved) */}
            <div className="studio-award-area pb-200">
              <div className="container container-1230">
                <div className="row">
                  <div className="col-xl-10">
                    <div className="studio-award-title-box mb-65">
                      <h3 className="tp-section-title-clash tp-text-revel-anim">Awards &amp; recognition</h3>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-4 col-lg-4">
                    <div className="studio-award-subtitle-box">
                      <h3 className="tp-section-subtitle-clash color-red mb-0">
                        Our <br /> Achievements
                        <i>
                          <ArrowLine width={102} />
                        </i>
                      </h3>
                    </div>
                  </div>
                  <div className="col-xl-8 col-lg-8">
                    <div className="studio-award-content-wrap">
                      <div className="studio-award-content tp_text_anim">
                        <p>
                          With 50+ custom e-commerce &amp; marketplace deployments, we guarantee
                          sub-second storefronts and reliable checkout for every project.
                        </p>
                      </div>
                      <div className="row gx-55">
                        <div className="col-md-4 mb-30">
                          <div className="studio-award-item tp_fade_anim" data-delay="0">
                            <div className="studio-award-icon">
                              <img alt="Award 1" loading="lazy" width="104" height="60" src="/agntix/_next/award-1.png" />
                            </div>
                            <span>99.9% Store Uptime</span>
                          </div>
                        </div>
                        <div className="col-md-4 mb-30">
                          <div className="studio-award-item tp_fade_anim" data-delay="0.15">
                            <div className="studio-award-icon">
                              <img alt="Award 2" loading="lazy" width="60" height="60" src="/agntix/_next/award-2.png" />
                            </div>
                            <span>100% IP Ownership</span>
                          </div>
                        </div>
                        <div className="col-md-4 mb-30">
                          <div className="studio-award-item tp_fade_anim" data-delay="0.3">
                            <div className="studio-award-icon">
                              <img alt="Award 3" loading="lazy" width="55" height="60" src="/agntix/_next/award-3.png" />
                            </div>
                            <span>50+ Stores Shipped</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="design-testimonial-area pb-200">
              <div className="container container-1830">
                <div className="row">
                  <div className="col-xl-6">
                    <div className="des-testtimonial-title-box mb-40">
                      <h3 className="tp-section-subtitle-clash color-red mb-0">
                        testimonials
                        <i>
                          <ArrowLine width={102} />
                        </i>
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="design-testimonial-slide-wrap tp_fade_anim">
                  <div className="swiper design-testimonial-active">
                    <div className="swiper-wrapper">
                      {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                        <div className="swiper-slide" key={`${t.name}-${idx}`}>
                          <div className="design-testimonial-item">
                            <div className="design-testimonial-author">
                              <h4>{t.name}</h4>
                              <span>{t.role}</span>
                            </div>
                            <div className="design-testimonial-review d-flex align-items-end">
                              <h4>5.0</h4>
                              <div className="design-testimonial-review-icon">
                                <StarIcon />
                                <StarIcon />
                                <StarIcon />
                                <StarIcon />
                                <StarIcon />
                              </div>
                            </div>
                            <div className="design-testimonial-text">
                              <p>{t.quote}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section */}
            <div className="studio-team-area mb-60">
              <div className="container container-1460">
                <div className="row justify-content-center">
                  <div className="col-xl-8">
                    <div className="studio-team-title-box tp_text_anim text-center mb-80">
                      <h3 className="tp-section-title-clash tp-text-revel-anim fs-200 mb-20">Our Team Member</h3>
                      <p>
                        Our ability to combine commerce engineering and conversion <br />
                        thinking is what fuels us as a team.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="studio-team-wrap z-index-5">
                  {[0, 2, 4].map((pairStart) => (
                    <div className="row" key={pairStart}>
                      {TEAM_MEMBERS.slice(pairStart, pairStart + 2).map((m) => (
                        <div className="col-md-6 col-sm-6" key={m.name}>
                          <div className={`studio-team-thumb-wrap ${m.colCls}`}>
                            <div className={`studio-team-thumb ${m.thumbCls} p-relative mb-120`}>
                              <img src={m.img} alt={m.name} loading="lazy" />
                              <div className="studio-team-content text-center">
                                <h4 className="studio-team-title-sm">
                                  <a href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>
                                    {m.name}
                                  </a>
                                </h4>
                                <span>{m.role}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>

          {/* Footer */}
          <div className="tp-footer-area tp-footer-style-6 pt-120 pb-35" style={{ backgroundColor: '#1b1b1d' }} id="ec-contact">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-xl-4 col-lg-4 col-md-12">
                  <div className="tp-footer-widget tp-footer-col-1 pb-40 tp_fade_anim" data-delay="0">
                    <h4 className="tp-footer-widget-title">
                      Helping <br /> e-commerce brands scale.
                    </h4>
                    <div className="tp-footer-widget-social">
                      <a href="/" onClick={(e) => onNavigate(e, '/')} aria-label="StarchainLab Home">
                        <span>
                          <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M1.82727 6.83333C1.14284 6.83333 1 6.96763 1 7.61111V8.77778C1 9.42126 1.14284 9.55556 1.82727 9.55556H3.48182V14.2222C3.48182 14.8657 3.62466 15 4.30909 15H5.96364C6.64807 15 6.79091 14.8657 6.79091 14.2222V9.55556H8.64871C9.1678 9.55556 9.30155 9.4607 9.44416 8.99145L9.7987 7.82478C10.043 7.02095 9.89246 6.83333 9.00326 6.83333H6.79091V4.88889C6.79091 4.45933 7.16129 4.11111 7.61818 4.11111H9.97273C10.6572 4.11111 10.8 3.97681 10.8 3.33333V1.77778C10.8 1.1343 10.6572 1 9.97273 1H7.61818C5.33373 1 3.48182 2.74111 3.48182 4.88889V6.83333H1.82727Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                      <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')} aria-label="Marketing">
                        <span>
                          <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M4.41177 0H0L5.23083 6.87316L0.334618 12.6389H2.59681L6.29998 8.27809L9.58823 12.5988H14L8.6172 5.52593L8.62673 5.53813L13.2614 0.0802914H10.9992L7.55741 4.13336L4.41177 0ZM2.43522 1.20371H3.80866L11.5648 11.395H10.1913L2.43522 1.20371Z"
                              fill="currentColor"
                            />
                          </svg>
                        </span>
                      </a>
                      <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} aria-label="CRM">
                        <span>
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M16.9989 10.0113C16.2575 9.87227 15.4949 9.7998 14.7168 9.7998C10.435 9.7998 6.62665 11.9938 4.19922 15.3997M14.5997 3.39941C12.0962 6.33329 8.33416 8.19931 4.12763 8.19931C3.05145 8.19931 2.00436 8.07718 1 7.84627M11.0941 17.0005C11.2946 16.0293 11.3999 15.0235 11.3999 13.9931C11.3999 8.94036 8.86738 4.47788 5 1.80078M16.9997 8.99983C16.9997 13.418 13.418 16.9997 8.99983 16.9997C4.58165 16.9997 1 13.418 1 8.99983C1 4.58165 4.58165 1 8.99983 1C13.418 1 16.9997 4.58165 16.9997 8.99983Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-xl-5 col-lg-4 col-md-6">
                  <div className="tp-footer-widget tp-footer-col-2 pb-40 tp_fade_anim" data-delay="0.15">
                    <h4 className="tp-footer-widget-title-sm pre mb-25">Quick links</h4>
                    <div className="tp-footer-widget-menu">
                      <ul>
                        <li>
                          <a href="/" onClick={(e) => onNavigate(e, '/')}>Home</a>
                        </li>
                        <li>
                          <a href="#ec-about" onClick={(e) => scrollToSection(e, '#ec-about')}>Who we are</a>
                        </li>
                        <li>
                          <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>Services</a>
                        </li>
                        <li>
                          <a href="#ec-projects" onClick={(e) => scrollToSection(e, '#ec-projects')}>Projects</a>
                        </li>
                        <li>
                          <a href="/crm" onClick={(e) => onNavigate(e, '/crm')}>CRM &amp; ERP</a>
                        </li>
                        <li>
                          <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>Marketing</a>
                        </li>
                        <li>
                          <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')}>Gaming</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                  <div className="tp-footer-widget tp-footer-col-3 pb-40 mb-30 tp_fade_anim" data-delay="0.3">
                    <h4 className="tp-footer-widget-title-sm pre mb-20">Contact</h4>
                    <div className="tp-footer-widget-info">
                      <a href="mailto:hello@starchainlab.com">hello@starchainlab.com</a>
                      <a href="tel:+919104379253">+91 91043 79253</a>
                    </div>
                    <div className="tp-footer-widget-info">
                      <a href="#ec-contact" onClick={(e) => scrollToSection(e, '#ec-contact')}>
                        Bhopal · Pan-India · <br />
                        Global Delivery
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tp-copyright-area tp-copyright-style-6" style={{ backgroundColor: '#1b1b1d' }}>
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="tp-copyright-content text-center text-md-start">
                    <h2 className="tp-copyright-big-text">StarchainLab</h2>
                  </div>
                </div>
              </div>
              <div className="tp-copyright-bottom">
                <div className="row">
                  <div className="col-md-6">
                    <div className="tp-copyright-left text-center text-md-start">
                      <span>© 2026 StarchainLab. All rights reserved.</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tp-copyright-right text-center text-md-end">
                      <a href="/" onClick={(e) => onNavigate(e, '/')}>Terms and Conditions</a>
                      <a href="/" onClick={(e) => onNavigate(e, '/')}>Privacy Policy</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
