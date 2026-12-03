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
    <section className="pad light vslsec" id="video">
      <div className="wrap">
        <div className="center">
          <span className="kick rv">Watch</span>
          <h2 className="rv d1">See how StarchainLab builds &amp; scales</h2>
          <p className="sub rv d2" style={{ marginTop: '20px' }}>
            Hit play for a quick look at how we engineer Web3, trading bots, MLM, ERP &amp; mobile
            platforms that turn users into customers.
          </p>
        </div>

        <button
          className="vbig"
          id="vslbig"
          ref={vslRef}
          type="button"
          aria-label="Play StarchainLab showcase video"
          onClick={onOpenVsl}
        >
          <img
            src="/img/hero-bg.webp"
            alt="StarchainLab platform showcase video"
            loading="lazy"
          />
          <span className="vpl" />
          <span className="vlen">2:00</span>
        </button>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Book a free call →
        </a>
      </div>
    </section>
  );
}
