export function PromiseSection({ onNavigate }) {
  return (
    <section className="prom">
      <div className="wrap">
        <div className="pbox rv">
          <div className="pvis">
            <div className="seal">
              <div>
                <b>
                  The
                  <br />
                  <em>Starchain</em>
                  <br />
                  Pledge
                </b>
                <small>
                  100% IP Ownership
                  <br />
                  Fixed-Scope Builds
                </small>
              </div>
            </div>
          </div>

          <div className="ptxt">
            <span className="kick">Our promise to you</span>
            <h2>We treat your product like it&apos;s our own</h2>
            <p>
              “Every project is quoted on a transparent, fixed-scope milestone basis after our
              initial discovery call — zero hidden fees, weekly staging builds, and 100% ownership
              of all source code, smart contracts, and infrastructure when we ship.”
            </p>
            <div className="sig">
              — The StarchainLab team
              <svg
                viewBox="0 0 160 50"
                fill="none"
                stroke="#0B0F14"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 36c10-20 18-28 22-24s-8 26-4 26 14-22 20-22-6 18 0 18 10-14 16-14 2 12 8 12 14-20 22-20-4 22 4 22 18-10 30-14" />
              </svg>
            </div>
            <a className="btn out" href="#book" onClick={(e) => onNavigate(e, '#book')}>
              Talk to us, free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
