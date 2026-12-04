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
    <section className="pad gray" id="reviews">
      <div className="wrap center">
        <span className="kick rv">Reviews</span>
        <h2 className="rv d1">What business owners say about us</h2>
        <p className="sub rv d2" style={{ marginTop: '20px' }}>
          Real reviews from founders and directors we&apos;ve engineered custom platforms for.
        </p>
      </div>

      <div className="wrap rvgrid">
        {REVIEWS_LIST.map(([author, role, quote], idx) => {
          const photo = REVIEW_PHOTOS[idx];
          return (
            <figure
              key={author}
              className={`rvc rv${idx % 3 === 1 ? ' d1' : idx % 3 === 2 ? ' d2' : ''}`}
            >
              <div className="rvstars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote>“{quote}”</blockquote>
              <figcaption>
                {photo ? (
                  <img className="rvthumb" src={photo} alt={author} loading="lazy" />
                ) : (
                  <span className="rvinit" aria-hidden="true">
                    {author[0]}
                  </span>
                )}
                <span>
                  <b>{author}</b>
                  <small>{role}</small>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Build a platform like theirs →
        </a>
      </div>
    </section>
  );
}
