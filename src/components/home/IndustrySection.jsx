const INDUSTRY_TILES = [
  { img: '/img/work/web3-wallet.jpg', label: 'Web3 & DeFi' },
  { img: '/img/work/trading.jpg', label: 'Trading & Bots' },
  { img: '/img/work/mlm-network.jpg', label: 'MLM Networks' },
  { img: '/img/work/crm-erp.jpg', label: 'CRM, ERP & POS' },
  { img: '/img/work/ecommerce.jpg', label: 'E-Commerce' },
  { img: '/img/work/gaming.jpg', label: 'Apps & Gaming' },
];

export function IndustrySection({ onNavigate }) {
  return (
    <section className="pad ind">
      <div className="wrap">
        <div className="center">
          <span className="kick rv" style={{ color: '#cfd8e2' }}>
            Any industry. Any scale.
          </span>
          <h2 className="rv d1">Built for businesses like yours</h2>
        </div>

        <div className="indbox rv">
          <div className="tiles">
            {INDUSTRY_TILES.map((tile) => (
              <div className="tile" key={tile.label}>
                <img src={tile.img} alt="" loading="lazy" />
                <span>{tile.label}</span>
              </div>
            ))}
            <div className="tile full">
              <span>
                + More <small>(customized to any business model)</small>
              </span>
            </div>
          </div>

          <div className="why">
            <div>
              <h3 style={{ fontSize: 'clamp(24px,2.4vw,32px)' }}>
                Why founders pick StarchainLab
              </h3>
              <ul>
                <li>Full-stack Web3, software, apps &amp; marketing under one roof</li>
                <li>Custom architecture built for scale — never rigid templates</li>
                <li>Audited smart contracts, wallets &amp; sub-50ms trading engines</li>
                <li>Fixed-scope milestone pricing with zero hidden fees</li>
                <li>Weekly staging builds and transparent progress updates</li>
                <li>100% ownership of your source code, contracts, and IP</li>
              </ul>
              <div className="quote">
                <q>
                  “StarchainLab engineered our trading platform and algo bot engine ahead of
                  schedule. Order execution is rock-solid even during peak market volatility.”
                </q>
                <div className="by">
                  Arjun Mehta<span>Founder, FinPulse Trading</span>
                </div>
              </div>
            </div>

            <div className="vcard">
              <img src="/img/work/smart-contract.jpg" alt="StarchainLab engineering" loading="lazy" />
            </div>
          </div>
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          See what we&apos;d build for you →
        </a>
      </div>
    </section>
  );
}
