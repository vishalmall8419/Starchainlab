import { useEffect, useState } from 'react';
import {
  ALGO_BOT_ASSETS,
  ALGO_SHOWCASE,
  ALGO_TESTIMONIALS,
} from '../../data/algoBotData';

export function AlgoTestimonialsAndShowcase({ onScrollTo }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 767 : false
  );
  const total = ALGO_TESTIMONIALS.length;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 767);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setActiveIdx((p) => (p + 1) % total);
    }, 3500);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const prevSlide = () => setActiveIdx((p) => (p - 1 + total) % total);
  const nextSlide = () => setActiveIdx((p) => (p + 1) % total);

  return (
    <>
      <section
        className="testimonial-area pt-150 pb-120 p-relative fix"
        style={{
          backgroundImage: `url(${ALGO_BOT_ASSETS.testimonialBg})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-5">
              <div className="section-title mb-50 algo-reveal">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> Our Clients Review
                </h5>
                <h2>Seamless Integration Maximum Efficiency</h2>
                <p className="mt-20">
                  We build intelligent algo-bots that automate orders, enforce risk limits, and execute like your sharpest quant trader — 24/7.
                </p>
              </div>
            </div>

            <div className="col-lg-7 col-md-7">
              <div
                className="testimonial-active slick-initialized slick-slider slick-dotted"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <button
                  type="button"
                  className="slick-prev slick-arrow"
                  aria-label="Previous testimonial"
                  onClick={prevSlide}
                >
                  <i className="fa-light fa-arrow-left-long" />
                </button>

                <div className="testimonial-carousel-viewport">
                  <div
                    className="testimonial-carousel-track"
                    style={{
                      transform: isMobile
                        ? `translate3d(-${activeIdx * 100}%, 0, 0)`
                        : `translate3d(-${activeIdx * 354}px, 0, 0)`,
                    }}
                  >
                    {[...ALGO_TESTIMONIALS, ...ALGO_TESTIMONIALS].map((item, idx) => (
                      <div
                        className="single-testimonial slick-slide"
                        key={`${item.name}-${idx}`}
                      >
                        <div className="testi-author">
                          <img src={item.avatar} alt={item.name} />
                        </div>
                        <div className="star">
                          <img src={ALGO_BOT_ASSETS.testimonialStars} alt="5 stars" />
                        </div>
                        <p>{item.quote}</p>
                        <div className="ta-info">
                          <h6>{item.name}</h6>
                          <span>{item.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="slick-next slick-arrow"
                  aria-label="Next testimonial"
                  onClick={nextSlide}
                >
                  <i className="fa-light fa-arrow-right-long" />
                </button>

                <ul className="slick-dots" role="tablist">
                  {ALGO_TESTIMONIALS.map((item, idx) => (
                    <li
                      key={item.name}
                      className={activeIdx === idx ? 'slick-active' : undefined}
                      role="presentation"
                    >
                      <button
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setActiveIdx(idx)}
                      >
                        {idx + 1}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services-area2" className="services-area2 pb-120 fix">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="section-title center-align mb-50 p-relative algo-reveal">
                <h2>Work Showcase</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="masonry-gallery-huge">
                <div className="grid col2">
                  {ALGO_SHOWCASE.map((item) => (
                    <div className="grid-item hover-zoomin algo-reveal-card" key={item.title}>
                      <a href="#cta" onClick={(e) => onScrollTo(e, '#cta')}>
                        <figure className="gallery-image">
                          <img src={item.img} alt={item.title} className="img" loading="lazy" />
                          <figcaption>
                            <h4>{item.title}</h4>
                            <span>{item.desc}</span>
                          </figcaption>
                        </figure>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
