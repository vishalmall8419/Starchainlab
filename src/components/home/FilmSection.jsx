import { useEffect, useRef } from 'react';

export function FilmSection({ onNavigate, onOpenVsl }) {
  const vslRef = useRef(null);

  useEffect(() => {
    const v = vslRef.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let q = 0;
    const f = () => {
      q = 0;
      const top = v.getBoundingClientRect().top;
      const h = v.offsetHeight;
      const start = window.innerHeight;
      const end = Math.max(80, (window.innerHeight - h) / 2);
      const p = Math.min(1, Math.max(0, (start - top) / Math.max(1, start - end)));
      v.style.setProperty('--grow', (0.2 + 0.8 * p).toFixed(3));
    };

    const onScroll = () => {
      if (!q) q = requestAnimationFrame(f);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', f);
    f();

    return () => {
      cancelAnimationFrame(q);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', f);
    };
  }, []);

  return (
    <section className="relative bg-white text-[var(--ink)] py-[clamp(80px,9vw,120px)]" id="video">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[#0077FF]">Watch</span>
          <h2 className="rv d1">See how StarchainLab builds &amp; scales</h2>
          <p className="rv d2 mx-auto mt-5 max-w-[66ch] text-[17px] text-[#3d4a57]">
            Hit play for a quick look at how we engineer Web3, trading bots, MLM, ERP &amp; mobile
            platforms that turn users into customers.
          </p>
        </div>

        <button
          className="group relative mx-auto mt-[50px] max-[760px]:mt-[34px] block aspect-video w-[min(100%,980px)] cursor-pointer origin-top [transform:scale(var(--grow,1))] will-change-transform overflow-hidden rounded-[18px] max-[760px]:rounded-[14px] border border-[#e3e8ee] shadow-[0_40px_90px_-40px_rgba(6,17,28,0.55)] after:content-[''] after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_center,rgba(2,6,9,0.05),rgba(2,6,9,0.45))]"
          id="vslbig"
          ref={vslRef}
          type="button"
          aria-label="Play StarchainLab showcase video"
          onClick={onOpenVsl}
        >
          <img
            className="h-full w-full object-cover transition-transform duration-800 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
            src="/img/hero-bg.webp"
            alt="StarchainLab platform showcase video"
            loading="lazy"
          />
          <span className="absolute left-1/2 top-1/2 z-[2] -m-[48px] max-[760px]:-m-[35px] grid h-[96px] w-[96px] max-[760px]:h-[70px] max-[760px]:w-[70px] place-items-center rounded-full bg-[var(--cta-grad)] shadow-[0_0_0_12px_rgba(0,213,232,0.18),0_20px_50px_-10px_rgba(0,213,232,0.7)] transition-transform duration-300 group-hover:scale-[1.08] after:content-[''] after:ml-2 max-[760px]:after:ml-1.5 after:border-l-[28px] max-[760px]:after:border-l-[20px] after:border-l-[#020609] after:border-y-[17px] max-[760px]:after:border-y-[12px] after:border-y-transparent" />
          <span className="absolute right-4 bottom-4 z-[2] rounded-[6px] bg-[rgba(2,6,9,0.7)] px-2.5 py-1.5 text-[13px] font-bold text-white">
            2:00
          </span>
        </button>
      </div>

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          Book a free call →
        </a>
      </div>
    </section>
  );
}
