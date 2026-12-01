import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { StickyMobileBar } from '../components/layout/StickyMobileBar';
import { CustomCursor } from '../components/common/CustomCursor';
import { HeroSection } from '../components/home/HeroSection';
import { FilmSection } from '../components/home/FilmSection';
import { ShowcaseSection } from '../components/home/ShowcaseSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { WorkSection } from '../components/home/WorkSection';
import { ProofSection } from '../components/home/ProofSection';
import { ReviewsSection } from '../components/home/ReviewsSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { FaqSection } from '../components/home/FaqSection';
import { CtaSection } from '../components/home/CtaSection';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function HomePage() {
  const [heroReady, setHeroReady] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);

  const lenisRef = useRef(null);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const handleHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleNavigate = useCallback((e, targetSelector) => {
    if (!targetSelector || targetSelector.length < 2 || !targetSelector.startsWith('#')) return;
    const targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;
    e.preventDefault();
    setMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: -10, duration: 1.5 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
    });
    lenisRef.current = lenis;

    const rafTick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    let lastY = 0;
    const onLenisScroll = ({ scroll }) => {
      setNavSolid(scroll > 60);
      setNavHidden(scroll > lastY && scroll > 400 && !menuOpenRef.current);
      lastY = scroll;
    };
    lenis.on('scroll', onLenisScroll);

    // IntersectionObservers for .rise, .rv, #deal, #chat, and count-up
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 80px 0px', threshold: 0.01 }
    );
    document.querySelectorAll('.rise, .rv').forEach((el) => io.observe(el));

    const dealEl = document.getElementById('deal');
    let dealObs;
    if (dealEl) {
      dealObs = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            dealEl.classList.add('in');
            obs.disconnect();
          }
        },
        { rootMargin: '0px 0px 100px 0px', threshold: 0.05 }
      );
      dealObs.observe(dealEl);
    }

    const chatEl = document.getElementById('chat');
    let chatObs;
    if (chatEl) {
      const chatMsgs = [...chatEl.querySelectorAll('.m')];
      let chatOn = false;
      chatObs = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting && !chatOn) {
            chatOn = true;
            chatMsgs
              .filter((m) => m.offsetParent !== null)
              .forEach((m, i) => setTimeout(() => m.classList.add('in'), 150 + i * 700));
            obs.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      chatObs.observe(chatEl);
    }

    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countObs.unobserve(entry.target);
          const el = entry.target;
          const end = +el.dataset.count;
          const suf = el.dataset.suf || '';
          const t0 = performance.now();
          const step = (now) => {
            const k = clamp((now - t0) / 1600);
            const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
            el.textContent = v.toLocaleString() + suf;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => countObs.observe(el));

    // Legacy LinQ scroll-frame loop for stack, horizontal work, process, and dock
    const svcs = [...document.querySelectorAll('.stack .svc')];
    const work = document.getElementById('work');
    const track = document.getElementById('track');
    const wbar = document.getElementById('wbar');
    const wks = [...document.querySelectorAll('.wk')];
    const proc = document.getElementById('process');
    const sl = [...document.querySelectorAll('#slist li')];
    const sv = [...document.querySelectorAll('#sviz img')];
    const sbar = document.getElementById('sbar');
    const film = document.getElementById('film');
    const book = document.getElementById('book');
    let scur = 0;
    let rafId = 0;

    const prog = (el) => {
      if (!el) return 0;
      return clamp(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - window.innerHeight));
    };

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      const vh = window.innerHeight;

      // Guaranteed reveal fallback for .rise, .rv, and #deal
      document.querySelectorAll('.rise:not(.in), .rv:not(.in)').forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.96) {
          el.classList.add('in');
        }
      });
      if (dealEl && !dealEl.classList.contains('in') && dealEl.getBoundingClientRect().top < vh * 0.96) {
        dealEl.classList.add('in');
      }

      // Stack scale & brightness
      svcs.forEach((s, i) => {
        const nx = svcs[i + 1];
        if (!nx) return;
        const k = clamp(1 - (nx.getBoundingClientRect().top - s.getBoundingClientRect().top) / s.offsetHeight);
        s.style.transform = `scale(${1 - k * 0.06})`;
        s.style.filter = `brightness(${1 - k * 0.25})`;
      });

      // Horizontal work + 3D perspective cards
      if (work && track && wbar) {
        const wr = work.getBoundingClientRect();
        if (wr.top < vh && wr.bottom > 0) {
          const wp = prog(work);
          const max = Math.max(0, track.scrollWidth - window.innerWidth);
          track.style.transform = `translateX(${-wp * max}px)`;
          wbar.style.width = `${wp * 100}%`;
          const isMobile = window.innerWidth <= 760;
          wks.forEach((w) => {
            if (isMobile) {
              w.style.transform = 'none';
              return;
            }
            const b = w.getBoundingClientRect();
            const c = (b.left + b.width / 2) / window.innerWidth - 0.5;
            w.style.transform = `rotateY(${-c * 22}deg) translateZ(${-Math.abs(c) * 120}px)`;
          });
        }
      }

      // Process steps & images
      if (proc && sbar) {
        const pr = proc.getBoundingClientRect();
        if (pr.top < vh && pr.bottom > 0) {
          const pp = prog(proc);
          const i = Math.min(3, Math.floor(pp * 4 * 0.9999));
          sbar.style.width = `${pp * 100}%`;
          if (i !== scur) {
            scur = i;
            sl.forEach((l, k) => l.classList.toggle('on', k === i));
            sv.forEach((m, k) => m.classList.toggle('on', k === i));
          }
        }
      }

      // Dock visibility
      if (film && book) {
        const bk = book.getBoundingClientRect();
        const shouldShow =
          window.scrollY > film.offsetTop + film.offsetHeight * 0.5 && !(bk.top < vh && bk.bottom > 0);
        setDockVisible(shouldShow);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      dealObs?.disconnect();
      chatObs?.disconnect();
      countObs.disconnect();
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar
        isPre={!heroReady}
        isSolid={navSolid}
        isHidden={navHidden}
        isMenuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <main id="top">
        <HeroSection onNavigate={handleNavigate} onReady={handleHeroReady} />
        <FilmSection />
        <ShowcaseSection onNavigate={handleNavigate} />
        <ServicesSection onNavigate={handleNavigate} />
        <WorkSection onNavigate={handleNavigate} />
        <ProofSection />
        <ReviewsSection />
        <HowItWorksSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer onNavigate={handleNavigate} />
      <StickyMobileBar isVisible={dockVisible} onNavigate={handleNavigate} />
    </>
  );
}
