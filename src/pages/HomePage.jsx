import { useCallback, useEffect, useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { StickyMobileBar } from '../components/layout/StickyMobileBar';
import { HeroSection } from '../components/home/HeroSection';
import { FilmSection } from '../components/home/FilmSection';
import { ShowcaseSection } from '../components/home/ShowcaseSection';
import { RealitySection } from '../components/home/RealitySection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { WorkSection } from '../components/home/WorkSection';
import { ReviewsSection } from '../components/home/ReviewsSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { IndustrySection } from '../components/home/IndustrySection';
import { ProofSection } from '../components/home/ProofSection';
import { PromiseSection } from '../components/home/PromiseSection';
import { PricingSection } from '../components/home/PricingSection';
import { FaqSection } from '../components/home/FaqSection';
import { CtaSection } from '../components/home/CtaSection';

export function HomePage({ onNavigateRoute }) {
  const [navSolid, setNavSolid] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState('');

  const handleNavigate = useCallback(
    (e, targetSelector) => {
      if (!targetSelector) return;
      if (
        targetSelector === '/about' ||
        targetSelector === '/marketing' ||
        targetSelector === '/crm' ||
        targetSelector === '/mlm' ||
        targetSelector === '/smart-contract' ||
        targetSelector === '/algo-bot' ||
        targetSelector === '/gaming' ||
        targetSelector === '/e-commerce'
      ) {
        e.preventDefault();
        onNavigateRoute?.(targetSelector);
        return;
      }
      if (targetSelector.length < 2 || !targetSelector.startsWith('#')) return;
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) return;
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    },
    [onNavigateRoute]
  );

  const openVsl = useCallback(() => {
    setLightbox({ type: 'video', src: '/video/showcase-full.mp4', poster: '/img/hero-bg.webp' });
  }, []);

  const openWork = useCallback((item) => {
    if (!item) return;
    setLightbox({
      type: 'work',
      src: item.src,
      label: item.label || 'Platform Preview',
      tag: item.tag || 'StarchainLab Build',
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  useEffect(() => {
    const revealVisible = () => {
      const vh = window.innerHeight;
      document.querySelectorAll('.rv:not(.in)').forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.98) {
          el.classList.add('in');
        }
      });
    };

    const onScroll = () => {
      setNavSolid(window.scrollY > 10);
      setDockVisible(window.scrollY > 600);
      revealVisible();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    const cio = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          obs.unobserve(e.target);
          const el = e.target;
          const to = Number(el.dataset.count || 0);
          const suf = el.dataset.suf || '';
          let t0 = null;
          const f = (t) => {
            if (t0 === null) t0 = t;
            const k = Math.min(1, (t - t0) / 1400);
            const v = 1 - Math.pow(1 - k, 3);
            el.textContent = `${Math.round(to * v).toLocaleString('en-US')}${suf}`;
            if (k < 1) requestAnimationFrame(f);
          };
          requestAnimationFrame(f);
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      io.disconnect();
      cio.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <>
      <Navbar isSolid={navSolid} onNavigate={handleNavigate} />

      <main id="top">
        <HeroSection onNavigate={handleNavigate} onOpenVsl={openVsl} onOpenWork={openWork} />
        <FilmSection onNavigate={handleNavigate} onOpenVsl={openVsl} />
        <ShowcaseSection onNavigate={handleNavigate} />
        <RealitySection onNavigate={handleNavigate} />
        <HowItWorksSection onNavigate={handleNavigate} />
        <WorkSection onNavigate={handleNavigate} onOpenWork={openWork} />
        <ReviewsSection onNavigate={handleNavigate} />
        <ServicesSection onNavigate={handleNavigate} />
        <IndustrySection onNavigate={handleNavigate} />
        <ProofSection onNavigate={handleNavigate} />
        <PromiseSection onNavigate={handleNavigate} />
        <PricingSection onSelectTrack={setSelectedTrack} onNavigate={handleNavigate} />
        <FaqSection onNavigate={handleNavigate} />
        <CtaSection selectedTrack={selectedTrack} />
      </main>

      <Footer onNavigate={handleNavigate} />
      <StickyMobileBar isVisible={dockVisible} onNavigate={handleNavigate} />

      <div
        className={`lb${lightbox ? ' on' : ''}`}
        id="lb"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button className="x" id="lbx" type="button" aria-label="Close" onClick={closeLightbox}>
          ✕
        </button>
        <div className="box" id="lbbox">
          {lightbox?.type === 'video' && (
            <video src={lightbox.src} poster={lightbox.poster} controls autoPlay playsInline />
          )}
          {lightbox?.type === 'work' && (
            <div className="sv">
              <div className="svbar">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                <b>{lightbox.label}</b>
                <span className="u">{lightbox.tag}</span>
              </div>
              <div className="sv-shot">
                <img src={lightbox.src} alt={lightbox.label} />
                <p>Custom engineered by StarchainLab with 100% source code ownership.</p>
                <a
                  className="btn cy"
                  href="#book"
                  onClick={(e) => {
                    closeLightbox();
                    handleNavigate(e, '#book');
                  }}
                >
                  Build something like this →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
