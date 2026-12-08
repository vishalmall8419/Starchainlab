import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ALGO_BOT_ASSETS,
  ALGO_FAQS,
  ALGO_INSIGHTS,
  ALGO_PROCESS_STEPS,
} from '../../data/algoBotData';

export function AlgoProcessFaqCtaBlog({ onScrollTo }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [blogIdx, setBlogIdx] = useState(0);
  const [blogStepPct, setBlogStepPct] = useState(() => {
    if (typeof window === 'undefined') return 33.333;
    if (window.innerWidth <= 767) return 100;
    if (window.innerWidth <= 991) return 50;
    return 33.333;
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth <= 767) setBlogStepPct(100);
      else if (window.innerWidth <= 991) setBlogStepPct(50);
      else setBlogStepPct(33.333);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const prevBlog = () => setBlogIdx((p) => (p - 1 + ALGO_INSIGHTS.length) % ALGO_INSIGHTS.length);
  const nextBlog = () => setBlogIdx((p) => (p + 1) % ALGO_INSIGHTS.length);

  return (
    <>
      <section id="process" className="work-process-area pb-120 fix">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
              <div className="section-title center-align mb-50 p-relative text-center algo-reveal">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> Work Process
                </h5>
                <h2>
                  Custom Algo{' '}
                  <span>
                    <img src={ALGO_BOT_ASSETS.processBadge1} alt="" />
                  </span>{' '}
                  Solutions for{' '}
                  <span>
                    <img src={ALGO_BOT_ASSETS.processBadge2} alt="" />
                  </span>{' '}
                  Every Desk{' '}
                  <span>
                    <img src={ALGO_BOT_ASSETS.processBadge3} alt="" />
                  </span>
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="wpa-box">
                <div className="box">
                  <ul>
                    {ALGO_PROCESS_STEPS.map((st) => (
                      <li className="algo-reveal-card" key={st.step}>
                        <div className="setp">{st.step}</div>
                        <h3>{st.title}</h3>
                        <div className="content">{st.desc}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-area pb-150 p-relative fix">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-5 algo-reveal">
              <div className="section-title text-left">
                <h2>FAQ</h2>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="235"
                  height="235"
                  viewBox="0 0 235 235"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    opacity="0.2"
                    d="M228.454 25.0077L228.454 179.529C228.454 182.751 227.129 185.84 224.771 188.118C222.412 190.396 219.213 191.676 215.878 191.676C212.543 191.676 209.344 190.396 206.986 188.118C204.627 185.84 203.302 182.751 203.302 179.529L203.313 54.3131L29.2408 222.451C26.8837 224.728 23.6868 226.007 20.3533 226.007C17.0199 226.007 13.8229 224.728 11.4658 222.451C9.10871 220.175 7.7845 217.087 7.7845 213.867C7.7845 210.647 9.10871 207.559 11.4658 205.282L185.538 37.1441L55.9033 37.1548C52.568 37.1548 49.3693 35.875 47.0108 33.597C44.6524 31.319 43.3275 28.2293 43.3275 25.0077C43.3275 21.7861 44.6524 18.6964 47.0108 16.4184C49.3693 14.1404 52.568 12.8606 55.9033 12.8606L215.878 12.8606C217.53 12.8597 219.166 13.1733 220.692 13.7834C222.218 14.3936 223.605 15.2883 224.773 16.4165C225.941 17.5446 226.867 18.884 227.499 20.3582C228.13 21.8323 228.455 23.4123 228.454 25.0077Z"
                    fill="#F5F9FF"
                  />
                </svg>
              </div>
            </div>

            <div className="col-lg-7 col-md-7 algo-reveal">
              <div className="faq-wrap pl-30">
                <div className="accordion">
                  {ALGO_FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div className="card" key={item.num}>
                        <div className="card-header">
                          <h2 className="mb-0">
                            <button
                              className={`faq-btn${isOpen ? '' : ' collapsed'}`}
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            >
                              <span className="number">{item.num}</span> {item.q}
                            </button>
                          </h2>
                        </div>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              className="collapse show"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div className="card-body">{item.a}</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="cta-area pb-150">
        <div
          className="container cta-bg p-relative algo-reveal"
          style={{
            backgroundImage: `url(${ALGO_BOT_ASSETS.ctaBg})`,
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-8">
              <div className="section-title mb-60 text-center">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> Launch With StarchainLab
                </h5>
                <h2>Smarter Execution, Powered by Intelligence</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="slider-btn">
                <a
                  href="#footer"
                  onClick={(e) => onScrollTo(e, '#footer')}
                  className="btn ss-btn"
                >
                  Book A Call <i className="fa-light fa-arrow-right-long" />
                </a>
                <a
                  href="#services"
                  onClick={(e) => onScrollTo(e, '#services')}
                  className="btn btn2"
                >
                  Get Started <i className="fa-light fa-arrow-right-long" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="blog-area blog-area4 p-relative fix pb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="section-title mb-50 algo-reveal">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> Latest Insights
                </h5>
                <h2>Smarter Automation for Smarter Desks</h2>
              </div>
            </div>
            <div className="col-lg-6" />
            <div className="col-lg-12">
              <div className="home-blog-active slick-initialized slick-slider">
                <button
                  type="button"
                  className="slick-prev slick-arrow"
                  aria-label="Previous insights"
                  onClick={prevBlog}
                >
                  <i className="far fa-chevron-left" />
                </button>

                <div className="blog-carousel-viewport">
                  <div
                    className="blog-carousel-track"
                    style={{
                      transform: `translate3d(-${(blogIdx % ALGO_INSIGHTS.length) * blogStepPct}%, 0, 0)`,
                    }}
                  >
                    {ALGO_INSIGHTS.map((post) => (
                      <div
                        className="single-post2 mb-30 hover-zoomin algo-reveal-card"
                        key={post.title}
                      >
                        <div className="blog-thumb2">
                          <a href="#cta" onClick={(e) => onScrollTo(e, '#cta')}>
                            <img src={post.img} alt={post.title} loading="lazy" />
                          </a>
                        </div>
                        <div className="blog-content2">
                          <div className="b-meta">
                            <div className="meta-info">
                              <ul>
                                <li>{post.date}</li>
                                <li>
                                  <span />
                                </li>
                                <li>{post.author}</li>
                              </ul>
                            </div>
                          </div>
                          <h4>
                            <a href="#cta" onClick={(e) => onScrollTo(e, '#cta')}>
                              {post.title}
                            </a>
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="slick-next slick-arrow"
                  aria-label="Next insights"
                  onClick={nextBlog}
                >
                  <i className="far fa-chevron-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
