import { SERVICES_LIST } from '../../data/homeData';
import { ServiceCard } from './ServiceCard';

export function ServicesSection({ onNavigate }) {
  return (
    <section id="what" className="pad">
      <div className="wrap">
        <div className="head rise">
          <span className="kick">What we build</span>
          <h2>
            Four ways we power
            <br />
            <em className="g">your business.</em>
          </h2>
          <p className="lede">
            Start with one or combine them. Each is built to turn your users and revenue model into
            a scalable product.
          </p>
        </div>

        <div className="stack" id="stack">
          {SERVICES_LIST.map((service) => (
            <ServiceCard key={service.num} service={service} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </section>
  );
}
