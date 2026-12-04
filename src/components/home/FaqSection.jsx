import { FAQ_ITEMS } from '../../data/homeData';

export function FaqSection({ onNavigate }) {
  return (
    <section className="pad light" id="faq">
      <div className="wrap">
        <div className="center">
          <span className="kick rv">FAQ</span>
          <h2 className="rv d1">Commonly asked questions</h2>
        </div>

        <div className="faq">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="secta rv">
        <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
          Still have questions? Ask us on a free call →
        </a>
      </div>
    </section>
  );
}
