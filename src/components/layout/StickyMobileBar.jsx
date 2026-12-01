import { BRAND } from '../../data/homeData';

export function StickyMobileBar({ isVisible, onNavigate }) {
  return (
    <div className={`dock${isVisible ? ' on' : ''}`} id="dock">
      <a className="btn call" href={`tel:${BRAND.phoneRaw}`} aria-label={`Call or text ${BRAND.phone}`}>
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        Call
      </a>
      <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
        Book a free call
      </a>
    </div>
  );
}
