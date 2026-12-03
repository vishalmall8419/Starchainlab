export function RealitySection({ onNavigate }) {
  return (
    <section className="pad char">
      <div className="wrap">
        <div className="center">
          <span className="kick rv">The Challenge</span>
          <h2 className="rv d1">Off-the-shelf software limits how fast you can scale</h2>
          <p className="sub rv d2" style={{ marginTop: '20px' }}>
            Generic templates break under high-volume trading, complex MLM payouts, or custom
            enterprise workflows. You need architecture engineered for your business model.
          </p>
        </div>

        <div className="real">
          <div className="ph rv">
            <img
              src="/img/challenge-unsplash.jpg"
              alt="Custom software engineering workspace"
              loading="lazy"
            />
            <div className="tagx">
              Projects delayed by rigid templates: <b>78%</b>
            </div>
          </div>

          <div className="pts">
            <div className="pt rv">
              <span className="n">01</span>
              <div>
                <h3>Architecture that bends, never breaks.</h3>
                <p>
                  Off-the-shelf plugins collapse when you add custom MLM rules, WebSocket order
                  books, or multi-branch ERP sync.
                </p>
              </div>
            </div>
            <div className="pt rv d1">
              <span className="n">02</span>
              <div>
                <h3>Slow execution costs real revenue.</h3>
                <p>
                  In trading, gaming, and e-commerce, every millisecond of lag or downtime drives
                  users straight to your competitors.
                </p>
              </div>
            </div>
            <div className="pt rv d2">
              <span className="n">03</span>
              <div>
                <h3>100% source code &amp; IP ownership.</h3>
                <p>
                  No vendor lock-in or black-box SaaS rentals. Every smart contract, repository, and
                  database belongs exclusively to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Architect my platform: free call →
        </a>
      </div>
    </section>
  );
}
