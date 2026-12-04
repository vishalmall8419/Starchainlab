import { useEffect, useState } from 'react';
import {
  SC_ARTICLES,
  SC_BRAND,
  SC_CASE_STUDIES,
  SC_CHALLENGES,
  SC_INDUSTRIES,
  SC_ONBOARD_STEPS,
  SC_SECURITY_PILLARS,
  SC_SPEED_TABS,
  SC_STATS,
} from '../data/smartContractData';

export function SmartContractPage({ onNavigate }) {
  const [speedTab, setSpeedTab] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab | Audited Smart Contracts & Web3 Infrastructure';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const riseEls = Array.from(document.querySelectorAll('.sc-page .rise-el'));

    let io;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      riseEls.forEach((el) => el.classList.add('in'));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
      );
      riseEls.forEach((el) => io.observe(el));
    }

    const onScroll = () => setNavSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.title = prevTitle;
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="sc-page min-h-screen overflow-x-clip bg-[#fbfbfb] text-[#070707] leading-[1.45] font-normal"
      style={{ fontFamily: "'Twklausannepan', sans-serif" }}
    >
      {/* Transparent -> Dark Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-60 border-b transition-all duration-300 ${
          navSolid
            ? 'border-white/10 bg-[#070707]/95 backdrop-blur-md shadow-[0_12px_30px_-16px_rgba(0,0,0,0.55)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-[min(1240px,100%-40px)] items-center justify-between gap-5">
          <a href="/" onClick={(e) => onNavigate(e, '/')} aria-label={SC_BRAND.company}>
            <img
              src={SC_BRAND.logo}
              alt={SC_BRAND.company}
              className={`block h-[30px] w-auto transition-all duration-300 ${
                navSolid ? 'brightness-0 invert' : 'brightness-0'
              }`}
            />
          </a>

          <nav className="hidden md:flex items-center gap-6.5" aria-label="Smart contract navigation">
            {[
              ['#solutions', 'Solutions'],
              ['#speed', 'Architecture'],
              ['#cases', 'Case Studies'],
              ['#security', 'Security'],
              ['#articles', 'Insights'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToSection(e, href)}
                className={`text-[15px] font-normal no-underline transition-colors ${
                  navSolid
                    ? 'text-white/88 hover:text-[#45ed7d]'
                    : 'text-[#070707] hover:text-[#576057]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#book"
            onClick={(e) => scrollToSection(e, '#book')}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#45ed7d] px-5.5 py-2.5 text-[15px] font-medium text-[#070707] no-underline transition-all hover:-translate-y-0.5 hover:bg-[#2fe06b]"
          >
            Book Audit
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-[#fbfbfb] pt-[132px] pb-16" aria-label="Smart Contract Hero">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="max-w-[920px]">
              <p className="mb-4.5 text-[13px] text-[#576057]">
                <a
                  href="/"
                  onClick={(e) => onNavigate(e, '/')}
                  className="border-b border-[#cac6c3] text-[#070707] no-underline"
                >
                  StarchainLab
                </a>{' '}
                / Smart Contracts &amp; Web3
              </p>
              <h1 className="text-[clamp(44px,6.2vw,84px)] leading-[1.02] font-normal tracking-[-0.03em] text-[#070707]">
                Smart growth with smart contracts
              </h1>
              <p className="mt-6 max-w-[780px] text-[clamp(18px,1.8vw,24px)] leading-[1.4] font-normal text-[#576057]">
                StarchainLab engineers and audits custom Solidity &amp; Rust smart contracts, DeFi
                staking pools, tokens, and Web3 payment rails — built 100% in-house.
              </p>
              <div className="mt-7.5 flex flex-wrap gap-3">
                <a
                  href="#solutions"
                  onClick={(e) => scrollToSection(e, '#solutions')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#45ed7d] px-5.5 py-2.5 text-[15px] font-medium text-[#070707] no-underline transition-all hover:-translate-y-0.5 hover:bg-[#2fe06b]"
                >
                  Explore Solutions
                </a>
                <a
                  href="#book"
                  onClick={(e) => scrollToSection(e, '#book')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#cac6c3] px-5.5 py-2.5 text-[15px] font-medium text-[#070707] no-underline transition-all hover:border-[#070707] hover:bg-black/5"
                >
                  Request Audit &amp; Quote
                </a>
              </div>
            </div>

            <div className="rise-el in relative mt-12 aspect-[16/8.2] overflow-hidden rounded-[20px] border border-[#cac6c3] bg-[#070707]">
              <video
                muted
                playsInline
                loop
                autoPlay
                preload="metadata"
                className="block h-full w-full object-cover"
              >
                <source src={SC_BRAND.heroVideo} type="video/mp4" />
              </video>
              <div className="absolute bottom-5.5 left-5.5 rounded-full border border-white/16 bg-[#070707]/80 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-md">
                <i className="mr-2 inline-block h-2 w-2 rounded-full bg-[#45ed7d]" aria-hidden="true" />
                StarchainLab · Audited EVM &amp; Multi-Chain Engineering
              </div>
            </div>
          </div>
        </section>

        {/* Partner / Chain Strip */}
        <section className="border-y border-[#e8e5e3] bg-[#fbfbfb] py-7">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <p className="mb-4 text-center text-sm text-[#576057]">
              Production smart contracts built and deployed across leading EVM &amp; L2 networks
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-11.5 gap-y-7 text-lg font-medium text-[#3f463f]">
              {['Ethereum', 'Polygon', 'BNB Chain', 'Arbitrum', 'Base', 'Solana', 'Avalanche'].map(
                (chain) => (
                  <span key={chain}>{chain}</span>
                )
              )}
            </div>
          </div>
        </section>

        {/* Statement + Stats */}
        <section className="bg-[#f1efed] py-[clamp(68px,8vw,112px)]">
          <div className="mx-auto grid w-[min(1240px,100%-40px)] grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <h2 className="text-[clamp(28px,3.2vw,44px)] leading-[1.15] font-normal tracking-[-0.025em]">
              We are the Web3 engineering studio helping ambitious founders and enterprises stake,
              swap, tokenize and settle on-chain — with speed, security and zero hassle.
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SC_STATS.map((st, idx) => (
                <div
                  className="rise-el rounded-2xl border border-[#e8e5e3] bg-[#fbfbfb] p-6"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={st.label}
                >
                  <strong className="block text-[clamp(32px,3.4vw,46px)] leading-none font-medium text-[#070707]">
                    {st.value}
                  </strong>
                  <span className="mt-2.5 block text-sm text-[#576057]">{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="bg-[#fbfbfb] py-[clamp(68px,8vw,112px)]" id="solutions">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-[680px] text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                The right solution for every on-chain challenge
              </h2>
              <p className="max-w-[420px] text-base text-[#576057]">
                Modular, gas-optimized smart contracts tailored to your exact tokenomics and product
                roadmap.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SC_CHALLENGES.map((item, idx) => (
                <article
                  className="rise-el flex flex-col overflow-hidden rounded-[18px] border border-[#e8e5e3] bg-[#f1efed] transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={item.title}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="mb-2.5 inline-block text-xs font-medium text-[#576057]">
                      {item.tag}
                    </span>
                    <h3 className="mb-2.5 text-2xl font-normal">{item.title}</h3>
                    <p className="text-[15px] text-[#576057]">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contracts Built for Speed (Sage Section) */}
        <section className="bg-[#dbe5db] py-[clamp(68px,8vw,112px)]" id="speed">
          <div className="mx-auto grid w-[min(1240px,100%-40px)] grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                Contracts built for speed
              </h2>
              <p className="mt-3.5 text-[16.5px] text-[#3f463f]">
                Clean ABI design, sub-second L2 settlement, and effortless wallet UX out of the
                box.
              </p>
              <div className="mt-7 grid gap-3">
                {SC_SPEED_TABS.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.label}
                    onClick={() => setSpeedTab(idx)}
                    className={`cursor-pointer rounded-2xl border px-5.5 py-5 text-left transition-all ${
                      speedTab === idx
                        ? 'border-[#070707] bg-[#fbfbfb]'
                        : 'border-transparent bg-[#fbfbfb]/60'
                    }`}
                  >
                    <strong className="mb-1.5 block text-[19px] font-medium text-[#070707]">
                      {tab.title}
                    </strong>
                    <span className="block text-[14.5px] text-[#576057]">{tab.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rise-el grid place-items-center rounded-[22px] border border-black/8 bg-[#fbfbfb] p-6">
              <img
                src={SC_SPEED_TABS[speedTab].img}
                alt={SC_SPEED_TABS[speedTab].title}
                loading="lazy"
                className="block h-auto w-[min(320px,100%)] rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="bg-[#fbfbfb] py-[clamp(68px,8vw,112px)]" id="cases">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                Case studies
              </h2>
              <p className="max-w-[420px] text-base text-[#576057]">
                Verified production deployments engineered in-house by StarchainLab.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SC_CASE_STUDIES.map((cs, idx) => (
                <article
                  className="rise-el flex flex-col overflow-hidden rounded-[18px] border border-[#e8e5e3] bg-[#f1efed] transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={cs.title}
                >
                  <img
                    src={cs.img}
                    alt={cs.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="mb-3 inline-block rounded-full bg-[#45ed7d] px-2.5 py-1 text-[12.5px] font-medium text-[#070707]">
                      {cs.metric}
                    </span>
                    <h3 className="mb-2.5 text-2xl font-normal">{cs.title}</h3>
                    <p className="text-[15px] text-[#576057]">{cs.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Solutions */}
        <section className="bg-[#f1efed] py-[clamp(68px,8vw,112px)]">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                Industry solutions
              </h2>
              <p className="max-w-[420px] text-base text-[#576057]">
                Battle-tested smart contract patterns across high-growth Web3 verticals.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
              {SC_INDUSTRIES.map((ind, idx) => (
                <article
                  className="rise-el overflow-hidden rounded-2xl border border-[#e8e5e3] bg-[#fbfbfb]"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  key={ind.title}
                >
                  <img
                    src={ind.img}
                    alt={ind.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-4.5">
                    <h3 className="mb-1.5 text-xl font-normal">{ind.title}</h3>
                    <p className="text-sm text-[#576057]">{ind.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bank-Grade Security */}
        <section className="bg-[#1e201d] py-[clamp(72px,9vw,120px)] text-white" id="security">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <h2 className="max-w-[720px] text-[clamp(32px,4.2vw,56px)] font-normal tracking-[-0.025em] text-white">
              Bank-grade security for every transaction
            </h2>
            <p className="mt-3.5 max-w-[620px] text-[16.5px] text-[#c5cbc5]">
              Every line of Solidity and Rust goes through automated fuzzing, static analysis, and
              senior peer audit before mainnet deployment.
            </p>
            <div className="mt-10.5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SC_SECURITY_PILLARS.map((sec, idx) => (
                <div
                  className="rise-el rounded-2xl border border-white/12 bg-white/4 px-6 py-6.5"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={sec.title}
                >
                  <div className="mb-4 h-2.5 w-2.5 rounded-full bg-[#45ed7d]" aria-hidden="true" />
                  <h3 className="mb-2.5 text-[22px] font-normal text-white">{sec.title}</h3>
                  <p className="text-[15px] text-[#c5cbc5]">{sec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get Started Quickly */}
        <section className="bg-[#fbfbfb] py-[clamp(68px,8vw,112px)]">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                Get started quickly
              </h2>
              <p className="max-w-[420px] text-base text-[#576057]">
                From tokenomics spec to audited mainnet deployment in weeks.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {SC_ONBOARD_STEPS.map((st, idx) => (
                <div
                  className="rise-el rounded-2xl border border-[#e8e5e3] bg-[#f1efed] px-6 py-7"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={st.n}
                >
                  <span className="mb-3.5 inline-block rounded-full bg-[#45ed7d] px-2.5 py-1 text-[13px] font-medium text-[#070707]">
                    Step {st.n}
                  </span>
                  <h3 className="mb-2.5 text-[22px] font-normal">{st.title}</h3>
                  <p className="text-[15px] text-[#576057]">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Articles */}
        <section className="bg-[#f1efed] py-[clamp(64px,8vw,104px)]" id="articles">
          <div className="mx-auto w-[min(1240px,100%-40px)]">
            <div className="mb-10.5 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.025em]">
                Latest articles
              </h2>
              <p className="max-w-[420px] text-base text-[#576057]">
                Engineering notes from StarchainLab&apos;s blockchain &amp; security team.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {SC_ARTICLES.map((art, idx) => (
                <article
                  className="rise-el flex flex-col overflow-hidden rounded-[18px] border border-[#e8e5e3] bg-[#fbfbfb] transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  key={art.title}
                >
                  <img
                    src={art.img}
                    alt={art.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="mb-2.5 inline-block text-xs font-medium text-[#576057]">
                      {art.tag}
                    </span>
                    <h3 className="text-[22px] font-normal">{art.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA + Form */}
        <section className="bg-[#dbe5db] py-[clamp(72px,9vw,118px)]" id="book">
          <div className="mx-auto grid w-[min(1240px,100%-40px)] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 className="text-[clamp(32px,4vw,54px)] font-normal tracking-[-0.025em]">
                Launch confidently today with audited smart contracts
              </h2>
              <p className="mt-3.5 text-[16.5px] text-[#3f463f]">
                Share your protocol scope, target chain, and timeline — our blockchain architects
                will respond with a technical plan within 24 hours.
              </p>
              <p className="mt-4.5 text-[16.5px] text-[#3f463f]">
                Call or WhatsApp: <strong className="font-medium">{SC_BRAND.phone}</strong> ·{' '}
                <strong className="font-medium">{SC_BRAND.email}</strong>
              </p>
            </div>

            <div className="rise-el rounded-[20px] border border-black/8 bg-[#fbfbfb] p-[clamp(22px,3vw,32px)]">
              {!formSent ? (
                <form
                  className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSent(true);
                  }}
                >
                  <label className="grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Your name
                    <input
                      name="name"
                      required
                      placeholder="Full name"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Phone / WhatsApp
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      className="min-h-[46px] w-full rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@protocol.io"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Target Blockchain
                    <input
                      name="chain"
                      placeholder="Ethereum, Polygon, BSC, Solana..."
                      className="min-h-[46px] w-full rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    />
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Contract Scope
                    <select
                      name="scope"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    >
                      <option>Custom Token + Staking / Vesting</option>
                      <option>DeFi DEX / Swap / Yield Vault</option>
                      <option>Smart Contract Security Audit</option>
                      <option>Web3 Wallet + dApp Integration</option>
                      <option>Enterprise Escrow / RWA Tokenization</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 grid gap-1.5 text-[13px] font-medium text-[#070707]">
                    Project Notes
                    <textarea
                      name="notes"
                      placeholder="Optional: tokenomics summary, audit timeline, or repo link"
                      className="min-h-[92px] w-full resize-y rounded-[10px] border border-[#cac6c3] bg-white px-3 py-2.5 text-[15px] text-[#070707]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#070707] px-5.5 py-2.5 text-[15px] font-medium text-white transition-all hover:bg-[#232522]"
                  >
                    Request Smart Contract Consultation
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-xl border border-[#9be3c2] bg-[#e9fbf3] p-4.5 text-[15.5px] text-[#0b3b2a]"
                  role="status"
                  aria-live="polite"
                >
                  <strong>Thanks! StarchainLab received your smart contract inquiry.</strong> Our
                  blockchain team will reach out within 24 hours.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#070707] pt-[clamp(56px,7vw,88px)] pb-8 text-white">
        <div className="mx-auto w-[min(1240px,100%-40px)]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="inline-flex items-center">
                <img
                  src={SC_BRAND.logo}
                  alt={SC_BRAND.company}
                  className="h-[30px] w-auto brightness-0 invert"
                />
              </a>
              <p className="mt-3.5 max-w-[300px] text-[14.5px] text-[#c5cbc5]">
                Audited smart contracts, DeFi protocols, crypto wallets, CRM/ERP &amp; growth
                engineering built 100% in-house.
              </p>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-medium text-[#45ed7d]">Smart Contracts</h4>
              <a href="#solutions" onClick={(e) => scrollToSection(e, '#solutions')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                DeFi &amp; Staking
              </a>
              <a href="#speed" onClick={(e) => scrollToSection(e, '#speed')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                Multi-Chain Architecture
              </a>
              <a href="#security" onClick={(e) => scrollToSection(e, '#security')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                Security Audits
              </a>
              <a href="#cases" onClick={(e) => scrollToSection(e, '#cases')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                Case Studies
              </a>
            </div>
            <div>
              <h4 className="mb-3.5 text-sm font-medium text-[#45ed7d]">StarchainLab</h4>
              <a href="/" onClick={(e) => onNavigate(e, '/')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                Home
              </a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                CRM &amp; ERP
              </a>
              <a href="/mlm" onClick={(e) => onNavigate(e, '/mlm')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                MLM Software
              </a>
              <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                Gaming Platforms
              </a>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="mb-3.5 text-sm font-medium text-[#45ed7d]">Get in touch</h4>
              <a href={`tel:${SC_BRAND.phoneRaw}`} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                {SC_BRAND.phone}
              </a>
              <a href={`tel:${SC_BRAND.phoneAltRaw}`} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                {SC_BRAND.phoneAlt}
              </a>
              <a href={`mailto:${SC_BRAND.email}`} className="mb-2 block text-[14.5px] text-[#c5cbc5] no-underline hover:text-[#45ed7d]">
                {SC_BRAND.email}
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/12 pt-5 text-[13.5px] text-[#748074]">
            <span>© 2026 {SC_BRAND.company}. All rights reserved.</span>
            <span>{SC_BRAND.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
