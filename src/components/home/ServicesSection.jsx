import { SERVICES_LIST } from '../../data/homeData';

export function ServicesSection({ onNavigate }) {
  const [web3, trading, enterprise, apps] = SERVICES_LIST;

  return (
    <section className="pad char" id="what">
      <div className="wrap">
        <div className="center">
          <span className="kick rv">What we build</span>
          <h2 className="rv d1">Four ways we power your business.</h2>
          <p className="sub rv d2" style={{ marginTop: '20px' }}>
            Start with one or combine them. Each is built to turn your users and revenue model into
            a scalable product.
          </p>
        </div>

        <div className="bento">
          <div className="bx s7 rv">
            <h3>{web3.title}</h3>
            <p>{web3.desc}</p>
            <div className="mock">
              <div className="mk site">
                <div className="bar3">
                  <i />
                  <i />
                  <i />
                </div>
                <img src="/img/work/web3-wallet.jpg" alt={web3.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className="bx s5 rv d1">
            <h3>{apps.title}</h3>
            <p>{apps.desc}</p>
            <div className="mock">
              <div className="mk phonepair">
                <img src="/re-assets/img/valemont_m.webp" alt="Mobile app design" loading="lazy" />
                <img src="/re-assets/img/seve_m.webp" alt="Gaming & e-commerce app" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="bx s5 rv">
            <h3>{trading.title}</h3>
            <p>{trading.desc}</p>
            <div className="mock">
              <div className="mk site">
                <div className="bar3">
                  <i />
                  <i />
                  <i />
                </div>
                <img src="/img/work/trading.jpg" alt={trading.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className="bx s7 rv d1">
            <h3>{enterprise.title}</h3>
            <p>{enterprise.desc}</p>
            <div className="mock">
              <div className="mk site">
                <div className="bar3">
                  <i />
                  <i />
                  <i />
                </div>
                <img src="/img/work/crm-erp.jpg" alt={enterprise.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className="bx s7 rv">
            <h3>Fast, audited, always online.</h3>
            <p>
              Hand-coded, lightweight, and deployed on resilient cloud infrastructure. Sub-50ms
              execution with automated monitoring and zero template bloat.
            </p>
            <div className="mock">
              <div className="mk speed">
                <div className="sp">
                  <b>99.9%</b>
                  <span>System uptime</span>
                </div>
                <div className="sp">
                  <b>&lt;50ms</b>
                  <span>Execution speed</span>
                </div>
                <div className="sp">
                  <b>AUDITED</b>
                  <span>Security first</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bx s5 rv d1">
            <h3>You own everything.</h3>
            <p>
              Upon completion, 100% of the source code, smart contracts, repositories, and
              databases belong exclusively to you.
            </p>
            <div className="mock">
              <div className="mk" style={{ padding: '26px', display: 'grid', placeItems: 'center' }}>
                <div
                  style={{
                    fontFamily: 'var(--d)',
                    fontSize: '64px',
                    lineHeight: 1,
                    background: 'var(--grad)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  100%
                </div>
                <small style={{ color: 'var(--mut)' }}>source code &amp; IP yours</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Get a platform like this →
        </a>
      </div>
    </section>
  );
}
