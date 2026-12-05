import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* =================================================================
 * FONTS
 * If the Agntix font files 404 (common when the template lives under
 * /agntix/), headings fall back to a serif. Detect that and load a
 * close stand-in (Archivo Expanded + Inter) so the layout still works.
 * ================================================================= */
const FALLBACK_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Inter:wght@400;500;600;700&display=swap';

function primaryFamily(el) {
  const fam = getComputedStyle(el).fontFamily.split(',')[0] || '';
  return fam.replace(/["']/g, '').trim();
}

function isFamilyLoaded(fam) {
  if (!fam || /^(serif|sans-serif|monospace|system-ui|cursive)$/i.test(fam)) return false;
  let ok = false;
  document.fonts.forEach((f) => {
    if (f.family.replace(/["']/g, '').trim().toLowerCase() === fam.toLowerCase() && f.status === 'loaded') {
      ok = true;
    }
  });
  return ok;
}

export async function ensureFonts(root) {
  if (!root || !document.fonts) return;
  const displayProbe = root.querySelector('.tp-section-title-clash');
  const bodyProbe = root.querySelector('.studio-about-content p');
  const needDisplay = displayProbe && !isFamilyLoaded(primaryFamily(displayProbe));
  const needBody = bodyProbe && !isFamilyLoaded(primaryFamily(bodyProbe));
  if (!needDisplay && !needBody) return;

  if (needDisplay) root.classList.add('ec-font-fallback-display');
  if (needBody) root.classList.add('ec-font-fallback-body');

  let link = document.querySelector('link[data-ec-fallback-fonts]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FALLBACK_FONTS_HREF;
    link.dataset.ecFallbackFonts = '1';
    const loaded = new Promise((resolve) => {
      link.addEventListener('load', resolve, { once: true });
      link.addEventListener('error', resolve, { once: true });
    });
    document.head.appendChild(link);
    await Promise.race([loaded, wait(2500)]);
  }
  await Promise.race([
    Promise.all([
      document.fonts.load('800 100px Archivo'),
      document.fonts.load('500 16px Inter'),
    ]).catch(() => {}),
    wait(2500),
  ]);
}

/* =================================================================
 * FIT TEXT — scale a single-line title to fill its container width
 * ================================================================= */
export function fitText(el, { ratio = 1, max = 2000 } = {}) {
  if (!el || !el.parentElement) return;
  const parent = el.parentElement;
  const cs = getComputedStyle(parent);
  const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  if (avail <= 0) return;
  const prevDisplay = el.style.display;
  el.style.fontSize = '100px';
  el.style.display = 'inline-block';
  const w = el.offsetWidth; // offsetWidth ignores transforms
  el.style.display = prevDisplay;
  if (!w) return;
  el.style.fontSize = `${Math.min(max, ((100 * avail) / w) * ratio)}px`;
}

/* =================================================================
 * LOOP SLIDER — Swiper-like infinite carousel (autoplay + drag).
 * Expects .swiper-wrapper children rendered 3x (clone | real | clone).
 * ================================================================= */
export function initLoopSlider(viewport, { autoplay = 3500 } = {}) {
  const track = viewport?.querySelector('.swiper-wrapper');
  if (!track) return () => {};
  const slides = Array.from(track.children);
  const n = slides.length / 3;
  if (!Number.isInteger(n) || n < 1) return () => {};

  let index = n;
  let step = 0;
  let offset = 0;
  let timer = null;
  let hovering = false;
  let dragging = false;
  let startX = 0;
  let startTrackX = 0;
  let moved = 0;

  const measure = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const w = slides[0].offsetWidth;
    step = w + gap;
    const vw = viewport.clientWidth;
    const visible = Math.max(1, Math.floor((vw + gap) / step));
    offset = (vw - (visible * step - gap)) / 2; // centre the visible cards
  };
  const posFor = (i) => -i * step + offset;

  const normalize = () => {
    if (index >= 2 * n) index -= n;
    else if (index < n) index += n;
    else return;
    gsap.set(track, { x: posFor(index) });
  };

  const goTo = (i, animate = true) => {
    index = i;
    if (!animate) {
      gsap.set(track, { x: posFor(index) });
      return;
    }
    gsap.to(track, {
      x: posFor(index),
      duration: 0.9,
      ease: 'power3.out',
      overwrite: true,
      onComplete: normalize,
    });
  };

  const schedule = () => {
    if (timer) timer.kill();
    if (!autoplay) return;
    timer = gsap.delayedCall(autoplay / 1000, () => {
      if (!hovering && !dragging) {
        normalize();
        goTo(index + 1);
      }
      schedule();
    });
  };

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    gsap.killTweensOf(track);
    normalize();
    startX = e.clientX;
    startTrackX = gsap.getProperty(track, 'x');
    moved = 0;
    viewport.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!dragging) return;
    moved = e.clientX - startX;
    gsap.set(track, { x: startTrackX + moved });
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove('is-dragging');
    const threshold = Math.min(80, step * 0.15);
    if (moved < -threshold) goTo(index + Math.max(1, Math.round(-moved / step)));
    else if (moved > threshold) goTo(index - Math.max(1, Math.round(moved / step)));
    else goTo(index);
    schedule();
  };
  const onEnter = () => {
    hovering = true;
  };
  const onLeave = () => {
    hovering = false;
  };

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measure();
      goTo(index, false);
    }, 120);
  };

  measure();
  goTo(index, false);
  schedule();

  viewport.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  viewport.addEventListener('mouseenter', onEnter);
  viewport.addEventListener('mouseleave', onLeave);
  window.addEventListener('resize', onResize);

  return () => {
    if (timer) timer.kill();
    clearTimeout(resizeTimer);
    gsap.killTweensOf(track);
    gsap.set(track, { clearProps: 'transform' });
    viewport.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    viewport.removeEventListener('mouseenter', onEnter);
    viewport.removeEventListener('mouseleave', onLeave);
    window.removeEventListener('resize', onResize);
  };
}

/* =================================================================
 * PAGE ANIMATIONS
 * ================================================================= */
export function initEcommerceAnimations(root) {
  if (!root) return () => {};

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const splits = [];
  const track = (s) => {
    splits.push(s);
    return s;
  };

  const heroTitle = root.querySelector('.studio-hero-title');
  const bigText = root.querySelector('.tp-copyright-big-text');
  const fitAll = () => {
    fitText(heroTitle, { ratio: 0.995 });
    fitText(bigText, { ratio: 0.995 });
  };
  fitAll();

  const ctx = gsap.context(() => {
    if (reduceMotion) return;

    /* 1. Page-load intro: header + hero info line */
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.tp-header-5-box > *', { y: -40, autoAlpha: 0, duration: 0.9, stagger: 0.1 });
    intro.from('.studio-hero-info > *', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12 }, 0.2);

    /* 2. Hero title rises out from below the fold with 3D perspective
          (wrapper has overflow:hidden, so letters "emerge" from a line) */
    if (heroTitle) {
      gsap.fromTo(
        heroTitle,
        { yPercent: 105, rotationX: -75, transformPerspective: 1200, transformOrigin: '50% 100%' },
        {
          yPercent: 0,
          rotationX: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.studio-hero-content',
            start: 'top bottom',
            end: 'bottom 75%',
            scrub: 1,
          },
        }
      );
    }

    /* 3. Banner: rounded clip opens to full width + inner parallax */
    const banner = root.querySelector('.studio-hero-banner');
    if (banner) {
      gsap.fromTo(
        banner,
        { clipPath: 'inset(0% 6% 0% 6% round 30px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: banner, start: 'top bottom', end: 'top 10%', scrub: true },
        }
      );
      const bannerImg = banner.querySelector('img');
      if (bannerImg) {
        gsap.fromTo(
          bannerImg,
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: banner, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
    }

    /* 4. Banner sentence words */
    gsap.from('.studio-hero-banner-text span', {
      y: 50,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.studio-hero-banner-text', start: 'top 92%' },
    });

    /* 5. Section titles: masked line reveal */
    gsap.utils.toArray('.tp-text-revel-anim', root).forEach((el) => {
      track(
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.12,
              ease: 'power4.out',
              scrollTrigger: { trigger: el, start: 'top 88%' },
            }),
        })
      );
    });

    /* 6. Paragraphs: 3D line flip-up */
    gsap.utils.toArray('.tp_text_anim p', root).forEach((p) => {
      gsap.set(p, { perspective: 400 });
      track(
        SplitText.create(p, {
          type: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              rotationX: -80,
              transformOrigin: 'top center -50',
              autoAlpha: 0,
              force3D: true,
              duration: 1,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: { trigger: p, start: 'top 90%' },
            }),
        })
      );
    });

    /* 7. Generic fade — data-delay, data-fade-from, data-fade-offset */
    gsap.utils.toArray('.tp_fade_anim', root).forEach((el) => {
      const delay = parseFloat(el.dataset.delay || 0);
      const offset = parseFloat(el.dataset.fadeOffset || 40);
      const from = el.dataset.fadeFrom || 'bottom';
      const vars = {
        autoAlpha: 0,
        duration: 1,
        delay,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      };
      if (from === 'bottom') vars.y = offset;
      if (from === 'top') vars.y = -offset;
      if (from === 'left') vars.x = -offset;
      if (from === 'right') vars.x = offset;
      gsap.from(el, vars);
    });

    /* 8. Arrow lines draw in */
    gsap.utils.toArray('.tp-section-subtitle-clash i, .studio-project-number i', root).forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.1,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 92%' },
      });
    });

    /* 9. Project thumbnails: "poster" coming out of the Z-axis.
          Top edge starts tilted away (trapezoid) and flattens on scroll. */
    gsap.utils.toArray('.studio-project-thumb', root).forEach((thumb) => {
      gsap.fromTo(
        thumb,
        { rotationX: 40, scale: 0.84, transformPerspective: 1400, transformOrigin: '50% 100%' },
        {
          rotationX: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: thumb, start: 'top bottom', end: 'top 20%', scrub: true },
        }
      );
      const img = thumb.querySelector('img');
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.25 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: thumb, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
    });

    /* 10. Dark showcase: columns move in opposite directions */
    gsap.fromTo(
      '.ec-showcase-slow',
      { y: -110 },
      {
        y: 110,
        ease: 'none',
        scrollTrigger: { trigger: '.studio-showcase-area', start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
    gsap.fromTo(
      '.ec-showcase-fast',
      { y: 70 },
      {
        y: -70,
        ease: 'none',
        scrollTrigger: { trigger: '.studio-showcase-area', start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );

    /* 11. Expertise rows */
    const awardRows = gsap.utils.toArray('.tp-award-item-wrap .tp-award-item', root);
    if (awardRows.length) {
      gsap.set(awardRows, { y: 50, autoAlpha: 0 });
      ScrollTrigger.batch(awardRows, {
        start: 'top 95%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', overwrite: true }),
      });
    }

    /* 12. Team: title is sticky (CSS); photos scroll over it.
          Right column drifts slightly faster for depth. */
    gsap.utils.toArray('.studio-team-thumb-wrap.text-xl-end', root).forEach((el) => {
      gsap.fromTo(
        el,
        { y: 120 },
        {
          y: -120,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    /* 13. Footer giant brand text: char slide-in */
    if (bigText) {
      track(
        SplitText.create(bigText, {
          type: 'chars',
          onSplit: (self) =>
            gsap.from(self.chars, {
              x: 100,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.05,
              ease: 'power2.out',
              scrollTrigger: { trigger: bigText, start: 'top 95%' },
            }),
        })
      );
    }
  }, root);

  /* Re-measure when page height changes (lazy images, fonts) */
  let refreshTimer;
  let lastHeight = root.offsetHeight;
  const ro = new ResizeObserver(() => {
    const h = root.offsetHeight;
    if (Math.abs(h - lastHeight) < 2) return;
    lastHeight = h;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
  });
  ro.observe(root);

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      fitAll();
      ScrollTrigger.refresh();
    }, 150);
  };
  window.addEventListener('resize', onResize);

  return () => {
    ro.disconnect();
    clearTimeout(refreshTimer);
    clearTimeout(resizeTimer);
    window.removeEventListener('resize', onResize);
    ctx.revert();
    splits.forEach((s) => s.revert());
  };
}

/* =================================================================
 * MAGIC CURSOR — dot that grows on links, labelled on [data-cursor]
 * ================================================================= */
export function initMagicCursor(root) {
  if (!root || !window.matchMedia('(pointer: fine)').matches) return () => {};
  const cursor = root.querySelector('.ec-cursor');
  if (!cursor) return () => {};
  const label = cursor.querySelector('.ec-cursor-label');

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3.out' });

  let lastX = -1;
  let lastY = -1;

  const updateState = (el) => {
    const t = el?.closest?.('[data-cursor], a, button');
    if (!t || !root.contains(t)) {
      cursor.classList.remove('is-link', 'is-view');
      return;
    }
    if (t.dataset.cursor) {
      if (label) label.textContent = t.dataset.cursor;
      cursor.classList.add('is-view');
      cursor.classList.remove('is-link');
    } else {
      cursor.classList.add('is-link');
      cursor.classList.remove('is-view');
    }
  };

  const onMove = (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    xTo(e.clientX);
    yTo(e.clientY);
    cursor.classList.add('is-visible');
  };
  const onOver = (e) => updateState(e.target);
  const onScroll = () => {
    if (lastX < 0) return;
    updateState(document.elementFromPoint(lastX, lastY));
  };
  const onLeave = () => cursor.classList.remove('is-visible');

  window.addEventListener('mousemove', onMove);
  window.addEventListener('scroll', onScroll, { passive: true });
  root.addEventListener('mouseover', onOver);
  document.documentElement.addEventListener('mouseleave', onLeave);

  return () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('scroll', onScroll);
    root.removeEventListener('mouseover', onOver);
    document.documentElement.removeEventListener('mouseleave', onLeave);
  };
}
