import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { SHOWCASE_CHAPTERS } from '../../data/homeData';
import { Button } from '../common/Button';

const ShowcaseModal = lazy(() =>
  import('./ShowcaseModal').then((m) => ({ default: m.ShowcaseModal }))
);

const CAPABILITY_PILLS = [
  'MLM Software',
  'Smart Contracts',
  'Crypto Wallets',
  'Trading & Algo Bots',
  'CRM · ERP · POS',
  'E-Commerce',
  'Android & iOS Apps',
  'Colour Trading & Teen Patti',
  'Digital Marketing',
];

export function ShowcaseSection({ onNavigate }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef(null);
  const previewVideoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = previewVideoRef.current;
    if (!section || !video) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const openModal = (tabIdx = 0) => {
    setActiveTab(tabIdx);
    setModalOpen(true);
  };

  return (
    <section id="showcase" ref={sectionRef} className="pad">
      <div className="wrap sc-wrap-wide">
        <div className="sc-showcase-card">
          <div className="sc-showcase-grid">
          <div className="sc-showcase-copy">
            <span className="kick">What We Provide</span>
            <h2>
              Full-stack digital
              <br />
              <em className="g">ecosystems, built end to end.</em>
            </h2>
            <p className="lede">
              Whether you are launching a Web3 protocol, an algorithmic trading desk, a custom MLM
              network, enterprise CRM/ERP/POS software, or a real-time mobile gaming platform —
              StarchainLab engineers every layer in-house.
            </p>

            <div className="sc-cap-pills">
              {CAPABILITY_PILLS.map((pill) => (
                <span key={pill}>
                  <i aria-hidden="true" />
                  {pill}
                </span>
              ))}
            </div>

            <div className="sc-showcase-actions">
              <Button variant="cy" onClick={() => openModal(0)} showArrow>
                Watch 2-min showcase
              </Button>
              <Button variant="out" href="#book" onClick={(e) => onNavigate(e, '#book')}>
                Discuss your project
              </Button>
            </div>

            <div className="sc-trust-line">
              <span>100% Source Code Ownership</span>
              <b>·</b>
              <span>Fixed-Scope Milestones</span>
              <b>·</b>
              <span>24/7 Support</span>
            </div>
          </div>

          <div className="sc-showcase-media">
            <button
              type="button"
              className="sc-showcase-video-card"
              onClick={() => openModal(0)}
              aria-label="Open StarchainLab 2-minute showcase video with audio"
            >
              <div className="sc-video-frame">
                <video
                  ref={previewVideoRef}
                  src={SHOWCASE_CHAPTERS[0].video}
                  poster={SHOWCASE_CHAPTERS[0].poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                />
                <span className="sc-live-badge">
                  <i /> 02:00 FULL REEL
                </span>
                <span className="sc-play-pill">
                  <i aria-hidden="true">▶</i>
                  <span>Watch with Studio Audio</span>
                </span>
              </div>
            </button>

            <div className="sc-chapter-strip">
              {SHOWCASE_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  className="sc-chapter-chip"
                  onClick={() => openModal(idx)}
                >
                  <b>{ch.tab}</b>
                </button>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <Suspense fallback={null}>
          <ShowcaseModal
            isOpen={modalOpen}
            chapters={SHOWCASE_CHAPTERS}
            activeIndex={activeTab}
            onSelectTab={setActiveTab}
            onClose={() => setModalOpen(false)}
            onNavigate={onNavigate}
          />
        </Suspense>
      )}
    </section>
  );
}
