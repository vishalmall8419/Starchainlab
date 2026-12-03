import { useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';
import '../styles/about-page.css';

export function AboutPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <Navbar isSolid onNavigate={onNavigate} />

      <main>
        <section className="about-hero">
          <div className="wrap about-hero-inner">
            <div className="about-hero-icons" aria-hidden="true">
              <span>◆</span>
              <span>⚡</span>
              <span>⌘</span>
              <span>◈</span>
              <span>★</span>
            </div>
            <h1>
              Built by founders
              <br />
              <em className="g">&amp; engineers who ship.</em>
            </h1>
            <p className="about-hero-lede">
              100% in-house Web3 protocols, algo trading bots, MLM networks, enterprise CRM/ERP/POS,
              mobile apps, and real-time gaming — built to scale.
            </p>
          </div>

          <div className="about-hero-crowd">
            <img
              src="/img/about-team-clean.webp"
              alt="StarchainLab engineering and leadership team waving"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="about-hero-cta">
            <Button variant="cy" href="/#book" showArrow onClick={(e) => onNavigate(e, '#book')}>
              Get Started
            </Button>
          </div>
        </section>

        {/* Section 1: Founder & CEO - Aniket Panday (Full-width section, not a card) */}
        <section className="leader-sec is-dark" id="founder" aria-label="Founder and CEO">
          <div className="wrap leader-grid">
            <div className="leader-visual">
              <span className="leader-role-tag">01 / FOUNDER &amp; CEO</span>
              <div className="leader-crest" aria-hidden="true">
                <span>AP</span>
              </div>
              <div className="leader-chips">
                <span>Product Strategy</span>
                <span>Web3 Ecosystems</span>
                <span>Enterprise Growth</span>
              </div>
            </div>

            <div className="leader-body">
              <span className="leader-eyebrow">Founder &amp; Chief Executive Officer</span>
              <h2>Aniket Panday</h2>
              <p className="leader-title">Vision, Product Architecture &amp; Client Partnerships</p>
              <p className="leader-bio">
                Aniket Panday founded StarchainLab with a clear mission: eliminate fragmented
                outsourcing and give ambitious founders a single engineering partner capable of
                shipping complex fintech, Web3, and enterprise platforms on predictable timelines.
                He leads product strategy, client discovery, and full-cycle delivery across global
                markets.
              </p>
              <ul className="leader-points">
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Spearheads end-to-end product roadmaps for Web3, MLM, trading, and enterprise
                    ecosystems
                  </span>
                </li>
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Drives transparent fixed-scope milestone execution with 100% client IP ownership
                  </span>
                </li>
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Guides go-to-market strategy, conversion architecture, and long-term scaling
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: CTO - Harshit Panday (Full-width section, not a card) */}
        <section className="leader-sec is-light" id="cto" aria-label="Chief Technology Officer">
          <div className="wrap leader-grid">
            <div className="leader-body">
              <span className="leader-eyebrow">Chief Technology Officer</span>
              <h2>Harshit Panday</h2>
              <p className="leader-title">
                Systems Architecture, Blockchain &amp; High-Speed Engineering
              </p>
              <p className="leader-bio">
                Harshit Panday leads core engineering and technical architecture at StarchainLab.
                From audited Solidity smart contracts and low-latency algo trading engines to
                high-concurrency mobile apps, CRM/ERP suites, and multiplayer gaming backends, he
                ensures every platform is battle-tested, secure, and built to scale under real load.
              </p>
              <ul className="leader-points">
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Architects audited smart contracts, DeFi protocols, and multi-chain wallet
                    infrastructure
                  </span>
                </li>
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Engineers high-frequency trading terminals, automated algo bots, and real-time
                    engines
                  </span>
                </li>
                <li>
                  <i aria-hidden="true">✓</i>
                  <span>
                    Oversees code quality, security hardening, cloud scalability, and 24/7 uptime
                  </span>
                </li>
              </ul>
            </div>

            <div className="leader-visual">
              <span className="leader-role-tag">02 / CHIEF TECHNOLOGY OFFICER</span>
              <div className="leader-crest" aria-hidden="true">
                <span>HP</span>
              </div>
              <div className="leader-chips">
                <span>Smart Contracts</span>
                <span>Algo Engines</span>
                <span>Cloud &amp; Security</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-cta-band">
          <div className="wrap about-cta-box">
            <div>
              <h3>Ready to build with our team?</h3>
              <p>
                Talk directly with our leadership team to map out your architecture, timeline, and
                fixed-scope milestone plan.
              </p>
            </div>
            <Button variant="cy" href="/#book" showArrow onClick={(e) => onNavigate(e, '#book')}>
              Book a Free Strategy Call
            </Button>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
