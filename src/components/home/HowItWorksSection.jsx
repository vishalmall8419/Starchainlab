import { useEffect, useRef, useState } from 'react';
import { HOW_STEPS } from '../../data/homeData';

const STEP_IMAGES = [
  { src: '/img/process/step-1.jpg', alt: 'Discovery call', cap: 'Step 1 · Discovery Call' },
  { src: '/img/process/step-2.jpg', alt: 'Fixed-scope blueprint', cap: 'Step 2 · Fixed-Scope Blueprint' },
  { src: '/img/process/step-3.jpg', alt: 'Agile engineering', cap: 'Step 3 · Agile Engineering' },
  { src: '/img/process/step-4.jpg', alt: 'Launch and scale', cap: 'Step 4 · Launch & Scale' },
];

export function HowItWorksSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const accRef = useRef(null);
  const lastScrollIdxRef = useRef(0);

  useEffect(() => {
    const acc = accRef.current;
    if (!acc) return undefined;

    let rafId = 0;
    const procScroll = () => {
      rafId = 0;
      const r = acc.getBoundingClientRect();
      const a = window.innerHeight * 0.8;
      const b = window.innerHeight * 0.3;
      const p = (a - r.top) / (a - b + Math.max(1, r.height));
      const i = Math.max(0, Math.min(HOW_STEPS.length - 1, Math.floor(p * HOW_STEPS.length)));
      if (i !== lastScrollIdxRef.current) {
        lastScrollIdxRef.current = i;
        setActiveIdx(i);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(procScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="relative bg-[var(--wh)] text-[var(--ink)] py-[clamp(80px,9vw,120px)]" id="process">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[#7c8a98]">How it works</span>
          <h2 className="rv d1">From first call to steady growth</h2>
          <p className="rv d2 mx-auto mt-5 max-w-[66ch] text-[17px] text-[#3d4a57]">
            You run your business. We handle every step, and you approve every milestone before it
            goes live.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 max-[1080px]:grid-cols-1 items-start gap-[50px]">
          <div className="grid" id="acc" ref={accRef}>
            {HOW_STEPS.map((step, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={step.num}
                  className="relative cursor-pointer border-b border-[#e3e8ee]"
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                >
                  <div
                    className={`flex items-center justify-between py-[22px] text-[clamp(20px,1.9vw,25px)] font-semibold transition-colors duration-300 ${
                      isActive ? 'text-[var(--ink)]' : 'text-[#c3ccd5]'
                    }`}
                  >
                    <span>{step.title}</span>
                    <span className="text-[22px]">{step.num}</span>
                  </div>
                  <div
                    className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                      isActive ? 'max-h-[220px]' : 'max-h-0'
                    }`}
                  >
                    <p className="pb-6 text-[16px] text-[#3d4a57]">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="rv sticky top-[110px] max-[1080px]:relative max-[1080px]:top-0 max-[1080px]:-order-1 aspect-[4/3] overflow-hidden rounded-[12px] bg-[#0B0F14]"
            id="procimg"
          >
            {STEP_IMAGES.map((img, idx) => (
              <img
                key={img.src}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-600 ${
                  activeIdx === idx ? 'opacity-100' : 'opacity-0'
                }`}
                src={img.src}
                alt={img.alt}
                loading="lazy"
              />
            ))}
            <span
              className="absolute bottom-4 left-4 z-[2] rounded-[6px] bg-[rgba(2,6,9,0.75)] px-3 py-2 text-[13px] font-semibold text-white backdrop-blur-[6px]"
              id="pcap"
            >
              {STEP_IMAGES[activeIdx]?.cap}
            </span>
          </div>
        </div>
      </div>

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          Start with step 1: free call →
        </a>
      </div>
    </section>
  );
}
