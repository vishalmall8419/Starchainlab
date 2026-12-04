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
    <section className="relative bg-[var(--char)] py-[clamp(80px,9vw,120px)]" id="work" ref={sectionRef}>
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="mb-10 flex items-end justify-between gap-[30px] max-[760px]:flex-col max-[760px]:items-start">
          <div>
            <span className="rv mb-3.5 block text-[16px] font-medium text-[var(--cy)]">The work</span>
            <h2 className="rv d1">Platforms we&apos;ve designed and built</h2>
            <p className="rv d2 mt-3.5 max-w-[66ch] text-[17px] text-[#d5dde6]">
              Web3, trading bots, MLM, ERP &amp; mobile apps across every industry. Click any
              platform to preview it.
            </p>
          </div>
          <div className="rv flex flex-none gap-3">
            <button
              className="grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-current text-[22px] transition-[background,color,transform] duration-250 hover:scale-[1.06] hover:border-transparent hover:bg-[var(--cta-grad)] hover:text-[#02121c]"
              id="wkprev"
              type="button"
              aria-label="Previous platforms"
              onClick={() => scrollStep(-1)}
            >
              ←
            </button>
            <button
              className="grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-current text-[22px] transition-[background,color,transform] duration-250 hover:scale-[1.06] hover:border-transparent hover:bg-[var(--cta-grad)] hover:text-[#02121c]"
              id="wknext"
              type="button"
              aria-label="Next platforms"
              onClick={() => scrollStep(1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="grid auto-cols-[calc((100%-66px)/4)] max-[1080px]:auto-cols-[calc((100%-36px)/3)] max-[760px]:auto-cols-[78%] grid-flow-col gap-[22px] max-[760px]:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[2px] pt-1.5 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          id="wktrack"
          ref={trackRef}
        >
          {WORK_ITEMS.map((item) => (
            <button
              className="group cursor-pointer snap-start text-left text-inherit"
              key={item.label}
              type="button"
              onClick={() => onOpenWork?.({ src: item.img, label: item.label, tag: item.tag })}
            >
              <span className="relative block aspect-[3/2] overflow-hidden rounded-[14px] border border-[rgba(127,140,160,0.25)] shadow-[0_24px_50px_-30px_rgba(0,0,0,0.6)]">
                <img
                  className="h-full w-full object-cover object-top transition-transform duration-800 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.06]"
                  src={item.img}
                  alt={item.label}
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-3 z-[2] translate-y-2 max-[760px]:translate-y-0 rounded-full bg-[var(--cta-grad)] px-3 py-[7px] text-[13px] font-bold text-[#02121c] opacity-0 max-[760px]:opacity-100 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Preview platform ↗
                </span>
              </span>
              <span className="mt-3.5 flex items-baseline justify-between gap-2.5">
                <b className="text-[17px] font-bold">{item.label}</b>
                <small className="whitespace-nowrap text-[13px] opacity-65">{item.tag}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-[22px] flex justify-center gap-1.5" id="wkdots">
          {Array.from({ length: dotCount }).map((_, idx) => (
            <i
              key={idx}
              className={`h-2 cursor-pointer rounded-[8px] transition-all duration-300 ${
                activeDot === idx ? 'w-6 bg-[#00D5E8] opacity-100' : 'w-2 bg-current opacity-20'
              }`}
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

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          I want a platform like these →
        </a>
      </div>
    </section>
  );
}
