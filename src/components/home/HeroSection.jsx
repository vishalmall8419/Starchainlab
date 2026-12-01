import { useEffect, useRef } from 'react';
import { BRAND, HERO_WHEEL_CARDS } from '../../data/homeData';
import { Button } from '../common/Button';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a));
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eout = (t) => 1 - Math.pow(1 - t, 3);

export function HeroSection({ onNavigate, onReady }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  const astroRef = useRef(null);
  const copyRef = useRef(null);
  const bgRef = useRef(null);
  const vidRef = useRef(null);
  const hexitRef = useRef(null);
  const cardRefs = useRef([]);
  const digitRefs = useRef([]);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const astro = astroRef.current;
    const copy = copyRef.current;
    const bg = bgRef.current;
    const hexit = hexitRef.current;
    if (!hero || !stage || !astro || !copy) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const N = HERO_WHEEL_CARDS.length;
    const T0 = performance.now();
    const DEAL0 = 0.35;
    const DEALSTEP = Math.min(0.06, 1.7 / N);
    const FLY = 0.95;
    const dealEnd = DEAL0 + DEALSTEP * (N - 1) + FLY;

    let openAt = null;
    let done = false;
    let rot = 0;
    let lastNow = T0;
    let dragV = 0;
    let shown = -1;
    let rafId = 0;

    const setCount = (v) => {
      const rounded = Math.round(v);
      if (rounded === shown) return;
      shown = rounded;
      const s = String(rounded).padStart(3, '0');
      s.split('').forEach((ch, idx) => {
        const el = digitRefs.current[idx];
        if (el) el.style.transform = `translateY(${-+ch}em)`;
      });
    };
    setCount(0);

    const geo = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mob = W < 760;
      const small = W < 440;
      const R = mob
        ? Math.min(W * (small ? 0.48 : 0.52), H * 0.23)
        : Math.min(W * 0.4, H * 0.6);
      const cw = mob
        ? Math.max(58, Math.min(92, R * 0.36))
        : Math.max(120, Math.min(200, R * 0.34));
      return {
        W,
        H,
        mob,
        R,
        cw,
        cx: W / 2,
        cy: mob ? H * 0.35 : H * 0.9,
        fcy: mob ? H * 0.32 : H * 0.66,
        Rf: R * 0.52,
      };
    };

    let G = geo();
    const size = () => {
      G = geo();
      document.documentElement.style.setProperty('--cw', `${G.cw}px`);
      const aw = G.mob ? G.R * 1.38 : G.R * 1.55;
      astro.style.setProperty('--aw', `${aw}px`);
      astro.style.top = `${G.cy - aw * (G.mob ? 0.5 : 0.56)}px`;
    };
    size();
    window.addEventListener('resize', size);

    const heroP = () => {
      const r = hero.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, hero.offsetHeight - window.innerHeight));
    };

    const wheelFrame = (t, m, p) => {
      const { cx, cy, fcy, R, Rf, cw, H } = G;
      const ch = (cw * 2) / 3;
      const push = eio(seg(p, 0.42, 1));
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = eout(seg(t, DEAL0 + i * DEALSTEP, DEAL0 + i * DEALSTEP + FLY));
        const af = -78 + 156 * (N > 1 ? i / (N - 1) : 0.5);
        const aw = -180 + (360 * (i + 0.5)) / N + rot;
        let a = lerp(af, aw, m);
        a = ((((a + 180) % 360) + 360) % 360) - 180;
        const r = lerp(Rf, R, m) * (1 + push * 0.9);
        const y0 = lerp(fcy, cy, m) + push * H * 0.25;
        const rad = (a * Math.PI) / 180;
        let x = cx + Math.sin(rad) * r;
        let y = y0 - Math.cos(rad) * r;
        const sx = cx;
        const sy = H + ch * 2;
        x = lerp(sx, x, d);
        y = lerp(sy, y, d);
        const flip = 180 * (1 - eout(seg(d, 0.35, 1)));
        const z = -Math.abs(Math.sin(rad)) * R * 0.25 * m;
        const sc = lerp(0.72, 1, d) * (1 + push * 0.5);
        el.style.opacity = d > 0 ? 1 : 0;
        el.style.zIndex = Math.round(100 - Math.abs(a));
        el.style.transform = `translate3d(${x - cw / 2}px,${y - ch / 2}px,${z}px) rotateZ(${a * d}deg) rotateY(${flip}deg) scale(${sc})`;
      });
    };

    const frame = (now) => {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const t = reduced ? 99 : (now - T0) / 1000;
      const prog = seg(t, 0, dealEnd + 0.2);
      setCount(prog * 100);

      if (openAt === null && prog >= 1 && t >= dealEnd) {
        openAt = t;
        document.body.classList.add('ready');
        vidRef.current?.play().catch(() => {});
      }

      const m = openAt === null ? 0 : eio(seg(t, openAt + 0.15, openAt + 1.9));
      if (!done && openAt !== null && t > openAt + 1.6) {
        done = true;
        onReady?.();
      }

      const p = heroP();
      rot += dt * 5 * m + dragV;
      dragV *= 0.92;
      wheelFrame(t, m, p);

      if (done) {
        copy.style.opacity = 1 - seg(p, 0.18, 0.36);
        copy.style.transform = `translateY(${-seg(p, 0.1, 0.4) * 60}px)`;
        astro.style.transform = `translate(-50%,${-seg(p, 0, 1) * 40}px) scale(${1 + eio(seg(p, 0.42, 1)) * 1.1})`;
      }

      if (bg) {
        bg.style.transform = `scale(${1 + p * 0.24})`;
      }
      if (hexit) {
        hexit.style.opacity = seg(p, 0.72, 0.96);
      }
    };

    let lx = null;
    const onDown = (e) => {
      lx = e.clientX;
    };
    const onUp = () => {
      lx = null;
    };
    const onMove = (e) => {
      if (lx === null || !done) return;
      dragV = (e.clientX - lx) * 0.06;
      lx = e.clientX;
    };

    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    stage.addEventListener('pointermove', onMove);
    rafId = requestAnimationFrame(frame);

    const safety = setTimeout(() => {
      document.body.classList.add('ready');
      onReady?.();
    }, 5000);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safety);
      window.removeEventListener('resize', size);
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointermove', onMove);
    };
  }, [onReady]);

  return (
    <section id="hero" ref={heroRef} aria-label={BRAND.name}>
      <div className="hstage" id="hstage" ref={stageRef}>
        <div className="hbg" ref={bgRef}>
          <video
            id="hvid"
            ref={vidRef}
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
            poster={BRAND.heroPoster}
          >
            <source src={BRAND.heroVideo} type="video/mp4" />
          </video>
        </div>

        <div className="hwhite" />
        <div className="hglow" />

        <div className="wheel">
          <div className="rig" id="rig" ref={rigRef}>
            {HERO_WHEEL_CARDS.map((card, idx) => (
              <div
                key={`${card.l}-${idx}`}
                className="card"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
              >
                <div className="f" style={card.bg ? { background: card.bg } : undefined}>
                  {card.src ? (
                    <img src={card.src} alt={card.l || ''} decoding="async" />
                  ) : (
                    <>
                      <span className="lb">{card.l}</span>
                      <svg
                        viewBox="0 0 140 80"
                        preserveAspectRatio="xMidYMid meet"
                        dangerouslySetInnerHTML={{ __html: card.art }}
                      />
                    </>
                  )}
                </div>
                <div className="b">
                  <span>{BRAND.short}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="astro" id="astro" ref={astroRef}>
          {BRAND.astroImage ? (
            <img src={BRAND.astroImage} alt="" fetchPriority="high" decoding="async" />
          ) : (
            <div className="astro-core">
              <div className="astro-orb" />
              <div className="astro-ring" />
              <div className="astro-ring r2" />
            </div>
          )}
        </div>

        <div className="fog" />

        <div className="lbrand">
          <img src={BRAND.logo} alt={BRAND.name} decoding="async" />
        </div>

        <div className="counter" aria-hidden="true">
          <b id="cnt">
            {[0, 1, 2].map((idx) => (
              <s key={idx}>
                <i
                  ref={(el) => {
                    digitRefs.current[idx] = el;
                  }}
                >
                  0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9
                </i>
              </s>
            ))}
          </b>
          <sup>%</sup>
          <small>LOADING THE WORK</small>
        </div>

          <div className="hcopy" ref={copyRef}>
          <div className="wrap">
            <h1>
              <span>
                <i>Web3, software,</i>
              </span>
              <span>
                <i>apps and bots</i>
              </span>
              <span>
                <i>
                  <em className="g">built to scale.</em>
                </i>
              </span>
            </h1>
            <div className="side">
              <p>
                StarchainLab engineers MLM software, smart contracts, e-commerce, CRM, ERP &amp; POS
                systems, trading platforms, algo bots, crypto wallets, mobile apps, and gaming
                ecosystems — all by one dedicated team.
              </p>
              <div className="ctas">
                <Button variant="cy" href="#book" showArrow onClick={(e) => onNavigate(e, '#book')}>
                  Book a free call
                </Button>
                <Button variant="out" href="#work" onClick={(e) => onNavigate(e, '#work')}>
                  See the work
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="scrollcue">SCROLL</div>
        <div className="hexit" id="hwhite2" ref={hexitRef} />
      </div>
    </section>
  );
}
