import { useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';

export function AboutPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#0b0f14]">
      <Navbar isSolid onNavigate={onNavigate} />

      <main>
        <section className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-white pt-[108px] pb-0 text-center">
          <div className="mx-auto flex w-[min(1220px,100%-36px)] flex-col items-center">
            <div className="mb-3.5 flex justify-center gap-2.5" aria-hidden="true">
              {[
                ['◆', 'text-[#0b0f14]'],
                ['⚡', 'text-[#ff7a2f]'],
                ['⌘', 'text-[#0b0f14]'],
                ['◈', 'text-[#2563eb]'],
                ['★', 'text-[#0b0f14]'],
              ].map(([ico, clr], i) => (
                <span
                  key={i}
                  className={`grid h-[34px] w-[34px] place-items-center rounded-full border border-slate-900/10 bg-[#f6f8fb] text-sm ${clr}`}
                >
                  {ico}
                </span>
              ))}
            </div>
            <h1
              className="max-w-[780px] text-[clamp(44px,6.4vw,86px)] leading-[0.94] font-normal tracking-[0.01em] text-[#0b0f14] uppercase"
              style={{ fontFamily: 'var(--d)' }}
            >
              Built by founders
              <br />
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(100deg, #0077FF, #00D5E8)' }}
              >
                &amp; engineers who ship.
              </em>
            </h1>
            <p className="mt-3.5 max-w-[600px] text-[clamp(15.5px,1.25vw,18px)] leading-[1.55] text-slate-600">
              100% in-house Web3 protocols, algo trading bots, MLM networks, enterprise CRM/ERP/POS,
              mobile apps, and real-time gaming — built to scale.
            </p>
          </div>

          <div className="relative mt-auto w-full overflow-hidden leading-none">
            <img
              src="/img/about-team-clean.webp"
              alt="StarchainLab engineering and leadership team waving"
              fetchPriority="high"
              decoding="async"
              className="mx-auto block max-h-[54vh] w-full max-w-[1380px] object-cover object-top"
            />
          </div>

          <div className="pointer-events-none fixed right-0 bottom-7 left-0 z-10 flex justify-center">
            <Button
              variant="cy"
              href="/#book"
              showArrow
              onClick={(e) => onNavigate(e, '#book')}
              className="pointer-events-auto shadow-[0_14px_34px_rgba(0,213,232,0.42)]"
            >
              Get Started
            </Button>
          </div>
        </section>

        {/* Section 1: Founder & CEO - Aniket Panday */}
        <section
          className="bg-[#020609] py-[clamp(64px,8vw,108px)] text-white"
          id="founder"
          aria-label="Founder and CEO"
        >
          <div className="mx-auto grid w-[min(1220px,100%-36px)] grid-cols-1 items-center gap-[clamp(28px,5vw,72px)] lg:grid-cols-[0.88fr_1.12fr]">
            <div className="flex flex-col items-center gap-5.5 rounded-3xl border border-white/12 bg-[linear-gradient(155deg,#071321_0%,#0c233c_100%)] px-6.5 py-9.5 text-center shadow-[0_32px_70px_-34px_rgba(2,6,9,0.55)]">
              <span className="rounded-full border border-[#00D5E8]/35 bg-[#00D5E8]/12 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-[#00D5E8] uppercase">
                01 / FOUNDER &amp; CEO
              </span>
              <div
                className="grid h-[124px] w-[124px] place-items-center rounded-full border-2 border-[#00D5E8]/50 text-[48px] text-white shadow-[0_0_0_10px_rgba(0,213,232,0.08)]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,119,255,0.28), rgba(0,213,232,0.2))',
                  fontFamily: 'var(--d)',
                }}
                aria-hidden="true"
              >
                <span>AP</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {['Product Strategy', 'Web3 Ecosystems', 'Enterprise Growth'].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/14 bg-white/6 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-3 inline-block text-xs font-bold tracking-[0.16em] text-[#00D5E8] uppercase">
                Founder &amp; Chief Executive Officer
              </span>
              <h2
                className="text-[clamp(36px,4.5vw,60px)] leading-[0.98] font-normal uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Aniket Panday
              </h2>
              <p className="mt-2.5 text-[17px] font-semibold text-[#00D5E8]">
                Vision, Product Architecture &amp; Client Partnerships
              </p>
              <p className="mt-4 max-w-[650px] text-[16.5px] leading-[1.65] text-[#c3cfdc]">
                Aniket Panday founded StarchainLab with a clear mission: eliminate fragmented
                outsourcing and give ambitious founders a single engineering partner capable of
                shipping complex fintech, Web3, and enterprise platforms on predictable timelines.
                He leads product strategy, client discovery, and full-cycle delivery across global
                markets.
              </p>
              <ul className="mt-6 grid gap-3">
                {[
                  'Spearheads end-to-end product roadmaps for Web3, MLM, trading, and enterprise ecosystems',
                  'Drives transparent fixed-scope milestone execution with 100% client IP ownership',
                  'Guides go-to-market strategy, conversion architecture, and long-term scaling',
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-[15.5px] font-medium text-[#e2e8f0]"
                  >
                    <i
                      className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#00D5E8] text-xs font-extrabold not-italic text-[#02121c]"
                      aria-hidden="true"
                    >
                      ✓
                    </i>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: CTO - Harshit Panday */}
        <section
          className="bg-[#f4f7fa] py-[clamp(64px,8vw,108px)] text-[#0b0f14]"
          id="cto"
          aria-label="Chief Technology Officer"
        >
          <div className="mx-auto grid w-[min(1220px,100%-36px)] grid-cols-1 items-center gap-[clamp(28px,5vw,72px)] lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <span className="mb-3 inline-block text-xs font-bold tracking-[0.16em] text-[#0077FF] uppercase">
                Chief Technology Officer
              </span>
              <h2
                className="text-[clamp(36px,4.5vw,60px)] leading-[0.98] font-normal uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Harshit Panday
              </h2>
              <p className="mt-2.5 text-[17px] font-semibold text-[#0077FF]">
                Systems Architecture, Blockchain &amp; High-Speed Engineering
              </p>
              <p className="mt-4 max-w-[650px] text-[16.5px] leading-[1.65] text-slate-600">
                Harshit Panday leads core engineering and technical architecture at StarchainLab.
                From audited Solidity smart contracts and low-latency algo trading engines to
                high-concurrency mobile apps, CRM/ERP suites, and multiplayer gaming backends, he
                ensures every platform is battle-tested, secure, and built to scale under real load.
              </p>
              <ul className="mt-6 grid gap-3">
                {[
                  'Architects audited smart contracts, DeFi protocols, and multi-chain wallet infrastructure',
                  'Engineers high-frequency trading terminals, automated algo bots, and real-time engines',
                  'Oversees code quality, security hardening, cloud scalability, and 24/7 uptime',
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-[15.5px] font-medium text-slate-800"
                  >
                    <i
                      className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#00D5E8] text-xs font-extrabold not-italic text-[#02121c]"
                      aria-hidden="true"
                    >
                      ✓
                    </i>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center gap-5.5 rounded-3xl border border-slate-900/10 bg-white px-6.5 py-9.5 text-center shadow-[0_32px_70px_-34px_rgba(2,6,9,0.55)]">
              <span className="rounded-full border border-[#0077FF]/30 bg-[#0077FF]/10 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-[#0077FF] uppercase">
                02 / CHIEF TECHNOLOGY OFFICER
              </span>
              <div
                className="grid h-[124px] w-[124px] place-items-center rounded-full border-2 border-[#00D5E8]/50 text-[48px] text-[#0b0f14] shadow-[0_0_0_10px_rgba(0,213,232,0.08)]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,119,255,0.28), rgba(0,213,232,0.2))',
                  fontFamily: 'var(--d)',
                }}
                aria-hidden="true"
              >
                <span>HP</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {['Smart Contracts', 'Algo Engines', 'Cloud & Security'].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-slate-900/12 bg-[#f1f5f9] px-3 py-1.5 text-xs font-semibold text-[#0b0f14]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 text-[#0b0f14]">
          <div
            className="mx-auto flex w-[min(1220px,100%-36px)] flex-wrap items-center justify-between gap-5 rounded-[22px] px-7 py-9 text-white"
            style={{ background: 'linear-gradient(120deg, #06111c, #0f2a4a)' }}
          >
            <div>
              <h3
                className="mb-1.5 text-[clamp(26px,3.2vw,42px)] font-normal uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                Ready to build with our team?
              </h3>
              <p className="max-w-[540px] text-[#c3cfdc]">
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
