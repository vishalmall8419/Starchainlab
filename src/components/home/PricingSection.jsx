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
    <section className="relative bg-black pt-10 pb-[clamp(80px,9vw,120px)]" id="pricing">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div>
          <h2 className="rv text-[clamp(44px,6vw,76px)] text-white">Project tracks</h2>
          <p className="rv d1 mt-3.5 max-w-[66ch] text-[17px] text-[var(--mut)]">
            Transparent, fixed-scope milestone quotes tailored to your exact product on your free
            discovery call.
          </p>
        </div>

        <div className="mt-[54px] grid grid-cols-3 max-[900px]:mx-auto max-[900px]:max-w-[520px] max-[900px]:grid-cols-1 items-stretch gap-[22px] max-[900px]:gap-[34px]">
          {PROJECT_TRACKS.map((track, idx) => (
            <div
              key={track.name}
              className={`rv${idx === 1 ? ' d1' : idx === 2 ? ' d2' : ''} relative flex flex-col rounded-[22px] px-[34px] pt-[42px] pb-[34px] max-[900px]:px-[26px] max-[900px]:pt-[38px] max-[900px]:pb-7 text-white transition-[transform,border-color] duration-300 hover:-translate-y-1 ${
                track.featured
                  ? 'border-[1.5px] border-transparent bg-[linear-gradient(#0a1218,#0a1218)_padding-box,linear-gradient(140deg,#00B4FF,#00D5E8_45%,#00E0B0)_border-box] shadow-[0_30px_70px_-30px_rgba(0,213,232,0.45)]'
                  : 'border border-white/10 bg-[#0b0e12] hover:border-[rgba(0,213,232,0.45)]'
              }`}
            >
              {track.badge && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[var(--cta-grad)] px-3.5 py-[9px] font-mono text-[12px] leading-none font-bold tracking-[0.12em] text-[#020609] uppercase">
                  {track.badge}
                </span>
              )}
              <h3 className="font-[family-name:var(--b)] text-[25px] font-extrabold tracking-normal normal-case">
                {track.name}
              </h3>
              <p className="mt-2.5 min-h-[52px] max-[900px]:min-h-0 text-[16.5px] leading-[1.55] text-[var(--mut)]">
                {track.desc}
              </p>
              <div className="mt-[30px] mb-[26px] flex items-baseline gap-2.5">
                <small className="text-[15px] text-[var(--mut)]">{track.label}</small>
                <b className="font-[family-name:var(--b)] text-[clamp(32px,3.2vw,42px)] leading-none font-black tracking-[-0.02em]">
                  {track.value}
                </b>
              </div>
              <ul className="m-0 mb-[34px] grid flex-1 list-none content-start gap-4 p-0">
                {track.bullets.map((b) => (
                  <li
                    className="relative pl-7 text-[16.5px] leading-[1.45] before:content-['✓'] before:absolute before:top-0 before:left-0 before:font-extrabold before:text-[var(--cy)]"
                    key={b}
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <a
                className={`flex min-h-[54px] items-center justify-center rounded-full text-[17px] font-extrabold text-[#020609] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 ${
                  track.featured
                    ? 'bg-[var(--cta-grad)] hover:shadow-[0_14px_34px_-10px_rgba(0,213,232,0.6)]'
                    : 'bg-white hover:shadow-[0_14px_30px_-12px_rgba(255,255,255,0.35)]'
                }`}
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

        <p className="rv mt-[30px] text-center text-[15px] text-[var(--mut)]">
          Fixed-scope milestones. Weekly staging builds. Zero hidden fees.
        </p>
        <div className="rv mt-[34px] text-center">
          <a
            className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap border-[1.5px] border-white/80 transition-[background,color] duration-200 hover:bg-white hover:text-[var(--ink)]"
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
