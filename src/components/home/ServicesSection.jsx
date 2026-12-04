import { SERVICES_LIST } from '../../data/homeData';

const cardCls =
  'group flex flex-col overflow-hidden rounded-[12px] border border-white/16 bg-[linear-gradient(180deg,#0B0F14_30%,#122846)] px-[52px] pt-[52px] pb-0 max-[620px]:px-6 max-[620px]:pt-8 min-h-[440px] max-[620px]:min-h-0 transition-colors duration-300 hover:border-[rgba(0,213,232,0.5)]';
const cardHeadingCls = 'mb-4 text-[clamp(22px,2vw,27px)] font-semibold leading-[1.2] tracking-[-0.01em]';
const cardDescCls = 'max-w-[52ch] border-l-2 border-white/20 pl-5 text-[16px] text-[#d5dde6]';
const mockWrapCls =
  'mt-auto pt-10 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-y-1.5';
const mockBoxCls = 'overflow-hidden rounded-t-[10px] border border-white/18 bg-[#0d1c30]';
const bar3Cls = 'flex h-[26px] items-center gap-1.5 border-b border-[var(--line)] bg-[#0a1626] px-2.5';
const dotCls = 'h-2 w-2 rounded-full bg-white/25';

export function ServicesSection({ onNavigate }) {
  const [web3, trading, enterprise, apps] = SERVICES_LIST;

  return (
    <section className="relative bg-[var(--char)] py-[clamp(80px,9vw,120px)]" id="what">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[var(--cy)]">What we build</span>
          <h2 className="rv d1">Four ways we power your business.</h2>
          <p className="rv d2 mx-auto mt-5 max-w-[66ch] text-[17px] text-[#d5dde6]">
            Start with one or combine them. Each is built to turn your users and revenue model into
            a scalable product.
          </p>
        </div>

        <div className="mt-[60px] grid grid-cols-12 gap-7 max-[620px]:gap-[18px]">
          <div className={`${cardCls} col-span-7 max-[1080px]:col-span-12 rv`}>
            <h3 className={cardHeadingCls}>{web3.title}</h3>
            <p className={cardDescCls}>{web3.desc}</p>
            <div className={mockWrapCls}>
              <div className={mockBoxCls}>
                <div className={bar3Cls}>
                  <i className={dotCls} />
                  <i className={dotCls} />
                  <i className={dotCls} />
                </div>
                <img className="h-[230px] w-full object-cover object-top" src="/img/work/web3-wallet.jpg" alt={web3.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className={`${cardCls} col-span-5 max-[1080px]:col-span-12 rv d1`}>
            <h3 className={cardHeadingCls}>{apps.title}</h3>
            <p className={cardDescCls}>{apps.desc}</p>
            <div className={mockWrapCls}>
              <div className={`${mockBoxCls} flex justify-center gap-3.5 px-[18px] pt-[18px]`}>
                <img className="aspect-[9/17] w-[42%] rounded-t-[18px] border-4 border-b-0 border-[#0B0F14] object-cover object-top" src="/re-assets/img/valemont_m.webp" alt="Mobile app design" loading="lazy" />
                <img className="aspect-[9/17] w-[42%] rounded-t-[18px] border-4 border-b-0 border-[#0B0F14] object-cover object-top" src="/re-assets/img/seve_m.webp" alt="Gaming & e-commerce app" loading="lazy" />
              </div>
            </div>
          </div>

          <div className={`${cardCls} col-span-5 max-[1080px]:col-span-12 rv`}>
            <h3 className={cardHeadingCls}>{trading.title}</h3>
            <p className={cardDescCls}>{trading.desc}</p>
            <div className={mockWrapCls}>
              <div className={mockBoxCls}>
                <div className={bar3Cls}>
                  <i className={dotCls} />
                  <i className={dotCls} />
                  <i className={dotCls} />
                </div>
                <img className="h-[230px] w-full object-cover object-top" src="/img/work/trading.jpg" alt={trading.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className={`${cardCls} col-span-7 max-[1080px]:col-span-12 rv d1`}>
            <h3 className={cardHeadingCls}>{enterprise.title}</h3>
            <p className={cardDescCls}>{enterprise.desc}</p>
            <div className={mockWrapCls}>
              <div className={mockBoxCls}>
                <div className={bar3Cls}>
                  <i className={dotCls} />
                  <i className={dotCls} />
                  <i className={dotCls} />
                </div>
                <img className="h-[230px] w-full object-cover object-top" src="/img/work/crm-erp.jpg" alt={enterprise.title} loading="lazy" />
              </div>
            </div>
          </div>

          <div className={`${cardCls} col-span-7 max-[1080px]:col-span-12 rv`}>
            <h3 className={cardHeadingCls}>Fast, audited, always online.</h3>
            <p className={cardDescCls}>
              Hand-coded, lightweight, and deployed on resilient cloud infrastructure. Sub-50ms
              execution with automated monitoring and zero template bloat.
            </p>
            <div className={mockWrapCls}>
              <div className={`${mockBoxCls} grid grid-cols-3 gap-3 p-[22px]`}>
                <div className="rounded-[12px] border border-white/14 px-3 py-[18px] text-center">
                  <b className="block bg-[var(--grad)] bg-clip-text font-[family-name:var(--d)] text-[42px] leading-none text-transparent">
                    99.9%
                  </b>
                  <span className="mt-2 block text-[12.5px] text-[var(--mut)]">System uptime</span>
                </div>
                <div className="rounded-[12px] border border-white/14 px-3 py-[18px] text-center">
                  <b className="block bg-[var(--grad)] bg-clip-text font-[family-name:var(--d)] text-[42px] leading-none text-transparent">
                    &lt;50ms
                  </b>
                  <span className="mt-2 block text-[12.5px] text-[var(--mut)]">Execution speed</span>
                </div>
                <div className="rounded-[12px] border border-white/14 px-3 py-[18px] text-center">
                  <b className="block bg-[var(--grad)] bg-clip-text font-[family-name:var(--d)] text-[42px] leading-none text-transparent">
                    AUDITED
                  </b>
                  <span className="mt-2 block text-[12.5px] text-[var(--mut)]">Security first</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`${cardCls} col-span-5 max-[1080px]:col-span-12 rv d1`}>
            <h3 className={cardHeadingCls}>You own everything.</h3>
            <p className={cardDescCls}>
              Upon completion, 100% of the source code, smart contracts, repositories, and
              databases belong exclusively to you.
            </p>
            <div className={mockWrapCls}>
              <div className={`${mockBoxCls} grid place-items-center p-[26px]`}>
                <div className="bg-[var(--grad)] bg-clip-text font-[family-name:var(--d)] text-[64px] leading-none text-transparent">
                  100%
                </div>
                <small className="text-[var(--mut)]">source code &amp; IP yours</small>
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
          Get a platform like this →
        </a>
      </div>
    </section>
  );
}
