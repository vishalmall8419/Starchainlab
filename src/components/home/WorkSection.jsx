import { useEffect, useRef, useState } from 'react';

const WORK_ITEMS = [
  { img: '/img/work/trading.jpg', label: 'Trading & Algo Bot Platform', tag: 'FinTech · WebSocket' },
  { img: '/img/work/ecommerce.jpg', label: 'Multi-Vendor E-Commerce', tag: 'Web · Android · iOS' },
  { img: '/img/work/mobile-app.jpg', label: 'Android & iOS Super App', tag: 'Native Mobile' },
  { img: '/img/work/crm-erp.jpg', label: 'Enterprise CRM, ERP & POS', tag: 'Operations Suite' },
  { img: '/img/work/web3-wallet.jpg', label: 'Web3 & Multi-Chain Wallet', tag: 'Custodial · Non-Custodial' },
  { img: '/img/work/mlm-network.jpg', label: 'MLM & Genealogy Suite', tag: 'Binary · Matrix · Unilevel' },
  { img: '/img/work/gaming.jpg', label: 'Teen Patti & Colour Trading', tag: 'Real-Time Multiplayer' },
  { img: '/img/work/smart-contract.jpg', label: 'Smart Contract & DeFi Portal', tag: 'Solidity · Audited' },
];

export function WorkSection({ onNavigate, onOpenWork }) {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const [dotCount, setDotCount] = useState(2);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const t = trackRef.current;
    const sec = sectionRef.current;
    if (!t || !sec) return undefined;

    const cs = [...t.children];
    if (cs.length < 2) return undefined;

    let hover = false;
    let touchTimer = 0;
    let seen = 0;

    const step = () => (cs[1] ? cs[1].offsetLeft - cs[0].offsetLeft : cs[0].offsetWidth + 22);
    const per = () => Math.max(1, Math.round(t.clientWidth / Math.max(1, step())));
    const pages = () => Math.max(1, Math.ceil(cs.length / per()));
    const cur = () => Math.round(t.scrollLeft / Math.max(1, step()));

    const go = (i) => {
      const max = Math.max(0, cs.length - per());
      const next = i > max ? 0 : i < 0 ? max : i;
      t.scrollTo({ left: next * step(), behavior: 'smooth' });
    };

    const paint = () => {
      const p = pages();
      setDotCount(p);
      setActiveDot(Math.min(p - 1, Math.round(cur() / per())));
    };

    paint();
    t.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);

    const onEnter = (e) => {
      if (e.pointerType === 'mouse') hover = true;
    };
    const onLeave = () => {
      hover = false;
    };
    const onTouch = () => {
      hover = true;
      clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => {
        hover = false;
      }, 5000);
    };

    sec.addEventListener('pointerenter', onEnter);
    sec.addEventListener('pointerleave', onLeave);
    t.addEventListener('touchstart', onTouch, { passive: true });

    const io = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          seen = Date.now();
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(t);

    const autoTimer = window.setInterval(() => {
      if (seen && Date.now() - seen > 5000 && !hover && !document.hidden) {
        go(cur() + 1);
      }
    }, 3200);

    return () => {
      clearInterval(autoTimer);
      clearTimeout(touchTimer);
      io.disconnect();
      t.removeEventListener('scroll', paint);
      window.removeEventListener('resize', paint);
      sec.removeEventListener('pointerenter', onEnter);
      sec.removeEventListener('pointerleave', onLeave);
      t.removeEventListener('touchstart', onTouch);
    };
  }, []);

  const scrollStep = (dir) => {
    const t = trackRef.current;
    if (!t) return;
    const cs = [...t.children];
    if (cs.length < 2) return;
    const step = cs[1].offsetLeft - cs[0].offsetLeft;
    const per = Math.max(1, Math.round(t.clientWidth / Math.max(1, step)));
    const cur = Math.round(t.scrollLeft / Math.max(1, step));
    const max = Math.max(0, cs.length - per);
    let next = cur + dir * per;
    if (next > max) next = 0;
    if (next < 0) next = max;
    t.scrollTo({ left: next * step, behavior: 'smooth' });
  };

  return (
    <section className="pad char" id="work" ref={sectionRef}>
      <div className="wrap">
        <div className="wkhead">
          <div>
            <span className="kick rv">The work</span>
            <h2 className="rv d1">Platforms we&apos;ve designed and built</h2>
            <p className="sub rv d2" style={{ marginTop: '14px' }}>
              Web3, trading bots, MLM, ERP &amp; mobile apps across every industry. Click any
              platform to preview it.
            </p>
          </div>
          <div className="wkarrows rv">
            <button
              className="wkar"
              id="wkprev"
              type="button"
              aria-label="Previous platforms"
              onClick={() => scrollStep(-1)}
            >
              ←
            </button>
            <button
              className="wkar"
              id="wknext"
              type="button"
              aria-label="Next platforms"
              onClick={() => scrollStep(1)}
            >
              →
            </button>
          </div>
        </div>

        <div className="wktrack" id="wktrack" ref={trackRef}>
          {WORK_ITEMS.map((item) => (
            <button
              className="wkc"
              key={item.label}
              type="button"
              onClick={() => onOpenWork?.({ src: item.img, label: item.label, tag: item.tag })}
            >
              <span className="wkimg">
                <img src={item.img} alt={item.label} loading="lazy" />
                <span className="wkview">Preview platform ↗</span>
              </span>
              <span className="wkmeta">
                <b>{item.label}</b>
                <small>{item.tag}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="wkdots" id="wkdots">
          {Array.from({ length: dotCount }).map((_, idx) => (
            <i
              key={idx}
              className={activeDot === idx ? 'on' : ''}
              onClick={() => {
                const t = trackRef.current;
                if (!t) return;
                const cs = [...t.children];
                const step = cs[1] ? cs[1].offsetLeft - cs[0].offsetLeft : 300;
                const per = Math.max(1, Math.round(t.clientWidth / Math.max(1, step)));
                t.scrollTo({ left: idx * per * step, behavior: 'smooth' });
              }}
            />
          ))}
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          I want a platform like these →
        </a>
      </div>
    </section>
  );
}
