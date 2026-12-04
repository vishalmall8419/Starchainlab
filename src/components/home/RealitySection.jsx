export function RealitySection({ onNavigate }) {
  return (
    <section className="relative bg-[var(--char)] py-[clamp(80px,9vw,120px)]">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[var(--cy)]">The Challenge</span>
          <h2 className="rv d1">Off-the-shelf software limits how fast you can scale</h2>
          <p className="rv d2 mx-auto mt-5 max-w-[66ch] text-[17px] text-[#d5dde6]">
            Generic templates break under high-volume trading, complex MLM payouts, or custom
            enterprise workflows. You need architecture engineered for your business model.
          </p>
        </div>

        <div className="mt-[60px] grid grid-cols-2 max-[1080px]:grid-cols-1 items-center gap-10">
          <div className="rv relative aspect-[3/2] overflow-hidden rounded-[10px]">
            <img
              className="h-full w-full object-cover"
              src="/img/challenge-unsplash.jpg"
              alt="Custom software engineering workspace"
              loading="lazy"
            />
            <div className="absolute bottom-[18px] left-[18px] rounded-[8px] bg-white px-4 py-3 text-[14px] font-semibold text-[var(--ink)] shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              Projects delayed by rigid templates: <b className="text-[#e5484d]">78%</b>
            </div>
          </div>

          <div className="grid">
            <div className="rv grid grid-cols-[44px_1fr] border-b border-[var(--line)] pb-[26px]">
              <span className="pt-1 text-[16px] font-bold text-[var(--cy)]">01</span>
              <div>
                <h3>Architecture that bends, never breaks.</h3>
                <p className="mt-3 text-[16px] text-[#d5dde6]">
                  Off-the-shelf plugins collapse when you add custom MLM rules, WebSocket order
                  books, or multi-branch ERP sync.
                </p>
              </div>
            </div>
            <div className="rv d1 grid grid-cols-[44px_1fr] border-b border-[var(--line)] py-[26px]">
              <span className="pt-1 text-[16px] font-bold text-[var(--cy)]">02</span>
              <div>
                <h3>Slow execution costs real revenue.</h3>
                <p className="mt-3 text-[16px] text-[#d5dde6]">
                  In trading, gaming, and e-commerce, every millisecond of lag or downtime drives
                  users straight to your competitors.
                </p>
              </div>
            </div>
            <div className="rv d2 grid grid-cols-[44px_1fr] pt-[26px]">
              <span className="pt-1 text-[16px] font-bold text-[var(--cy)]">03</span>
              <div>
                <h3>100% source code &amp; IP ownership.</h3>
                <p className="mt-3 text-[16px] text-[#d5dde6]">
                  No vendor lock-in or black-box SaaS rentals. Every smart contract, repository, and
                  database belongs exclusively to you.
                </p>
              </div>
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
          Architect my platform: free call →
        </a>
      </div>
    </section>
  );
}
