export function PromiseSection({ onNavigate }) {
  return (
    <section className="relative bg-[linear-gradient(var(--wh)_55%,var(--blk)_55%)] max-[1080px]:bg-[linear-gradient(var(--wh)_70%,var(--blk)_70%)] pt-20 pb-[100px]">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="rv grid grid-cols-[0.9fr_1.1fr] max-[1080px]:grid-cols-1 items-center gap-10 overflow-visible rounded-[16px] bg-[var(--lt)] text-[var(--ink)]">
          <div className="relative grid min-h-[440px] max-[1080px]:min-h-[320px] place-items-center overflow-hidden">
            <div className="relative grid aspect-square w-[min(300px,80%)] place-items-center rounded-full bg-[var(--ink)] text-center text-white shadow-[0_30px_60px_-20px_rgba(6,17,28,0.6)] [animation:spin_30s_linear_infinite] before:content-[''] before:absolute before:inset-3 before:rounded-full before:border-2 before:border-dashed before:border-[rgba(0,213,232,0.6)]">
              <div className="[animation:spin_30s_linear_infinite_reverse]">
                <b className="block font-[family-name:var(--d)] text-[40px] leading-[0.98] uppercase">
                  The
                  <br />
                  <em className="not-italic text-[var(--cy)]">Starchain</em>
                  <br />
                  Pledge
                </b>
                <small className="mt-2.5 block text-[11px] leading-[1.5] tracking-[0.16em] text-[var(--mut)] uppercase">
                  100% IP Ownership
                  <br />
                  Fixed-Scope Builds
                </small>
              </div>
            </div>
          </div>

          <div className="py-[60px] pr-[60px] pl-0 max-[1080px]:px-7 max-[1080px]:pt-0 max-[1080px]:pb-10">
            <span className="mb-3.5 block text-[16px] font-medium text-[#7c8a98]">Our promise to you</span>
            <h2 className="text-[clamp(34px,3.4vw,48px)]">We treat your product like it&apos;s our own</h2>
            <p className="my-5 text-[16.5px] text-[#3d4a57]">
              “Every project is quoted on a transparent, fixed-scope milestone basis after our
              initial discovery call — zero hidden fees, weekly staging builds, and 100% ownership
              of all source code, smart contracts, and infrastructure when we ship.”
            </p>
            <div className="mb-[26px] flex items-center gap-5 text-[18px] font-semibold">
              — The StarchainLab team
              <svg
                className="h-auto w-40"
                viewBox="0 0 160 50"
                fill="none"
                stroke="#0B0F14"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 36c10-20 18-28 22-24s-8 26-4 26 14-22 20-22-6 18 0 18 10-14 16-14 2 12 8 12 14-20 22-20-4 22 4 22 18-10 30-14" />
              </svg>
            </div>
            <a
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap border-[1.5px] border-[var(--ink)] transition-[background,color] duration-200 hover:bg-[var(--ink)] hover:text-white"
              href="#book"
              onClick={(e) => onNavigate(e, '#book')}
            >
              Talk to us, free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
