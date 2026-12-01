import { FAQ_ITEMS } from '../../data/homeData';

export function FaqSection() {
  return (
    <section id="faq" className="pad">
      <div className="wrap faqg">
        <div className="rise">
          <span className="kick">FAQ</span>
          <h2>
            Questions owners
            <br />
            ask us.
          </h2>
          <p className="lede">
            Still wondering about something? Ask us on the free call. No sales pitch.
          </p>
        </div>

        <div className="faql" id="faql">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
