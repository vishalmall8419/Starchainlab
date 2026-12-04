export const GAMING_BRAND = {
  company: 'StarchainLab',
  logo: '/img/starchain-logo.webp',
  phone: '+91 91043 79253',
  phoneRaw: '+919104379253',
  phoneAlt: '+91 77729 61169',
  phoneAltRaw: '+917772961169',
  email: 'hello@starchainlab.com',
  location: 'Bhopal · Pan-India · Global',
  heroCenterImg: '/img/gaming-queen-center.png',
  liveCasinoImg: '/img/gaming-card-live.jpg',
  pokerImg: '/img/gaming-card-poker.jpg',
};

export const GAMING_TRACKER_SECTIONS = [
  { id: 'hero', num: '01', label: 'Hero' },
  { id: 'games', num: '02', label: 'Games' },
  { id: 'engine', num: '03', label: 'Engine' },
  { id: 'book', num: '04', label: 'Launch' },
];

export const GAMING_HERO_SLIDES = [
  {
    eyebrow: 'CUSTOM IGAMING & CASINO SOFTWARE',
    titleTop: 'GAMING',
    titleAccent: 'PLATFORMS',
    desc: 'We build complete casino & gaming platforms — Aviator/Crash, Teen Patti, Poker, Roulette, Colour Prediction & Slots.',
    centerImg: '/img/gaming-queen-center.png',
  },
  {
    eyebrow: '60 FPS MULTIPLAYER ENGINE',
    titleTop: 'LIVE',
    titleAccent: 'TABLES',
    desc: 'Zero-lag WebSocket Teen Patti, Poker, Roulette & Baccarat rooms with provably fair SHA-256 RNG and instant payouts.',
    centerImg: '/img/gaming-queen-center.png',
  },
  {
    eyebrow: 'HIGH-CONCURRENCY CORE',
    titleTop: 'CRASH &',
    titleAccent: 'SLOTS',
    desc: 'Custom Aviator curves, Mines, Plinko & Colour Trading engines with atomic INR/USDT wallets and agent commissions.',
    centerImg: '/img/gaming-queen-center.png',
  },
];

export const GAMING_STATS = [
  { value: '50K+', label: 'Concurrent Players Per Node' },
  { value: '< 28ms', label: 'WebSocket State Sync' },
  { value: '100%', label: 'Provably Fair SHA-256 RNG' },
  { value: '24/7', label: 'Automated Wallet & Payouts' },
];

export const GAMING_CATALOG = [
  {
    tag: 'CRASH & MULTIPLIER',
    title: 'Aviator, Crash & JetX Engines',
    desc: 'Real-time rising multiplier curves, dual bet panels, auto-cashout, live player feed & provably fair hash verification.',
    img: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=1000&q=80',
    badge: '60 FPS Canvas',
  },
  {
    tag: 'CARD & TABLE',
    title: 'Teen Patti, Poker & Rummy',
    desc: 'Multiplayer WebSocket tables, private friend rooms, tournament brackets, bot-fill controls & anti-collusion guards.',
    img: 'https://images.unsplash.com/photo-1518893063132-36e46dbe2428?auto=format&fit=crop&w=1000&q=80',
    badge: 'Multiplayer',
  },
  {
    tag: 'FAST PREDICTION',
    title: 'Colour Trading & WinGo Suites',
    desc: '30s / 1m / 3m / 5m synchronized rounds, admin risk-balancer, agent commission tree & instant UPI/USDT settlement.',
    img: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=1000&q=80',
    badge: 'High Volume',
  },
  {
    tag: 'CLASSIC CASINO',
    title: 'Roulette, Blackjack & Baccarat',
    desc: 'Sleek casino table UIs, multi-chip betting, side-bets, configurable house edge (RTP) & full round replay logs.',
    img: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=1000&q=80',
    badge: 'RNG Certified',
  },
  {
    tag: 'ARCADE & INSTANT',
    title: 'Mines, Plinko, Dice & Slots',
    desc: 'Custom themed 5x5 Mines, physics-driven Plinko boards, Limbo, Hi-Lo & multi-reel Slot machines with jackpot pools.',
    img: 'https://images.unsplash.com/photo-1541278107931-e006523892df?auto=format&fit=crop&w=1000&q=80',
    badge: 'Provably Fair',
  },
  {
    tag: 'EXCHANGE & FANTASY',
    title: 'Sportsbook & Live Odds Portals',
    desc: 'Real-time odds feeds, in-play cricket/football markets, fantasy contests, cashout & automated bet settlement.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    badge: 'Live Odds API',
  },
];

export const GAMING_ENGINE_MODES = [
  {
    key: 'crash',
    label: 'Crash / Aviator',
    title: 'Deterministic Multiplier & Auto-Cashout Engine',
    desc: 'Server-seeded SHA-256 crash point generated before round start, streamed at 60fps over Socket.io / WebSockets.',
    telemetry: [
      ['ROUND #904821', 'MULTIPLIER 4.82x', 'ACTIVE'],
      ['AUTO-CASHOUT @ 2.50x', '1,240 PLAYERS SETTLED', 'PAID'],
      ['FAIRNESS HASH', '9f84c2...e71b VERIFIED', 'PROVEN'],
    ],
  },
  {
    key: 'cards',
    label: 'Teen Patti & Poker',
    title: 'Zero-Lag Table State & Anti-Cheat Shuffle',
    desc: 'Fisher-Yates cryptographic deck shuffle with isolated room state, reconnect recovery, and real-time pot splitting.',
    telemetry: [
      ['TABLE #TP-402 · BLIND', '6/6 PLAYERS SEATED', 'LIVE'],
      ['DECK ENTROPY', 'CSPRNG + AUDIT SEED', 'VERIFIED'],
      ['POT SETTLEMENT', '₹48,500 INSTANT CREDIT', 'PAID'],
    ],
  },
  {
    key: 'slots',
    label: 'Slots, Mines & Casino',
    title: 'Configurable RTP & Multi-Currency Wallet Core',
    desc: 'Spin, Mines, Plinko, and Roulette engines connected to atomic double-entry INR, USD, and USDT wallets.',
    telemetry: [
      ['RTP CONFIGURATOR', '96.5% HOUSE PROFILE', 'LOCKED'],
      ['WALLET ATOMICITY', 'REDIS + POSTGRES TXN', 'SAFE'],
      ['PAYOUT GATEWAY', 'UPI / IMPS / USDT TRC20', 'ACTIVE'],
    ],
  },
];

export const GAMING_INFRA_PILLARS = [
  {
    num: '01',
    title: 'Atomic INR & Crypto Wallets',
    desc: 'Deposit & withdrawal queues with UPI, IMPS, Razorpay, Cashfree, and USDT (TRC20/BEP20/ERC20) webhooks.',
  },
  {
    num: '02',
    title: 'Agent & Affiliate Tree',
    desc: 'Multi-tier referral bonuses, agent turnover commissions, sub-admin panels, and real-time GGR reporting.',
  },
  {
    num: '03',
    title: 'Admin Risk & Anti-Fraud',
    desc: 'Live exposure monitor, multi-account IP/device fingerprinting, RTP tuning, and instant suspicious-bet flags.',
  },
  {
    num: '04',
    title: 'Web, Android APK & iOS',
    desc: 'Responsive PWA web client + native Android APK & iOS wrapper with push notifications and biometric lock.',
  },
];

export const GAMING_TIERS = [
  {
    tag: 'SINGLE GAME LAUNCH',
    name: 'Turnkey Game Build',
    desc: 'Launch a flagship Crash, Colour Prediction, or Card game with wallet, admin panel, and payment gateway.',
    cta: 'Launch Single Game',
    hot: false,
  },
  {
    tag: 'MOST POPULAR · FULL CASINO',
    name: 'Multi-Game Casino Suite',
    desc: '6+ in-house games (Aviator, Teen Patti, Roulette, Mines, WinGo, Slots), agent tree, INR + USDT wallet & Android APK.',
    cta: 'Build Full Platform',
    hot: true,
  },
  {
    tag: 'ENTERPRISE CUSTOM',
    name: 'White-Label + Source Code',
    desc: 'Dedicated high-concurrency cluster, custom 3D/2D art direction, Sportsbook API & 100% source ownership.',
    cta: 'Book Architecture Call',
    hot: false,
  },
];
