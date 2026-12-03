const PROJECT_TRACKS = [
  {
    name: 'Web3 & Wallets',
    desc: 'Audited Solidity smart contracts, custom tokens, staking engines & multi-chain wallets.',
    label: 'Scope',
    value: 'Fixed-Scope',
    needValue: 'Web3, Blockchain & Smart Contracts',
    bullets: [
      'Audited Solidity smart contracts & DeFi protocols',
      'Custodial & non-custodial multi-chain wallets',
      'Custom tokens, NFT marketplaces & dApps',
      '100% source code & contract ownership',
    ],
    cta: 'Select Web3 Track',
  },
  {
    name: 'Trading, Bots & MLM',
    desc: 'High-frequency trading terminals, automated algo bots, MLM engines & CRM/ERP/POS.',
    label: 'Delivery',
    value: 'Milestone-Based',
    needValue: 'Trading Platform & Algo Bots',
    featured: true,
    badge: 'Most requested',
    bullets: [
      'Spot, futures & copy-trading web platforms',
      'Automated algo & strategy bots (<50ms)',
      'Binary, matrix & unilevel MLM with payouts',
      'Unified CRM, ERP & multi-branch POS',
    ],
    cta: 'Select Trading / MLM',
  },
  {
    name: 'Apps, Gaming & Growth',
    desc: 'Custom e-commerce stores, native Android & iOS apps, gaming platforms & marketing.',
    label: 'Build',
    value: 'Full-Stack',
    needValue: 'Mobile Apps & Gaming (Teen Patti / Colour Trading)',
    bullets: [
      'Custom e-commerce & multi-vendor marketplaces',
      'Native Android & iOS mobile applications',
      'Colour Trading & Teen Patti gaming platforms',
      'Full-funnel digital marketing & SEO growth',
    ],
    cta: 'Select Apps & Gaming',
  },
];

export function PricingSection({ onSelectTrack, onNavigate }) {
  return (
    <section className="pad" id="pricing" style={{ background: '#000', paddingTop: '40px' }}>
      <div className="wrap">
        <div className="thd">
          <h2 className="rv">Project tracks</h2>
          <p className="sub rv d1">
            Transparent, fixed-scope milestone quotes tailored to your exact product on your free
            discovery call.
          </p>
        </div>

        <div className="tiers">
          {PROJECT_TRACKS.map((track, idx) => (
            <div
              key={track.name}
              className={`tc rv${track.featured ? ' feat' : ''}${
                idx === 1 ? ' d1' : idx === 2 ? ' d2' : ''
              }`}
            >
              {track.badge && <span className="tbadge">{track.badge}</span>}
              <h3>{track.name}</h3>
              <p className="td">{track.desc}</p>
              <div className="tp">
                <small>{track.label}</small>
                <b>{track.value}</b>
              </div>
              <ul className="tl">
                {track.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <a
                className="tbtn"
                href="#book"
                onClick={(e) => {
                  onSelectTrack?.(track.needValue);
                  onNavigate(e, '#book');
                }}
              >
                {track.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="tfine rv">
          Fixed-scope milestones. Weekly staging builds. Zero hidden fees.
        </p>
        <div className="center rv" style={{ marginTop: '34px' }}>
          <a
            className="btn out"
            href="#book"
            onClick={(e) => {
              onSelectTrack?.('Not sure yet');
              onNavigate(e, '#book');
            }}
          >
            Not sure what you need? Ask us
          </a>
        </div>
      </div>
    </section>
  );
}
