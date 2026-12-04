import { BRAND } from "../../data/homeData";

export function Navbar({ isSolid, onNavigate }) {
  return (
    <header className={`nav${isSolid ? " sh" : ""}`} id="nav">
      <div className="wrap in">
        <a
          className="nl logo-left"
          href="#hero"
          onClick={(e) => onNavigate(e, "#hero")}
          aria-label={`${BRAND.name} home`}
        >
          <img className="lw" src={BRAND.logo} alt={BRAND.name} />
        </a>
        <a
          className="logo"
          href="#hero"
          onClick={(e) => onNavigate(e, "#hero")}
          aria-label={BRAND.name}
        >
          <span className="logo-text">{BRAND.name}</span>
        </a>
        <div className="nr">
          <a
            className="nav-about-link"
            href="/about"
            onClick={(e) => onNavigate(e, "/about")}
          >
            About
          </a>
          <a
            className="btn cy"
            href="#book"
            onClick={(e) => onNavigate(e, "#book")}
          >
            Book a Free Call
          </a>
        </div>
      </div>
    </header>
  );
}
