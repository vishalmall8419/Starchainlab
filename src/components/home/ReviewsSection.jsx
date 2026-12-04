import { REVIEWS_LIST } from '../../data/homeData';

const REVIEW_PHOTOS = [
  '/img/reviews/rev-1.jpg',
  '',
  '/img/reviews/rev-2.jpg',
  '',
  '/img/reviews/rev-3.jpg',
];

export function ReviewsSection({ onNavigate }) {
  return (
    <section className="relative bg-[var(--lt)] text-[var(--ink)] py-[clamp(80px,9vw,120px)]" id="reviews">
      <div className="mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)] text-center">
        <span className="rv mb-3.5 block text-[16px] font-medium text-[#0077FF]">Reviews</span>
        <h2 className="rv d1">What business owners say about us</h2>
        <p className="rv d2 mx-auto mt-5 max-w-[66ch] text-[17px] text-[#3d4a57]">
          Real reviews from founders and directors we&apos;ve engineered custom platforms for.
        </p>
      </div>

      <div className="mx-auto mt-[50px] w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)] columns-[3_300px] max-[760px]:columns-1 gap-6">
        {REVIEWS_LIST.map(([author, role, quote], idx) => {
          const photo = REVIEW_PHOTOS[idx];
          return (
            <figure
              key={author}
              className={`rv${idx % 3 === 1 ? ' d1' : idx % 3 === 2 ? ' d2' : ''} mb-6 break-inside-avoid rounded-[16px] border border-[#e3e8ee] bg-white px-[26px] pt-[26px] pb-[22px] text-[#0B0F14] shadow-[0_30px_60px_-40px_rgba(6,17,28,0.45)] transition-[transform,box-shadow] duration-350 hover:-translate-y-1 hover:shadow-[0_40px_70px_-40px_rgba(6,17,28,0.55)]`}
            >
              <div className="text-[16px] tracking-[3px] text-[#FBBC05]" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="mt-3 mb-[18px] text-[15.5px] leading-[1.6] text-[#2b3846]">
                “{quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-[#eef2f6] pt-4">
                {photo ? (
                  <img
                    className="h-12 w-12 flex-none rounded-[12px] border border-[#e3e8ee] object-cover object-top-left"
                    src={photo}
                    alt={author}
                    loading="lazy"
                  />
                ) : (
                  <span
                    className="grid h-12 w-12 flex-none place-items-center rounded-[12px] bg-[var(--grad)] text-[18px] font-extrabold text-[#02121c]"
                    aria-hidden="true"
                  >
                    {author[0]}
                  </span>
                )}
                <span>
                  <b className="block text-[15px]">{author}</b>
                  <small className="block text-[12.5px] text-[#6b7a89]">{role}</small>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="rv relative z-[2] flex justify-center px-5 pt-11">
        <a
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
          href="#book"
          onClick={(e) => onNavigate(e, '#book')}
        >
          Build a platform like theirs →
        </a>
      </div>
    </section>
  );
}
