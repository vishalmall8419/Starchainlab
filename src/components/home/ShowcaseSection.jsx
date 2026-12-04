const SYSTEM_STRANDS = [
  {
    title: 'Web3 & DeFi',
    desc: 'Audited Solidity smart contracts, custom tokens, staking engines & dApps.',
  },
  {
    title: 'Trading & Algo Bots',
    desc: 'High-speed trading terminals, WebSocket order books & automated strategy bots.',
  },
  {
    title: 'MLM Software',
    desc: 'Binary, matrix & unilevel compensation plans with genealogy & instant payouts.',
  },
  {
    title: 'CRM, ERP & POS',
    desc: 'Unified sales pipelines, multi-branch inventory & real-time POS billing.',
  },
  {
    title: 'Apps & Gaming',
    desc: 'Native Android & iOS apps, e-commerce stores, Colour Trading & Teen Patti.',
  },
  {
    title: 'Digital Marketing',
    desc: 'Full-funnel paid acquisition, SEO & conversion growth after launch.',
  },
];

const WEB_NODES = ['Web3', 'Algo Bots', 'Wallets', 'MLM', 'CRM/ERP', 'POS', 'Apps', 'Gaming'];

export function ShowcaseSection({ onNavigate }) {
  return (
    <section className="relative bg-black py-[clamp(80px,9vw,120px)]" id="showcase">
      <div className="mx-auto grid w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)] grid-cols-2 max-[1080px]:grid-cols-1 items-center gap-[60px]">
        <div>
          <span className="rv mb-3.5 block text-[16px] font-medium text-[var(--cy)]">What We Provide</span>
          <h2 className="rv d1">Full-stack digital ecosystems, built end to end.</h2>
          <p className="rv d2 mt-5 max-w-[66ch] text-[17px] text-[#d5dde6]">
            Whether you are launching a Web3 protocol, an algorithmic trading desk, a custom MLM
            network, enterprise CRM/ERP/POS software, or a real-time mobile gaming platform —
            StarchainLab engineers every layer in-house.
          </p>
          <ul className="mt-[30px] grid list-none grid-cols-2 max-[620px]:grid-cols-1 gap-x-[26px] gap-y-[14px]">
            {SYSTEM_STRANDS.map((item, idx) => (
              <li
                key={item.title}
                className={`rv${idx % 3 === 1 ? ' d1' : idx % 3 === 2 ? ' d2' : ''} border-l-2 border-[var(--cy)] pl-3.5`}
              >
                <b className="block text-[16px] font-bold">{item.title}</b>
                <span className="text-[14.5px] leading-[1.5] text-[#c4ced8]">{item.desc}</span>
              </li>
            ))}
          </ul>
          <a
            className="rv mt-[30px] inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
            href="#book"
            onClick={(e) => onNavigate(e, '#book')}
          >
            Discuss your project
          </a>
        </div>

        <div className="rv d1" aria-hidden="true">
          <svg className="mx-auto block h-auto w-full max-w-[560px]" viewBox="0 0 520 520" id="websvg">
            <defs>
              <radialGradient id="wg">
                <stop offset="0" stopColor="#00D5E8" stopOpacity=".35" />
                <stop offset="1" stopColor="#00D5E8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="260" cy="260" r="230" fill="none" stroke="rgba(255,255,255,.07)" />
            <circle cx="260" cy="260" r="150" fill="none" stroke="rgba(255,255,255,.07)" />
            <g>
              {WEB_NODES.map((label, i) => {
                const a = -Math.PI / 2 + (i * Math.PI * 2) / WEB_NODES.length;
                const x = 260 + 190 * Math.cos(a);
                const y = 260 + 190 * Math.sin(a);
                const nx = 260 + 190 * Math.cos(a + Math.PI / WEB_NODES.length);
                const ny = 260 + 190 * Math.sin(a + Math.PI / WEB_NODES.length);
                return (
                  <g key={`line-${label}`}>
                    <line
                      x1="260"
                      y1="260"
                      x2={x}
                      y2={y}
                      stroke="rgba(0,213,232,.35)"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={x}
                      y1={y}
                      x2={nx}
                      y2={ny}
                      stroke="rgba(255,255,255,.12)"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}
            </g>
            <g>
              {WEB_NODES.map((label, i) => {
                const a = -Math.PI / 2 + (i * Math.PI * 2) / WEB_NODES.length;
                const x = 260 + 190 * Math.cos(a);
                const y = 260 + 190 * Math.sin(a);
                return (
                  <circle key={`dot-${label}`} r="4" fill="#39F4FF">
                    <animateMotion
                      dur={`${2.4 + i * 0.3}s`}
                      repeatCount="indefinite"
                      path={`M${x},${y} L260,260`}
                    />
                  </circle>
                );
              })}
            </g>
            <circle cx="260" cy="260" r="120" fill="url(#wg)" />
            <g>
              {WEB_NODES.map((label, i) => {
                const a = -Math.PI / 2 + (i * Math.PI * 2) / WEB_NODES.length;
                const x = 260 + 190 * Math.cos(a);
                const y = 260 + 190 * Math.sin(a);
                const w = label.length * 8.4 + 26;
                return (
                  <g key={`node-${label}`} transform={`translate(${x},${y})`}>
                    <rect
                      x={-w / 2}
                      y="-17"
                      width={w}
                      height="34"
                      rx="17"
                      fill="#0f2036"
                      stroke="rgba(0,213,232,.6)"
                    />
                    <text
                      y="5"
                      textAnchor="middle"
                      fill="#fff"
                      fontFamily="Archivo"
                      fontWeight="600"
                      fontSize="14"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
            </g>
            <circle cx="260" cy="260" r="62" fill="#0B0F14" stroke="#00D5E8" strokeWidth="2" />
            <text x="260" y="254" textAnchor="middle" fill="#fff" fontFamily="Anton" fontSize="20">
              YOUR
            </text>
            <text
              x="260"
              y="278"
              textAnchor="middle"
              fill="#00D5E8"
              fontFamily="Anton"
              fontSize="20"
            >
              PLATFORM
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
