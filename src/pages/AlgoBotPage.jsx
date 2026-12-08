import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { AlgoHeader } from '../components/algo-bot/AlgoHeader';
import { AlgoHero } from '../components/algo-bot/AlgoHero';
import { AlgoAboutAndCapabilities } from '../components/algo-bot/AlgoAboutAndCapabilities';
import { AlgoTestimonialsAndShowcase } from '../components/algo-bot/AlgoTestimonialsAndShowcase';
import { AlgoProcessFaqCtaBlog } from '../components/algo-bot/AlgoProcessFaqCtaBlog';
import { AlgoFooter } from '../components/algo-bot/AlgoFooter';
import '../styles/algo-bot-page.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function AlgoBotPage({ onNavigate }) {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const [navSticky, setNavSticky] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab Algo-Bot | Automated Trading & AI Bots';

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onScroll = () => setNavSticky((lenis.scroll ?? window.scrollY) > 60);
    onScroll();
    lenis.on('scroll', () => {
      ScrollTrigger.update();
      onScroll();
    });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to('.algo-scroll-progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      try {
        const heroHeading = rootRef.current?.querySelector('.slider-content h2');
        if (heroHeading) {
          const split = SplitText.create(heroHeading, { type: 'words,lines', mask: 'lines' });
          heroTl.from(split.words, {
            yPercent: 105,
            opacity: 0,
            duration: 0.72,
            stagger: 0.04,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          });
        }
      } catch {
        // Fallback handled by .algo-hero-anim
      }

      heroTl
        .from(
          '.outer-bg .cr',
          {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
          },
          0.05
        )
        .from(
          '.algo-hero-anim:not(h2)',
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.12
        );

      gsap.to('.slider-area .outer-bg', {
        y: -36,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: '.slider-area',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.who-are-you .img-01 img', {
        y: -12,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.faq-area svg', {
        rotation: 12,
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.faq-area',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.utils.toArray('.section-title h2').forEach((heading) => {
        if (heading.closest('.work-process-area')) return;
        try {
          const split = SplitText.create(heading, { type: 'words,lines', mask: 'lines' });
          gsap.from(split.words, {
            yPercent: 100,
            opacity: 0,
            duration: 0.65,
            stagger: 0.035,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          });
        } catch {
          gsap.from(heading, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          });
        }
      });

      gsap.from('.work-process-area .section-title h2 img', {
        scale: 0.7,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.work-process-area .section-title',
          start: 'top 86%',
          once: true,
        },
      });

      const staggerGroups = [
        { wrap: '.about-content2 .green2', items: 'li', y: 24, scale: 0.96, stagger: 0.12 },
        { wrap: '.who-are-you-content2', items: '.way-content', y: 28, scale: 0.96, stagger: 0.12 },
        { wrap: '.services-area .src-box', items: '.services-box', y: 34, scale: 0.96, stagger: 0.1 },
        { wrap: '.services-area .src-btn ul', items: 'li', y: 16, scale: 0.9, stagger: 0.04 },
        { wrap: '.services-area2 .grid.col2', items: '.grid-item', y: 40, scale: 0.95, stagger: 0.1 },
        { wrap: '.wpa-box ul', items: 'li', y: 32, scale: 0.97, stagger: 0.1 },
        { wrap: '.faq-area .accordion', items: '.card', y: 22, scale: 0.98, stagger: 0.08 },
        { wrap: '.blog-carousel-track', items: '.single-post2', y: 30, scale: 0.96, stagger: 0.09 },
      ];

      staggerGroups.forEach(({ wrap, items, y, scale, stagger }) => {
        const container = rootRef.current?.querySelector(wrap);
        const targets = container ? gsap.utils.toArray(items, container) : [];
        if (!container || !targets.length) return;
        gsap.from(targets, {
          y,
          scale,
          opacity: 0,
          duration: 0.68,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.algo-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, rootRef);

    document.fonts?.ready?.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      document.title = prevTitle;
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(onTick);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(id, { offset: -72, duration: 1.05 });
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="algo-bots-root">
      <div className="algo-scroll-progress" aria-hidden="true">
        <div className="algo-scroll-progress-fill" />
      </div>
      <AlgoHeader
        isSticky={navSticky}
        onNavigate={onNavigate}
        onScrollTo={handleScrollTo}
      />
      <main>
        <AlgoHero onScrollTo={handleScrollTo} />
        <AlgoAboutAndCapabilities onScrollTo={handleScrollTo} />
        <AlgoTestimonialsAndShowcase onScrollTo={handleScrollTo} />
        <AlgoProcessFaqCtaBlog onScrollTo={handleScrollTo} />
      </main>
      <AlgoFooter onNavigate={onNavigate} onScrollTo={handleScrollTo} />
    </div>
  );
}

export default AlgoBotPage;
