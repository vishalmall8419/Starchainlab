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
    <section className="pad light" id="process">
      <div className="wrap">
        <div className="center">
          <span className="kick rv">How it works</span>
          <h2 className="rv d1">From first call to steady growth</h2>
          <p className="sub rv d2" style={{ marginTop: '20px' }}>
            You run your business. We handle every step, and you approve every milestone before it
            goes live.
          </p>
        </div>

        <div className="proc">
          <div className="acc" id="acc" ref={accRef}>
            {HOW_STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`ai${activeIdx === idx ? ' on' : ''}`}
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
                <div className="hd">
                  <span>{step.title}</span>
                  <span>{step.num}</span>
                </div>
                <div className="bd">
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="procimg rv" id="procimg">
            {STEP_IMAGES.map((img, idx) => (
              <img
                key={img.src}
                className={activeIdx === idx ? 'on' : ''}
                src={img.src}
                alt={img.alt}
                loading="lazy"
              />
            ))}
            <span className="cap" id="pcap">
              {STEP_IMAGES[activeIdx]?.cap}
            </span>
          </div>
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Start with step 1: free call →
        </a>
      </div>
    </section>
  );
}
