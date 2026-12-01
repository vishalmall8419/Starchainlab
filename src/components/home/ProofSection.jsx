import { PROOF_STATS } from '../../data/homeData';

const PROOF_CARDS = [
  {
    src: '/img/proof/proof-1.jpg',
    alt: 'Trading and crypto market performance',
    tag: 'Trading & Algo Bots',
    quote: '“Order execution stayed sub-50ms even during peak market volume.”',
    author: 'FinPulse Trading',
    k: 0,
    x: '-34vw',
    y: '2%',
    r: '-9deg',
  },
  {
    src: '/img/proof/proof-2.jpg',
    alt: 'Engineering team shipping builds',
    tag: 'MLM & Genealogy',
    quote: '“Automated binary payouts and wallet settlements ran without a single error.”',
    author: 'NexaNetwork Global',
    k: 1,
    x: '-17vw',
    y: '-6%',
    r: '-4deg',
  },
  {
    src: '/img/proof/proof-3.jpg',
    alt: 'Collaborative product launch',
    tag: 'Web3 & Smart Contracts',
    quote: '“Clean Solidity contracts, full test coverage, and smooth mainnet launch.”',
    author: 'AuraChain DeFi',
    k: 2,
    x: '0vw',
    y: '-10%',
    r: '0deg',
  },
  {
    src: '/img/proof/proof-4.jpg',
    alt: 'Real-time analytics and revenue growth',
    tag: 'CRM, ERP & POS',
    quote: '“Multi-branch POS billing and ERP inventory synced in real time.”',
    author: 'RetailGrid Systems',
    k: 3,
    x: '17vw',
    y: '-6%',
    r: '4deg',
  },
  {
    src: '/img/proof/proof-5.jpg',
    alt: 'Dedicated client onboarding',
    tag: 'Apps & Gaming',
    quote: '“Teen Patti, colour trading, and mobile apps shipped ahead of schedule.”',
    author: 'PlayVerse Studios',
    k: 4,
    x: '34vw',
    y: '2%',
    r: '9deg',
  },
];

export function ProofSection() {
  return (
    <section id="results" className="pad">
      <div className="wrap">
        <div className="rise">
          <span className="kick">Proof</span>
          <h2>
            We measure what ships,
            <br />
            <em className="g">not what&apos;s promised.</em>
          </h2>
          <p className="lede">
            We judge our work by the real-world launches, uptime, and revenue it delivers for our
            clients.
          </p>
        </div>

        <div className="nums">
          {PROOF_STATS.map((stat) => (
            <div className="nm" key={stat.label}>
              <b>
                <em data-count={stat.count} data-suf={stat.suffix}>
                  0
                </em>
              </b>
              <span>{stat.label}</span>
              <small>{stat.note}</small>
            </div>
          ))}
        </div>

        <div className="deal" id="deal">
          {PROOF_CARDS.map((card) => (
            <figure
              key={card.src}
              style={{
                '--k': card.k,
                '--x': card.x,
                '--y': card.y,
                '--r': card.r,
                '--mx': `${(card.k - 2) * 16}vw`,
                '--my': `${Math.abs(card.k - 2) * 4 - 6}%`,
              }}
            >
              <img src={card.src} alt={card.alt} loading="lazy" />
              <figcaption className="deal-overlay">
                <span className="deal-tag">{card.tag}</span>
                <p>{card.quote}</p>
                <small>{card.author}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="dealcap">Client milestones &amp; feedback. Hover to inspect.</p>
      </div>
    </section>
  );
}
