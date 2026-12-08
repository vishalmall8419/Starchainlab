import { motion } from 'framer-motion';
import {
  ALGO_ABOUT,
  ALGO_BOT_ASSETS,
  ALGO_SERVICES,
  ALGO_WHO_WE_ARE,
} from '../../data/algoBotData';

export function AlgoAboutAndCapabilities({ onScrollTo }) {
  return (
    <>
      <section id="about" className="about-area about-p pt-150 pb-150 p-relative">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-4 col-md-12">
              <div className="section-title mb-70 text-left algo-reveal">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> {ALGO_ABOUT.eyebrow}
                </h5>
                <h2>{ALGO_ABOUT.title}</h2>
                <a
                  href="#services"
                  onClick={(e) => onScrollTo(e, '#services')}
                  className="btn mt-30"
                >
                  {ALGO_ABOUT.ctaLabel} <i className="fa-light fa-arrow-right-long" />
                </a>
              </div>
            </div>

            <div className="col-xl-8 col-lg-8 col-md-12">
              <div className="about-content pl-30 algo-reveal">
                <h3>
                  {ALGO_ABOUT.lead} <span>{ALGO_ABOUT.leadAccent}</span> {ALGO_ABOUT.leadTail}
                </h3>
                <h4>{ALGO_ABOUT.sub}</h4>
                <div className="about-content2">
                  <div className="row">
                    <div className="col-md-12">
                      <ul className="green2">
                        {ALGO_ABOUT.stats.map((stat) => (
                          <li key={stat.label}>
                            <div className="abcontent">
                              <div className="ano">
                                <span>
                                  <img src={stat.icon} alt="" />
                                </span>
                              </div>
                              <div className="text">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="who-are-you pb-150 p-relative">
        <div className="container">
          <div className="row">
            <div className="col-xl-6 col-lg-6 col-md-6">
              <div className="img">
                <div className="img-01 pl-100 algo-reveal">
                  <img src={ALGO_BOT_ASSETS.whoImg} alt="StarchainLab Algo-Bot Platform" />
                </div>
              </div>
            </div>

            <div className="col-xl-6 col-lg-6 col-md-6">
              <div className="who-are-you-content pl-30 algo-reveal">
                <div className="section-title mb-50 text-left">
                  <h5>
                    <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> {ALGO_WHO_WE_ARE.eyebrow}
                  </h5>
                  <h2>{ALGO_WHO_WE_ARE.title}</h2>
                </div>
                <div className="who-are-you-content2">
                  <div className="row">
                    {ALGO_WHO_WE_ARE.pillars.map((pillar) => (
                      <div className="col-md-6" key={pillar.title}>
                        <div className="way-content pr-30">
                          <div className="ano mb-30">
                            <span>
                              <img src={pillar.icon} alt="" />
                            </span>
                          </div>
                          <div className="text">
                            <h3>{pillar.title}</h3>
                            <p>{pillar.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-area pb-150 fix">
        <div className="container">
          <div className="row align-items-center mb-50">
            <div className="col-lg-6 col-md-7">
              <div className="section-title text-left algo-reveal">
                <h5>
                  <img src={ALGO_BOT_ASSETS.eyebrowIcon} alt="" /> {ALGO_SERVICES.eyebrow}
                </h5>
                <h2>{ALGO_SERVICES.title}</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-5 text-right">
              <a
                href="#services-area2"
                onClick={(e) => onScrollTo(e, '#services-area2')}
                className="btn btn2"
              >
                {ALGO_SERVICES.ctaLabel} <i className="fa-light fa-arrow-right-long" />
              </a>
            </div>
          </div>

          <div className="services-container">
            <div className="src-box">
              <div className="row">
                {ALGO_SERVICES.cards.map((card) => (
                  <div className="col-lg-4 col-md-4 mb-50" key={card.title}>
                    <motion.div
                      className="services-box algo-reveal-card"
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    >
                      <div className="services-content2">
                        <h5>
                          <a href="#cta" onClick={(e) => onScrollTo(e, '#cta')}>
                            {card.title}
                          </a>
                        </h5>
                        <p>{card.desc}</p>
                        <div className="services-icon">
                          <img src={card.icon} alt={card.title} />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>

              <div className="row">
                <div className="col-lg-12">
                  <div className="src-btn">
                    <ul>
                      {ALGO_SERVICES.tags.map((tag) => (
                        <motion.li
                          key={tag}
                          whileHover={{ y: -3, scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <a href="#cta" onClick={(e) => onScrollTo(e, '#cta')}>
                            {tag}
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
