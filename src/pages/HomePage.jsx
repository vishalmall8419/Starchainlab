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
        targetSelector === '/gaming'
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
        className={`fixed inset-0 z-[90] ${
          lightbox ? 'grid' : 'hidden'
        } place-items-center bg-black/88 p-5`}
        id="lb"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          className="fixed top-[18px] right-[18px] z-[92] grid h-12 w-12 place-items-center rounded-full bg-white/14 text-[22px] text-white"
          id="lbx"
          type="button"
          aria-label="Close"
          onClick={closeLightbox}
        >
          ✕
        </button>
        <div className="w-[min(960px,100%)]" id="lbbox">
          {lightbox?.type === 'video' && (
            <video
              className="w-full rounded-[10px] bg-black"
              src={lightbox.src}
              poster={lightbox.poster}
              controls
              autoPlay
              playsInline
            />
          )}
          {lightbox?.type === 'work' && (
            <div className="overflow-hidden rounded-[14px] border border-white/15 bg-[#0B0F14]">
              <div className="flex items-center gap-3.5 bg-[#111a24] px-3.5 py-2.5 text-[14px] text-white">
                <span className="flex gap-1.5">
                  <i className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <i className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <i className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </span>
                <b>{lightbox.label}</b>
                <span className="flex-1 truncate rounded-[6px] bg-white/6 px-2.5 py-1 text-[13px] text-[#9fb0c3]">
                  {lightbox.tag}
                </span>
              </div>
              <div className="pb-7 text-center text-[#d5dde6]">
                <img
                  className="mb-[18px] block max-h-[62vh] w-full object-cover"
                  src={lightbox.src}
                  alt={lightbox.label}
                />
                <p className="mx-auto mb-[18px] max-w-[52ch] px-[18px]">
                  Custom engineered by StarchainLab with 100% source code ownership.
                </p>
                <a
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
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
