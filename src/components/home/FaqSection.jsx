import { FAQ_ITEMS } from '../../data/homeData';

export function FaqSection({ onNavigate }) {
  return (
    <section className="relative bg-[var(--wh)] text-[var(--ink)] py-[clamp(80px,9vw,120px)]" id="faq">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <div className="text-center">
          <span className="rv mb-3.5 block text-[16px] font-medium text-[#7c8a98]">FAQ</span>
          <h2 className="rv d1">Commonly asked questions</h2>
        </div>

        <div className="mx-auto mt-[50px] grid max-w-[800px] gap-4">
          {FAQ_ITEMS.map((item) => (
            <details
              className="group rounded-[6px] border border-[#d8dfe6] bg-white transition-colors duration-300 open:border-[var(--ink)]"
              key={item.q}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-[22px] text-[clamp(17px,1.6vw,20px)] font-semibold text-[#2b3846] [&::-webkit-details-marker]:hidden after:content-['↓'] after:grid after:h-8 after:w-8 after:flex-none after:place-items-center after:rounded-full after:bg-[var(--ink)] after:text-[14px] after:text-white after:transition-transform after:duration-300 group-open:after:rotate-180">
                {item.q}
              </summary>
              <p className="px-6 pb-6 text-[#3d4a57]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          Still have questions? Ask us on a free call →
        </a>
      </div>
    </section>
  );
}
