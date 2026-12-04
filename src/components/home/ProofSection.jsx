import { PROOF_STATS } from '../../data/homeData';

export function ProofSection({ onNavigate }) {
  return (
    <section className="relative bg-black py-[clamp(80px,9vw,120px)]" id="results">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="grid grid-cols-2 max-[1080px]:grid-cols-1 items-end gap-10">
          <div>
            <span className="rv mb-3.5 block text-[16px] font-medium text-[var(--cy)]">Proof</span>
            <h2 className="rv d1">We measure what ships, not what&apos;s promised.</h2>
          </div>
          <div className="rv d2">
            <p className="mb-5 max-w-[66ch] text-[17px] text-[#d5dde6]">
              We judge our work by the real-world launches, uptime, and revenue it delivers for
              our clients.
            </p>
            <a
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap border-[1.5px] border-white/80 transition-[background,color] duration-200 hover:bg-white hover:text-[var(--ink)]"
              href="#book"
              onClick={(e) => onNavigate(e, '#book')}
            >
              Get Results Like These
            </a>
          </div>
        </div>

        <div className="my-[60px] grid grid-cols-4 max-[1080px]:grid-cols-2 max-[620px]:grid-cols-1 gap-[30px] max-[620px]:gap-[26px]">
          {PROOF_STATS.map((stat, idx) => (
            <div
              className={`rv${idx % 3 === 1 ? ' d1' : idx % 3 === 2 ? ' d2' : ''} border-l-2 border-white/30 pl-6`}
              key={stat.label}
            >
              <b
                className="block font-[family-name:var(--d)] text-[clamp(44px,4.6vw,68px)] font-normal leading-none"
                data-count={stat.count}
                data-suf={stat.suffix}
              >
                {stat.count}
                {stat.suffix}
              </b>
              <span className="mt-2.5 block text-[#d5dde6]">
                {stat.label} · {stat.note}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 max-[1080px]:grid-cols-1 gap-7">
          <div className="group relative aspect-[16/11] overflow-hidden rounded-[12px] after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(transparent_35%,rgba(0,0,0,0.85))]">
            <img
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
              src="/img/work/trading.jpg"
              alt="FinPulse Trading Platform"
              loading="lazy"
            />
            <div className="absolute right-[30px] bottom-[26px] left-[30px] max-[620px]:right-5 max-[620px]:bottom-[18px] max-[620px]:left-5 z-[2] flex items-end justify-between gap-5">
              <div>
                <div className="font-[family-name:var(--d)] text-[clamp(32px,3.2vw,48px)] leading-none text-[var(--cy)]">
                  &lt;50ms execution
                </div>
                <h3 className="mt-2 mb-1.5">FinPulse Trading · Algo Bots</h3>
                <small className="text-[13px] tracking-[0.12em] text-[#cfd8e2] uppercase">
                  High-frequency trading &amp; automated strategy bots
                </small>
              </div>
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/18">›</span>
            </div>
          </div>

          <div className="group rv d1 relative aspect-[16/11] overflow-hidden rounded-[12px] after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(transparent_35%,rgba(0,0,0,0.85))]">
            <img
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
              src="/img/work/mlm-network.jpg"
              alt="NexaNetwork MLM Suite"
              loading="lazy"
            />
            <div className="absolute right-[30px] bottom-[26px] left-[30px] max-[620px]:right-5 max-[620px]:bottom-[18px] max-[620px]:left-5 z-[2] flex items-end justify-between gap-5">
              <div>
                <div className="font-[family-name:var(--d)] text-[clamp(32px,3.2vw,48px)] leading-none text-[var(--cy)]">
                  Zero errors
                </div>
                <h3 className="mt-2 mb-1.5">NexaNetwork Global · MLM &amp; Wallets</h3>
                <small className="text-[13px] tracking-[0.12em] text-[#cfd8e2] uppercase">
                  Hybrid compensation engine &amp; automated crypto payouts
                </small>
              </div>
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/18">›</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
