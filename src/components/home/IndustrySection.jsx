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
    <section className="relative bg-[linear-gradient(180deg,#0B0F14,#13305a)] py-[clamp(80px,9vw,120px)]">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[#cfd8e2]">
            Any industry. Any scale.
          </span>
          <h2 className="rv d1">Built for businesses like yours</h2>
        </div>

        <div className="rv mt-[50px] rounded-[14px] border border-white/14 bg-[rgba(2,6,9,0.55)] p-[clamp(28px,5vw,70px)] max-[620px]:px-[18px] max-[620px]:py-6">
          <div className="grid grid-cols-3 max-[620px]:grid-cols-2 gap-[22px] max-[620px]:gap-2.5">
            {INDUSTRY_TILES.map((tile) => (
              <div
                className="group relative flex h-[120px] max-[620px]:h-auto max-[620px]:min-h-[78px] max-[620px]:px-2 max-[620px]:py-3.5 items-center justify-center gap-4 overflow-hidden rounded-[10px] border border-white/30 font-[family-name:var(--d)] text-[clamp(26px,2.8vw,38px)] max-[620px]:text-[clamp(16px,4.4vw,22px)] max-[620px]:leading-[1.12] uppercase"
                key={tile.label}
              >
                <img
                  className="absolute inset-0 h-full w-full object-cover opacity-[0.22] blur-[3px] saturate-[0.8] transition-[opacity,transform] duration-400 group-hover:scale-[1.06] group-hover:opacity-40"
                  src={tile.img}
                  alt=""
                  loading="lazy"
                />
                <span className="relative px-3 max-[620px]:px-1.5 text-center">{tile.label}</span>
              </div>
            ))}
            <div className="col-span-full relative flex h-[120px] max-[620px]:h-auto max-[620px]:min-h-[74px] max-[620px]:px-3 max-[620px]:py-3.5 items-center justify-center gap-4 overflow-hidden rounded-[10px] border border-[rgba(0,213,232,0.55)] bg-[linear-gradient(100deg,rgba(0,119,255,0.25),rgba(0,213,232,0.18))] font-[family-name:var(--d)] text-[clamp(26px,2.8vw,38px)] max-[620px]:text-[clamp(16px,4.4vw,22px)] max-[620px]:leading-[1.12] uppercase">
              <span className="relative px-3 text-center max-[620px]:flex max-[620px]:flex-col max-[620px]:items-center max-[620px]:gap-1">
                + More{' '}
                <small className="ml-2 max-[620px]:ml-0 align-middle font-[family-name:var(--b)] text-[0.42em] max-[620px]:block max-[620px]:text-[11.5px] max-[620px]:leading-[1.3] tracking-[0.04em] max-[620px]:tracking-[0.03em] opacity-85">
                  (customized to any business model)
                </small>
              </span>
            </div>
          </div>

          <div className="mt-[50px] grid grid-cols-2 max-[1080px]:grid-cols-1 items-center gap-[50px] border-t border-[var(--line)] pt-[50px]">
            <div>
              <h3 className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.2] tracking-[-0.01em]">
                Why founders pick StarchainLab
              </h3>
              <ul className="mt-[22px] mb-[30px] grid list-none gap-3.5">
                {[
                  'Full-stack Web3, software, apps & marketing under one roof',
                  'Custom architecture built for scale — never rigid templates',
                  'Audited smart contracts, wallets & sub-50ms trading engines',
                  'Fixed-scope milestone pricing with zero hidden fees',
                  'Weekly staging builds and transparent progress updates',
                  '100% ownership of your source code, contracts, and IP',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[#d5dde6] before:content-['✓'] before:font-extrabold before:text-[var(--cy)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <div className="relative rounded-[12px] bg-black px-[30px] py-7">
                <q className="block text-[17px] leading-[1.55] text-[#e6edf3] [quotes:none]">
                  “StarchainLab engineered our trading platform and algo bot engine ahead of
                  schedule. Order execution is rock-solid even during peak market volatility.”
                </q>
                <div className="mt-4 text-[13px] font-bold tracking-[0.08em] uppercase">
                  Arjun Mehta
                  <span className="ml-1.5 font-normal tracking-normal normal-case text-[var(--mut)]">
                    Founder, FinPulse Trading
                  </span>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-white/20">
              <img
                className="h-full w-full object-cover"
                src="/img/work/smart-contract.jpg"
                alt="StarchainLab engineering"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          See what we&apos;d build for you →
        </a>
      </div>
    </section>
  );
}
