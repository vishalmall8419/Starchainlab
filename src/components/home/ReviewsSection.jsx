import { REVIEWS_LIST } from '../../data/homeData';

const REVIEW_PHOTOS = [
  '/img/reviews/rev-1.jpg',
  '',
  '/img/reviews/rev-2.jpg',
  '',
  '/img/reviews/rev-3.jpg',
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="pad">
      <div className="wrap">
        <div className="rise">
          <span className="kick">Reviews</span>
          <h2>
            What business owners
            <br />
            <em className="g">say about us.</em>
          </h2>
        </div>

        <div className="revs" id="revs">
          {REVIEWS_LIST.slice(0, 5).map(([author, role, quote], idx) => {
            const photo = REVIEW_PHOTOS[idx];
            const isBig = idx === 0 || idx === 4;
            return (
              <article
                key={author}
                className={`rv${isBig ? ' big' : ''}`}
                style={{ transitionDelay: `${(idx % 3) * 90}ms` }}
              >
                <div className="st" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <q>{quote}</q>
                <div className="who">
                  {photo ? <img src={photo} alt={author} loading="lazy" /> : <i>{author[0]}</i>}
                  <div>
                    <b>{author}</b>
                    <span>{role}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
