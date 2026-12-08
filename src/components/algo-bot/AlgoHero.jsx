import { useState } from 'react';
import { motion } from 'framer-motion';
import { ALGO_BOT_ASSETS, ALGO_HERO } from '../../data/algoBotData';

export function AlgoHero({ onScrollTo }) {
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallaxOffset({ x: nx * 18, y: ny * 12 });
  };

  return (
    <section
      id="parallax"
      className="slider-area p-relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallaxOffset({ x: 0, y: 0 })}
    >
      <div className="slider-active" style={{ background: '#060606' }}>
        <div
          className="single-slider slider-bg d-flex"
          style={{
            backgroundImage: `url(${ALGO_BOT_ASSETS.heroBg})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: `calc(50% + ${parallaxOffset.x * 0.4}px) calc(50% + ${parallaxOffset.y * 0.4}px)`,
          }}
        >
          <div className="container">
            <div className="row justify-content-center pt-200 mt-50">
              <div className="col-lg-12 col-md-11">
                <div className="outer-bg">
                  <div className="cr cr-1" />
                  <div className="cr cr-2" />
                  <div className="cr cr-3" />
                  <div className="cr cr-4" />

                  <div className="slider-content s-slider-content text-center pt-90 pb-120">
                    <h5 className="algo-hero-anim">
                      <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> {ALGO_HERO.badge}
                    </h5>
                    <h2 className="algo-hero-anim">{ALGO_HERO.title}</h2>
                    <p className="algo-hero-anim">{ALGO_HERO.desc}</p>

                    <div className="slider-btn mt-60 algo-hero-anim">
                      <div>
                        <motion.a
                          href="#cta"
                          onClick={(e) => onScrollTo(e, '#cta')}
                          className="btn ss-btn"
                          whileHover={{ y: -3, scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          {ALGO_HERO.ctaLabel} <i className="fa-light fa-arrow-right-long" />
                        </motion.a>
                      </div>
                      <div>
                        <motion.div
                          className="review"
                          whileHover={{ y: -2, scale: 1.02 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                          <div className="icon">
                            <img src={ALGO_BOT_ASSETS.heroReviewShape} alt="Rating badge" />
                          </div>
                          <div className="text">
                            <div className="star">
                              {ALGO_HERO.ratingScore}{' '}
                              <img src={ALGO_BOT_ASSETS.heroStarShape} alt="Stars" />
                            </div>
                            <p>{ALGO_HERO.ratingSub}</p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
