import { Button } from '../common/Button';
import { AdLeadsVisual, ChatVisual, MiniGridVisual, TvVisual } from './ServiceVisuals';

const VISUAL_MAP = {
  browser: MiniGridVisual,
  notifs: AdLeadsVisual,
  chat: ChatVisual,
  tv: TvVisual,
};

export function ServiceCard({ service, onNavigate }) {
  const Visual = VISUAL_MAP[service.visualType];
  const isDark = service.index % 2 === 0;

  return (
    <article className={`svc ${isDark ? 'n' : 'l'}`} style={{ '--i': service.index }}>
      <div className="tx">
        <div className="num">{service.num}</div>
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <ul>
          {service.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <div className="row">
          <Button variant={isDark ? 'cy' : 'ink'} href="#book" onClick={(e) => onNavigate(e, '#book')}>
            {service.ctaLabel}
          </Button>
          {service.note && <span className="price">{service.note}</span>}
        </div>
      </div>
      <div
        className="vis"
        style={service.visualType === 'chat' ? { background: 'linear-gradient(160deg,#0b1626,#13305a)' } : undefined}
      >
        {Visual && <Visual />}
      </div>
    </article>
  );
}
