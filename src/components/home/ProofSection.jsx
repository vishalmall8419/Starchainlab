import { PROOF_STATS } from '../../data/homeData';

export function ProofSection({ onNavigate }) {
  return (
    <section className="pad" id="results" style={{ background: '#000' }}>
      <div className="wrap">
        <div className="proofhd">
          <div>
            <span className="kick rv">Proof</span>
            <h2 className="rv d1">We measure what ships, not what&apos;s promised.</h2>
          </div>
          <div className="rv d2">
            <p className="sub" style={{ marginBottom: '20px' }}>
              We judge our work by the real-world launches, uptime, and revenue it delivers for
              our clients.
            </p>
            <a className="btn out" href="#book" onClick={(e) => onNavigate(e, '#book')}>
              Get Results Like These
            </a>
          </div>
        </div>

        <div className="stats">
          {PROOF_STATS.map((stat, idx) => (
            <div
              className={`stat rv${idx % 3 === 1 ? ' d1' : idx % 3 === 2 ? ' d2' : ''}`}
              key={stat.label}
            >
              <b data-count={stat.count} data-suf={stat.suffix}>
                {stat.count}
                {stat.suffix}
              </b>
              <span>
                {stat.label} · {stat.note}
              </span>
            </div>
          ))}
        </div>

        <div className="cases">
          <div className="case rv">
            <img src="/img/work/trading.jpg" alt="FinPulse Trading Platform" loading="lazy" />
            <div className="cp">
              <div>
                <div className="big">&lt;50ms execution</div>
                <h3>FinPulse Trading · Algo Bots</h3>
                <small>High-frequency trading &amp; automated strategy bots</small>
              </div>
              <span className="ar">›</span>
            </div>
          </div>

          <div className="case rv d1">
            <img src="/img/work/mlm-network.jpg" alt="NexaNetwork MLM Suite" loading="lazy" />
            <div className="cp">
              <div>
                <div className="big">Zero errors</div>
                <h3>NexaNetwork Global · MLM &amp; Wallets</h3>
                <small>Hybrid compensation engine &amp; automated crypto payouts</small>
              </div>
              <span className="ar">›</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
