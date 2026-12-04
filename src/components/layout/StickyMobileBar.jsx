export function StickyMobileBar({ isVisible, onNavigate }) {
  return (
    <div className={`mbar${isVisible ? ' on' : ''}`} id="mbar">
      <a className="btn cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
        Book a Free Call
      </a>
    </div>
  );
}
